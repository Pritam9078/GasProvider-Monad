// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title ScheduledTransactions
 * @notice Contract for scheduling one-time and recurring gas transactions with 5% platform fee
 * @dev Supports one-time, recurring (daily/weekly), and auto-disperse to multiple addresses
 */
contract ScheduledTransactions is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    // Transaction types
    enum TransactionType { OneTime, Daily, Weekly, AutoDisperse }
    enum Status { Pending, Executed, Cancelled }

    // Scheduled transaction structure
    struct ScheduledTx {
        uint256 id;
        address sender;
        address[] recipients;
        uint256[] amounts;
        uint256 executeAt;
        TransactionType txType;
        uint256 recurringInterval; // 0 for one-time, 86400 for daily, 604800 for weekly
        Status status;
        uint256 lastExecuted;
        bool isActive;
    }

    // State variables
    uint256 public nextTxId = 1;
    uint256 public constant PLATFORM_FEE_PERCENT = 5; // 5% platform fee
    address public treasuryAddress;
    
    mapping(uint256 => ScheduledTx) public scheduledTransactions;
    mapping(address => uint256[]) public userTransactions;

    // Events
    event TransactionScheduled(
        uint256 indexed txId,
        address indexed sender,
        uint256 executeAt,
        TransactionType txType
    );
    
    event TransactionExecuted(
        uint256 indexed txId,
        address indexed sender,
        uint256 totalAmount,
        uint256 platformFee
    );
    
    event TransactionCancelled(uint256 indexed txId, address indexed sender);
    event TreasuryUpdated(address indexed newTreasury);

    constructor(address _treasuryAddress) {
        require(_treasuryAddress != address(0), "Invalid treasury address");
        treasuryAddress = _treasuryAddress;
    }

    /**
     * @notice Schedule a one-time transaction
     * @param recipients Array of recipient addresses
     * @param amounts Array of amounts for each recipient
     * @param executeAt Timestamp when transaction should execute
     */
    function scheduleOneTime(
        address[] calldata recipients,
        uint256[] calldata amounts,
        uint256 executeAt
    ) external payable {
        require(recipients.length > 0, "No recipients provided");
        require(recipients.length == amounts.length, "Mismatched arrays");
        require(executeAt > block.timestamp, "Execute time must be in future");
        
        uint256 totalAmount = _calculateTotalAmount(amounts);
        uint256 platformFee = (totalAmount * PLATFORM_FEE_PERCENT) / 100;
        uint256 requiredAmount = totalAmount + platformFee;
        
        require(msg.value >= requiredAmount, "Insufficient payment");
        
        _createScheduledTx(recipients, amounts, executeAt, TransactionType.OneTime, 0);
        
        // Send platform fee to treasury
        payable(treasuryAddress).transfer(platformFee);
        
        // Refund excess
        if (msg.value > requiredAmount) {
            payable(msg.sender).transfer(msg.value - requiredAmount);
        }
    }

    /**
     * @notice Schedule a recurring transaction (daily or weekly)
     * @param recipients Array of recipient addresses
     * @param amounts Array of amounts for each recipient
     * @param executeAt First execution timestamp
     * @param isWeekly True for weekly, false for daily
     */
    function scheduleRecurring(
        address[] calldata recipients,
        uint256[] calldata amounts,
        uint256 executeAt,
        bool isWeekly
    ) external payable {
        require(recipients.length > 0, "No recipients provided");
        require(recipients.length == amounts.length, "Mismatched arrays");
        require(executeAt > block.timestamp, "Execute time must be in future");
        
        uint256 totalAmount = _calculateTotalAmount(amounts);
        uint256 platformFee = (totalAmount * PLATFORM_FEE_PERCENT) / 100;
        uint256 requiredAmount = totalAmount + platformFee;
        
        require(msg.value >= requiredAmount, "Insufficient payment for first execution");
        
        uint256 interval = isWeekly ? 7 days : 1 days;
        TransactionType txType = isWeekly ? TransactionType.Weekly : TransactionType.Daily;
        
        _createScheduledTx(recipients, amounts, executeAt, txType, interval);
        
        // Send platform fee to treasury
        payable(treasuryAddress).transfer(platformFee);
        
        // Refund excess
        if (msg.value > requiredAmount) {
            payable(msg.sender).transfer(msg.value - requiredAmount);
        }
    }

    /**
     * @notice Schedule an auto-disperse transaction to multiple addresses
     * @param recipients Array of recipient addresses
     * @param amounts Array of amounts for each recipient
     * @param executeAt Timestamp when transaction should execute
     */
    function scheduleAutoDisperse(
        address[] calldata recipients,
        uint256[] calldata amounts,
        uint256 executeAt
    ) external payable {
        require(recipients.length > 1, "Auto-disperse requires multiple recipients");
        require(recipients.length == amounts.length, "Mismatched arrays");
        require(executeAt > block.timestamp, "Execute time must be in future");
        
        uint256 totalAmount = _calculateTotalAmount(amounts);
        uint256 platformFee = (totalAmount * PLATFORM_FEE_PERCENT) / 100;
        uint256 requiredAmount = totalAmount + platformFee;
        
        require(msg.value >= requiredAmount, "Insufficient payment");
        
        _createScheduledTx(recipients, amounts, executeAt, TransactionType.AutoDisperse, 0);
        
        // Send platform fee to treasury
        payable(treasuryAddress).transfer(platformFee);
        
        // Refund excess
        if (msg.value > requiredAmount) {
            payable(msg.sender).transfer(msg.value - requiredAmount);
        }
    }

    /**
     * @notice Execute a scheduled transaction (manually triggered)
     * @param txId Transaction ID to execute
     */
    function executeTransaction(uint256 txId) external nonReentrant {
        ScheduledTx storage tx = scheduledTransactions[txId];
        
        require(tx.id != 0, "Transaction does not exist");
        require(tx.status == Status.Pending, "Transaction not pending");
        require(tx.isActive, "Transaction is inactive");
        require(block.timestamp >= tx.executeAt, "Too early to execute");
        
        // Calculate required balance for execution
        uint256 totalAmount = _calculateTotalAmount(tx.amounts);
        require(address(this).balance >= totalAmount, "Insufficient contract balance");
        
        // Execute transfers to all recipients
        for (uint i = 0; i < tx.recipients.length; i++) {
            if (tx.amounts[i] > 0) {
                payable(tx.recipients[i]).transfer(tx.amounts[i]);
            }
        }
        
        // Update transaction status
        tx.lastExecuted = block.timestamp;
        
        if (tx.recurringInterval > 0) {
            // For recurring transactions, schedule next execution
            tx.executeAt = block.timestamp + tx.recurringInterval;
            emit TransactionExecuted(txId, tx.sender, totalAmount, 0);
        } else {
            // For one-time transactions, mark as executed
            tx.status = Status.Executed;
            tx.isActive = false;
            emit TransactionExecuted(txId, tx.sender, totalAmount, 0);
        }
    }

    /**
     * @notice Cancel a scheduled transaction
     * @param txId Transaction ID to cancel
     */
    function cancelTransaction(uint256 txId) external {
        ScheduledTx storage tx = scheduledTransactions[txId];
        
        require(tx.id != 0, "Transaction does not exist");
        require(tx.sender == msg.sender, "Only sender can cancel");
        require(tx.status == Status.Pending, "Transaction not pending");
        
        tx.status = Status.Cancelled;
        tx.isActive = false;
        
        // Refund remaining balance (excluding platform fee already paid)
        uint256 totalAmount = _calculateTotalAmount(tx.amounts);
        if (address(this).balance >= totalAmount) {
            payable(tx.sender).transfer(totalAmount);
        }
        
        emit TransactionCancelled(txId, tx.sender);
    }

    /**
     * @notice Get transaction details
     * @param txId Transaction ID
     * @return Transaction details
     */
    function getTransaction(uint256 txId) external view returns (ScheduledTx memory) {
        return scheduledTransactions[txId];
    }

    /**
     * @notice Get user's transaction IDs
     * @param user User address
     * @return Array of transaction IDs
     */
    function getUserTransactions(address user) external view returns (uint256[] memory) {
        return userTransactions[user];
    }

    /**
     * @notice Get transactions ready for execution
     * @return Array of transaction IDs ready to execute
     */
    function getExecutableTransactions() external view returns (uint256[] memory) {
        uint256[] memory executableIds = new uint256[](nextTxId);
        uint256 count = 0;
        
        for (uint256 i = 1; i < nextTxId; i++) {
            ScheduledTx storage tx = scheduledTransactions[i];
            if (tx.isActive && 
                tx.status == Status.Pending && 
                block.timestamp >= tx.executeAt) {
                executableIds[count] = i;
                count++;
            }
        }
        
        // Resize array to actual count
        uint256[] memory result = new uint256[](count);
        for (uint256 i = 0; i < count; i++) {
            result[i] = executableIds[i];
        }
        
        return result;
    }

    /**
     * @notice Update treasury address (owner only)
     * @param newTreasury New treasury address
     */
    function updateTreasury(address newTreasury) external onlyOwner {
        require(newTreasury != address(0), "Invalid treasury address");
        treasuryAddress = newTreasury;
        emit TreasuryUpdated(newTreasury);
    }

    /**
     * @notice Emergency withdraw (owner only)
     * @param amount Amount to withdraw
     */
    function emergencyWithdraw(uint256 amount) external onlyOwner {
        require(amount <= address(this).balance, "Insufficient balance");
        payable(owner()).transfer(amount);
    }

    // Internal functions
    function _createScheduledTx(
        address[] calldata recipients,
        uint256[] calldata amounts,
        uint256 executeAt,
        TransactionType txType,
        uint256 interval
    ) internal {
        uint256 txId = nextTxId++;
        
        ScheduledTx storage newTx = scheduledTransactions[txId];
        newTx.id = txId;
        newTx.sender = msg.sender;
        newTx.recipients = recipients;
        newTx.amounts = amounts;
        newTx.executeAt = executeAt;
        newTx.txType = txType;
        newTx.recurringInterval = interval;
        newTx.status = Status.Pending;
        newTx.lastExecuted = 0;
        newTx.isActive = true;
        
        userTransactions[msg.sender].push(txId);
        
        emit TransactionScheduled(txId, msg.sender, executeAt, txType);
    }

    function _calculateTotalAmount(uint256[] memory amounts) internal pure returns (uint256) {
        uint256 total = 0;
        for (uint i = 0; i < amounts.length; i++) {
            total += amounts[i];
        }
        return total;
    }

    /**
     * @notice Allow contract to receive ETH
     */
    receive() external payable {}
}