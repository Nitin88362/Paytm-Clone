// src/components/Screens/HomeScreen.js

import React, { useState } from 'react';
import './HomeScreen.css';
import ActionGrid from '../Modules/ActionGrid'; 

// Data Definition 
const popularActions = [
    { label: "Mobile Recharge", icon: "📱", action: 'recharge' }, 
    { label: "FASTag Recharge", icon: "🚗", action: 'utilityClick', type: 'FASTag' },
    { label: "DTH", icon: "📺", action: 'utilityClick', type: 'DTH' },
    { label: "Loan Repayment", icon: "🏦", action: 'utilityClick', type: 'Loan' },
];

const utilities = [
    { label: "Rent", icon: "🏡", action: 'utilityClick', type: 'Rent' },
    { label: "Water", icon: "💧", action: 'utilityClick', type: 'Water' },
    { label: "Electricity", icon: "💡", action: 'utilityClick', type: 'Electricity' },
    { label: "Cylinder", icon: "⛽", action: 'utilityClick', type: 'Cylinder' },
    { label: "Postpaid", icon: "📞", action: 'utilityClick', type: 'Postpaid' },
    { label: "Broadband", icon: "📶", action: 'utilityClick', type: 'Broadband' },
    { label: "Credit Card", icon: "💳", action: 'utilityClick', type: 'Credit Card' },
    { label: "Piped Gas", icon: "🔥", action: 'utilityClick', type: 'Piped Gas' },
];


// Ad Banner Component
const AdBanner = () => (
    <div className="ad-banner">
        <h3 className="ad-title">🔥 ₹100 Cashback on UPI Transfer!</h3>
        <p className="ad-text">Use Paytm UPI and save big. Tap to claim!</p>
    </div>
);


// Balance Modal Component (Prop Safety)
const BalanceModal = ({ balance = 0, isVisible, onClose }) => {
    if (!isVisible) return null;
    
    const formattedBalance = (balance ?? 0).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    return (
        <div className="balance-modal-overlay" onClick={onClose}>
            <div className="balance-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose}>&times;</button>
                <h3>Your Paytm Wallet Balance</h3>
                <p className="modal-balance">₹ {formattedBalance}</p>
                <div className="modal-bank-info">
                    <p>Primary Account: State Bank of India (XXXX1234)</p>
                    <p>UPI Linked: Yes</p>
                </div>
            </div>
        </div>
    );
}

// Home Screen Component
export default function HomeScreen({ walletBalance = 0, setCurrentPage, onRechargeStart, onUtilityClick }) { 
    
    // Safety applied
    const safeBalance = (walletBalance ?? 0);
    // 💡 FIX: formattedBalance को अब इस्तेमाल नहीं किया जा रहा है, सिर्फ़ safeBalance ही काफी है।
    // const formattedBalance = safeBalance.toLocaleString('en-IN'); 
    
    const [isBalanceModalVisible, setIsBalanceModalVisible] = useState(false); 
    
    const handleCheckBalance = () => {
        setIsBalanceModalVisible(true);
    };
    
    const handleSelfAccount = () => {
        alert("🔄 Switching to Self Account is simulated. (No balance change)");
    };


    return (
        <div className="home-screen">
            
            {/* Balance Modal - Passing safeBalance, which is used inside the modal */}
            <BalanceModal 
                balance={safeBalance} 
                isVisible={isBalanceModalVisible} 
                onClose={() => setIsBalanceModalVisible(false)} 
            />

            {/* Top Header */}
            <div className ="home-header">
                <div className="header-top">
                    <div className="user-location">👤 Location<br/> <small>Noida, India</small></div>
                    <div className="header-icons">🔍 🔔</div>
                </div>
            </div>
            
             <div className="scan-pay-card app-card">
                 <h3 className="section-title" style={{marginTop: 0}}>Money Transfers</h3>
                 <div className="money-transfer-grid">
                     {/* Action 1: Pay to Contact */}
                     <div className="transfer-item" onClick={() => setCurrentPage('send')}>
                         <span className="transfer-icon">🧑‍🤝‍🧑</span> Pay to Contact
                     </div>
                     
                     {/* Action 2: To Bank/UPI ID */}
                     <div className="transfer-item" onClick={() => setCurrentPage('send')}>
                         <span className="transfer-icon">🏦</span> To Bank/UPI ID
                     </div>
                     
                     {/* Action 3: Self Account */}
                     <div className="transfer-item" onClick={handleSelfAccount}>
                         <span className="transfer-icon">🔄</span> Self Account
                     </div>
                     
                     {/* Action 4: Check Balance -> Open Modal */}
                     <div className="transfer-item" onClick={handleCheckBalance}>
                         <span className="transfer-icon">📊</span> Check Balance
                     </div>
                 </div>
                 
                 <div style={{marginTop: '15px', borderTop: '1px solid #eee', paddingTop: '10px'}}>
                     <div className="bill-reminder-info">
                        <span className="credit-icon">💳</span> Credit Card-9685
                        <span className="due-text"> 1200 due on Wed, 25 Jan</span>
                     </div>
                 </div>
             </div>

            {/* Ad Banner Section */}
            <div className="ad-section">
                <AdBanner />
            </div>

            {/* Popular Section */}
            <div className="app-card">
                <h3 className="section-title">Popular</h3>
                <ActionGrid items={popularActions} onRechargeClick={onRechargeStart} onUtilityClick={onUtilityClick} />
            </div>

            {/* Utilities Section */}
            <div className="app-card">
                <h3 className="section-title">Utilities</h3>
                <ActionGrid items={utilities} onUtilityClick={onUtilityClick} />
            </div>

            <div style={{ height: '20px' }}></div>
        </div>
    );
}