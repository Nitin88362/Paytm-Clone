// src/components/Layout/BottomNav.js

import React from "react";
import "./BottomNav.css";

export default function BottomNav({ currentPage, setCurrentPage }) {
    
    const navItems = [
        { name: "home", label: "Home", icon: "🏠" },
        { name: "scan", label: "", icon: "📱", special: true },
        { name: "history", label: "History", icon: "⇄" },
    ];

    return (
        <div className="bottom-nav">
            {navItems.map(item => (
                <div 
                    key={item.name}
                    className={`nav-item ${currentPage === item.name ? 'active' : ''} ${item.special ? 'nav-item-special' : ''}`}
                    onClick={() => setCurrentPage(item.name)}
                >
                    {item.special ? (
                        <div className="scan-icon-wrapper">
                             <span className="scan-icon-bg">{item.icon}</span>
                        </div>
                    ) : (
                        <span className="nav-icon">{item.icon}</span>
                    )}
                    
                    {!item.special && <span className="nav-label">{item.label}</span>}
                </div>
            ))}
        </div>
    );
}