import React, { useState } from "react";
import mastercraftLogo from "../assets/images/logo-mastercraft.svg";
import { ImBookmark } from "react-icons/im";

export default function ProjectTitle({ openOnClick }) {
  const [bookmarked, setBookmarked] = useState(false);
  return (
    <div className="project-main-container">
      <div className="project-content-container">
        <img
          src={mastercraftLogo}
          alt="mastercraft logo"
          className="mastercraft-logo"
        />
        <div className="mastercraft-text-container">
          <div className="mastercraft-title">
            <h1 className="text-2 text-black text-center">
              Mastercraft Bamboo Monitor Riser
            </h1>
            <p className="text-6-regular text-my-gray-500 text-center">
              A beautiful & handcrafted monitor stand to reduce neck and eye
              strain.
            </p>
          </div>
          <div className="back-and-bookmark-container">
            <button className="btn-1" onClick={openOnClick}>
              Back this project
            </button>
            <div className="bookmark-main-container">
              {bookmarked ? (
                <button
                  onClick={() => {
                    setBookmarked(false);
                  }}
                  className="bookmark-content-active"
                >
                  <ImBookmark
                    alt="bookmark icon"
                    className="bookmark-icon-active"
                  />
                  <p className="text-6-bold text-my-green-700">Bookmark</p>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setBookmarked(true);
                  }}
                  className="bookmark-content-inactive"
                >
                  <ImBookmark
                    alt="bookmark icon"
                    className="bookmark-icon-inactive"
                  />
                  <p className="text-6-bold text-my-gray-500">Bookmark</p>
                </button>
              )}
            </div>
            {bookmarked ? (
              <ImBookmark
                onClick={() => {
                  setBookmarked(false);
                }}
                alt="bookmark icon"
                className="bookmark-icon-active-mobile"
              />
            ) : (
              <ImBookmark
                onClick={() => {
                  setBookmarked(true);
                }}
                alt="bookmark icon"
                className="bookmark-icon-inactive-mobile"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
