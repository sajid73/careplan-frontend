import React, { useState } from "react";
import { AiFillSetting } from "react-icons/ai";
import { ImHome } from "react-icons/im";
import { Link } from "react-router-dom";

export const Navbar = () => {
  const [modal, setModal] = useState(false);
  const handleMenu = () => {
    setModal(!modal);
  };
  return (
    <>
      <header className="header">
        <nav>
          <div className="main_menu">
            <div>
              <Link to={"/"}>
                <ImHome />
              </Link>
            </div>

            <div>
              Dr. Shane Davidson <AiFillSetting onClick={handleMenu} />
            </div>
          </div>
          {modal && (
            <div className="drop_menu">
              <div>
                <Link to="/dashboard">User settings</Link>
                <Link to="/dashboard/patient-list">Patient List</Link>
                <Link to="/dashboard/fee-schedule">Fee Schedule</Link>
                <Link to="/dashboard/care-plans">Care Plans</Link>
              </div>
            </div>
          )}
        </nav>
      </header>
      {/* {modal && (
        <Modal onClose={() => setModal(false)}>
          <UserSettings />
        </Modal>
      )} */}
    </>
  );
};
