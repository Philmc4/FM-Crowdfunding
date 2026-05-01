import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";
import ModalPledgeSelection from "./ModalPledgeSelection";

export default function BackProjectModalPopup({
  setModalOpen,
  clickConfirmation,
  allPledges,
}) {
  const [pledgeChecked, setPledgeChecked] = useState(allPledges);

  const onHandleRewardSelect = (index) => {
    // console.log({ index });
    setPledgeChecked(
      pledgeChecked.map((pledges, currentIndex) => {
        return currentIndex === index
          ? { ...pledges, checked: !pledges.checked }
          : pledges;
      }),
    );
  };

  return (
    <div className="pledge-modal-background">
      <div className="project-modal-main-container">
        <div className="modal-top-container">
          <IoMdClose
            onClick={() => {
              setModalOpen(false);
            }}
            className="project-modal-close-icon"
            alt="project-modal-close-icon"
          />

          <p className="text-3 text-black">Back this project</p>
          <p className="text-6-regular text-my-gray-500">
            Want to support us in bringing Mastercraft Bamboo Monitor Riser out
            in the world?{" "}
          </p>
        </div>
        <div className="project-pledges-container">
          {pledgeChecked.map((pledge, index) => {
            return (
              <ModalPledgeSelection
                handleConfirmation={clickConfirmation}
                title={pledge.title}
                isChecked={pledge.checked}
                description={pledge.description}
                amountLeft={pledge.amountLeft}
                pledgeMinimumText={pledge.minimumAmount}
                noReward={pledge.noReward}
                rewardCheck={pledge.checked}
                rewardHandle={() => onHandleRewardSelect(index)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
