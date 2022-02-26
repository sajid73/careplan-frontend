import React from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";

type Props = {
  children: React.ReactNode;
  onClose: any;
};

export const Modal = ({ children, onClose }: Props) => {
  return (
    <div className="modal">
      <div className="close">
        <AiOutlineCloseCircle onClick={onClose} />
      </div>
      {children}
    </div>
  );
};
