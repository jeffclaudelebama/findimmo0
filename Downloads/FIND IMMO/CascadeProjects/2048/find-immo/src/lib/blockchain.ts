// Blockchain-based Property Verification for FIND Immo

interface PropertyDocument {
  id: string
  propertyId: string
  documentType: 'title_deed' | 'ownership_certificate' | 'building_permit' | 'tax_certificate' | 'inspection_report'
  documentHash: string
  ipfsHash: string
  uploadDate: number
  verifiedBy: string
  verificationDate: number
  status: 'pending' | 'verified' | 'rejected' | 'expired'
  metadata: {
    documentNumber?: string
    issuingAuthority: string
    issueDate: string
    expiryDate?: string
    fileSize: number
    mimeType: string
  }
}

interface BlockchainTransaction {
  id: string
  hash: string
  blockNumber: number
  timestamp: number
  from: string
  to: string
  type: 'property_registration' | 'ownership_transfer' | 'document_verification' | 'smart_contract_execution'
  data: any
  gasUsed: number
  confirmationCount: number
  status: 'pending' | 'confirmed' | 'failed'
}

interface SmartContract {
  address: string
  abi: any[]
  bytecode: string
  deployedAt: number
  owner: string
  functions: Array<{
    name: string
    inputs: any[]
    outputs: any[]
    stateMutability: string
  }>
}

interface PropertyNFT {
  tokenId: string
  contractAddress: string
  propertyId: string
  owner: string
  metadata: {
    name: string
    description: string
    image: string
    attributes: Array<{
      trait_type: string
      value: string
    }>
  }
  createdAt: number
  lastTransferred: number
  transferHistory: Array<{
    from: string
    to: string
    timestamp: number
    price?: number
    currency?: string
  }>
}

class BlockchainService {
  private web3: any
  private contractAddress: string = ''
  private networkId: number = 0
  private isInitialized: boolean = false

  constructor() {
    this.initializeBlockchain()
  }

