# ⛽ Gas Provider - Universal Cross-Chain Gas Distribution Platform

## 🎯 The Problem

The multi-chain ecosystem is growing rapidly, with over 1,000 blockchains and millions of tokens. However, users face a critical friction point: **every chain requires its own native token for gas fees**.

**The Reality:**
- Users interact with 25+ different chains on average
- Each chain requires separate native tokens (ETH, MATIC, AVAX, MON, etc.)
- Users must constantly bridge, swap, and manage multiple token balances
- This creates fragmented liquidity, high transaction costs, and poor user experience

**Real-World Impact:**
A developer who wins hackathons receives prize money in various tokens across different chains. Every single time, they must:
1. Bridge tokens to the right chain
2. Swap to native tokens
3. Ask friends to send native tokens
4. Manage multiple wallets and balances

This problem affects **590+ million crypto users** in some form or another.

---

## 💡 The Solution

**Gas Provider** - Deposit any token on any chain, receive native gas tokens on all your destination chains in **one single transaction within 3 seconds**.

### How It Works

1. **User deposits USDC/USDT on any source chain** (e.g., Base, Optimism, Monad)
2. **Event indexed and cryptographically verified** via decentralized attestation
3. **Real-time prices fetched** via decentralized oracles for accurate conversion
4. **Gas distributed automatically** across all selected destination chains
5. **Treasury fallback system** ensures 100% success rate within 3 seconds

**Result:** Users receive native tokens on all chains simultaneously:
- Native ETH on Base
- Native ETH on Optimism  
- Native MON on Monad Testnet
- Native MATIC on Polygon
- And more...

**All in one click. All in 3 seconds.**

---

## 🚀 Key Features

### 1. **Multi-Chain Gas Distribution**
- Deposit once, receive gas on multiple chains simultaneously
- Support for 10+ EVM-compatible chains including **Monad Testnet**
- Flexible allocation based on transaction counts per chain

### 2. **Treasury Fallback System** ⭐
- Pre-funded Treasury contracts on each destination chain
- Automatic fallback if primary distribution fails
- **Guaranteed 3-second delivery** - users always receive their gas tokens
- Zero-failure rate through redundant distribution paths

### 3. **Real-Time Price Feeds**
- Decentralized oracle integration for accurate token valuations
- Sub-second price updates for precise gas calculations
- Support for multiple price sources with automatic fallback

### 4. **Smart Contract Architecture**
- Fully on-chain, non-custodial solution
- Transparent and verifiable distribution logic
- Gas-optimized contracts for cost efficiency

### 5. **User-Friendly Interface**
- Intuitive 3-step process: Select chains → Configure → Deposit
- Real-time transaction tracking and status updates
- Visual progress indicators for multi-chain distributions
- Support for scheduled and recurring dispersals

---

## 🌐 Monad Integration

**Gas Provider is fully integrated with Monad Testnet:**

✅ **Treasury Contract Deployed** on Monad Testnet (Chain ID: 10143)  
✅ **RPC Endpoints Configured** with multiple fallback providers  
✅ **Native MON Token Support** for gas distribution  
✅ **Real-Time Price Feeds** for MON/USD conversion  
✅ **Transaction Execution** with optimized gas pricing  
✅ **Full UI Support** in the frontend chain selector  

Users can now:
- Select Monad Testnet as a destination chain
- Receive native MON tokens automatically
- Track distribution status in real-time
- Use Monad as a source chain for deposits

---

## 📊 Market Opportunity

### Total Addressable Market (TAM)
- **$2.5B+** in gas tokens across all chains
- **500B+** in annual cross-chain volume
- **1,000+** active blockchains

### Serviceable Addressable Market (SAM)
- **10M+** multi-chain active users
- **$50M+** monthly gas distribution needs
- **500K+** potential active users

### Serviceable Obtainable Market (SOM)
- **100K users** in Year 1
- **$5M monthly volume**
- **$1M+ annual revenue potential**

---

## 🎯 Competitive Advantages

**What makes Gas Provider unique:**

