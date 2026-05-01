import React from "react";

export default function Stats() {
  return (
    <div className="stats-main-content-container">
      <div className="stats-content-container">
        <div className="numbers-container">
          <div className="total-raised">
            <p className="text-1 text-black text-center">$89,914</p>
            <p className="text-7-regular text-my-gray-500 text-center">
              of $100,000 backed
            </p>
          </div>
          <div className="stats-divider"></div>
          <div className="total-backers">
            <p className="text-1 text-black text-center">5,007</p>
            <p className="text-7-regular text-my-gray-500 text-center">
              total backers
            </p>
          </div>
          <div className="stats-divider"></div>

          <div className="days-left">
            <p className="text-1 text-black text-center">56</p>
            <p className="text-7-regular text-my-gray-500 text-center">
              days left
            </p>
          </div>
        </div>
        <div className="progress-bar">
          <div className="progress"></div>
        </div>
      </div>
    </div>
  );
}