  private async initializeBlockchain() {
    try {
      // Initialize Web3 connection
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        this.web3 = new (window as any).Web3((window as any).ethereum)
      } else {
        // Fallback to infura or other provider
        this.web3 = new (window as any).Web3(process.env.NEXT_PUBLIC_INFURA_URL)
      }

      // Network configuration for Gabon blockchain or testnet
      this.networkId = process.env.NEXT_PUBLIC_BLOCKCHAIN_NETWORK_ID === '1337' ? 1337 : 1 // Testnet or Mainnet
      this.contractAddress = process.env.NEXT_PUBLIC_PROPERTY_CONTRACT_ADDRESS || ''

      this.isInitialized = true
      console.log('Blockchain service initialized')
    } catch (error) {
      console.error('Failed to initialize blockchain service:', error)
      this.isInitialized = false
    }
  }

  // Verify property document on blockchain
  async verifyDocument(
    documentHash: string,
    propertyId: string
  ): Promise<{
    isValid: boolean
    transactionHash?: string
    verificationDate?: number
    verifier?: string
    blockchainProof?: any
  }> {
    if (!this.isInitialized) {
      throw new Error('Blockchain service not initialized')
    }

    try {
      // Check if document hash exists on blockchain
      const verification = await this.queryContract('verifyDocument', [documentHash])
      
      if (verification && verification.exists) {
        return {
          isValid: true,
          transactionHash: verification.transactionHash,
          verificationDate: verification.timestamp,
          verifier: verification.verifier,
          blockchainProof: {
            blockNumber: verification.blockNumber,
            merkleProof: verification.merkleProof
          }
        }
      }

      return { isValid: false }
    } catch (error) {
      console.error('Document verification failed:', error)
      return { isValid: false }
    }
  }

  // Register property on blockchain
  async registerProperty(
    propertyData: {
      id: string
      title: string
      location: string
      coordinates: { lat: number; lng: number }
      area: number
      owner: string
      documents: string[]
    }
  ): Promise<{
    success: boolean
    transactionHash?: string
    tokenId?: string
    error?: string
  }> {
    if (!this.isInitialized) {
      throw new Error('Blockchain service not initialized')
    }

    try {
      const accounts = await this.web3.eth.getAccounts()
      if (accounts.length === 0) {
        return { success: false, error: 'No blockchain wallet connected' }
      }

      // Create property metadata
      const metadata = {
        name: propertyData.title,
        description: `Property at ${propertyData.location}`,
        image: propertyData.documents[0] || '',
        attributes: [
          { trait_type: 'Location', value: propertyData.location },
          { trait_type: 'Area', value: `${propertyData.area}m²` },
          { trait_type: 'Coordinates', value: `${propertyData.coordinates.lat},${propertyData.coordinates.lng}` }
        ]
      }

      // Upload metadata to IPFS
      const ipfsHash = await this.uploadToIPFS(metadata)

      // Mint property NFT
      const result = await this.executeContract('mintPropertyNFT', [
        propertyData.id,
        ipfsHash,
        propertyData.owner
      ], accounts[0])

      return {
        success: true,
        transactionHash: result.transactionHash,
        tokenId: result.tokenId
      }
    } catch (error) {
      console.error('Property registration failed:', error)
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      }
    }
  }

  // Transfer property ownership
  async transferOwnership(
    tokenId: string,
    from: string,
    to: string,
    price?: number,
    currency?: string
  ): Promise<{
    success: boolean
    transactionHash?: string
    error?: string
  }> {
    if (!this.isInitialized) {
      throw new Error('Blockchain service not initialized')
    }

    try {
      const accounts = await this.web3.eth.getAccounts()
      
      // Execute transfer on smart contract
      const result = await this.executeContract('transferFrom', [
        from,
        to,
        tokenId
      ], accounts[0])

      // Record transfer in transfer history
      await this.recordTransfer({
        tokenId,
        from,
        to,
        price,
        currency,
        timestamp: Date.now(),
        transactionHash: result.transactionHash
      })

      return {
        success: true,
        transactionHash: result.transactionHash
      }
    } catch (error) {
      console.error('Ownership transfer failed:', error)
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      }
    }
  }

  // Get property ownership history
  async getOwnershipHistory(tokenId: string): Promise<PropertyNFT['transferHistory']> {
    if (!this.isInitialized) {
      throw new Error('Blockchain service not initialized')
    }

    try {
      const history = await this.queryContract('getTransferHistory', [tokenId])
      return history.map((transfer: any) => ({
        from: transfer.from,
        to: transfer.to,
        timestamp: transfer.timestamp,
        price: transfer.price,
        currency: transfer.currency
      }))
    } catch (error) {
      console.error('Failed to get ownership history:', error)
      return []
    }
  }

  // Verify property authenticity
  async verifyPropertyAuthenticity(propertyId: string): Promise<{
    isAuthentic: boolean
    verificationScore: number
    checks: Array<{
      check: string
      passed: boolean
      details: string
    }>
    blockchainProof?: any
  }> {
    if (!this.isInitialized) {
      throw new Error('Blockchain service not initialized')
    }

    const checks = []
    let totalScore = 0
    let passedChecks = 0

    // Check 1: Property exists on blockchain
    try {
      const property = await this.queryContract('getProperty', [propertyId])
      if (property && property.exists) {
        checks.push({
          check: 'Blockchain Registration',
          passed: true,
          details: 'Property is registered on blockchain'
        })
        passedChecks++
        totalScore += 30
      } else {
        checks.push({
          check: 'Blockchain Registration',
          passed: false,
          details: 'Property not found on blockchain'
        })
      }
    } catch (error) {
      checks.push({
        check: 'Blockchain Registration',
        passed: false,
        details: 'Failed to verify blockchain registration'
      })
    }

    // Check 2: Document verification
    try {
      const documents = await this.queryContract('getPropertyDocuments', [propertyId])
      const verifiedDocs = documents.filter((doc: any) => doc.verified)
      
      if (verifiedDocs.length > 0) {
        checks.push({
          check: 'Document Verification',
          passed: true,
          details: `${verifiedDocs.length} documents verified on blockchain`
        })
        passedChecks++
        totalScore += 25
      } else {
        checks.push({
          check: 'Document Verification',
          passed: false,
          details: 'No verified documents found'
        })
      }
    } catch (error) {
      checks.push({
        check: 'Document Verification',
        passed: false,
        details: 'Failed to verify documents'
      })
    }

    // Check 3: Ownership chain
    try {
      const history = await this.getOwnershipHistory(propertyId)
      if (history.length > 0) {
        checks.push({
          check: 'Ownership Chain',
          passed: true,
          details: `Clear ownership history with ${history.length} transfers`
        })
        passedChecks++
        totalScore += 25
      } else {
        checks.push({
          check: 'Ownership Chain',
          passed: false,
          details: 'No ownership history found'
        })
      }
    } catch (error) {
      checks.push({
        check: 'Ownership Chain',
        passed: false,
        details: 'Failed to verify ownership chain'
      })
    }

    // Check 4: Smart contract validity
    try {
      const contractInfo = await this.queryContract('getContractInfo', [])
      if (contractInfo && contractInfo.isValid) {
        checks.push({
          check: 'Smart Contract',
          passed: true,
          details: 'Smart contract is valid and active'
        })
        passedChecks++
        totalScore += 20
      } else {
        checks.push({
          check: 'Smart Contract',
          passed: false,
          details: 'Smart contract validation failed'
        })
      }
    } catch (error) {
      checks.push({
        check: 'Smart Contract',
        passed: false,
        details: 'Failed to validate smart contract'
      })
    }

    const verificationScore = totalScore
    const isAuthentic = verificationScore >= 70 // 70% threshold

    return {
      isAuthentic,
      verificationScore,
      checks
    }
  }

  // Upload file to IPFS
  private async uploadToIPFS(data: any): Promise<string> {
    try {
      const response = await fetch('/api/ipfs/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      })

      const result = await response.json()
      return result.hash
    } catch (error) {
      console.error('IPFS upload failed:', error)
      throw new Error('Failed to upload to IPFS')
    }
  }

  // Query smart contract
  private async queryContract(functionName: string, params: any[] = []): Promise<any> {
    try {
      const contract = new this.web3.eth.Contract(this.getContractABI(), this.contractAddress)
      return await contract.methods[functionName](...params).call()
    } catch (error) {
      console.error(`Contract query failed for ${functionName}:`, error)
      throw error
    }
  }

  // Execute smart contract function
  private async executeContract(
    functionName: string, 
    params: any[] = [], 
    fromAddress: string
  ): Promise<any> {
    try {
      const contract = new this.web3.eth.Contract(this.getContractABI(), this.contractAddress)
      const transaction = contract.methods[functionName](...params)
      
      const gas = await transaction.estimateGas({ from: fromAddress })
      const gasPrice = await this.web3.eth.getGasPrice()
      
      const result = await transaction.send({
        from: fromAddress,
        gas: gas,
        gasPrice: gasPrice
      })

      return {
        transactionHash: result.transactionHash,
        blockNumber: result.blockNumber,
        tokenId: result.events?.PropertyMinted?.returnValues?.tokenId
      }
    } catch (error) {
      console.error(`Contract execution failed for ${functionName}:`, error)
      throw error
    }
  }

  // Get contract ABI
  private getContractABI(): any[] {
    return [
      {
        "inputs": [
          {"internalType": "string", "name": "documentHash", "type": "string"}
        ],
        "name": "verifyDocument",
        "outputs": [
          {"internalType": "bool", "name": "exists", "type": "bool"},
          {"internalType": "string", "name": "transactionHash", "type": "string"},
          {"internalType": "uint256", "name": "timestamp", "type": "uint256"},
          {"internalType": "address", "name": "verifier", "type": "address"}
        ],
        "stateMutability": "view",
        "type": "function"
      },
      {
        "inputs": [
          {"internalType": "string", "name": "propertyId", "type": "string"},
          {"internalType": "string", "name": "metadataHash", "type": "string"},
          {"internalType": "address", "name": "owner", "type": "address"}
        ],
        "name": "mintPropertyNFT",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [
          {"internalType": "address", "name": "from", "type": "address"},
          {"internalType": "address", "name": "to", "type": "address"},
          {"internalType": "string", "name": "tokenId", "type": "string"}
        ],
        "name": "transferFrom",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
      },
      {
        "inputs": [
          {"internalType": "string", "name": "propertyId", "type": "string"}
        ],
        "name": "getProperty",
        "outputs": [
          {"internalType": "bool", "name": "exists", "type": "bool"},
          {"internalType": "string", "name": "metadataHash", "type": "string"},
          {"internalType": "address", "name": "owner", "type": "address"}
        ],
        "stateMutability": "view",
        "type": "function"
      }
    ]
  }

  // Record transfer in database
  private async recordTransfer(transferData: any): Promise<void> {
    try {
      await fetch('/api/blockchain/record-transfer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(transferData)
      })
    } catch (error) {
      console.error('Failed to record transfer:', error)
    }
  }

  // Get blockchain status
  async getBlockchainStatus(): Promise<{
    isConnected: boolean
    networkId: number
    blockNumber: number
    gasPrice: string
    contractAddress: string
  }> {
    if (!this.isInitialized) {
      return {
        isConnected: false,
        networkId: 0,
        blockNumber: 0,
        gasPrice: '0',
        contractAddress: ''
      }
    }

    try {
      const blockNumber = await this.web3.eth.getBlockNumber()
      const gasPrice = await this.web3.eth.getGasPrice()
      
      return {
        isConnected: true,
        networkId: this.networkId,
        blockNumber,
        gasPrice: this.web3.utils.fromWei(gasPrice, 'gwei'),
        contractAddress: this.contractAddress
      }
    } catch (error) {
      console.error('Failed to get blockchain status:', error)
      return {
        isConnected: false,
        networkId: 0,
        blockNumber: 0,
        gasPrice: '0',
        contractAddress: ''
      }
    }
  }

  // Connect wallet
  async connectWallet(): Promise<{
    success: boolean
    address?: string
    network?: string
    error?: string
  }> {
    if (!this.isInitialized) {
      await this.initializeBlockchain()
    }

    try {
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        const accounts = await (window as any).ethereum.request({
          method: 'eth_requestAccounts'
        })

        if (accounts.length > 0) {
          const network = await this.web3.eth.net.getId()
          return {
            success: true,
            address: accounts[0],
            network: this.getNetworkName(network)
          }
        }
      }

      return { success: false, error: 'No wallet found' }
    } catch (error) {
      console.error('Wallet connection failed:', error)
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      }
    }
  }

  // Get network name
  private getNetworkName(networkId: number): string {
    const networks: Record<number, string> = {
      1: 'Mainnet',
      3: 'Ropsten',
      4: 'Rinkeby',
      5: 'Goerli',
      1337: 'Localhost',
      80001: 'Polygon Mumbai',
      137: 'Polygon Mainnet'
    }
    return networks[networkId] || 'Unknown'
  }

  // Generate verification certificate
  generateVerificationCertificate(
    propertyId: string,
    verificationData: any
  ): {
    certificateId: string
    qrCode: string
    verificationUrl: string
    pdfUrl: string
  } {
    const certificateId = `cert_${propertyId}_${Date.now()}`
    const verificationUrl = `${process.env.NEXT_PUBLIC_APP_URL}/verify/${certificateId}`
    
    // Generate QR code (simplified - in production use QR code library)
    const qrCode = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==`

    return {
      certificateId,
      qrCode,
      verificationUrl,
      pdfUrl: `/api/certificate/${certificateId}/pdf`
    }
  }
}

export type { PropertyDocument, BlockchainTransaction, SmartContract, PropertyNFT }
export { BlockchainService }
export default BlockchainService