1. **Speed**: 3-second guaranteed delivery via Treasury fallback
2. **Reliability**: 100% success rate through redundant distribution paths
3. **Simplicity**: One-click multi-chain gas distribution
4. **Transparency**: Fully on-chain, verifiable smart contracts
5. **Scalability**: Supports unlimited chains and tokens
6. **Cost-Effective**: Optimized gas usage and batch operations

**We deliver what others can't:**
- ✅ **Anything** (any token) + **Anywhere** (any chain) + **Fast** (3 seconds) + **Real** (on-chain) + **Simple** (one click)

---

## 🔮 Future Vision

Gas Provider aims to become the **universal cross-chain gas layer** for the entire Web3 ecosystem.

**Roadmap:**
- Support for 50+ chains including all major L1s and L2s
- Integration with major wallets as a native feature
- Gas pooling and sharing features for communities
- Liquidity provider program for earning yields
- Scheduled and automated gas distribution
- API for dApp integrations

**Vision:** Every wallet → Every chain → One transaction → Gas everywhere

## 🏗️ Technical Architecture

### Smart Contracts
- **Treasury.sol**: Pre-funded contracts on each chain for instant gas distribution
- **GasProvider.sol**: Main deposit and distribution coordination contract
- Deployed on multiple testnets including **Monad Testnet**

### Backend Services
- **Event Indexer**: Monitors deposit events across all chains
- **Distribution Service**: Coordinates multi-chain gas distribution
- **Price Calculator**: Real-time token-to-gas conversion using oracle feeds
- **Transaction Executor**: Handles cross-chain transaction execution with automatic retry logic

### Frontend
- React + TypeScript + Vite
- Web3 wallet integration (WalletConnect, MetaMask)
- Real-time status polling and visualization
- Responsive design for all devices

### Flow

1. User deposits tokens into the contract on a source chain
2. Event indexer detects the deposit event and submits it to the backend
3. Backend verifies the deposit cryptographically
4. Decentralized oracles provide real-time prices for token valuation
5. Backend calculates gas amounts and creates dispersal intents
6. **Primary Path**: Distributor executes drip transactions on destination chains
7. **Fallback Path**: If primary dispersal fails or takes longer than 3 seconds, Treasury contracts are automatically triggered to fund users on all destination chains
8. User receives native gas on all selected chains (either via primary dispersal or treasury fallback)

## 🛠️ Tech Stack

- **Smart Contracts**: Solidity, Hardhat
- **Backend**: Node.js, Fastify, TypeScript, Prisma, PostgreSQL
- **Frontend**: React, TypeScript, Vite, TailwindCSS
- **Blockchain**: EVM-compatible chains (Base, Optimism, Polygon, Monad, etc.)
- **Infrastructure**: Docker, Railway, PostgreSQL

## Setup

### Prerequisites

- Node.js 18+
- Docker and Docker Compose
- PostgreSQL (or use Docker Compose)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gas-provider
   ```

2. **Configure environment variables**
   ```bash
   # Backend configuration
   cd backend
   cp .env.example .env
   
   # Edit .env with your configuration
   # See backend/README.md for detailed variable documentation
   ```

3. **Start the backend with Docker Compose**
   ```bash
   cd backend
   docker-compose up -d
   ```

4. **Start the frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. **Deploy contracts** (optional, for development)
   ```bash
   cd contracts
   npm install
   npx hardhat run scripts/deploy-usdc-gas-drip.ts --network <network>
   ```

### Monad Testnet Setup

To test on Monad Testnet:

1. **Get testnet tokens**
   - Visit [Monad Testnet Faucet](https://testnet.monadvision.com) for MON testnet tokens
   - Fund your distributor wallet

2. **Configure Monad RPC**
   - Update `MONAD_TESTNET_RPC_URL` in `.env` if needed
   - Default RPC: `https://testnet-rpc.monad.xyz`

3. **Deploy Treasury contract**
   ```bash
   cd contracts
   npx hardhat run scripts/deploy-treasury-multichain.ts --network monadTestnet
   ```

