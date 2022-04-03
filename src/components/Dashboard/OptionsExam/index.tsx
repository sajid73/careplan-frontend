import { Col, Row } from "antd";
import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createAddOn, createExam, createTherapy, getAddonList, getExamList, getTherapyList } from "../../../api";
import { AppContext } from "../../../states/app.context";
import OptionsTemplate from "./OptionsTemplate";

const index = () => {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user.email) navigate("/login");
    if (user?.role === "patient") navigate("/");
  }, [user]);
  return (
    <>
      <Row gutter={16}>
        <Col span={8}>
          <OptionsTemplate type="Add Ons" data={getAddonList} addData={createAddOn} />
        </Col>
        <Col span={8}>
          <OptionsTemplate type="Exams" data={getExamList} addData={createExam} />
        </Col>
        <Col span={8}>
          <OptionsTemplate type="Therapies" data={getTherapyList} addData={createTherapy} />
        </Col>
        <Col span={8}>{/* <OptionsTemplate type="" data={} /> */}</Col>
      </Row>
    </>
  );
};

export default index;
