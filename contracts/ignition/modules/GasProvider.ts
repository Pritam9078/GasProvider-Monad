import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const GasProviderModule = buildModule("GasProviderModule", (m) => {
  // Deploy Treasury first (required by ScheduledTransactions)
  const treasury = m.contract("Treasury");

  // Deploy ScheduledTransactions with Treasury address
  const scheduledTransactions = m.contract("ScheduledTransactions", [treasury]);

  // Deploy GasPool
  const gasPool = m.contract("GasPool");

  // Deploy LiquidityProvider
  const liquidityProvider = m.contract("LiquidityProvider");

  return {
    treasury,
    scheduledTransactions,
    gasPool,
    liquidityProvider,
  };
});

export default GasProviderModule;