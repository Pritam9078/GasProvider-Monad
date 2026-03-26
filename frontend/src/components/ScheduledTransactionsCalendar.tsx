import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useAccount } from 'wagmi';

interface ScheduledTransaction {
  id: string;
  date: Date;
  type: 'one-time' | 'daily' | 'weekly' | 'auto-disperse';
  amount: number;
  status: 'pending' | 'executed' | 'cancelled';
  recipients: string[];
  description?: string;
  platformFee?: number;
}

interface ScheduledTransactionsCalendarProps {
  scheduledTransactions?: ScheduledTransaction[];
  onTransactionClick?: (transaction: ScheduledTransaction) => void;
  onScheduleNew?: () => void;
}

const ScheduledTransactionsCalendar: React.FC<ScheduledTransactionsCalendarProps> = ({ 
  scheduledTransactions = [],
  onTransactionClick,
  onScheduleNew
}) => {
  const { address, isConnected } = useAccount();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Mock data for demonstration purposes
  const [mockTransactions] = useState<ScheduledTransaction[]>([
    {
      id: '1',
      date: new Date(2025, 0, 20), // January 20, 2025
      type: 'one-time',
      amount: 0.1,
      status: 'pending',
      recipients: ['0x1234...5678'],
      description: 'Gas transfer to Monad',
      platformFee: 0.005
    },
    {
      id: '2',
      date: new Date(2025, 0, 25), // January 25, 2025
      type: 'weekly',
      amount: 0.05,
      status: 'pending',
      recipients: ['0x9876...5432', '0xabcd...efgh'],
      description: 'Weekly auto-disperse to Base and Optimism',
      platformFee: 0.0025
    },
    {
      id: '3',
      date: new Date(2025, 0, 18), // January 18, 2025
      type: 'daily',
      amount: 0.02,
      status: 'executed',
      recipients: ['0x4567...8901'],
      description: 'Daily gas distribution to World Chain',
      platformFee: 0.001
    },
    {
      id: '4',
      date: new Date(2025, 0, 22), // January 22, 2025
      type: 'auto-disperse',
      amount: 0.15,
      status: 'pending',
      recipients: ['0xaaaa...bbbb', '0xcccc...dddd', '0xeeee...ffff'],
      description: 'Multi-chain gas distribution',
      platformFee: 0.0075
    }
  ]);

  const transactions = scheduledTransactions.length > 0 ? scheduledTransactions : mockTransactions;

  // Calendar navigation logic
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  const startDate = new Date(firstDayOfMonth);
  startDate.setDate(startDate.getDate() - firstDayOfMonth.getDay());

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 1 : -1));
      return newDate;
    });
  };

  const getTransactionsForDate = (date: Date) => {
    return transactions.filter(tx => {
      const txDate = new Date(tx.date);
      return (
        txDate.getDate() === date.getDate() &&
        txDate.getMonth() === date.getMonth() &&
        txDate.getFullYear() === date.getFullYear()
      );
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'executed': return 'bg-green-100 text-green-800 border-green-300';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'one-time': return 'bg-blue-100 text-blue-800';
      case 'daily': return 'bg-purple-100 text-purple-800';
      case 'weekly': return 'bg-indigo-100 text-indigo-800';
      case 'auto-disperse': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const generateCalendarDays = () => {
    const days = [];
    const totalDays = 42; // 6 weeks × 7 days

    for (let i = 0; i < totalDays; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      days.push(date);
    }

    return days;
  };

  const calendarDays = generateCalendarDays();

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Scheduled Transactions
          </h2>
          <p className="text-gray-600">
            Manage your automated gas transfers across chains
          </p>
        </div>
        <div className="flex items-center space-x-4">
          {isConnected && (
            <button
              onClick={onScheduleNew}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Schedule New
            </button>
          )}
          <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-1">
            <button
              onClick={() => navigateMonth('prev')}
              className="p-2 hover:bg-white rounded-md transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-semibold text-gray-800 min-w-[180px] text-center px-4">
              {months[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <button
              onClick={() => navigateMonth('next')}
              className="p-2 hover:bg-white rounded-md transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
          <div className="text-sm font-medium text-blue-700">Pending</div>
          <div className="text-2xl font-bold text-blue-900">
            {transactions.filter(tx => tx.status === 'pending').length}
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
          <div className="text-sm font-medium text-green-700">Executed</div>
          <div className="text-2xl font-bold text-green-900">
            {transactions.filter(tx => tx.status === 'executed').length}
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
          <div className="text-sm font-medium text-purple-700">Total Value</div>
          <div className="text-2xl font-bold text-purple-900">
            {transactions.reduce((sum, tx) => sum + tx.amount, 0).toFixed(3)} ETH
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
          <div className="text-sm font-medium text-orange-700">Platform Fees</div>
          <div className="text-2xl font-bold text-orange-900">
            {transactions.reduce((sum, tx) => sum + (tx.platformFee || 0), 0).toFixed(4)} ETH
          </div>
        </div>
      </div>

      {/* Days of Week Header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => (
          <div key={day} className="p-3 text-center text-sm font-semibold text-gray-700 bg-gray-50 rounded-t-lg">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 mb-6">
        {calendarDays.map((date, index) => {
          const isCurrentMonth = date.getMonth() === currentDate.getMonth();
          const isToday = 
            date.getDate() === new Date().getDate() &&
            date.getMonth() === new Date().getMonth() &&
            date.getFullYear() === new Date().getFullYear();
          const dayTransactions = getTransactionsForDate(date);

          return (
            <div
              key={index}
              className={`
                min-h-[140px] p-3 border border-gray-200 cursor-pointer transition-all duration-200
                ${isCurrentMonth ? 'bg-white hover:bg-blue-50 hover:border-blue-300' : 'bg-gray-50 text-gray-400'}
                ${isToday ? 'ring-2 ring-blue-500 bg-blue-50' : ''}
                ${selectedDate && selectedDate.getTime() === date.getTime() ? 'bg-blue-100 border-blue-400' : ''}
                rounded-lg
              `}
              onClick={() => setSelectedDate(date)}
            >
              <div className="flex flex-col h-full">
                {/* Date Number */}
                <div className={`
                  text-sm font-semibold mb-2
                  ${isToday ? 'text-blue-700 bg-blue-200 rounded-full w-6 h-6 flex items-center justify-center' : 
                    isCurrentMonth ? 'text-gray-900' : 'text-gray-400'}
                `}>
                  {date.getDate()}
                </div>

                {/* Transactions for this date */}
                <div className="flex-1 space-y-1">
                  {dayTransactions.slice(0, 2).map((tx) => (
                    <div
                      key={tx.id}
                      className={`
                        text-xs p-2 rounded-md border cursor-pointer hover:shadow-md transition-all duration-200
                        ${getStatusColor(tx.status)}
                      `}
                      onClick={(e) => {
                        e.stopPropagation();
                        onTransactionClick?.(tx);
                      }}
                    >
                      <div className="font-semibold truncate mb-1">
                        {tx.amount} ETH
                      </div>
                      <div className={`
                        inline-block px-2 py-1 rounded-full text-xs font-medium
                        ${getTypeColor(tx.type)}
                      `}>
                        {tx.type.replace('-', ' ')}
                      </div>
                    </div>
                  ))}
                  
                  {dayTransactions.length > 2 && (
                    <div className="text-xs text-gray-600 text-center bg-gray-100 rounded-md py-1">
                      +{dayTransactions.length - 2} more
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Legend</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="space-y-2">
            <div className="font-medium text-gray-700">Status</div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded bg-yellow-200 border border-yellow-300"></div>
                <span>Pending</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded bg-green-200 border border-green-300"></div>
                <span>Executed</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded bg-red-200 border border-red-300"></div>
                <span>Cancelled</span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="font-medium text-gray-700">Type</div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded bg-blue-200"></div>
                <span>One-time</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded bg-purple-200"></div>
                <span>Daily</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded bg-indigo-200"></div>
                <span>Weekly</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded bg-orange-200"></div>
                <span>Auto-disperse</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Date Details */}
      {selectedDate && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
            <span className="text-blue-600 mr-2">📅</span>
            {selectedDate.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h4>
          {getTransactionsForDate(selectedDate).length > 0 ? (
            <div className="space-y-3">
              {getTransactionsForDate(selectedDate).map((tx) => (
                <div key={tx.id} className="bg-white p-4 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="font-semibold text-lg">{tx.amount} ETH</div>
                        <div className={`
                          inline-block px-3 py-1 rounded-full text-xs font-semibold
                          ${getStatusColor(tx.status)}
                        `}>
                          {tx.status}
                        </div>
                        <div className={`
                          inline-block px-3 py-1 rounded-full text-xs font-semibold
                          ${getTypeColor(tx.type)}
                        `}>
                          {tx.type.replace('-', ' ')}
                        </div>
                      </div>
                      <div className="text-sm text-gray-600 mb-1">{tx.description}</div>
                      <div className="text-xs text-gray-500">
                        Recipients: {tx.recipients.length} • Platform Fee: {tx.platformFee} ETH
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        {tx.recipients.slice(0, 2).map(addr => `${addr.slice(0, 6)}...${addr.slice(-4)}`).join(', ')}
                        {tx.recipients.length > 2 && ` +${tx.recipients.length - 2} more`}
                      </div>
                    </div>
                    <div className="ml-4">
                      <button
                        onClick={() => onTransactionClick?.(tx)}
                        className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-gray-400 text-4xl mb-2">📅</div>
              <p className="text-gray-500 text-sm">No transactions scheduled for this date.</p>
              {isConnected && (
                <button
                  onClick={onScheduleNew}
                  className="mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Schedule a transaction for this date
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {!isConnected && (
        <div className="text-center py-8">
          <div className="text-gray-400 text-4xl mb-2">🔒</div>
          <p className="text-gray-500">Connect your wallet to view and manage scheduled transactions.</p>
        </div>
      )}
    </div>
  );
};

export default ScheduledTransactionsCalendar;