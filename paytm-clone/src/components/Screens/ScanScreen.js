// src/components/Screens/ScanScreen.js

import React from 'react';
import './ScanScreen.css';


export default function ScanScreen({ onScanPayment, setCurrentPage }) { 
    
    // ScanHeader को कंपोनेंट के अंदर Define करें
    const ScanHeader = () => (
        <div className="scan-header-bar">
            {/* Back button will go back to Home */}
            <button className="back-btn" onClick={() => setCurrentPage('home')}>⬅️</button>
            <h2 className="scan-title-text">Scan QR Code</h2>
            <button className="settings-btn">💡</button>
        </div>
    );
    
    const handleScanClick = () => {
        // Mock Payment: QR स्कैन करने पर ₹500 का पेमेंट ट्रिगर
        const mockAmount = 500;
        const mockRecipient = "Vendor: Coffee Shop (QR Scan)";
        
        onScanPayment(mockAmount, mockRecipient);
    };

    return (
        <div className="scan-screen">
            
            {/* Scan Header Bar */}
            <ScanHeader />

            {/* QR Code Area - Clickable for Payment */}
            <div className="qr-box">
                <div className="qr-frame" onClick={handleScanClick}>
                    {/* Scanner Animation Line */}
                    <div className="scanner-line"></div> 
                    
                    <div className="qr-title">Tap to Scan</div>
                    <div className="qr-hint">👆</div>
                    <p style={{fontSize: '12px', marginTop: '10px', color: 'white'}}>Tap to initiate mock payment</p>
                </div>
            </div>
            
            {/* Money Transfer Section (White Card) */}
            <div className="app-card" style={{marginTop: '40px'}}>
                <h3 className="section-title">Money Transfers</h3>
                <div className="money-transfer-grid">
                    
                    {/* FIX: Pay to Contact -> Navigates to 'send' page */}
                    <div className="transfer-item" onClick={() => setCurrentPage('send')}>
                        <span className="transfer-icon">🧑‍🤝‍🧑</span> Pay to Contact
                    </div>
                    
                    {/* FIX: To Bank/UPI ID -> Navigates to 'send' page */}
                    <div className="transfer-item" onClick={() => setCurrentPage('send')}>
                        <span className="transfer-icon">🏦</span> To Bank/UPI ID
                    </div>
                    
                    {/* FIX: Self Account -> Mock Alert */}
                    <div className="transfer-item" onClick={() => alert("🔄 Self Account functionality is simulated.")}>
                        <span className="transfer-icon">🔄</span> Self Account
                    </div>
                    
                    {/* FIX: Check Balance -> Mock Alert */}
                    <div className="transfer-item" onClick={() => alert("📊 Current Balance: ₹5,000 (Check Home Screen for details)")}>
                        <span className="transfer-icon">📊</span> Check Balance
                    </div>
                </div>
            </div>

        </div>
    );
}