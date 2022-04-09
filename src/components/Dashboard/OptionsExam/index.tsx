import { Col, Row } from "antd";
import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  createAddOn,
  createExam,
  createTherapy,
  createXray,
  deleteAddon,
  deleteExam,
  deleteTherapy,
  deleteXray,
  getAddonList,
  getExamList,
  getTherapyList,
  getXrayList,
  updateAddon,
  updateExam,
  updateTherapy,
  updateXray,
} from "../../../api";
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
          <OptionsTemplate
            type="Add Ons"
            data={getAddonList}
            addData={createAddOn}
            updateData={updateAddon}
            deleteData={deleteAddon}
          />
        </Col>
        <Col span={8}>
          <OptionsTemplate
            type="Exams"
            data={getExamList}
            addData={createExam}
            updateData={updateExam}
            deleteData={deleteExam}
          />
        </Col>
        <Col span={8}>
          <OptionsTemplate
            type="Therapies"
            data={getTherapyList}
            addData={createTherapy}
            updateData={updateTherapy}
            deleteData={deleteTherapy}
          />
        </Col>
        <Col span={8}>
          <OptionsTemplate
            type="X-rays"
            data={getXrayList}
            addData={createXray}
            updateData={updateXray}
            deleteData={deleteXray}
          />
        </Col>
      </Row>
    </>
  );
};

export default index;
