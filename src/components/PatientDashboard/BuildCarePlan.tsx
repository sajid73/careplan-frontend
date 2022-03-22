import { Col, Input, Row } from "antd";
import TextArea from "antd/lib/input/TextArea";
import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../states/app.context";
import { ICareplan } from "../../types";
import { calculatePayment } from "../../utils/calculatePay";
import CarePlanBuilderCard from "../Common/CarePlanBuilderCard";
import SelectInput from "../Common/SelectInput";

const stageOfCare = [
  "Initial Intensive Care",
  "Corrective Care",
  "Wellness Care",
  "Maintenance Care",
];
const stageOfDegenration = ["normal", "1", "2", "3", "4"];
export const caseType = ["Personal Injury", "Insurance", "Medicare", "Cash"];
export const demoPlan: ICareplan = {
  planName: "Care Plan 1",
  frequency: {
    fiveperweek: 0,
    fourperweek: 4,
    threeperweek: 4,
    twoperweek: 4,
    oneperweek: 8,
    everyperweek: 0,
  },
  months: 4,
  visits: 40,
  adjustments: { code: 98302, qty: 12 },
  exams: { code: 5454, qty: 1 },
  xrays: { code: 34353, qty: 2 },
  addon: [{ name: "denneroll", qty: 1 }],
  therapies: { code: 34534, qty: 0 },
};

const BuildCarePlan = () => {
  const { user } = useContext(AppContext);
  const [cost, setCost] = useState({ totalCost: 0, patientCost: 0 });

  useEffect(() => {
    const newCost = calculatePayment(demoPlan, user.primary);
    console.log(newCost);
    setCost(newCost);
  }, [user]);

  return (
    <>
      {user.primary?.company ? (
        <Row wrap={true}>
          <Col span={8}>
            <div className="grid-2">
              <label htmlFor="">Case Type:</label>
              <Input readOnly value={"Personal Injury"} />
            </div>
            <div className="grid-2">
              <label htmlFor="">Fee Schedule:</label>
              <Input readOnly value={"United"} />
            </div>
            <div className="grid-2">
              <label htmlFor="">Insurance Visits:</label>
              <Input readOnly value={user.primary.visits_allowed} />
            </div>
            <div className="grid-2">
              <label htmlFor="">Insurance Visits Left:</label>
              <Input
                readOnly
                value={user.primary.visits_allowed - user.primary.visits_used}
              />
            </div>
            <div className="grid-2">
              <label htmlFor="">Individual Deductable:</label>
              <Input readOnly value={user.primary.individual_deductable} />
            </div>
            <div className="grid-2">
              <label htmlFor="">Deductable left:</label>
              <Input
                readOnly
                value={
                  user.primary.individual_deductable -
                  user.primary.individual_deductable_Met
                }
              />
            </div>
            <div className="grid-2">
              <label htmlFor="">Family Deductable:</label>
              <Input readOnly value={user.primary.family_deductable} />
            </div>
            <div className="grid-2">
              <label htmlFor="">Family Deductable left:</label>
              <Input
                readOnly
                value={
                  user.primary.family_deductable -
                  user.primary.family_deductable_Met
                }
              />
            </div>
            {/* <SelectInput label="Family Member" options={["Number"]} placeholder="Case Type" /> */}
            <SelectInput
              label="Stage of Care"
              options={[...stageOfCare]}
              placeholder={stageOfCare[0]}
            />
            <SelectInput
              label="Care Plan"
              options={["Care Plan Name"]}
              placeholder="Care Plan Name"
            />
            <SelectInput
              label="Phase of Degeneration"
              options={stageOfDegenration}
            />
            <Input addonBefore="Credit" />
            <Input addonBefore="Balance" />
            <p>
              <strong>Total Cost:</strong> {cost.totalCost}
            </p>
            <p>
              <strong>Patient Cost:</strong> {cost.patientCost}
            </p>
          </Col>
          <Col span={16}>
            <Row wrap={true}>
              <CarePlanBuilderCard name="Adjustments" />
              <CarePlanBuilderCard name="Exams" />
              <CarePlanBuilderCard name="X-rays" />
              <CarePlanBuilderCard name="Therapies" />
              <CarePlanBuilderCard name="Add Ons" />
            </Row>
          </Col>
        </Row>
      ) : (
        ""
      )}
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
