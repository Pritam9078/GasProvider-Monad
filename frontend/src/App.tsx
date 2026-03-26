import React, { useEffect, useState } from "react";
import { GasFountainProvider, useGasFountain, ThemeProvider } from "./context";
import { CONTRACT_ADDRESSES, DEFAULT_CHAIN_ID, getContractAddress } from "./config/constants";
import Layout from "./components/Layout";
import Header from "./components/Header";
import ActivityLog from "./components/ActivityLog";
import Step1Destinations from "./components/Step1Destinations";
import Step2Execution from "./components/Step2Execution";
import Step3Review from "./components/Step3Review";
import SchedulesList from "./components/SchedulesList";
import CalendarView from "./components/CalendarView";
import ScheduledTransactionsCalendar from "./components/ScheduledTransactionsCalendar";
import VoiceCommandAgent from "./components/VoiceCommandAgent";
import GasPoolComponent from "./components/GasPoolComponent";
import LiquidityProviderComponent from "./components/LiquidityProviderComponent";
import ReferralProgram from "./components/ReferralProgram";
import Gamification from "./components/Gamification";
import VoiceCommands from "./components/VoiceCommands";
import ReferralBanner from "./components/ReferralBanner";
import GasPools from "./components/GasPools";
import LiquidityProvider from "./components/LiquidityProvider";
import NexusProvider, { useNexus } from "./components/nexus/NexusProvider";
import { useAccount } from "wagmi";
import { EthereumProvider } from "@avail-project/nexus-core";
import { WalletProvider } from "./providers/WalletProvider";
import { WagmiProvider } from "wagmi";
import { wagmiConfig } from "./config/wagmiConfig";
import { AlertCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
const MainContent: React.FC = () => {
  const { handleInit, fetchUnifiedBalance } = useNexus();
  const { currentStep } = useGasFountain();
  const { connector, address } = useAccount();
  const [activeTab, setActiveTab] = useState<"activity" | "schedules" | "calendar" | "scheduler" | "referrals" | "gamification" | "voice" | "voiceAgent" | "pools" | "gasPool" | "liquidity" | "lpProvider">("activity");

  useEffect(() => {
    const init = async () => {
      if (!connector || !address) return;
      try {
        const provider = (await connector.getProvider()) as EthereumProvider;
        if (provider) {
          await handleInit(provider);
          await fetchUnifiedBalance();
        }
      } catch (error) {
        console.error("Failed to initialize Nexus:", error);
      }
    };
    init();
  }, [connector, address]); // Only depend on connector and address, not the functions

  return (
    <div className="space-y-8">
      {/* Referral Banner - Shows when user visits with ?ref=CODE */}
      <ReferralBanner />
      
      <div className="min-h-[400px]">
        {currentStep === 1 && <Step1Destinations />}
        {currentStep === 2 && <Step3Review />}
        {currentStep === 3 && <Step2Execution />}
      </div>

      {/* Tabs for Activity, Schedules, and Calendar */}
      <div className="space-y-4">
        <div className="flex gap-2 border-b border-theme overflow-x-auto">
          <button
            onClick={() => setActiveTab("activity")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "activity"
                ? "text-primary border-primary"
                : "text-secondary border-transparent hover:text-theme"
            }`}
          >
            Activity
          </button>
          <button
            onClick={() => setActiveTab("schedules")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "schedules"
                ? "text-primary border-primary"
                : "text-secondary border-transparent hover:text-theme"
            }`}
          >
            Schedules
          </button>
          <button
            onClick={() => setActiveTab("calendar")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "calendar"
                ? "text-primary border-primary"
                : "text-secondary border-transparent hover:text-theme"
            }`}
          >
            Calendar
          </button>
          <button
            onClick={() => setActiveTab("referrals")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "referrals"
                ? "text-primary border-primary"
                : "text-secondary border-transparent hover:text-theme"
            }`}
          >
            Referrals
          </button>
          <button
            onClick={() => setActiveTab("gamification")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "gamification"
                ? "text-primary border-primary"
                : "text-secondary border-transparent hover:text-theme"
            }`}
          >
            Achievements
          </button>
          <button
            onClick={() => setActiveTab("voice")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "voice"
                ? "text-primary border-primary"
                : "text-secondary border-transparent hover:text-theme"
            }`}
          >
            Voice
          </button>
          <button
            onClick={() => setActiveTab("pools")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "pools"
                ? "text-primary border-primary"
                : "text-secondary border-transparent hover:text-theme"
            }`}
          >
            Pools
          </button>
          <button
            onClick={() => setActiveTab("liquidity")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "liquidity"
                ? "text-primary border-primary"
                : "text-secondary border-transparent hover:text-theme"
            }`}
          >
            Earn
          </button>
          <button
            onClick={() => setActiveTab("scheduler")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "scheduler"
                ? "text-primary border-primary"
                : "text-secondary border-transparent hover:text-theme"
            }`}
          >
            Scheduler
          </button>
          <button
            onClick={() => setActiveTab("voiceAgent")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "voiceAgent"
                ? "text-primary border-primary"
                : "text-secondary border-transparent hover:text-theme"
            }`}
          >
            Voice AI
          </button>
          <button
            onClick={() => setActiveTab("gasPool")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "gasPool"
                ? "text-primary border-primary"
                : "text-secondary border-transparent hover:text-theme"
            }`}
          >
            Gas Pool
          </button>
          <button
            onClick={() => setActiveTab("lpProvider")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "lpProvider"
                ? "text-primary border-primary"
                : "text-secondary border-transparent hover:text-theme"
            }`}
          >
            LP Rewards
          </button>
        </div>

        {activeTab === "activity" && <ActivityLog />}
        {activeTab === "schedules" && <SchedulesList />}
        {activeTab === "calendar" && <CalendarView />}
        {activeTab === "scheduler" && <ScheduledTransactionsCalendar />}
        {activeTab === "referrals" && <ReferralProgram />}
        {activeTab === "gamification" && <Gamification />}
        {activeTab === "voice" && <VoiceCommands />}
        {activeTab === "voiceAgent" && <VoiceCommandAgent />}
        {activeTab === "pools" && <GasPools />}
        {activeTab === "gasPool" && <GasPoolComponent />}
        {activeTab === "liquidity" && <LiquidityProvider />}
        {activeTab === "lpProvider" && <LiquidityProviderComponent />}
      </div>
    </div>
  );
};

