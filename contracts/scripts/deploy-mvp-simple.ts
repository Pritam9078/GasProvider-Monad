import hardhat, { network } from "hardhat";

/**
 * Deploy Gas Provider MVP Features
 * 
 * This script deploys the new MVP contracts:
 * 1. Treasury (existing, but may need deployment)
 * 2. ScheduledTransactions (new MVP feature)
 * 3. GasPool (new MVP feature)  
 * 4. LiquidityProvider (new MVP feature)
 * 
 * Usage:
 *   npx hardhat run scripts/deploy-mvp-features.ts --network localhost
 *   npx hardhat run scripts/deploy-mvp-features.ts --network monad_testnet
 */

async function main() {
  const { viem } = await network.connect();
  const publicClient = await viem.getPublicClient();
  const [deployer] = await viem.getWalletClients();
  
  const chainId = await publicClient.getChainId();
  console.log("\n" + "=".repeat(70));
  console.log("🚀 DEPLOYING GAS PROVIDER MVP FEATURES");
  console.log("=".repeat(70));
  console.log(`Chain ID: ${chainId}`);
  console.log(`Deployer: ${deployer.account.address}`);
  
  const deployerBal = await publicClient.getBalance({ address: deployer.account.address });
  console.log(`Balance: ${(Number(deployerBal) / 1e18).toFixed(4)} ETH`);
  
  if (Number(deployerBal) === 0) {
    throw new Error("Deployer has no funds. Please add ETH to deploy contracts.");
  }

  // Step 1: Deploy Treasury
  console.log("\n📦 1. Deploying Treasury...");
  const treasury = await viem.deployContract("Treasury", [], {
    client: { wallet: deployer },
  });
  console.log(`✅ Treasury: ${treasury.address}`);

  // Step 2: Deploy ScheduledTransactions (requires Treasury address)
  console.log("\n📦 2. Deploying ScheduledTransactions...");
  const scheduledTransactions = await viem.deployContract("ScheduledTransactions", [treasury.address], {
    client: { wallet: deployer },
  });
  console.log(`✅ ScheduledTransactions: ${scheduledTransactions.address}`);

  // Step 3: Deploy GasPool
  console.log("\n📦 3. Deploying GasPool...");
  const gasPool = await viem.deployContract("GasPool", [], {
    client: { wallet: deployer },
  });
  console.log(`✅ GasPool: ${gasPool.address}`);

  // Step 4: Deploy LiquidityProvider  
  console.log("\n📦 4. Deploying LiquidityProvider...");
  const liquidityProvider = await viem.deployContract("LiquidityProvider", [], {
    client: { wallet: deployer },
  });
  console.log(`✅ LiquidityProvider: ${liquidityProvider.address}`);

  // Step 5: Fund Treasury with some initial ETH for testing
  console.log("\n💰 5. Funding Treasury with test ETH...");
  const initialFunding = BigInt(1e18); // 1 ETH
  
  try {
    const fundTx = await deployer.sendTransaction({
      to: treasury.address,
      value: initialFunding,
    });
    console.log(`✅ Funded Treasury: ${fundTx}`);
  } catch (error) {
    console.log(`⚠️  Warning: Could not fund Treasury - ${error}`);
  }

  // Step 6: Create deployment addresses file
  console.log("\n📄 6. Creating deployment addresses file...");
  
  const addresses = {
    chainId: Number(chainId),
    deploymentDate: new Date().toISOString(),
    deployer: deployer.account.address,
    contracts: {
      Treasury: treasury.address,
      ScheduledTransactions: scheduledTransactions.address,
      GasPool: gasPool.address,
      LiquidityProvider: liquidityProvider.address
    }
  };

  const fs = await import('fs');
  const deploymentDir = './deployments';
  
  // Ensure deployments directory exists
  if (!fs.existsSync(deploymentDir)) {
    fs.mkdirSync(deploymentDir, { recursive: true });
  }
  
  const addressFile = `${deploymentDir}/mvp-addresses-${chainId}.json`;
  fs.writeFileSync(addressFile, JSON.stringify(addresses, null, 2));
  console.log(`✅ Addresses saved: ${addressFile}`);

  // Step 7: Summary
  console.log("\n🎉 MVP DEPLOYMENT COMPLETE!");
  console.log("=".repeat(70));
  console.log("📋 Contract Addresses:");
  console.log(`🏦 Treasury:              ${treasury.address}`);
  console.log(`⏰ ScheduledTransactions:  ${scheduledTransactions.address}`);
  console.log(`💧 GasPool:               ${gasPool.address}`);
  console.log(`🏊 LiquidityProvider:     ${liquidityProvider.address}`);
  console.log("=".repeat(70));
  
  console.log("\n✨ MVP Features Deployed:");
  console.log("✅ Scheduled Transactions (one-time, recurring, auto-disperse)");
  console.log("✅ Platform Fee (5%) to Treasury system");
  console.log("✅ Gas Pool (deposit/withdraw native tokens)");
  console.log("✅ Liquidity Provider (LP shares with rewards)");
  
  console.log("\n🔗 Next Steps:");
  console.log("1. Copy addresses to frontend config/constants.ts");
  console.log("2. Test scheduling transactions through calendar UI");
  console.log("3. Test gas pool deposits and withdrawals");  
  console.log("4. Test liquidity provider functionality");
  console.log("5. Test voice commands with real wallets");
  console.log("6. Deploy to other networks as needed");
  
  console.log(`\n🌐 Frontend: http://localhost:5173`);
  console.log(`📊 Chain ID: ${chainId}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });