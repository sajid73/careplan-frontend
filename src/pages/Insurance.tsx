import { Col, Row } from "antd";
import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { addPrimaryInsurance, addSecondaryInsurance } from "../api";
import NewInsurance from "../components/PatientDashboard/NewInsurance";
import { PrimaryInsurance } from "../components/PatientDashboard/PrimaryInsurance";
import { AppContext } from "../states/app.context";

export const Insurance = () => {
  const { user } = useContext(AppContext);
  console.log(user.primaryInsurance);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user.email) navigate("/login");
    if (user?.role !== "patient") navigate("/");
  }, [user]);
  if (user.primaryInsurance.company) {
    return (
      <Row>
        <Col xs={24} sm={24} md={24} lg={11} xl={11}>
          <PrimaryInsurance
            type="Primary Insurance"
            insurance={user.primaryInsurance}
          />
        </Col>
        {user.secondaryInsurance?.company ? (
          <Col xs={24} sm={24} md={24} lg={11} xl={11}>
            <PrimaryInsurance
              type="Secondary Insurance"
              insurance={user.secondaryInsurance}
            />
          </Col>
        ) : (
          <NewInsurance addInsurance={addSecondaryInsurance} />
        )}
      </Row>
    );
  }
  return <NewInsurance addInsurance={addPrimaryInsurance} />;
};