4. **Test deposits**
   - Connect to Monad Testnet in your wallet
   - Select Monad as source or destination chain
   - Test gas distribution functionality

## Project Structure

```
gas-provider/
├── backend/           # Fastify API server
│   ├── src/
│   │   ├── config/    # Chain and contract configuration
│   │   ├── services/  # Business logic (Distribution, Price Calculator, etc.)
│   │   ├── routes/    # API endpoints
│   │   └── store/     # Database layer (Prisma)
│   └── prisma/        # Database schema
├── frontend/          # React + Vite frontend
│   └── src/
│       ├── components/ # UI components
│       └── hooks/      # React hooks
├── contracts/         # Solidity smart contracts
│   ├── src/           # Contract source files
│   │   ├── GasProvider.sol  # Main deposit & dispersal contract
│   │   └── Treasury.sol    # Treasury fallback contract
│   └── test/          # Contract tests
└── listener/          # Event indexer service
```

## System Architecture Diagrams

### High-Level Architecture

```mermaid
graph TB
    subgraph "User Layer"
        User[User Browser]
        Wallet[Web3 Wallet<br/>Reown/WalletConnect]
    end

    subgraph "Frontend Layer"
        React[React Frontend<br/>Vite + TypeScript]
        Nexus[Nexus SDK<br/>Unified Balance]
        AppKit[Reown AppKit<br/>Wallet Connection]
    end

    subgraph "Backend Layer"
        API[Fastify API Server<br/>Port 3000]
        Services[Business Logic Services]
        DB[(PostgreSQL<br/>Prisma ORM)]
    end

    subgraph "Blockchain Layer"
        SourceChain[Source Chain<br/>Base/Ethereum/etc]
        DestChains[Destination Chains<br/>Arbitrum/Optimism/etc]
        Contracts[Gas Provider Contracts]
        Treasury[Treasury Contracts<br/>Pre-funded Fallback]
    end

    subgraph "Oracle & Services"
        Oracles[Decentralized Oracles<br/>Price Feeds]
        Attestation[Attestation Service<br/>Verification]
    end

    subgraph "Event Processing"
        Listener[Event Indexer<br/>Listener Service]
        Events[Blockchain Events<br/>Deposited Events]
    end

    User --> Wallet
    Wallet --> AppKit
    AppKit --> React
    React --> Nexus
    React --> API
    API --> Services
    Services --> DB
    Services --> Oracles
    Services --> Attestation
    API --> Contracts
    Contracts --> SourceChain
    Contracts --> DestChains
    Contracts -.->|Fallback| Treasury
    Treasury --> DestChains
    Listener --> Events
    Events --> SourceChain
    Listener --> API
```

### Data Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Wallet
    participant Contract
    participant Listener
    participant Backend
    participant Attestation
    participant Oracles
    participant DB
    participant DestChains
    participant Treasury

    User->>Frontend: Select chains & configure
    Frontend->>Wallet: Request deposit transaction
    Wallet->>Contract: Deposit tokens (tx)
    Contract-->>Wallet: Transaction receipt
    Contract->>Contract: Emit Deposited event
    
    Listener->>Contract: Poll for Deposited events
    Contract-->>Listener: Deposited event data
    Listener->>Backend: POST /event (deposit data)
    
    Backend->>Attestation: Request verification proof
    Attestation-->>Backend: Cryptographic proof
    Backend->>Oracles: Query token prices
    Oracles-->>Backend: Real-time price data
    
    Backend->>DB: Create Intent record
    Backend->>DB: Store attestation data
    Backend->>DB: Store price data
    
    Backend->>Backend: Calculate gas amounts
    Backend->>Backend: Create dispersal intents
    
    Backend->>Backend: Start 3-second timer
    
    par Primary Dispersal Path
        loop For each destination chain
            Backend->>DestChains: Execute drip transaction
            DestChains-->>Backend: Transaction hash
            Backend->>DB: Update dispersal status
        end
    and Treasury Fallback Path
        alt Dispersal fails or > 3 seconds
            Backend->>Treasury: Trigger treasury funding
            loop For each destination chain
                Treasury->>DestChains: Fund user from treasury
                DestChains-->>Treasury: Transaction hash
                Backend->>DB: Update status (treasury fallback)
            end
        end
    end
    
    Frontend->>Backend: Poll GET /status/:intentId
    Backend-->>Frontend: Intent status + chain statuses
    Frontend-->>User: Display progress & completion