const VercelAlert: React.FC = () => {
  const [showAlert, setShowAlert] = useState(true); // Always show by default

  useEffect(() => {
    // Check if dismissed in this session (sessionStorage, not localStorage)
    // This allows the alert to show again on page refresh
    const dismissedThisSession = typeof window !== "undefined" && 
      sessionStorage.getItem("vercel-alert-dismissed-session") === "true";
    
    // Show alert unless dismissed in this session
    // The alert will show on every page refresh unless dismissed
    if (dismissedThisSession) {
      setShowAlert(false);
    } else {
      setShowAlert(true);
    }
  }, []);

  const handleDismiss = () => {
    setShowAlert(false);
    // Use sessionStorage instead of localStorage so it shows again on page refresh
    if (typeof window !== "undefined") {
      sessionStorage.setItem("vercel-alert-dismissed-session", "true");
    }
  };

  return (
    <AnimatePresence mode="wait">
      {showAlert && (
        <motion.div
          key="vercel-alert"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="w-full mb-6"
        >
          <div className="glass-card rounded-2xl p-5 border border-orange-500/30 bg-gradient-to-r from-orange-500/10 via-red-500/10 to-orange-500/10 backdrop-blur-sm shadow-lg shadow-orange-500/10">
            <div className="flex items-start gap-4">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="p-3 bg-orange-500/20 rounded-xl border border-orange-500/30 shrink-0"
              >
                <AlertCircle className="w-6 h-6 text-orange-400" />
              </motion.div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-theme text-lg">
                    ⚠️ Limited Functionality on Live Version
                  </h3>
                </div>
                <p className="text-secondary text-sm leading-relaxed">
                  <strong>Live Version:</strong> <a href="https://gas-provider.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:text-orange-300 underline">https://gas-provider.vercel.app/</a>
                  <br /><br />
                  The version you're seeing is 100% fully working on localhost as it requires Backend Docker Containers running. Due to Vercel deployment limitations (No Docker Support, No Long-Running processes), you can't test application fully via link.
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleDismiss}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-secondary hover:text-theme transition-all shrink-0"
                aria-label="Dismiss alert"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <WalletProvider>
      <WagmiProvider config={wagmiConfig}>
          <NexusProvider>
        <GasFountainProvider>
            <Layout>
              <Header />
              <VercelAlert />
              <MainContent />
            </Layout>
            </GasFountainProvider>
          </NexusProvider>
      </WagmiProvider>
      </WalletProvider>
    </ThemeProvider>
  );
};

export default App;
