import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PatientList } from "../components/PatientList";
import { AppContext } from "../states/app.context";

export const Home = () => {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();
  useEffect(() => {
    if (!user.email) {
      navigate("login");
    }
  }, []);
  return (
    <div>
      <PatientList />
    </div>
  );
};