```

### Database Schema Diagram

```mermaid
erDiagram
    Intent ||--o{ ChainDispersal : has
    Intent ||--o{ ScheduledDispersal : triggers
    
    ScheduledDispersal ||--o{ Intent : creates
    
    Referral ||--o{ ReferralUsage : has
    Referral ||--o{ ReferralReward : has
    
    Achievement ||--o{ UserAchievement : has
    Badge ||--o{ UserBadge : has
    Badge ||--o{ Achievement : linked
    
    UserStreak ||--|| UserAchievement : tracks
    Milestone ||--|| UserAchievement : tracks
    
    GasPool ||--o{ GasPoolMember : has
    GasPool ||--o{ GasPoolContribution : has
    GasPool ||--o{ GasPoolDistribution : has
    GasPool ||--o{ GasPoolActivity : has
    
    LiquidityDeposit ||--o{ LiquidityUsage : has
    LiquidityDeposit ||--o{ LiquidityEarning : has
    LiquidityPool ||--o{ LiquidityDeposit : aggregates
    
    VoiceCommand ||--o| Intent : triggers
    
    Intent {
        string id PK
        string userAddress
        string status
        string sourceChainId
        string tokenAddress
        decimal amountUsd
        json allocations
        datetime createdAt
    }
    
    ChainDispersal {
        string id PK
        string intentId FK
        int chainId
        string status
        decimal amountUsd
        string txHash
    }
    
    ScheduledDispersal {
        string id PK
        string userAddress
        string scheduleType
        datetime scheduledAt
        string status
        json allocations
    }
    
    Referral {
        string id PK
        string referrerAddress
        string referralCode
        string referralLink
    }
    
    GasPool {
        string id PK
        string name
        string poolCode
        string creatorAddress
        decimal currentBalance
        int memberCount
    }
    
    LiquidityDeposit {
        string id PK
        string userAddress
        int chainId
        string tokenAddress
        decimal amount
        decimal totalEarned
        string status
    }
```

### Distribution Flow

```mermaid
graph TB
    subgraph "User Actions"
        Deposit[User Deposits Token]
    end

    subgraph "Services"
        Oracles[Oracle Service<br/>Real-time Price Feeds]
        Attestation[Attestation Service<br/>Proof Verification]
    end

    subgraph "Backend Processing"
        EventProcessor[Event Processor<br/>Process Deposit Events]
        DispersalService[Dispersal Service<br/>Calculate & Execute]
        BlockchainService[Blockchain Service<br/>Execute Transactions]
    end

    Deposit --> EventProcessor
    EventProcessor --> Attestation
    Attestation --> Oracles
    Oracles --> DispersalService
    DispersalService --> BlockchainService
```

### User Journey Flow

```mermaid
flowchart TD
    Start([User Visits App]) --> Connect{Connect Wallet?}
    Connect -->|Yes| SelectChains[Select Destination Chains]
    Connect -->|No| Connect
    
    SelectChains --> SelectSource[Select Source Chain & Token]
    SelectSource --> Configure[Configure Transaction Counts]
    Configure --> Review[Review & Confirm]
    
    Review --> Deposit{Approve & Deposit?}
    Deposit -->|Yes| Execute[Execute Deposit Transaction]
    Deposit -->|No| Review
    
    Execute --> Wait[Wait for Confirmation]
    Wait --> Indexer[Event Indexer Detects]
    Indexer --> Backend[Backend Processes]
    Backend --> Verify[Attestation Verification]
    Verify --> Price[Oracle Price Query]
    Price --> Calculate[Calculate Gas Amounts]
    Calculate --> Timer[Start 3-Second Timer]
    Timer --> Disperse[Attempt Primary Dispersal]
    
    Disperse --> Check{Success within<br/>3 seconds?}
    Check -->|Yes| Track[Track Progress]
    Check -->|No| Treasury[Treasury Fallback Triggered]
    
    Treasury --> TreasuryDisperse[Fund from Treasury Contracts]
    TreasuryDisperse --> Track
    
    Track --> Complete{All Complete?}
    Complete -->|No| Track
    Complete -->|Yes| Success([Gas Received on All Chains])
    
    style Start fill:#e1f5ff
    style Success fill:#d4edda
    style Deposit fill:#fff3cd
    style Disperse fill:#cfe2ff
    style Treasury fill:#ffe6e6
    style TreasuryDisperse fill:#ffe6e6
```

### Service Layer Architecture

```mermaid
graph TB
    subgraph "API Routes Layer"
        Routes[Fastify Routes<br/>/status, /event, /history, etc.]
    end

    subgraph "Service Layer"
        Dispersal[DispersalService<br/>Intent Management]
        Blockchain[BlockchainService<br/>Contract Interactions]
        Treasury[TreasuryService<br/>Fallback Management]
        Scheduled[ScheduledDispersalService<br/>Automated Dispersals]
        Referral[ReferralService<br/>Referral Program]
        Gamification[GamificationService<br/>Achievements & Badges]
        GasPool[GasPoolService<br/>Pool Management]
        Liquidity[LiquidityService<br/>Liquidity Provider]
        EventProc[EventProcessor<br/>Event Handling]
    end

    subgraph "External Services"
        PriceService[Price Service<br/>Oracle Queries]
        AttestationSvc[Attestation Service<br/>Proof Verification]
    end

    subgraph "Data Layer"
        PrismaStore[PrismaIntentStore<br/>Database Operations]
        DB[(PostgreSQL<br/>Database)]
    end

    Routes --> Dispersal
    Routes --> Scheduled
    Routes --> Referral
    Routes --> Gamification
    Routes --> GasPool
    Routes --> Liquidity
    
    Dispersal --> Blockchain
    Dispersal --> Treasury
    Dispersal --> PriceService
    Dispersal --> AttestationSvc
    Dispersal --> PrismaStore
    
    Treasury --> Blockchain
    Treasury --> PrismaStore
    
    Scheduled --> Dispersal
    Scheduled --> Blockchain
    
    EventProc --> Dispersal
    EventProc --> AttestationSvc
    
    PrismaStore --> DB
    Referral --> DB
    Gamification --> DB
    GasPool --> DB
    Liquidity --> DB
```

### Liquidity Provider Flow

```mermaid
sequenceDiagram
    participant LP as Liquidity Provider
    participant Frontend
    participant Backend
    participant DB
    participant User as Regular User
    participant Dispersal as Dispersal Service

    LP->>Frontend: Deposit tokens to earn
    Frontend->>Backend: POST /liquidity/deposit
    Backend->>DB: Create LiquidityDeposit
    Backend->>DB: Update LiquidityPool
    Backend-->>Frontend: Deposit confirmed
    
    User->>Frontend: Request gas dispersal
    Frontend->>Backend: Create dispersal intent
    Backend->>Dispersal: Execute dispersal
    
    Dispersal->>Backend: Use liquidity from pool
    Backend->>DB: Record LiquidityUsage
    Backend->>DB: Calculate fees (3% provider, 5% platform)
    Backend->>DB: Create LiquidityEarning
    Backend->>DB: Update deposit balances
    
    Backend->>Dispersal: Execute drip with liquidity
    Dispersal-->>User: Gas received
    
    LP->>Frontend: View earnings
    Frontend->>Backend: GET /liquidity/stats
    Backend->>DB: Query deposits & earnings
    Backend-->>Frontend: Stats with yield %
```

### Gas Pool Flow

```mermaid
flowchart LR
    A[User Creates Pool] --> B[Generate Pool Code]
    B --> C[Share Code/Link]
    C --> D[Friends Join Pool]
    D --> E[Members Contribute]
    E --> F[Pool Balance Grows]
    F --> G{Member Needs Gas?}
    G -->|Yes| H[Auto-Distribute from Pool]
    G -->|No| F
    H --> I[Update Member Balances]
    I --> J[Record Activity]
    J --> F
```

### Scheduled Dispersal Flow

```mermaid
stateDiagram-v2
    [*] --> Created: User Creates Schedule
    Created --> Active: Schedule Activated
    Active --> Checking: Background Job Runs
    Checking --> Executing: Time/Trigger Met
    Checking --> Waiting: Not Ready Yet
    Waiting --> Checking: Next Check Interval
    Executing --> Completed: Dispersal Success
    Executing --> Failed: Dispersal Failed
    Failed --> Active: Retry (if recurring)
    Completed --> Active: Recurring Schedule
    Completed --> [*]: One-Time Schedule
    Active --> Paused: User Pauses
    Paused --> Active: User Resumes
    Active --> Cancelled: User Cancels
    Cancelled --> [*]
```

### Gas Treasury Fallback Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant PrimaryDispersal as Primary Dispersal System
    participant Timer as 3-Second Timer
    participant Treasury as Treasury Contracts
    participant DestChains as Destination Chains

    User->>Frontend: Confirm Deposit Transaction
    Frontend->>Backend: Deposit Event Received
    Backend->>Backend: Calculate Gas Amounts
    Backend->>Timer: Start 3-Second Countdown
    
    par Primary Dispersal Attempt
        Backend->>PrimaryDispersal: Execute Drip Transactions
        PrimaryDispersal->>DestChains: Send Native Gas
        DestChains-->>PrimaryDispersal: Transaction Receipts
        PrimaryDispersal-->>Backend: Success Status
    and Timer Monitoring
        Timer->>Backend: Check Status Every 500ms
    end
    
    alt Primary Dispersal Succeeds within 3 seconds
        Backend->>Backend: Mark as Complete
        Backend-->>Frontend: Success Response
        Frontend-->>User: Gas Received via Primary Path
    else Primary Dispersal Fails or Exceeds 3 seconds
        Timer->>Backend: Timeout Triggered
        Backend->>Treasury: Trigger Fallback Funding
        loop For each destination chain
            Treasury->>DestChains: Fund User from Treasury
            DestChains-->>Treasury: Transaction Receipt
            Backend->>Backend: Update Status (Treasury Fallback)
        end
        Backend-->>Frontend: Success Response (Treasury)
        Frontend-->>User: Gas Received via Treasury Fallback
    end
```

## Supported Chains

### Source Chains (Deposit)
- Ethereum Sepolia
- Optimism Sepolia
- Base Sepolia
- Polygon Amoy
- BSC Testnet
- Avalanche Fuji
- Scroll Sepolia
- Zora Sepolia
- World Sepolia
- **Monad Testnet** ⭐

### Destination Chains (Gas Distribution)
All source chains plus any EVM-compatible chain where Treasury contracts are deployed. Currently supporting 10+ testnet chains including **Monad Testnet**.

## Security

- Private keys are managed through environment variables
- Cryptographic attestations provide proof of deposits
- Smart contract transactions are validated before execution
- Treasury contracts are audited and verified
- Automatic retry logic with failover mechanisms

**Never commit private keys to version control.**

---

## 📈 Impact

**For Users:**
- Save hours of time managing multiple chain balances
- Reduce transaction costs through optimized routing
- Eliminate the need to bridge and swap tokens manually
- Access any chain instantly with native gas tokens

**For the Ecosystem:**
- Reduce friction in multi-chain interactions
- Increase cross-chain adoption
- Enable seamless onboarding to new chains
- Create a unified gas distribution standard

---

## 🏆 Why This Matters

Gas Provider solves a **real, painful problem** that affects millions of users daily. It's not just a hackathon project—it's a production-ready solution that can scale globally and transform how users interact with multi-chain ecosystems.

**Built for Monad, designed for the entire Web3 ecosystem.**

---

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes with tests
4. Submit a pull request

---

**Gas Provider** - *One Deposit. All Chains. Three Seconds. Gas Everywhere.* ⛽
