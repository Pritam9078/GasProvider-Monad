// Gas Provider MVP Contract Addresses
// Generated from deployment: 2025-12-17T13:40:02.794Z

export const CONTRACT_ADDRESSES = {
  // Hardhat Local Network (Chain ID: 31337)
  31337: {
    Treasury: "0x5fbdb2315678afecb367f032d93f642f64180aa3",
    ScheduledTransactions: "0xe7f1725e7734ce288f8367e1bb143e90bb3f0512",
    GasPool: "0x9fe46736679d2d9a65f0992f2272de9f3c7fa6e0",
    LiquidityProvider: "0xcf7ed3acca5a467e9e704c703e8d87f634fb0fc9"
  },
  // Monad Testnet (Chain ID: 10143) - Deploy when ready
  10143: {
    Treasury: "",
    ScheduledTransactions: "",
    GasPool: "",
    LiquidityProvider: ""
  },
  // Other networks can be added here as deployed
} as const;

export type ChainId = keyof typeof CONTRACT_ADDRESSES;
export type ContractName = keyof typeof CONTRACT_ADDRESSES[31337];

// Helper function to get contract address for current chain
export function getContractAddress(
  chainId: number | undefined,
  contractName: ContractName
): `0x${string}` | undefined {
  if (!chainId || !(chainId in CONTRACT_ADDRESSES)) {
    console.warn(`Unsupported chain ID: ${chainId}`);
    return undefined;
  }
  
  const address = CONTRACT_ADDRESSES[chainId as ChainId][contractName];
  return address || undefined;
}

// Default chain ID for development
export const DEFAULT_CHAIN_ID = 31337;

// Platform fee percentage (matches smart contract)
export const PLATFORM_FEE_PERCENT = 5;

// API Configuration
export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001',
  endpoints: {
    transactions: '/api/v1/transactions',
    gasPool: '/api/v1/gas-pool',
    liquidityProvider: '/api/v1/liquidity-provider',
    treasury: '/api/v1/treasury'
  }
};

// Voice Commands Configuration
export const VOICE_CONFIG = {
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  enabled: Boolean(import.meta.env.VITE_OPENAI_API_KEY),
  supportedCommands: [
    'schedule transaction',
    'send gas to',
    'deposit to pool',
    'withdraw from pool',
    'provide liquidity',
    'remove liquidity',
    'check balance',
    'show calendar'
  ] as const
};