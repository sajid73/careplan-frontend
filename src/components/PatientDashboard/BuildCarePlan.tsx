import { Col, Input, Row } from "antd";
import TextArea from "antd/lib/input/TextArea";
import React from "react";
import CarePlanBuilderCard from "../Common/CarePlanBuilderCard";
import SelectInput from "../Common/SelectInput";

const BuildCarePlan = () => {
  return (
    <>
      <Row wrap={true}>
        <Col span={6}>
          <SelectInput
            label="Case Type"
            options={["ct", "cash"]}
            placeholder="Case Type"
          />
          <SelectInput
            label="Fee Schedule"
            options={["Fee Schedule"]}
            placeholder="Fee Schedule"
          />
          <SelectInput
            label="Insurance Visits"
            options={["Number"]}
            placeholder="Case Type"
          />
          <SelectInput
            label="Family Member"
            options={["Number"]}
            placeholder="Case Type"
          />
          <SelectInput
            label="Stage of Care"
            options={["Stage of Care"]}
            placeholder="Stage of Care"
          />
          <SelectInput
            label="Care Plan"
            options={["Care Plan Name"]}
            placeholder="Care Plan Name"
          />
          <SelectInput
            label="Phase of Degeneration"
            options={["Number"]}
            placeholder="Number"
          />
          <Input addonBefore="Credit" />
          <Input addonBefore="Balance" />
        </Col>
        <Col span={18}>
          <Row wrap={true}>
            <CarePlanBuilderCard name="Adjustments" />
            <CarePlanBuilderCard name="Exams" />
            <CarePlanBuilderCard name="X-rays" />
            <CarePlanBuilderCard name="Therapies" />
            <CarePlanBuilderCard name="Add Ons" />
          </Row>
        </Col>
      </Row>
      <Row gutter={10}>
        <Col span={12}>
          <TextArea rows={24} placeholder="PDF area" />
        </Col>
        <Col span={12}>
          <TextArea rows={24} placeholder="PDF area" />
        </Col>
      </Row>
    </>
  );
};

export default BuildCarePlan;
