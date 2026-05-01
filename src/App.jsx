import { useState, useEffect } from "react";
import "./index.css";
import Header from "./Components/Header";
import ProjectTitle from "./Components/ProjectTitle";
import Stats from "./Components/Stats";
import About from "./Components/About";
import BackProjectModalPopup from "./Components/BackProjectModalPopup";
import Confirmation from "./Components/Confirmation";

function App() {
  const allPledges = [
    {
      title: "Pledge with no reward",
      checked: false,
      minimumAmount: "0",
      amountLeft: "100",
      noReward: true,
      description:
        "Choose to support us without a reward if you simply believe in our project. As a backer, you will be signed up to receive product updates via email.",
    },
    {
      title: "Bamboo Stand",
      checked: false,
      minimumAmount: "25",
      amountLeft: "101",
      noReward: false,
      description:
        "You get an ergonomic stand made of natural bamboo. You've helped us launch our promotional campaign, and you’ll be added to a special Backer member list.",
    },
    {
      title: "Black Edition Stand",
      checked: false,
      minimumAmount: "75",
      amountLeft: "64",
      noReward: false,
      description:
        "You get a Black Special Edition computer stand and a personal thank you. You’ll be added to our Backer member list. Shipping is included.",
    },
  ];

  const [modalOpen, setModalOpen] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState(false);

  function OpenProjectModal() {
    setModalOpen(true);
  }

  function handleConfirmationOpen() {
    setModalOpen(false);
    setConfirmationModal(true);
  }

  function handleConfirmationClose() {
    setConfirmationModal(false);
  }

  useEffect(
    function () {
      function callback(e) {
        if (e.code === "Escape") {
          setModalOpen(false);
          setConfirmationModal(false);
        }
      }
      document.addEventListener("keydown", callback);
      return function () {
        document.removeEventListener("keydown", callback);
      };
    },
    [setModalOpen, setConfirmationModal],
  );

  return (
    <main>
      {modalOpen && (
        <BackProjectModalPopup
          allPledges={allPledges}
          // modalOpen={modalOpen}
          setModalOpen={setModalOpen}
          clickConfirmation={handleConfirmationOpen}
        />
      )}
      {confirmationModal && (
        <Confirmation closeConfirmation={handleConfirmationClose} />
      )}
      <Header />
      <div className="main-content-container">
        <ProjectTitle openOnClick={OpenProjectModal} />
        <Stats />
        <About openOnClick={OpenProjectModal} allPledges={allPledges} />
      </div>
    </main>
  );
}

export default App;
