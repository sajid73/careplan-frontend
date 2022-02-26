import React, { useState } from "react";
import { AiFillSetting } from "react-icons/ai";
import { ImHome } from "react-icons/im";
import { Link } from "react-router-dom";
import UserSettings from "./Dashboard/UserSettings/UserSettings";
import { Modal } from "./Modal";

export const Header = () => {
  const [modal, setModal] = useState(false);
  return (
    <>
      <header className="header">
        <div>
          <div>
            <Link to={"/"}>
              <ImHome />
            </Link>
          </div>

          <div>
            Dr. Shane Davidson <AiFillSetting onClick={() => setModal(true)} />
          </div>
        </div>
      </header>
      {modal && (
        <Modal onClose={() => setModal(false)}>
          <UserSettings />
        </Modal>
      )}
    </>
  );
};
