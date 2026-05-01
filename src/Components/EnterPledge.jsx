import React, { useState } from "react";

export default function EnterPledge({
  pledgeMinimumAmount,
  confirmationHandle,
}) {
  const [pledgeTotal, setPledgeTotal] = useState(pledgeMinimumAmount);
  return (
    <>
      <div className="pledge-top-border"></div>
      <div className="enter-pledge-main-container">
        <p className="text-7-regular text-my-gray-500">Enter your pledge</p>
        <div className="pledge-amount-and-button">
          <span data-currency="$">
            <input
              type="number"
              className="pledge-input"
              min={pledgeMinimumAmount}
              max={1000}
              value={pledgeTotal}
              onChange={(e) => {
                setPledgeTotal(e.target.value);
              }}
            />
          </span>
          <button className="btn-pledge" onClick={confirmationHandle}>
            Continue
          </button>
        </div>
      </div>
    </>
  );
}
