import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Transaction } from '../types';
import { formatDetailDate } from '../utils/dateUtils';
import './TransactionDetail.css';

const TransactionDetail: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const transaction = location.state?.transaction as Transaction;

  if (!transaction) {
    return (
      <div className="transaction-detail">
        <div className="back-button" onClick={() => navigate('/')}>
          ←
        </div>
        <div className="error-message">Transaction not found</div>
      </div>
    );
  }

  return (
    <div className="transaction-detail">
      <div className="back-button" onClick={() => navigate('/')}>
        ←
      </div>
      
      <div className="detail-container">
        <div className="amount-display">
          <div className="main-amount">
            ${transaction.amount.toFixed(2)}
          </div>
          <div className="merchant-name">{transaction.transactionName}</div>
          <div className="transaction-date">{formatDetailDate(transaction.date)}</div>
        </div>

        <div className="detail-card">
          <div className="detail-row">
            <span className="detail-label">Status:</span>
            <span className="detail-value status-approved">Approved</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Payment Method:</span>
            <span className="detail-value">RBC Bank Debit Card</span>
          </div>
          <div className="detail-divider"></div>
          <div className="detail-row total-row">
            <span className="detail-label">Total</span>
            <span className="detail-value total-amount">${transaction.amount.toFixed(2)}</span>
          </div>
        </div>

        <div className="additional-details">
          <div className="detail-row">
            <span className="detail-label">Type:</span>
            <span className="detail-value">{transaction.type}</span>
          </div>
          {transaction.transactionDescription && (
            <div className="detail-row">
              <span className="detail-label">Description:</span>
              <span className="detail-value">{transaction.transactionDescription}</span>
            </div>
          )}
          {transaction.pending && (
            <div className="detail-row">
              <span className="detail-label">Status:</span>
              <span className="detail-value">Pending</span>
            </div>
          )}
          {transaction.authorizedUser && (
            <div className="detail-row">
              <span className="detail-label">Authorized User:</span>
              <span className="detail-value">{transaction.authorizedUser}</span>
            </div>
          )}
          {transaction.cashback && (
            <div className="detail-row">
              <span className="detail-label">Cashback:</span>
              <span className="detail-value">{transaction.cashback}%</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionDetail;
