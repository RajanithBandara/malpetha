'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import './FlowerAnimation.css';

const FlowerPathStoryLoading = () => {
    useRouter();
    const [progress] = useState(0);

    return (
        <div className="loading-wrapper">
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"/>
            <div className="loading-container">
                <div className="flower-path" aria-hidden="true">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="flower">
                            {[...Array(5)].map((_, j) => (
                                <div key={j} className="petal"></div>
                            ))}
                            <div className="flower-center"></div>
                        </div>
                    ))}
                </div>

                {/* Accessible loading text */}
                <div
                    className="loading-text"
                    role="status"
                    aria-live="polite"
                    style={{
                        marginTop: 16,
                        textAlign: 'center',
                        color: '#6b7280',
                        fontSize: 16,
                        fontWeight: 500,
                    }}
                >
                    Loading stories...
                </div>
            </div>
            <div className={`completion-overlay ${progress >= 100 ? 'active' : ''}`}></div>
        </div>
    );
};

export default FlowerPathStoryLoading;
