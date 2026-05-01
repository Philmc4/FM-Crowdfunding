import React from "react";
import confirmationIcon from "../assets/images/icon-check.svg";

export default function Confirmation({ closeConfirmation }) {
  return (
    <div className="confirmation-background">
      <div className="confirmation-message-main-container">
        <img src={confirmationIcon} alt="nice confirmation icon" />
        <div className="confirmation-text">
          <p className="text-3">Thanks for your support!</p>
          <p className="text-6-regular">
            Your pledge brings us one step closer to sharing Mastercraft Bamboo
            Monitor Riser worldwide. You will get an email once our campaign is
            completed.
          </p>
        </div>
        <button className="btn-pledge" onClick={closeConfirmation}>
          Got it!
        </button>
      </div>
    </div>
  );
}
