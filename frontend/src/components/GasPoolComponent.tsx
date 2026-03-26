import React, { useState, useEffect } from 'react';
import { useAccount, useBalance, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther, formatEther } from 'viem';
import { Droplets, Plus, Minus, TrendingUp, Users, DollarSign } from 'lucide-react';

interface GasPoolProps {
  contractAddress?: string;
  onDepositSuccess?: (txHash: string) => void;
  onWithdrawSuccess?: (txHash: string) => void;
}

const GasPoolComponent: React.FC<GasPoolProps> = ({
  contractAddress = '0x0000000000000000000000000000000000000000', // Placeholder
  onDepositSuccess,
  onWithdrawSuccess
}) => {
  const { address, isConnected } = useAccount();
  const { data: ethBalance } = useBalance({ address });
  
  // State for pool interactions
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [isDepositing, setIsDepositing] = useState(false);
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  // Mock pool data for demonstration
  const [poolData, setPoolData] = useState({
    userBalance: '0.0',
    userDeposits: '0.0',
    totalPoolBalance: '12.5',
    totalDeposits: '45.8',
    totalUsage: '33.3',
    userCount: 156,
    poolUtilization: 72.7
  });

  // Contract interaction hooks
  const { writeContract, data: hash, error, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  // Handle deposit to gas pool
  const handleDeposit = async () => {
    if (!depositAmount || parseFloat(depositAmount) <= 0) return;
    
    setIsDepositing(true);
    try {
      // For MVP, we'll simulate the transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update mock data
      const depositValue = parseFloat(depositAmount);
      setPoolData(prev => ({
        ...prev,
        userBalance: (parseFloat(prev.userBalance) + depositValue).toFixed(3),
        userDeposits: (parseFloat(prev.userDeposits) + depositValue).toFixed(3),
        totalPoolBalance: (parseFloat(prev.totalPoolBalance) + depositValue).toFixed(3),
        totalDeposits: (parseFloat(prev.totalDeposits) + depositValue).toFixed(3)
      }));

      setDepositAmount('');
      onDepositSuccess?.('0x' + Math.random().toString(16).substr(2, 64));
    } catch (error) {
      console.error('Deposit failed:', error);
    } finally {
      setIsDepositing(false);
    }
  };

  // Handle withdraw from gas pool
  const handleWithdraw = async () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) return;
    if (parseFloat(withdrawAmount) > parseFloat(poolData.userBalance)) return;
    
    setIsWithdrawing(true);
    try {
      // For MVP, we'll simulate the transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update mock data
      const withdrawValue = parseFloat(withdrawAmount);
      setPoolData(prev => ({
        ...prev,
        userBalance: (parseFloat(prev.userBalance) - withdrawValue).toFixed(3),
        totalPoolBalance: (parseFloat(prev.totalPoolBalance) - withdrawValue).toFixed(3)
      }));

      setWithdrawAmount('');
      onWithdrawSuccess?.('0x' + Math.random().toString(16).substr(2, 64));
    } catch (error) {
      console.error('Withdraw failed:', error);
    } finally {
      setIsWithdrawing(false);
    }
  };

  // Load user data (simulated for MVP)
  useEffect(() => {
    if (isConnected && address) {
      // In a real implementation, fetch user's pool balance from contract
      console.log('Loading gas pool data for:', address);
    }
  }, [isConnected, address]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-100 p-3 rounded-full">
            <Droplets className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Gas Pool</h2>
            <p className="text-gray-600">Shared liquidity for multi-chain gas distribution</p>
          </div>
        </div>
      </div>

      {/* Pool Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-blue-700">Total Pool</div>
              <div className="text-2xl font-bold text-blue-900">{poolData.totalPoolBalance} ETH</div>
            </div>
            <Droplets className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-green-700">Total Deposits</div>
              <div className="text-2xl font-bold text-green-900">{poolData.totalDeposits} ETH</div>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-purple-700">Total Usage</div>
              <div className="text-2xl font-bold text-purple-900">{poolData.totalUsage} ETH</div>
            </div>
            <DollarSign className="h-8 w-8 text-purple-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-orange-700">Pool Users</div>
              <div className="text-2xl font-bold text-orange-900">{poolData.userCount}</div>
            </div>
            <Users className="h-8 w-8 text-orange-600" />
          </div>
        </div>
      </div>

      {/* User Balance Section */}
      {isConnected ? (
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Gas Pool Balance</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="text-sm text-gray-600">Available Balance</div>
              <div className="text-2xl font-bold text-gray-900">{poolData.userBalance} ETH</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600">Total Deposited</div>
              <div className="text-xl font-semibold text-gray-700">{poolData.userDeposits} ETH</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600">Wallet Balance</div>
              <div className="text-xl font-semibold text-gray-700">
                {ethBalance ? parseFloat(formatEther(ethBalance.value)).toFixed(4) : '0.0000'} ETH
              </div>
            </div>
          </div>

          {/* Deposit & Withdraw Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Deposit Section */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 flex items-center">
                <Plus className="h-4 w-4 mr-2 text-green-600" />
                Deposit Gas
              </h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount to Deposit (ETH)
                  </label>
                  <input
                    type="number"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    placeholder="0.0"
                    step="0.001"
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex space-x-2">
                  {['0.01', '0.1', '0.5', '1.0'].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setDepositAmount(amount)}
                      className="flex-1 px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded text-gray-700 transition-colors"
                    >
                      {amount}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleDeposit}
                  disabled={!depositAmount || parseFloat(depositAmount) <= 0 || isDepositing}
                  className={`
                    w-full py-2 rounded-lg font-medium transition-colors
                    ${!depositAmount || parseFloat(depositAmount) <= 0 || isDepositing
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-700 text-white'
                    }
                  `}
                >
                  {isDepositing ? 'Depositing...' : 'Deposit to Pool'}
                </button>
              </div>
            </div>

            {/* Withdraw Section */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 flex items-center">
                <Minus className="h-4 w-4 mr-2 text-red-600" />
                Withdraw Gas
              </h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount to Withdraw (ETH)
                  </label>
                  <input
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="0.0"
                    step="0.001"
                    min="0"
                    max={poolData.userBalance}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div className="flex space-x-2">
                  {['25%', '50%', '75%', '100%'].map((percentage) => (
                    <button
                      key={percentage}
                      onClick={() => {
                        const percent = parseFloat(percentage) / 100;
                        const amount = (parseFloat(poolData.userBalance) * percent).toFixed(3);
                        setWithdrawAmount(amount);
                      }}
                      className="flex-1 px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded text-gray-700 transition-colors"
                    >
                      {percentage}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleWithdraw}
                  disabled={
                    !withdrawAmount || 
                    parseFloat(withdrawAmount) <= 0 || 
                    parseFloat(withdrawAmount) > parseFloat(poolData.userBalance) ||
                    isWithdrawing
                  }
                  className={`
                    w-full py-2 rounded-lg font-medium transition-colors
                    ${!withdrawAmount || 
                      parseFloat(withdrawAmount) <= 0 || 
                      parseFloat(withdrawAmount) > parseFloat(poolData.userBalance) ||
                      isWithdrawing
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-red-600 hover:bg-red-700 text-white'
                    }
                  `}
                >
                  {isWithdrawing ? 'Withdrawing...' : 'Withdraw from Pool'}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <div className="text-gray-400 text-4xl mb-4">🔒</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Connect Your Wallet</h3>
          <p className="text-gray-600">Connect your wallet to deposit gas and participate in the pool</p>
        </div>
      )}

      {/* Pool Information */}
      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">How Gas Pool Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="font-medium text-blue-900 mb-2">🏊‍♂️ Deposit Gas</div>
            <p>Deposit native tokens to build up your gas balance for multi-chain transactions.</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="font-medium text-green-900 mb-2">⚡ Auto Usage</div>
            <p>Your gas is automatically used for cross-chain transactions when needed.</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="font-medium text-purple-900 mb-2">💰 Withdraw Anytime</div>
            <p>Withdraw your unused gas balance back to your wallet at any time.</p>
          </div>
        </div>
        
        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-start">
            <div className="text-yellow-600 mr-2">⚠️</div>
            <div className="text-sm text-yellow-800">
              <strong>MVP Notice:</strong> This is a simplified gas pool implementation. 
              No risk modeling or complex liquidity mechanics are included in this version.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GasPoolComponent;