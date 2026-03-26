import hardhat, { network } from "hardhat";

async function main() {
  const { viem } = await network.connect();
  const publicClient = await viem.getPublicClient();
  const [deployer] = await viem.getWalletClients();
  
  const chainId = await publicClient.getChainId();
  console.log(`🚀 Deploying Gas Provider MVP contracts to Chain ID: ${chainId}...`);
  
  console.log(`📝 Deploying with account: ${deployer.account.address}`);
  const balance = await publicClient.getBalance({ address: deployer.account.address });
  console.log(`💰 Account balance: ${(Number(balance) / 1e18).toFixed(4)} ETH`);

  // 1. Deploy Treasury first (required by ScheduledTransactions)
  console.log("\n📦 1. Deploying Treasury...");
  const treasury = await viem.deployContract("Treasury", [], {
    client: { wallet: deployer },
  });
  console.log(`✅ Treasury deployed to: ${treasury.address}`);

  // 2. Deploy ScheduledTransactions with Treasury address
  console.log("\n📦 2. Deploying ScheduledTransactions...");
  const scheduledTransactions = await viem.deployContract("ScheduledTransactions", [treasury.address], {
    client: { wallet: deployer },
  });
  console.log(`✅ ScheduledTransactions deployed to: ${scheduledTransactions.address}`);

  // 3. Deploy GasPool
  console.log("\n📦 3. Deploying GasPool...");
  const gasPool = await viem.deployContract("GasPool", [], {
    client: { wallet: deployer },
  });
  console.log(`✅ GasPool deployed to: ${gasPool.address}`);

  // 4. Deploy LiquidityProvider
  console.log("\n📦 4. Deploying LiquidityProvider...");
  const liquidityProvider = await viem.deployContract("LiquidityProvider", [], {
    client: { wallet: deployer },
  });
  console.log(`✅ LiquidityProvider deployed to: ${liquidityProvider.address}`);

  // 5. Initial setup - Transfer some ETH to Treasury for testing
  console.log("\n⚙️  5. Initial setup...");
  const initialTreasuryFunding = ethers.parseEther("1.0"); // 1 ETH for testing
  
  try {
    const fundTx = await deployer.sendTransaction({
      to: treasuryAddress,
      value: initialTreasuryFunding
    });
    await fundTx.wait();
    console.log(`💰 Funded Treasury with ${ethers.formatEther(initialTreasuryFunding)} ETH`);
  } catch (error) {
    console.log(`⚠️  Warning: Could not fund Treasury - ${error}`);
  }

  // 6. Verify deployment
  console.log("\n🔍 6. Verifying deployments...");
  
  // Check Treasury
  const treasuryBalance = await deployer.provider.getBalance(treasuryAddress);
  console.log(`🏦 Treasury balance: ${ethers.formatEther(treasuryBalance)} ETH`);
  
  // Check ScheduledTransactions configuration
  const platformFee = await scheduledTransactions.PLATFORM_FEE_PERCENT();
  const configuredTreasury = await scheduledTransactions.treasuryAddress();
  console.log(`📊 ScheduledTransactions platform fee: ${platformFee}%`);
  console.log(`🔗 ScheduledTransactions treasury: ${configuredTreasury}`);
  
  // Check GasPool
  const poolStats = await gasPool.getPoolStats();
  console.log(`💧 GasPool initial stats: Balance=${ethers.formatEther(poolStats[0])}, Deposits=${ethers.formatEther(poolStats[1])}, Usage=${ethers.formatEther(poolStats[2])}`);
  
  // Check LiquidityProvider
  const lpStats = await liquidityProvider.getPoolStats();
  console.log(`🏊 LiquidityProvider initial stats: Balance=${ethers.formatEther(lpStats[0])}, Shares=${ethers.formatEther(lpStats[1])}, SharePrice=${ethers.formatEther(lpStats[4])}`);

  // 7. Create addresses JSON file for frontend
  console.log("\n📄 7. Creating addresses.json...");
  const addresses = {
    chainId: network.config.chainId || 31337,
    networkName: network.name,
    deploymentDate: new Date().toISOString(),
    contracts: {
      Treasury: treasuryAddress,
      ScheduledTransactions: scheduledTxAddress,
      GasPool: gasPoolAddress,
      LiquidityProvider: lpAddress
    },
    deployer: deployer.address,
    initialFunding: {
      treasury: ethers.formatEther(initialTreasuryFunding)
    }
  };

  const fs = require('fs');
  const addressesPath = `./deployments/${network.name}-mvp-addresses.json`;
  
  // Create deployments directory if it doesn't exist
  if (!fs.existsSync('./deployments')) {
    fs.mkdirSync('./deployments', { recursive: true });
  }
  
  fs.writeFileSync(addressesPath, JSON.stringify(addresses, null, 2));
  console.log(`✅ Addresses saved to: ${addressesPath}`);

  // 8. Summary
  console.log("\n🎉 MVP Deployment Complete!");
  console.log("=" .repeat(60));
  console.log("📋 Contract Addresses:");
  console.log(`🏦 Treasury:              ${treasuryAddress}`);
  console.log(`⏰ ScheduledTransactions:  ${scheduledTxAddress}`);
  console.log(`💧 GasPool:               ${gasPoolAddress}`);
  console.log(`🏊 LiquidityProvider:     ${lpAddress}`);
  console.log("=" .repeat(60));
  
  console.log("\n✨ Features Deployed:");
  console.log("✅ Scheduled Transactions (one-time, daily, weekly, auto-disperse)");
  console.log("✅ Platform Fee (5%) collection to Treasury");
  console.log("✅ Gas Pool (deposit/withdraw native tokens)");
  console.log("✅ Liquidity Provider (LP shares with proportional rewards)");
  console.log("✅ Treasury system for immediate gas distribution");
  
  console.log("\n🔗 Next Steps:");
  console.log("1. Copy contract addresses to frontend configuration");
  console.log("2. Update environment variables in backend");
  console.log("3. Test scheduling transactions through frontend");
  console.log("4. Test gas pool deposits and withdrawals");
  console.log("5. Test liquidity provider functionality");
  console.log("6. Verify calendar view displays scheduled transactions");
  console.log("7. Test voice commands integration");
  
  console.log(`\n🌐 Frontend URL: http://localhost:5173`);
  console.log(`📊 View transactions on block explorer for network: ${network.name}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });