export default function Rewards({
  rewardTitle,
  pledgeAmount,
  description,
  daysLeft,
  rewardActive,
  openModal,
}) {
  // {{rewardActive ? "rewards-main-container" : "rewards-inactive">}}
  return (
    <div
      className={`rewards-main-container ${rewardActive ? "" : "rewards-inactive"}`}
    >
      <div className="rewards-top-content">
        <div className="rewards-item-title">
          <p className="text-5-bold text-black">{rewardTitle}</p>
          <p className="text-7-medium text-my-green-400">
            Pledge {pledgeAmount} or more
          </p>
        </div>
        <p className="text-6-regular text-my-gray-500">{description}</p>
      </div>
      <div className="rewards-bottom-content">
        <div className="rewards-days-left">
          <p className="text-1 text-black">{daysLeft}</p>
          <p className="text-7-regular text-my-gray-500">left</p>
        </div>
        {rewardActive ? (
          <button className="btn-1" onClick={openModal}>
            Select Reward
          </button>
        ) : (
          <button className="btn-2">Out of stock</button>
        )}
      </div>
    </div>
  );
}
