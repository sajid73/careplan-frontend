import { Button, Input, notification, Select } from "antd";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createCarePlan,
  getAllSchedule,
  getCarePlanTypeList,
  getTemplateById,
  getTemplateList,
  updateUser
} from "../../api";
import { AppContext } from "../../states/app.context";
import { demoInsurance } from "../../states/demoDb";
import { ISchedule, Itemplate } from "../../types";
import { calculateCost } from "../../utils/calculatePay";
import { AddOnsCard } from "../Common/AddonsCard";
import { ExamsCard } from "../Common/ExamsCard";
import ScheduleCard from "../Common/ScheduleCard";
import SelectInput from "../Common/SelectInput";
import TextEditor from "../Common/TextEditor";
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
  const {
    getTotalCost,
    getCarePlan,
    user,
    cost,
    setSelectedExam,
    setSelectedTherapy,
    setSelectedXray,
    setSelectedAddons,
  } = useContext(AppContext);

  const [carePlan, setCarePlan] = useState({
    balance: 0,
    credit: 0,
    totalCost: getTotalCost(),
    totalPay: getTotalCost(),
    monthlyPay: getTotalCost() / 4,
  });
  const navigate = useNavigate();
  const [soc, setSoc] = useState();
  const [cp, setCp] = useState();
  const [pod, setPod] = useState();
  const [fs, setFs] = useState([]);
  const [allFeeSchedules, setAllFeeSchedules] = useState([]);
  const [carePlanType, setCarePlanType] = useState<any>([]);
  const [schedules, setSchedules] = useState();
  const [template, setTemplate] = useState<Itemplate[]>([]);
  const [selectedTemp, setSelectedTemp] = useState();

  const handleChange = (e: any) => {
    const updatedInfo = {
      ...carePlan,
      [e.target.name]: e.target.value,
    };
    setCarePlan(updatedInfo);
  };

  const submitCarePlan = async () => {
    const plan = getCarePlan();
    if (!soc || !cp || !pod) {
      notification["warn"]({
        message: "Select an option!",
        description: "Please select an option",
      });
      return;
    }
    const feeS: any = handleFeeScheduleSet();
    let { userCost } = calculateCost(plan, demoInsurance);
    if (userCost < 0) userCost = 0;
    const { insuranceCost } = calculateCost(plan, demoInsurance);
    const { addons, adjustments, exams, therapies, xrays } = plan;
    adjustments.feeSchedule = feeS._id;
    const updateCareP = { ...carePlan };
    updateCareP.balance *= 1;
    updateCareP.credit *= 1;
    const newCarePlan = {
      adjustments,
      ...updateCareP,
      stageOfCare: soc,
      carePlan: cp,
      phaseOfDegeneration: pod,
      addons,
      exams,
      therapies,
      xrays,
      userCost,
      insuranceCost,
      totalCost: getTotalCost(),
      totalPay: getTotalCost(),
      monthlyPay: getTotalCost() / 4,
    };
    for (const [key, value] of Object.entries(newCarePlan)) {
      if (!value) {
        notification["warn"]({
          message: "Validation error!",
          description: `Please check ${key} input field. It cann't be zero or empty`,
        });
        return;
      }
    }
    // get insurance info
    // calculate payment
    // make a careplan object
    // save careplan to database
    // console.log("Saving new care plane", newCarePlan);

    const res = await createCarePlan(newCarePlan);
    if (res?.status === 201) {
      notification["success"]({
        message: "Successful!",
        description: "Care plan added.",
      });
      if (user.currentCarePlan) {
        const currentCare = user.currentCarePlan;
        user.previousCarePlans.push(currentCare);
        const prevCare = await updateUser({
          previousCarePlans: user.previousCarePlans,
        });
      }
      const response = await updateUser({
        currentCarePlan: res.data.newPlan._id,
      });
    } else {
      notification["error"]({
        message: "Database Error!",
        description:
          "Care Plan is saved in local state. (Need to fix to save in database)",
      });
    }
  };

  const gettingFeeSchedules = async () => {
    const fsList = await getAllSchedule();
    if (fsList) {
      const result = fsList.data.schedules.map((s: any) => s.scheduleName);
      setFs(result);
      setAllFeeSchedules(fsList.data.schedules);
    }
  };

  const gettingTemplateList = async () => {
    const temp = await getTemplateList();
    if (temp) {
      setTemplate(temp);
    }
  };

  const gettingCarePlanTypes = async () => {
    const CPList = await getCarePlanTypeList();
    if (CPList) {
      setCarePlanType(CPList);
    }
  };

  const handleCarePlanType = (e: any) => {
    const plan = carePlanType.find((item: any) => item._id === e);
    setCp(plan.planName);
    setSelectedExam(plan.exams);
    setSelectedXray(plan.xrays);
    setSelectedTherapy(plan.therapies);
    setSelectedAddons(plan.addons);
  };

  const handleFeeScheduleSet = () => {
    const feeSchedule = allFeeSchedules.find(
      (element: ISchedule) => element.scheduleName == schedules
    );
    return feeSchedule;
  };

  const handleTempChange = async (value: any) => {
    const response = await getTemplateById(value);
    setSelectedTemp(response);
  };

  useEffect(() => {
    if (!user.primaryInsurance) {
      navigate("/insurance");
      notification["warn"]({
        message: "Enter insurance first",
        description: "Please add an insurance to generate care plan",
      });
    }
    gettingFeeSchedules();
    gettingCarePlanTypes();
    gettingTemplateList();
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
          {/* <SelectInput setOption={setCp} options={carePlanType} placeholder="Care Plan Name" /> */}
          <Select
            defaultValue={carePlanType[0]}
            onChange={handleCarePlanType}
            placeholder="Select care plan"
          >
            {carePlanType.map((item: any) => (
              <Select.Option key={item.id} value={item.id}>
                {item.planName}
              </Select.Option>
            ))}
          </Select>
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
          <p>$ {user.primaryInsurance?.individual_deductable}</p>
        </p>
        <p>
          <strong>Insurance Out of Pocket: </strong>
          <p>
            ${" "}
            {getTotalCost() - user.primaryInsurance?.individual_deductable <= 0
              ? 0
              : getTotalCost() - user.primaryInsurance?.individual_deductable}
          </p>
        </p>
      </div>
      <div className="care_plan_container">
        <div>
          <h2>Frequency</h2>
        </div>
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
      <br />
      Select template:{" "}
      <Select
        placeholder="Select template"
        style={{ width: 120, margin: "3rem" }}
        onChange={handleTempChange}
      >
        {template?.map((item) => (
          <Select.Option key={item._id} value={item._id}>
            {item.name}
          </Select.Option>
        ))}
      </Select>
      <TextEditor data={selectedTemp} mode="pdf" />
    </>
  );
};

export default BuildCarePlan;
