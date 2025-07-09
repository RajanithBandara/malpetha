'use client';

import React from 'react';

const FlowerPathLoading = () => {
    return (
        <div className="loading-wrapper">
            <style jsx>{`
        .loading-wrapper {
          height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: 'Arial', sans-serif;
          overflow: hidden;
          position: relative;
        }

        .loading-container {
          text-align: center;
          position: relative;
        }

        .event-title {
          color: white;
          font-size: 2.5rem;
          font-weight: 300;
          margin-bottom: 3rem;
          opacity: 0;
          animation: fadeInTitle 2s ease-out 0.5s forwards;
          text-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }

        .flower-path {
          position: relative;
          width: 400px;
          height: 100px;
          margin: 0 auto;
        }

        .flower {
          position: absolute;
          width: 60px;
          height: 60px;
          animation: bloomCycle 3s ease-in-out infinite;
        }

        .flower:nth-child(1) { left: 0; animation-delay: 0s; }
        .flower:nth-child(2) { left: 85px; animation-delay: 0.5s; }
        .flower:nth-child(3) { left: 170px; animation-delay: 1s; }
        .flower:nth-child(4) { left: 255px; animation-delay: 1.5s; }
        .flower:nth-child(5) { left: 340px; animation-delay: 2s; }

        .petal {
          position: absolute;
          width: 20px;
          height: 35px;
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          transform-origin: 50% 100%;
        }

        .petal:nth-child(1) {
          background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
          transform: rotate(0deg) translateY(-15px);
        }
        .petal:nth-child(2) {
          background: linear-gradient(45deg, #4ecdc4, #7fdbdb);
          transform: rotate(72deg) translateY(-15px);
        }
        .petal:nth-child(3) {
          background: linear-gradient(45deg, #45b7d1, #6cc4e0);
          transform: rotate(144deg) translateY(-15px);
        }
        .petal:nth-child(4) {
          background: linear-gradient(45deg, #96ceb4, #b8dcc4);
          transform: rotate(216deg) translateY(-15px);
        }
        .petal:nth-child(5) {
          background: linear-gradient(45deg, #ffeaa7, #fdcb6e);
          transform: rotate(288deg) translateY(-15px);
        }

        .flower-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 16px;
          height: 16px;
          background: radial-gradient(circle, #f39c12, #e67e22);
          border-radius: 50%;
          z-index: 2;
        }

        .loading-text {
          color: white;
          font-size: 1.2rem;
          margin-top: 2rem;
          opacity: 0;
          animation: fadeInText 2s ease-out 1s forwards;
        }

        .dots {
          display: inline-block;
          animation: dots 1.5s infinite;
        }

        .progress-bar {
          width: 300px;
          height: 4px;
          background: rgba(255,255,255,0.2);
          border-radius: 2px;
          margin: 2rem auto 0;
          overflow: hidden;
          position: relative;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #ffeaa7);
          border-radius: 2px;
          animation: progress 6s ease-in-out infinite;
          transform: translateX(-100%);
        }

        .floating-petal {
          position: absolute;
          width: 10px;
          height: 15px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          animation: float 8s infinite linear;
        }

        .floating-petal:nth-child(1) { left: 10%; animation-delay: 0s; }
        .floating-petal:nth-child(2) { left: 20%; animation-delay: 1s; }
        .floating-petal:nth-child(3) { left: 30%; animation-delay: 2s; }
        .floating-petal:nth-child(4) { left: 40%; animation-delay: 3s; }
        .floating-petal:nth-child(5) { left: 50%; animation-delay: 4s; }
        .floating-petal:nth-child(6) { left: 60%; animation-delay: 5s; }
        .floating-petal:nth-child(7) { left: 70%; animation-delay: 6s; }
        .floating-petal:nth-child(8) { left: 80%; animation-delay: 7s; }
        .floating-petal:nth-child(9) { left: 90%; animation-delay: 8s; }

        @keyframes fadeInTitle {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInText {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes bloomCycle {
          0% { transform: scale(0.3) rotate(0deg); opacity: 0.5; }
          50% { transform: scale(1) rotate(180deg); opacity: 1; }
          100% { transform: scale(0.3) rotate(360deg); opacity: 0.5; }
        }

        @keyframes dots {
          0%, 20% { color: rgba(255,255,255,0.4); }
          40% { color: white; }
          60% { color: rgba(255,255,255,0.4); }
          80%, 100% { color: rgba(255,255,255,0.4); }
        }

        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        @keyframes float {
          0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 0.7; }
          90% { opacity: 0.7; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }

        @media (max-width: 768px) {
          .event-title {
            font-size: 2rem;
          }
          .flower-path {
            width: 320px;
            transform: scale(0.8);
          }
          .progress-bar {
            width: 250px;
          }
        }
      `}</style>

            {/* Floating petals background */}
            {[...Array(9)].map((_, i) => (
                <div key={i} className="floating-petal"></div>
            ))}

            <div className="loading-container">
                <h1 className="event-title">Flower Path I Never Know</h1>

                <div className="flower-path">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="flower">
                            {[...Array(5)].map((_, j) => (
                                <div key={j} className="petal"></div>
                            ))}
                            <div className="flower-center"></div>
                        </div>
                    ))}
                </div>

                <div className="loading-text">
                    Loading<span className="dots">...</span>
                </div>

                <div className="progress-bar">
                    <div className="progress-fill"></div>
                </div>
            </div>
        </div>
    );
};

export default FlowerPathLoading;