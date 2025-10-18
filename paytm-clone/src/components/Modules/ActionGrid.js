// src/components/Modules/ActionGrid.js

import React from 'react';

// FIX: items को default empty array दें
export default function ActionGrid({ items = [], onRechargeClick, onUtilityClick }) { 
    
    const handleMockClick = (item) => {
        alert(`Navigating to: ${item.label} screen (Mock)`);
    };
    
    return (
        <div className="action-grid">
            {items.map((item, index) => (
                <div 
                    key={index} 
                    className="action-item"
                    onClick={() => {
                        if (item.action === 'recharge' && onRechargeClick) {
                            onRechargeClick();
                        } 
                        else if (item.action === 'utilityClick' && onUtilityClick) {
                            onUtilityClick(item.type); 
                        }
                        else {
                            handleMockClick(item); 
                        }
                    }}
                >
                    <span className="action-icon">{item.icon}</span>
                    <span className="action-label">{item.label}</span>
                </div>
            ))}
        </div>
    );
}