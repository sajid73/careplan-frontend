import { Button, Col, Input, notification, Row } from "antd";
import TextArea from "antd/lib/input/TextArea";
import { useContext, useEffect, useState } from "react";
import { getAllSchedule, getCarePlanTypeList } from "../../api";
import { AppContext } from "../../states/app.context";
import { demoInsurance } from "../../states/demoDb";
import { calculateCost } from "../../utils/calculatePay";
import { AddOnsCard } from "../Common/AddonsCard";
import { ExamsCard } from "../Common/ExamsCard";
import ScheduleCard from "../Common/ScheduleCard";
import SelectInput from "../Common/SelectInput";
import { TherapyCard } from "../Common/TherapyCard";
import { XrayCard } from "../Common/XrayCard";

const stageOfCare = [
  "Initial Intensive Care",
  "Corrective Care",
  "Wellness Care",
  "Maintenance Care",
];
const stageOfDegenration = ["normal 1", "normal 2", "normal 3", "normal 4"];

const BuildCarePlan = () => {
  const { getTotalCost, getCarePlan, user, cost } = useContext(AppContext);
  const [carePlan, setCarePlan] = useState({
    balance: 0,
    credit: 0,
    totalCost: getTotalCost(),
    totalPay: getTotalCost(),
    monthlyPay: getTotalCost() / 4,
  });
  const [soc, setSoc] = useState();
  const [cp, setCp] = useState();
  const [pod, setPod] = useState();
  const [fs, setFs] = useState([]);
  const [carePlanType, setCarePlanType] = useState([]);
  const [schedules, setSchedules] = useState();

  // useEffect(() => {
  //   const newCost = calculatePayment(demoPlan, user?.primary);
  //   console.log(newCost);
  //   setCost(newCost);
  // }, [user]);
  const handleChange = (e: any) => {
    const updatedInfo = {
      ...carePlan,
      [e.target.name]: e.target.value,
    };
    setCarePlan(updatedInfo);
  };

  const submitCarePlan = async () => {
    const plan = getCarePlan();
    // console.log(plan);
    // const { insuranceCost, userCost } = calculateCost(
    //   plan,
    //   user.primaryInsurance
    // );
    // console.log(insuranceCost);
    // console.log("user cost : ", userCost);
    if (!soc || !cp || !pod) {
      notification["warn"]({
        message: "Select an option!",
        description: "Please select an option",
      });
      return;
    }
    const newCarePlan = {
      ...carePlan,
      stageOfCare: soc,
      carePlan: cp,
      phaseOfDegeneration: pod,
      ...plan,
      schedules,
      totalCost: getTotalCost(),
      totalPay: getTotalCost(),
      monthlyPay: getTotalCost() / 4,
    };
    for (const [key, value] of Object.entries(newCarePlan)) {
      if (value === 0) {
        notification["warn"]({
          message: "Validation error!",
          description: `Please check ${key} input field. It cann't be zero or empty`,
        });
        return;
      }
    }

    console.log(newCarePlan);
    const payment = calculateCost(plan, demoInsurance);
    console.log(payment);
    // get insurance info
    // calculate payment
    // make a careplan object
    // save careplan to database
    console.log(plan);
  };

  // const res = await createCarePlan(newCarePlan);
  // if (res?.status === 404) {
  //   notification["error"]({
  //     message: "Can not submit",
  //     description: "Try again",
  //   });
  //   console.log(res.data);
  //   console.log(res.data._id);
  // } else {
  //   notification["success"]({
  //     message: "Submitting",
  //     description: "Please wait...",
  //   });
  // }
  // };

  const gettingFeeSchedules = async () => {
    const fsList = await getAllSchedule();
    if (fsList) {
      const result = fsList.map((s: any) => s.scheduleName);
      setFs(result);
    }
  };

  const gettingCarePlanTypes = async () => {
    const CPList = await getCarePlanTypeList();
    console.log(CPList);
    if (CPList) {
      const result = CPList.map((cp: any) => cp.planName);
      setCarePlanType(result);
    }
  };

  useEffect(() => {
    console.log(cost, "cost");
    gettingFeeSchedules();
    gettingCarePlanTypes();
  }, [cost]);
  return (
    <>
      <div className="builder_header">
        <span>
          <p>Stage of Care</p>
          <SelectInput
            setOption={setSoc}
            options={[...stageOfCare]}
            placeholder={stageOfCare[0]}
          />
        </span>
        <span>
          <p>Fee Schedule</p>
          <SelectInput
            setOption={setSchedules}
            options={[...fs]}
            placeholder={"Selecte Fee Schedule"}
          />
        </span>
        <span>
          <p>Care Plan</p>
          <SelectInput
            setOption={setCp}
            options={carePlanType}
            placeholder="Care Plan Name"
          />
        </span>
        <span>
          <p>Phase of Degeneration</p>
          <SelectInput
            setOption={setPod}
            size="small"
            options={stageOfDegenration}
            placeholder="phase of degen..."
          />
        </span>
        <span>
          <p>Credit:</p>
          <Input
            type="number"
            name="credit"
            placeholder="credit"
            onChange={handleChange}
            required
          />
        </span>
        <span>
          <p>Balance:</p>
          <Input
            type="number"
            name="balance"
            placeholder="balance"
            onChange={handleChange}
          />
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
        <br />
        <p>
          <strong>Insurance Coverage: </strong>
          <p>$ {user.primaryInsurance.individual_deductable}</p>
        </p>
        <p>
          <strong>Insurance Out of Pocket: </strong>
          <p>
            ${" "}
            {getTotalCost() - user.primaryInsurance.individual_deductable <= 0
              ? 0
              : getTotalCost() - user.primaryInsurance.individual_deductable}
          </p>
        </p>
      </div>
      <div className="care_plan_container">
        <ScheduleCard />
        <ExamsCard />
        <XrayCard />
        <TherapyCard />
        <AddOnsCard />{" "}
      </div>
      <Button
        type="primary"
        style={{ marginBottom: "1rem" }}
        onClick={submitCarePlan}
      >
        Add Care Plan
      </Button>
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
// function gettingFeeSchedules() {
//   throw new Error("Function not implemented.");
// }

// function cost(cost: any, arg1: string) {
//   throw new Error("Function not implemented.");
// }
