import React, { useState, useEffect } from 'react';
import { useAccount, useBalance } from 'wagmi';
import { formatEther } from 'viem';
import { TrendingUp, Coins, ArrowUpDown, PieChart, Info } from 'lucide-react';

interface LiquidityProviderProps {
  contractAddress?: string;
  onDepositSuccess?: (txHash: string) => void;
  onWithdrawSuccess?: (txHash: string) => void;
}

const LiquidityProviderComponent: React.FC<LiquidityProviderProps> = ({
  contractAddress = '0x0000000000000000000000000000000000000000', // Placeholder
  onDepositSuccess,
  onWithdrawSuccess
}) => {
  const { address, isConnected } = useAccount();
  const { data: ethBalance } = useBalance({ address });
  
  // State for LP interactions
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawShares, setWithdrawShares] = useState('');
  const [isDepositing, setIsDepositing] = useState(false);
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  // Mock LP data for demonstration
  const [lpData, setLpData] = useState({
    userLpShares: '0.0',
    userNativeValue: '0.0',
    totalPoolBalance: '25.7',
    totalLpShares: '1250.5',
    sharePrice: '1.0205', // Price per share in ETH
    totalDeposits: '89.2',
    totalWithdrawals: '63.5',
    yourPoolShare: '0.0', // Percentage
    estimatedApy: '8.5'
  });

  // Calculate values
  const calculateDepositShares = (amount: string): string => {
    if (!amount || parseFloat(amount) <= 0) return '0';
    
    const amountNum = parseFloat(amount);
    const sharePrice = parseFloat(lpData.sharePrice);
    
    if (parseFloat(lpData.totalLpShares) === 0) {
      // First deposit: 1:1 ratio
      return amountNum.toFixed(6);
    }
    
    // Subsequent deposits: based on current share price
    return (amountNum / sharePrice).toFixed(6);
  };

  const calculateWithdrawValue = (shares: string): string => {
    if (!shares || parseFloat(shares) <= 0) return '0';
    
    const sharesNum = parseFloat(shares);
    const sharePrice = parseFloat(lpData.sharePrice);
    
    return (sharesNum * sharePrice).toFixed(6);
  };

  // Handle liquidity deposit
  const handleDeposit = async () => {
    if (!depositAmount || parseFloat(depositAmount) <= 0) return;
    
    setIsDepositing(true);
    try {
      // For MVP, simulate transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const depositValue = parseFloat(depositAmount);
      const newShares = parseFloat(calculateDepositShares(depositAmount));
      
      // Update mock data
      setLpData(prev => {
        const newUserShares = parseFloat(prev.userLpShares) + newShares;
        const newTotalShares = parseFloat(prev.totalLpShares) + newShares;
        const newTotalBalance = parseFloat(prev.totalPoolBalance) + depositValue;
        const newUserValue = newUserShares * parseFloat(prev.sharePrice);
        const poolShare = newTotalShares > 0 ? ((newUserShares / newTotalShares) * 100).toFixed(2) : '0';
        
        return {
          ...prev,
          userLpShares: newUserShares.toFixed(6),
          userNativeValue: newUserValue.toFixed(6),
          totalPoolBalance: newTotalBalance.toFixed(3),
          totalLpShares: newTotalShares.toFixed(6),
          totalDeposits: (parseFloat(prev.totalDeposits) + depositValue).toFixed(3),
          yourPoolShare: poolShare
        };
      });

      setDepositAmount('');
      onDepositSuccess?.('0x' + Math.random().toString(16).substr(2, 64));
    } catch (error) {
      console.error('Deposit failed:', error);
    } finally {
      setIsDepositing(false);
    }
  };

  // Handle liquidity withdrawal
  const handleWithdraw = async () => {
    if (!withdrawShares || parseFloat(withdrawShares) <= 0) return;
    if (parseFloat(withdrawShares) > parseFloat(lpData.userLpShares)) return;
    
    setIsWithdrawing(true);
    try {
      // For MVP, simulate transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const sharesToBurn = parseFloat(withdrawShares);
      const withdrawValue = parseFloat(calculateWithdrawValue(withdrawShares));
      
      // Update mock data
      setLpData(prev => {
        const newUserShares = parseFloat(prev.userLpShares) - sharesToBurn;
        const newTotalShares = parseFloat(prev.totalLpShares) - sharesToBurn;
        const newTotalBalance = parseFloat(prev.totalPoolBalance) - withdrawValue;
        const newUserValue = newUserShares * parseFloat(prev.sharePrice);
        const poolShare = newTotalShares > 0 ? ((newUserShares / newTotalShares) * 100).toFixed(2) : '0';
        
        return {
          ...prev,
          userLpShares: newUserShares.toFixed(6),
          userNativeValue: newUserValue.toFixed(6),
          totalPoolBalance: Math.max(0, newTotalBalance).toFixed(3),
          totalLpShares: newTotalShares.toFixed(6),
          totalWithdrawals: (parseFloat(prev.totalWithdrawals) + withdrawValue).toFixed(3),
          yourPoolShare: poolShare
        };
      });

      setWithdrawShares('');
      onWithdrawSuccess?.('0x' + Math.random().toString(16).substr(2, 64));
    } catch (error) {
      console.error('Withdraw failed:', error);
    } finally {
      setIsWithdrawing(false);
    }
  };

  // Load user LP data (simulated for MVP)
  useEffect(() => {
    if (isConnected && address) {
      console.log('Loading LP data for:', address);
    }
  }, [isConnected, address]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="bg-purple-100 p-3 rounded-full">
            <Coins className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Liquidity Provider</h2>
            <p className="text-gray-600">Provide liquidity and earn rewards from gas fees</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Estimated APY</div>
          <div className="text-2xl font-bold text-green-600">{lpData.estimatedApy}%</div>
        </div>
      </div>

      {/* Pool Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-blue-700">Total Pool Value</div>
              <div className="text-2xl font-bold text-blue-900">{lpData.totalPoolBalance} ETH</div>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-green-700">Share Price</div>
              <div className="text-2xl font-bold text-green-900">{lpData.sharePrice} ETH</div>
            </div>
            <PieChart className="h-8 w-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-purple-700">Total LP Shares</div>
              <div className="text-2xl font-bold text-purple-900">{lpData.totalLpShares}</div>
            </div>
            <Coins className="h-8 w-8 text-purple-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-orange-700">Your Pool Share</div>
              <div className="text-2xl font-bold text-orange-900">{lpData.yourPoolShare}%</div>
            </div>
            <ArrowUpDown className="h-8 w-8 text-orange-600" />
          </div>
        </div>
      </div>

      {/* User LP Position */}
      {isConnected ? (
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6 mb-6 border border-purple-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Liquidity Position</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="text-sm text-gray-600">LP Shares Owned</div>
              <div className="text-xl font-bold text-purple-900">{lpData.userLpShares}</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600">Current Value</div>
              <div className="text-xl font-bold text-purple-900">{lpData.userNativeValue} ETH</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600">Pool Ownership</div>
              <div className="text-xl font-bold text-purple-900">{lpData.yourPoolShare}%</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600">Wallet Balance</div>
              <div className="text-xl font-bold text-purple-900">
                {ethBalance ? parseFloat(formatEther(ethBalance.value)).toFixed(4) : '0.0000'} ETH
              </div>
            </div>
          </div>

          {/* Deposit & Withdraw Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Deposit Liquidity */}
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                <TrendingUp className="h-4 w-4 mr-2 text-green-600" />
                Add Liquidity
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  {depositAmount && (
                    <div className="mt-2 text-sm text-gray-600">
                      You will receive: <strong>{calculateDepositShares(depositAmount)} LP shares</strong>
                    </div>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  {['0.1', '0.5', '1.0', '2.0'].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setDepositAmount(amount)}
                      className="flex-1 px-3 py-1 text-xs bg-purple-100 hover:bg-purple-200 rounded text-purple-700 transition-colors"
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
                      : 'bg-purple-600 hover:bg-purple-700 text-white'
                    }
                  `}
                >
                  {isDepositing ? 'Adding Liquidity...' : 'Add Liquidity'}
                </button>
              </div>
            </div>

            {/* Withdraw Liquidity */}
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                <ArrowUpDown className="h-4 w-4 mr-2 text-red-600" />
                Remove Liquidity
              </h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    LP Shares to Withdraw
                  </label>
                  <input
                    type="number"
                    value={withdrawShares}
                    onChange={(e) => setWithdrawShares(e.target.value)}
                    placeholder="0.0"
                    step="0.000001"
                    min="0"
                    max={lpData.userLpShares}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  {withdrawShares && (
                    <div className="mt-2 text-sm text-gray-600">
                      You will receive: <strong>{calculateWithdrawValue(withdrawShares)} ETH</strong>
                    </div>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  {['25%', '50%', '75%', '100%'].map((percentage) => (
                    <button
                      key={percentage}
                      onClick={() => {
                        const percent = parseFloat(percentage) / 100;
                        const shares = (parseFloat(lpData.userLpShares) * percent).toFixed(6);
                        setWithdrawShares(shares);
                      }}
                      className="flex-1 px-3 py-1 text-xs bg-red-100 hover:bg-red-200 rounded text-red-700 transition-colors"
                    >
                      {percentage}
                    </button>
                  ))}
                </div>
                
                <button
                  onClick={handleWithdraw}
                  disabled={
                    !withdrawShares || 
                    parseFloat(withdrawShares) <= 0 || 
                    parseFloat(withdrawShares) > parseFloat(lpData.userLpShares) ||
                    isWithdrawing
                  }
                  className={`
                    w-full py-2 rounded-lg font-medium transition-colors
                    ${!withdrawShares || 
                      parseFloat(withdrawShares) <= 0 || 
                      parseFloat(withdrawShares) > parseFloat(lpData.userLpShares) ||
                      isWithdrawing
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-red-600 hover:bg-red-700 text-white'
                    }
                  `}
                >
                  {isWithdrawing ? 'Removing Liquidity...' : 'Remove Liquidity'}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-gray-50 rounded-lg p-8 text-center mb-6">
          <div className="text-gray-400 text-4xl mb-4">🔒</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Connect Your Wallet</h3>
          <p className="text-gray-600">Connect your wallet to provide liquidity and earn rewards</p>
        </div>
      )}

      {/* Pool Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-3">Pool Activity</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Deposits:</span>
              <span className="font-medium">{lpData.totalDeposits} ETH</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Withdrawals:</span>
              <span className="font-medium">{lpData.totalWithdrawals} ETH</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Net Flow:</span>
              <span className="font-medium text-green-600">
                +{(parseFloat(lpData.totalDeposits) - parseFloat(lpData.totalWithdrawals)).toFixed(2)} ETH
              </span>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-3">Rewards Info</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Current APY:</span>
              <span className="font-medium text-green-600">{lpData.estimatedApy}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Reward Source:</span>
              <span className="font-medium">Platform Fees</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Distribution:</span>
              <span className="font-medium">Proportional</span>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="border-t pt-6">
        <div className="flex items-center mb-4">
          <Info className="h-5 w-5 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">How Liquidity Providing Works</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="font-medium text-blue-900 mb-2">💰 Deposit Native Tokens</div>
            <p>Provide ETH to the liquidity pool and receive LP shares representing your ownership.</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="font-medium text-green-900 mb-2">📈 Earn from Fees</div>
            <p>Earn a proportional share of platform fees (5%) generated from gas transactions.</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="font-medium text-purple-900 mb-2">🔄 Withdraw Anytime</div>
            <p>Burn your LP shares to withdraw your proportional amount of pool assets.</p>
          </div>
        </div>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start">
            <div className="text-yellow-600 mr-2">⚠️</div>
            <div className="text-sm text-yellow-800">
              <strong>MVP Implementation:</strong> This is a simplified liquidity provider system. 
              No AMM math, impermanent loss protection, or complex yield farming mechanics are included. 
              It's a basic deposit/withdraw system with proportional share distribution.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiquidityProviderComponent;