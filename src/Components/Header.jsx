import React, { useEffect, useState } from "react";
import Logo from "../assets/images/logo.svg";
import HamburgerIcon from "../assets/images/icon-hamburger.svg";
import MobileMenuPopup from "./MobileMenuPopup";

export default function Header() {
  const [openMenuModal, setOpenMenuModal] = useState(false);

  useEffect(
    function () {
      function callback(e) {
        if (e.code === "Escape") {
          setOpenMenuModal(false);
        }
      }
      document.addEventListener("keydown", callback);
      return function () {
        document.removeEventListener("keydown", callback);
      };
    },
    [setOpenMenuModal],
  );

  return (
    <div className="header-main-container">
      <div className="header-overlay-container"></div>

      <div className="header-content-container">
        <img
          src={Logo}
          alt="logo image for this project"
          className="header-logo-image"
        />
        <img
          src={HamburgerIcon}
          alt="hamburger menu icon"
          className="hamburger-menu-icon"
          onClick={() => setOpenMenuModal(true)}
        />
        <header className="flex items-center gap-8">
          <p className="text-9-medium capitalize text-white">about</p>
          <p className="text-9-medium capitalize text-white">discover</p>
          <p className="text-9-medium capitalize text-white">get started</p>
        </header>
      </div>
      {openMenuModal ? <MobileMenuPopup setOpenMenu={setOpenMenuModal} /> : ""}
    </div>
  );
}
