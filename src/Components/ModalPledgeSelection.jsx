import EnterPledge from "./EnterPledge";

export default function ModalPledgeSelection({
  title,
  description,
  pledgeMinimumText,
  amountLeft,
  noReward,
  rewardCheck,
  rewardHandle,
  handleConfirmation,
}) {
  // const [testCheck, setTestChecked] = useState(false);

  // const handleCheckboxTest = () => {
  //   console.log("Working?");
  //   setTestChecked(!testCheck);
  // };

  return (
    <>
      <div
        className={`modal-pledge-selection-main-container ${amountLeft == 0 ? "rewards-inactive" : ""} ${rewardCheck ? "pledge-selected" : ""}`}
      >
        <div className="modal-pledge-content">
          <label htmlFor="checkbox">
            <input
              type="checkbox"
              className=""
              value={rewardCheck}
              defaultChecked={rewardCheck}
              onClick={rewardHandle}
            />
            <span
              className={`checkbox ${rewardCheck ? "checkbox-active" : ""}`}
              // className="checkbox checkbox-active"
              aria-hidden="true"
              onClick={rewardHandle}
            ></span>
          </label>

          <div className="pledge-text-container">
            <div className="all-pledge-title-content">
              <div className="pledge-title-and-amount">
                <p
                  className="text-6-bold hover:text-my-green-400 cursor-pointer text-black"
                  onClick={rewardHandle}
                >
                  {title}
                </p>
                {pledgeMinimumText && (
                  <p className="text-6-medium text-my-green-400">
                    Pledge ${pledgeMinimumText} or more
                  </p>
                )}
              </div>
              {noReward ? (
                ""
              ) : (
                <div className="pledge-days-left">
                  <p className="text-5-bold">{amountLeft}</p>
                  <p className="text-7-regular text-my-gray-500">left</p>
                </div>
              )}
            </div>

            <p className="text-6-regular text-gray-500">{description}</p>
          </div>
        </div>
        {rewardCheck && <EnterPledge confirmationHandle={handleConfirmation} pledgeMinimumAmount={pledgeMinimumText} />}
      </div>
      <div
        className={`modal-pledge-selection-main-container-mobile ${amountLeft == 0 ? "rewards-inactive" : ""}`}
      >
        <div className="modal-pledge-content">
          <div className="pledge-popup-mobile-top">
            <label htmlFor="checkbox">
              <input
                type="checkbox"
                className=""
                value={rewardCheck}
                defaultChecked={rewardCheck}
                onClick={rewardHandle}
              />
              <span
                className={`checkbox ${rewardCheck ? "checkbox-active" : ""}`}
                // className="checkbox checkbox-active"
                aria-hidden="true"
                onClick={rewardHandle}
              ></span>
            </label>
            {/* <input
              type="checkbox"
              value={rewardCheck}
              defaultChecked={rewardCheck}
              onClick={rewardHandle}
            />
            <label htmlFor="checkbox"></label> */}
            <div className="pledge-title-and-amount">
              <p className="text-6-bold text-black hover:text-my-green-400 cursor-pointer">
                {title}
              </p>
              {pledgeMinimumText && (
                <p className="text-6-medium text-my-green-400">
                  Pledge ${pledgeMinimumText} or more
                </p>
              )}
            </div>
          </div>
          <p className="text-7-regular text-gray-500">{description}</p>
          <div className="all-pledge-title-content">
            {noReward ? (
              ""
            ) : (
              <div className="pledge-days-left">
                <p className="text-5-bold">{amountLeft}</p>
                <p className="text-7-regular text-my-gray-500">left</p>
              </div>
            )}
          </div>
        </div>
        {rewardCheck && <EnterPledge pledgeMinimumAmount={pledgeMinimumText} confirmationHandle={handleConfirmation} />}
      </div>
    </>
  );
}
