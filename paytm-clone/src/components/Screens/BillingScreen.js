// src/components/Screens/BillingScreen.js

import React, { useState } from 'react';
// Reusing styling from SendMoneyScreen
import './SendMoneyScreen.css'; 

export default function BillingScreen({ billType, onBillPayment, setCurrentPage }) {
    const [accountId, setAccountId] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const amountNum = parseFloat(amount);
        
        if (accountId.length < 5 || isNaN(amountNum) || amountNum <= 0) {
            alert(`Please enter valid Account ID and Amount for ${billType}.`);
            return;
        }
        
        // Debit Logic: onBillPayment App.js में handleDebit को कॉल करेगा
        onBillPayment(amountNum, `${billType} Bill: ${accountId}`, `${billType} Payment`);
    };

    return (
        <div className="send-money-screen"> 
            <div className="send-header">
                <button className="back-btn" onClick={() => setCurrentPage('home')}>⬅️</button>
                <h2>{billType} Payment</h2>
            </div>
            
            <form className="send-form app-card" onSubmit={handleSubmit}>
                <div className="input-group">
                    <label>{billType} Account/Customer ID</label>
                    <input
                        type="text"
                        placeholder={`Enter ${billType} ID`}
                        value={accountId}
                        onChange={(e) => setAccountId(e.target.value)}
                        className="send-input"
                        required
                    />
                </div>
                
                <div className="input-group">
                    <label>Amount (₹)</label>
                    <input
                        type="number"
                        placeholder="Enter Amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="send-input"
                        required
                        min="1"
                    />
                </div>
                
                <button type="submit" className="send-btn" style={{background: '#00baf2'}}>
                    Pay Bill ₹{amount || '0'}
                </button>
            </form>
            
            <p className="note-text">Note: All bills use Debit logic and show success slip.</p>
        </div>
    );
}