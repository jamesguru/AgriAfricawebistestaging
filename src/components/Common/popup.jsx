import React from "react";

const PopupComponent = ({ visible, onClose, selectedImage }) => {
  return (
    visible && (
      <div className="popupModal">
        <div className="popup-content data-contents">
          <span className="close-popup" onClick={onClose}>
            &times;
          </span>
          <div className="flex-container data-popups">
            <div className="sm:w-1/5 sm:m-4 sm:py-0 py-4">
              <img src={selectedImage.src} alt={selectedImage.alt} />
            </div>
            {selectedImage.description && (
              <div
                className="data-description sm:w-4/5 p-3"
                dangerouslySetInnerHTML={{
                  __html: selectedImage.description,
                }}
              ></div>
            )}
          </div>
        </div>
      </div>
    )
  );
};

export default PopupComponent;
