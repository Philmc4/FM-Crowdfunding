import React from "react";
import Logo from "../assets/images/logo.svg";
import { IoIosClose } from "react-icons/io";

export default function MobileMenuPopup({ setOpenMenu }) {
  return (
    <div className="modal-background">
      <div className="main-mobile-menu-popup">
        <div className="mobile-menu-top-content">
          <img
            src={Logo}
            alt="logo image for this project"
            className="header-logo-image"
          />
          <IoIosClose
            alt="close modal button"
            className="close-modal-button"
            onClick={() => setOpenMenu(false)}
          />
        </div>
        <div className="mobile-menu-bottom-content">
          <div className="menu-item-with-divider">
            <p className="text-5-medium cursor-pointer">About</p>
            <div className="modal-menu-divider"></div>
          </div>
          <div className="menu-item-with-divider">
            <p className="text-5-medium cursor-pointer">Discover</p>
            <div className="modal-menu-divider"></div>
          </div>
          <div className="menu-item-with-divider">
            <p className="text-5-medium cursor-pointer">Get Started</p>
            <div className="modal-menu-divider"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
