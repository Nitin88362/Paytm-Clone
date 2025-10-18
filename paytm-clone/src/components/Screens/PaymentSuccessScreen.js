// src/components/Screens/PaymentSuccessScreen.js

import React from 'react';
import './PaymentSuccessScreen.css'; 

export default function PaymentSuccessScreen({ txDetails, setCurrentPage }) {
    if (!txDetails) {
        return (
            <div className="success-screen-fallback">
                <p>Transaction details not found. </p>
                <button onClick={() => setCurrentPage('home')}>Go Home</button>
            </div>
        );
    }
    
    const formattedAmount = txDetails.amount.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    return (
        <div className="success-screen">
            <div className="success-card app-card">
                <div className="success-header">
                    <span className="success-icon">✅</span>
                    <h2>Payment Successful</h2>
                    <p className="amount-paid">₹ {formattedAmount}</p>
                </div>

                <div className="recipient-info">
                    <p>Paid To:</p>
                    <h3>{txDetails.recipient}</h3>
                </div>

                <div className="details-grid">
                    <div>
                        <p className="detail-label">Payment Mode</p>
                        <p className="detail-value">{txDetails.type || 'Wallet'}</p>
                    </div>
                    <div>
                        <p className="detail-label">Transaction ID</p>
                        <p className="detail-value">{txDetails.id}</p>
                    </div>
                    <div>
                        <p className="detail-label">Date & Time</p>
                        <p className="detail-value">{txDetails.date}</p>
                    </div>
                    <div>
                        <p className="detail-label">Current Balance</p>
                        <p className="detail-value">Updated</p>
                    </div>
                </div>
            </div>

            <div className="success-actions">
                <button className="btn-primary" onClick={() => setCurrentPage('home')}>Done</button>
                <button className="btn-secondary" onClick={() => setCurrentPage('history')}>View History</button>
            </div>

            <div className="ad-section-small">
                <p>🚀 Unlock Rewards: Get 50% off on Movie Tickets!</p>
            </div>
        </div>
    );
}