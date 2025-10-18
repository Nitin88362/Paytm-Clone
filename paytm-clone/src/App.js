// src/App.js

import React, { useState } from "react";
import BottomNav from "./components/Layout/BottomNav";
import HomeScreen from "./components/Screens/HomeScreen";
import ScanScreen from "./components/Screens/ScanScreen";
import HistoryScreen from "./components/Screens/HistoryScreen"; 
import SendMoneyScreen from "./components/Screens/SendMoneyScreen"; 
import PaymentSuccessScreen from "./components/Screens/PaymentSuccessScreen"; 
import BillingScreen from "./components/Screens/BillingScreen"; 
import "./App.css"; 

// Recharge Screen Placeholder
const RechargeScreen = ({ onRechargeSuccess, setCurrentPage }) => {
    const [number, setNumber] = useState('');
    const [amount, setAmount] = useState('');

    const handleRecharge = (e) => {
        e.preventDefault();
        const amountNum = parseFloat(amount);
        if (number.length !== 10 || isNaN(amountNum) || amountNum <= 0) {
            alert("Please enter valid details for Recharge.");
            return;
        }
        onRechargeSuccess(amountNum, `Mobile: ${number}`);
    };

    return (
        <div className="send-money-screen"> 
            <div className="send-header">
                <button className="back-btn" onClick={() => setCurrentPage('home')}>⬅️</button>
                <h2>Mobile Recharge</h2>
            </div>
            
            <form className="send-form app-card" onSubmit={handleRecharge}>
                <div className="input-group">
                    <label>Mobile Number (10 digits)</label>
                    <input type="tel" placeholder="Enter number" value={number} onChange={(e) => setNumber(e.target.value)} className="send-input" maxLength="10" required />
                </div>
                <div className="input-group">
                    <label>Amount (₹)</label>
                    <input type="number" placeholder="Enter Amount" value={amount} onChange={(e) => setAmount(e.target.value)} className="send-input" required min="1" />
                </div>
                <button type="submit" className="send-btn" style={{background: '#00baf2'}}>
                    Recharge ₹{amount || '0'}
                </button>
            </form>
        </div>
    );
};


function App() {
  const [currentPage, setCurrentPage] = useState("home"); 
  const [walletBalance, setWalletBalance] = useState(5000); 
  const [transactions, setTransactions] = useState([]); 
  const [lastTransactionDetails, setLastTransactionDetails] = useState(null); 
  const [currentBillType, setCurrentBillType] = useState(null); 


  const addTransaction = (type, amount, to_from) => {
    const newTransaction = {
      id: Date.now(),
      type: type, 
      amount: amount,
      to_from: to_from,
      date: new Date().toLocaleString(), 
    };
    setTransactions(prev => [newTransaction, ...prev]); 
    return newTransaction; 
  };

  // Generic DEBIT Handler
  const handleDebit = (amount, to_from, type = 'Payment') => {
    const amountNum = parseFloat(amount);
    
    if (walletBalance < amountNum) {
        alert("🚨 Insufficient Balance! Cannot complete transaction.");
        return;
    }

    setWalletBalance(prevBalance => prevBalance - amountNum);
    const newTx = addTransaction('Debit', amountNum, to_from);
    
    setLastTransactionDetails({
        amount: amountNum,
        recipient: to_from,
        date: newTx.date,
        type: type,
        id: newTx.id
    });
    setCurrentPage("success"); 
  };

  // Generic CREDIT Handler (Recharge)
  const handleRechargeSuccess = (amount, recipient) => {
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) return;
    
    setWalletBalance(prevBalance => prevBalance + amountNum);
    const newTx = addTransaction('Credit', amountNum, recipient);
    
    setLastTransactionDetails({
        amount: amountNum,
        recipient: recipient,
        date: newTx.date,
        type: 'Recharge (Credit)',
        id: newTx.id
    });
    setCurrentPage("success");
  };

  const handleScanPayment = (amount, recipient) => {
      handleDebit(amount, recipient, 'QR Scan');
  }

  const navigateToBillScreen = (billType) => {
      setCurrentBillType(billType);
      setCurrentPage('billing');
  }


  return (
    <div className="App-mobile-wrapper">
      
      <div className="content-area">
          {currentPage === "home" && (
            <HomeScreen 
                // FINAL FIX: Prop Check - Pass Number() for safety
                walletBalance={Number(walletBalance)} 
                setCurrentPage={setCurrentPage}
                onRechargeStart={() => setCurrentPage('recharge')} 
                onUtilityClick={navigateToBillScreen} 
            />
          )}
          
          {currentPage === "scan" && <ScanScreen onScanPayment={handleScanPayment} setCurrentPage={setCurrentPage} />}
          
          {currentPage === "history" && <HistoryScreen transactions={transactions} />} 
          
          {currentPage === "send" && (
            <SendMoneyScreen 
                onDebit={handleDebit} 
                setCurrentPage={setCurrentPage}
                // 💡 FIX: walletBalance prop यहां भी पास करें
                walletBalance={Number(walletBalance)}
            />
          )}
          
          {currentPage === "recharge" && (
            <RechargeScreen 
                onRechargeSuccess={handleRechargeSuccess}
                setCurrentPage={setCurrentPage}
            />
          )}

          {currentPage === "billing" && (
            <BillingScreen
                billType={currentBillType}
                onBillPayment={handleDebit} 
                setCurrentPage={setCurrentPage}
            />
          )}

          {currentPage === "success" && (
             <PaymentSuccessScreen 
                txDetails={lastTransactionDetails}
                setCurrentPage={setCurrentPage}
             />
          )}

      </div>
      
      <BottomNav currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
    </div>
  );
}

export default App;