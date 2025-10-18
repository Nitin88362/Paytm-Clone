// src/components/Screens/SendMoneyScreen.js

import React, { useState } from 'react';
import './SendMoneyScreen.css'; 

// Form Component for Pay to Contact
const ContactForm = ({ onDebit, balance }) => {
    const [contact, setContact] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const amountNum = parseFloat(amount);
        
        if (contact.length !== 10) {
            alert("Please enter a valid 10-digit contact number.");
            return;
        }
        
        if (onDebit) {
            onDebit(amountNum, `Contact: ${contact}`, 'Pay to Contact');
        }
    };

    return (
        <form className="send-form app-card" onSubmit={handleSubmit}>
            <div className="input-group">
                <label>Mobile Number (10 digits)</label>
                <input
                    type="tel"
                    placeholder="Enter 10 digit number"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="send-input"
                    maxLength="10"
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
            
            <button type="submit" className="send-btn">
                Pay ₹{amount || '0'}
            </button>
             {/* 💡 Available Balance Display */}
             <div style={{textAlign: 'center', fontSize: '13px', color: '#555', marginTop: '10px'}}>
                Available Balance: ₹{(balance ?? 0).toLocaleString('en-IN')}
            </div>
        </form>
    );
};

// Form Component for To Bank/UPI ID
const BankForm = ({ onDebit, balance }) => {
    const [upiId, setUpiId] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const amountNum = parseFloat(amount);
        
        if (!upiId.includes('@') && upiId.length < 10) {
            alert("Please enter a valid UPI ID or Account number.");
            return;
        }
        
        if (onDebit) {
            onDebit(amountNum, `UPI/Bank: ${upiId}`, 'UPI/Bank Transfer');
        }
    };

    return (
        <form className="send-form app-card" onSubmit={handleSubmit}>
            <div className="input-group">
                <label>UPI ID or Bank Account Number</label>
                <input
                    type="text"
                    placeholder="e.g., receiver@paytm"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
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
            
            <button type="submit" className="send-btn">
                Pay ₹{amount || '0'}
            </button>
            {/* 💡 Available Balance Display */}
            <div style={{textAlign: 'center', fontSize: '13px', color: '#555', marginTop: '10px'}}>
                Available Balance: ₹{(balance ?? 0).toLocaleString('en-IN')}
            </div>
        </form>
    );
};


export default function SendMoneyScreen({ onDebit, setCurrentPage, walletBalance = 0 }) {
    const [activeTab, setActiveTab] = useState('contact'); 

    return (
        <div className="send-money-screen">
            <div className="send-header">
                <button className="back-btn" onClick={() => setCurrentPage('home')}>⬅️</button>
                <h2>Money Transfer</h2>
            </div>
            
            {/* Tab Navigation */}
            <div className="tab-nav">
                <button 
                    className={`tab-btn ${activeTab === 'contact' ? 'active' : ''}`}
                    onClick={() => setActiveTab('contact')}
                >
                    Pay to Contact
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'bank' ? 'active' : ''}`}
                    onClick={() => setActiveTab('bank')}
                >
                    To Bank/UPI ID
                </button>
            </div>


            {/* Content Switch */}
            <div className="tab-content">
                {activeTab === 'contact' && <ContactForm onDebit={onDebit} balance={walletBalance} />}
                {activeTab === 'bank' && <BankForm onDebit={onDebit} balance={walletBalance} />}
            </div>
            
            <p className="note-text">Note: All transactions are simulated.</p>
        </div>
    );
}