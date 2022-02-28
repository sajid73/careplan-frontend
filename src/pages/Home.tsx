import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PatientList from "../components/Dashboard/PatientList/PatientList";
import { Layout } from "../components/Layout";
import { AppContext } from "../states/app.context";

export const Home = () => {
  const { user, loading } = useContext(AppContext);
  const navigate = useNavigate();
  useEffect(() => {
    console.log(user);
    if (loading) return;
    if (!user.email) {
      navigate("login");
    } else {
      navigate("/dashboard/team-members");
    }
  }, [user, loading]);
  return (
    <Layout>
      <main>
        <PatientList />
      </main>
    </Layout>
  );
};
