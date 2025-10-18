// src/components/Screens/HistoryScreen.js

import React from 'react';
import './HistoryScreen.css'; 

export default function HistoryScreen({ transactions }) {
    
    if (transactions.length === 0) {
        return (
            <div className="history-screen">
                <h2 className="history-title">Transaction History</h2>
                <p className="no-tx">No transactions found.</p>
            </div>
        );
    }

    return (
        <div className="history-screen">
            <h2 className="history-title">Transaction History</h2>
            
            <div className="transactions-list app-card">
                {transactions.map(tx => (
                    <div key={tx.id} className={`transaction-item ${tx.type === 'Debit' ? 'debit' : 'credit'}`}>
                        <div className="tx-details">
                            <span className="tx-icon">{tx.type === 'Debit' ? '➡️' : '⬅️'}</span>
                            <div>
                                <p className="tx-type">{tx.type} ({tx.to_from})</p>
                                <p className="tx-date">{tx.date}</p>
                            </div>
                        </div>
                        <div className="tx-amount">
                            {tx.type === 'Debit' ? '-' : '+'} ₹{tx.amount.toLocaleString('en-IN')}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}