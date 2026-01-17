import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Transaction } from '../types';
import { formatTransactionDate } from '../utils/dateUtils';
import { getDailyPoints, formatPoints } from '../utils/pointsCalculator';
import { getIcon, getRandomDarkColor } from '../utils/iconMapper';
import transactionsData from '../data/transactions.json';
import './TransactionsList.css';

const TransactionsList: React.FC = () => {
  const navigate = useNavigate();
  const [transactions] = useState<Transaction[]>(transactionsData as Transaction[]);
  const [cardBalance] = useState<number>(Math.floor(Math.random() * 1500));
  const maxLimit = 1500;
  const available = maxLimit - cardBalance;
  const dailyPoints = getDailyPoints();

  // Sort transactions by date (newest first) and take top 10
  const latestTransactions = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  const handleTransactionClick = (transaction: Transaction) => {
    navigate(`/transaction/${transaction.id}`, { state: { transaction } });
  };

  return (
    <div className="transactions-list">
      <div className="container">
        <div className="summary-grid">
          {/* Card Balance Block */}
          <div className="card-balance-block">
            <div className="label">Card Balance</div>
            <div className="balance-amount">${cardBalance.toFixed(2)}</div>
            <div className="available">${available.toFixed(2)} Available</div>
          </div>

          {/* No Payment Due Block */}
          <div className="payment-due-block">
            <div className="label">No Payment Due</div>
            <div className="payment-message">You've paid your balance.</div>
            <div className="checkmark">✓</div>
          </div>

          {/* Daily Points Block */}
          <div className="daily-points-block">
            <div className="label">Daily Points</div>
            <div className="points-amount">{formatPoints(dailyPoints)}</div>
          </div>
        </div>

        {/* Latest Transactions Block */}
        <div className="latest-transactions">
          <h2 className="section-title">Latest Transactions</h2>
          <div className="transactions">
            {latestTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="transaction-item"
                onClick={() => handleTransactionClick(transaction)}
              >
                <div className="transaction-icon" style={{ backgroundColor: getRandomDarkColor(transaction.icon) }}>
                  <FontAwesomeIcon icon={getIcon(transaction.icon)} />
                </div>
                <div className="transaction-content">
                  <div className="transaction-header">
                    <span className="transaction-name">{transaction.transactionName}</span>
                    {transaction.cashback && (
                      <span className="cashback">{transaction.cashback}%</span>
                    )}
                  </div>
                  <div className="transaction-details">
                    {transaction.pending && <span className="pending">Pending</span>}
                    {transaction.pending && transaction.transactionDescription && ' - '}
                    <span className="description">{transaction.transactionDescription}</span>
                  </div>
                  <div className="transaction-footer">
                    {transaction.authorizedUser && (
                      <span className="authorized-user">{transaction.authorizedUser} - </span>
                    )}
                    <span className="date">{formatTransactionDate(transaction.date)}</span>
                  </div>
                </div>
                <div className="transaction-amount">
                  <span className={transaction.type === 'Payment' ? 'amount-positive' : 'amount-negative'}>
                    {transaction.type === 'Payment' ? '+' : ''}${transaction.amount.toFixed(2)}
                  </span>
                </div>
                <div className="transaction-arrow">›</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionsList;
