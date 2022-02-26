import React, { useState } from "react";
import { BsSearch } from "react-icons/bs";
import { FaPlusCircle } from "react-icons/fa";
import { AiFillSetting } from "react-icons/ai";
import { ImHome } from "react-icons/im";
import { Modal } from "./Modal";
import { Link } from "react-router-dom";
import UserSettings from "./Dashboard/UserSettings/UserSettings";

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
