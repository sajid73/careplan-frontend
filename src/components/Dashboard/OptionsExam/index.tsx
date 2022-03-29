import { Col, Row } from "antd";
import React from "react";
import {
  createAddOn,
  createExam,
  createTherapy,
  getAddonList,
  getExamList,
  getTherapyList,
} from "../../../api";
import OptionsTemplate from "./OptionsTemplate";

const index = () => {
  return (
    <>
      <Row gutter={16}>
        <Col span={8}>
          <OptionsTemplate
            type="Add Ons"
            data={getAddonList}
            addData={createAddOn}
          />
        </Col>
        <Col span={8}>
          <OptionsTemplate
            type="Exams"
            data={getExamList}
            addData={createExam}
          />
        </Col>
        <Col span={8}>
          <OptionsTemplate
            type="Therapies"
            data={getTherapyList}
            addData={createTherapy}
          />
        </Col>
        <Col span={8}>{/* <OptionsTemplate type="" data={} /> */}</Col>
      </Row>
    </>
  );
};

export default index;
