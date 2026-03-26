// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title LiquidityProvider
 * @notice Simplified liquidity provider contract for gas tokens
 * @dev Users deposit native tokens and receive LP shares, can withdraw proportional amounts
 */
contract LiquidityProvider is ERC20, Ownable, ReentrancyGuard {
    
    // Pool state
    uint256 public totalNativeDeposits;
    uint256 public totalWithdrawals;
    
    // LP share tracking
    mapping(address => uint256) public lpShares;
    uint256 public totalLpShares;
    
    // Events
    event LiquidityDeposited(
        address indexed provider,
        uint256 nativeAmount,
        uint256 lpShares,
        uint256 totalShares
    );
    
    event LiquidityWithdrawn(
        address indexed provider,
        uint256 nativeAmount,
        uint256 lpShares,
        uint256 remainingShares
    );
    
    constructor() ERC20("Gas LP Token", "GASLP") {}

    /**
     * @notice Deposit native tokens and receive LP shares
     * @dev Simplified: 1:1 ratio for first deposits, then proportional
     */
    function depositLiquidity() external payable nonReentrant {
        require(msg.value > 0, "Must deposit more than 0");
        
        uint256 sharesToMint;
        
        if (totalLpShares == 0) {
            // First deposit: 1:1 ratio (1 ETH = 1e18 shares)
            sharesToMint = msg.value;
        } else {
            // Subsequent deposits: proportional to current pool
            // shares = (deposit * totalShares) / totalPoolValue
            uint256 currentPoolValue = address(this).balance - msg.value;
            if (currentPoolValue == 0) {
                sharesToMint = msg.value;
            } else {
                sharesToMint = (msg.value * totalLpShares) / currentPoolValue;
            }
        }
        
        // Update state
        lpShares[msg.sender] += sharesToMint;
        totalLpShares += sharesToMint;
        totalNativeDeposits += msg.value;
        
        // Mint ERC20 LP tokens for tracking (optional, for UI display)
        _mint(msg.sender, sharesToMint);
        
        emit LiquidityDeposited(msg.sender, msg.value, sharesToMint, totalLpShares);
    }

    /**
     * @notice Withdraw liquidity based on LP shares
     * @param sharesToBurn Amount of LP shares to burn
     */
    function withdrawLiquidity(uint256 sharesToBurn) external nonReentrant {
        require(sharesToBurn > 0, "Must withdraw more than 0 shares");
        require(lpShares[msg.sender] >= sharesToBurn, "Insufficient LP shares");
        require(totalLpShares > 0, "No liquidity in pool");
        
        // Calculate proportional native token amount
        uint256 currentPoolBalance = address(this).balance;
        uint256 nativeAmount = (sharesToBurn * currentPoolBalance) / totalLpShares;
        
        require(nativeAmount > 0, "No native tokens to withdraw");
        require(address(this).balance >= nativeAmount, "Insufficient pool balance");
        
        // Update state
        lpShares[msg.sender] -= sharesToBurn;
        totalLpShares -= sharesToBurn;
        totalWithdrawals += nativeAmount;
        
        // Burn ERC20 LP tokens
        _burn(msg.sender, sharesToBurn);
        
        // Transfer native tokens
        payable(msg.sender).transfer(nativeAmount);
        
        emit LiquidityWithdrawn(
            msg.sender,
            nativeAmount,
            sharesToBurn,
            lpShares[msg.sender]
        );
    }

    /**
     * @notice Get user's LP share information
     * @param provider Provider address
     * @return shares User's LP shares
     * @return nativeValue Current native token value of user's shares
     */
    function getLpInfo(address provider) external view returns (
        uint256 shares,
        uint256 nativeValue
    ) {
        shares = lpShares[provider];
        
        if (totalLpShares > 0 && shares > 0) {
            nativeValue = (shares * address(this).balance) / totalLpShares;
        } else {
            nativeValue = 0;
        }
        
        return (shares, nativeValue);
    }

    /**
     * @notice Get pool statistics
     * @return totalBalance Current pool balance
     * @return totalShares Total LP shares outstanding
     * @return totalDeposited Total lifetime deposits
     * @return totalWithdrawn Total lifetime withdrawals
     * @return sharePrice Current price per share (in wei)
     */
    function getPoolStats() external view returns (
        uint256 totalBalance,
        uint256 totalShares,
        uint256 totalDeposited,
        uint256 totalWithdrawn,
        uint256 sharePrice
    ) {
        totalBalance = address(this).balance;
        totalShares = totalLpShares;
        totalDeposited = totalNativeDeposits;
        totalWithdrawn = totalWithdrawals;
        
        if (totalShares > 0) {
            sharePrice = (totalBalance * 1e18) / totalShares;
        } else {
            sharePrice = 1e18; // 1:1 for first deposit
        }
        
        return (totalBalance, totalShares, totalDeposited, totalWithdrawn, sharePrice);
    }

    /**
     * @notice Calculate how much native token user would receive for given shares
     * @param sharesToBurn Amount of shares to calculate for
     * @return nativeAmount Native tokens that would be received
     */
    function calculateWithdrawal(uint256 sharesToBurn) external view returns (uint256 nativeAmount) {
        if (totalLpShares == 0 || sharesToBurn == 0) {
            return 0;
        }
        
        return (sharesToBurn * address(this).balance) / totalLpShares;
    }

    /**
     * @notice Calculate how many shares user would receive for given native token amount
     * @param nativeAmount Amount of native tokens to calculate for
     * @return shares LP shares that would be received
     */
    function calculateDeposit(uint256 nativeAmount) external view returns (uint256 shares) {
        if (nativeAmount == 0) {
            return 0;
        }
        
        if (totalLpShares == 0) {
            return nativeAmount; // 1:1 for first deposit
        }
        
        uint256 currentPoolValue = address(this).balance;
        if (currentPoolValue == 0) {
            return nativeAmount;
        }
        
        return (nativeAmount * totalLpShares) / currentPoolValue;
    }

    /**
     * @notice Emergency withdraw for owner
     * @param amount Amount to withdraw
     */
    function emergencyWithdraw(uint256 amount) external onlyOwner {
        require(amount <= address(this).balance, "Insufficient contract balance");
        payable(owner()).transfer(amount);
    }

    /**
     * @notice Allow contract to receive ETH
     */
    receive() external payable {
        // For MVP, treat direct ETH sends as deposits
        if (msg.value > 0) {
            uint256 sharesToMint;
            
            if (totalLpShares == 0) {
                sharesToMint = msg.value;
            } else {
                uint256 currentPoolValue = address(this).balance - msg.value;
                if (currentPoolValue == 0) {
                    sharesToMint = msg.value;
                } else {
                    sharesToMint = (msg.value * totalLpShares) / currentPoolValue;
                }
            }
            
            lpShares[msg.sender] += sharesToMint;
            totalLpShares += sharesToMint;
            totalNativeDeposits += msg.value;
            
            _mint(msg.sender, sharesToMint);
            
            emit LiquidityDeposited(msg.sender, msg.value, sharesToMint, totalLpShares);
        }
    }
}