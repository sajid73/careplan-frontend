import { Col, Input, Row } from "antd";
import TextArea from "antd/lib/input/TextArea";
import { useContext, useEffect } from "react";
import { AppContext } from "../../states/app.context";
import { demoInsurance } from "../../states/demoDb";
import { calculateCost } from "../../utils/calculatePay";
import { AddOnsCard } from "../Common/AddonsCard";
import { ExamsCard } from "../Common/ExamsCard";
import ScheduleCard from "../Common/ScheduleCard";
import SelectInput from "../Common/SelectInput";
import { TherapyCard } from "../Common/TherapyCard";
import { XrayCard } from "../Common/XrayCard";

const stageOfCare = ["Initial Intensive Care", "Corrective Care", "Wellness Care", "Maintenance Care"];
const stageOfDegenration = ["normal 1", "normal 2", "normal 3", "normal 4"];
// export const demoPlan: ICareplan = {
//   planName: "Care Plan 1",
//   frequency: {
//     fiveperweek: 0,
//     fourperweek: 4,
//     threeperweek: 4,
//     twoperweek: 4,
//     oneperweek: 8,
//     everyperweek: 0,
//   },
//   months: 4,
//   visits: 40,
//   adjustments: { code: 98302, qty: 12 },
//   exams: { code: 5454, qty: 1 },
//   xrays: { code: 34353, qty: 2 },
//   addon: [{ name: "denneroll", qty: 1 }],
//   therapies: { code: 34534, qty: 0 },
// };

const BuildCarePlan = () => {
  const { getTotalCost, getCarePlan, cost } = useContext(AppContext);

  // useEffect(() => {
  //   const newCost = calculatePayment(demoPlan, user?.primary);
  //   console.log(newCost);
  //   setCost(newCost);
  // }, [user]);

  const saveCarePlan = () => {
    const plan = getCarePlan();
    const payment = calculateCost(plan, demoInsurance);
    console.log(payment);
    // get insurance info
    // calculate payment
    // make a careplan object
    // save careplan to database
    console.log(plan);
  };

  useEffect(() => {
    console.log(cost, "cost");
  }, [cost]);
  return (
    <>
      <div className="builder_header">
        <span>
          <p>Stage of Care</p>
          <SelectInput options={[...stageOfCare]} placeholder={stageOfCare[0]} />
        </span>
        <span>
          <p>Care Plan</p>
          <SelectInput options={["Care Plan Name"]} placeholder="Care Plan Name" />
        </span>
        <span>
          <p>Phase of Degeneration</p>
          <SelectInput size="small" options={stageOfDegenration} placeholder="phase of degen..." />
        </span>
        <span>
          <p>Credit:</p>
          <Input type="number" placeholder="credit" />
        </span>
        <span>
          <p>Balance:</p>
          <Input type="number" placeholder="balance" />
        </span>
        <p>
          <strong>Total Cost:</strong>
          <p>{getTotalCost()}</p>
        </p>
        <p>
          <strong>Patient Cost:</strong>
          <p>{cost.userCost}</p>
        </p>
        <p>
          <strong>1x Payment:</strong>
          <p>{cost.userCost}</p>
        </p>
        <p>
          <strong>Monthly:</strong>
          <p>{cost.userCost / 4}</p>
        </p>
        <p>
          <button onClick={saveCarePlan}>Save Plan</button>
        </p>
      </div>
      <div className="care_plan_container">
        <ScheduleCard />
        <ExamsCard />
        <XrayCard />
        <TherapyCard />
        <AddOnsCard />{" "}
      </div>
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
