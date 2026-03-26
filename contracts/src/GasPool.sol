// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title GasPool
 * @notice Simplified gas pool contract for deposit and usage tracking
 * @dev Users can deposit native tokens and use gas from the pool
 */
contract GasPool is Ownable, ReentrancyGuard {
    
    // User balance tracking
    mapping(address => uint256) public userBalances;
    mapping(address => uint256) public userDeposits; // Track total deposits per user
    
    // Pool statistics
    uint256 public totalPoolBalance;
    uint256 public totalDeposits;
    uint256 public totalUsage;
    
    // Events
    event GasDeposited(address indexed user, uint256 amount, uint256 newBalance);
    event GasUsed(address indexed user, uint256 amount, uint256 remainingBalance);
    event GasWithdrawn(address indexed user, uint256 amount, uint256 remainingBalance);
    
    constructor() {}

    /**
     * @notice Deposit native tokens to the gas pool
     * @dev User deposits native tokens to build up their gas balance
     */
    function depositGas() external payable nonReentrant {
        require(msg.value > 0, "Must deposit more than 0");
        
        userBalances[msg.sender] += msg.value;
        userDeposits[msg.sender] += msg.value;
        totalPoolBalance += msg.value;
        totalDeposits += msg.value;
        
        emit GasDeposited(msg.sender, msg.value, userBalances[msg.sender]);
    }

    /**
     * @notice Use gas from a user's pool balance
     * @param user Address of the user
     * @param amount Amount of gas to use
     * @dev Only authorized contracts/accounts can call this (for MVP, owner only)
     */
    function useGas(address user, uint256 amount) external onlyOwner nonReentrant {
        require(user != address(0), "Invalid user address");
        require(amount > 0, "Amount must be greater than 0");
        require(userBalances[user] >= amount, "Insufficient user balance");
        
        userBalances[user] -= amount;
        totalPoolBalance -= amount;
        totalUsage += amount;
        
        // Transfer gas to the caller (typically a contract executing transactions)
        payable(msg.sender).transfer(amount);
        
        emit GasUsed(user, amount, userBalances[user]);
    }

    /**
     * @notice Withdraw gas from user's pool balance
     * @param amount Amount to withdraw
     */
    function withdrawGas(uint256 amount) external nonReentrant {
        require(amount > 0, "Amount must be greater than 0");
        require(userBalances[msg.sender] >= amount, "Insufficient balance");
        
        userBalances[msg.sender] -= amount;
        totalPoolBalance -= amount;
        
        payable(msg.sender).transfer(amount);
        
        emit GasWithdrawn(msg.sender, amount, userBalances[msg.sender]);
    }

    /**
     * @notice Get user's current gas balance
     * @param user User address
     * @return User's gas balance
     */
    function getUserBalance(address user) external view returns (uint256) {
        return userBalances[user];
    }

    /**
     * @notice Get user's total lifetime deposits
     * @param user User address
     * @return User's total deposits
     */
    function getUserDeposits(address user) external view returns (uint256) {
        return userDeposits[user];
    }

    /**
     * @notice Get pool statistics
     * @return totalBalance Current pool balance
     * @return totalDeposited Total lifetime deposits
     * @return totalUsed Total lifetime usage
     */
    function getPoolStats() external view returns (
        uint256 totalBalance,
        uint256 totalDeposited,
        uint256 totalUsed
    ) {
        return (totalPoolBalance, totalDeposits, totalUsage);
    }

    /**
     * @notice Check if user has sufficient gas balance
     * @param user User address
     * @param amount Amount to check
     * @return True if user has sufficient balance
     */
    function hasSufficientBalance(address user, uint256 amount) external view returns (bool) {
        return userBalances[user] >= amount;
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
        // Automatically deposit when ETH is sent directly
        if (msg.value > 0) {
            userBalances[msg.sender] += msg.value;
            userDeposits[msg.sender] += msg.value;
            totalPoolBalance += msg.value;
            totalDeposits += msg.value;
            
            emit GasDeposited(msg.sender, msg.value, userBalances[msg.sender]);
        }
    }
}