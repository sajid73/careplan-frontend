import { createContext, useEffect, useState } from "react";
import { refreshUser } from "../api";
import {
  AddonsData,
  ExamData,
  ISchedule,
  ScheduleData,
  TherapyData,
  XrayData,
} from "../types";
import { calculateCost } from "../utils/calculatePay";
import { caseType } from "./demoDb";

export const AppContext = createContext<any>({});
export const AppContextProvider = ({ children }: any) => {
  const [user, setUser] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [cost, setCost] = useState({ insuranceCost: 0, userCost: 0 });
  const [selectedData, setSelectedData] = useState<ScheduleData>({
    caseType: caseType[0],
    qty: 0,
    total: 0,
    feeSchedule: {} as ISchedule,
  });
  const [selectedExam, setSelectedExam] = useState<{ [key: string]: ExamData }>(
    {}
  );
  const [selectedXray, setSelectedXray] = useState<{ [key: string]: XrayData }>(
    {}
  );
  const [selectedTherapy, setSelectedTherapy] = useState<{
    [key: string]: TherapyData;
  }>({});
  const [selectedAddons, setSelectedAddons] = useState<{
    [key: string]: AddonsData;
  }>({});

  const getTotalCost = () => {
    const feeCost = selectedData.total;
    const addonCost = Object.values(selectedAddons)
      .map((item: any) => {
        return item.addon.cost * item.qty;
      })
      .reduce((s, n) => s + n, 0);
    const examCost = Object.values(selectedExam)
      .map((item: any) => {
        return item.exam.cost * item.qty;
      })
      .reduce((s, n) => s + n, 0);
    const therapyCost = Object.values(selectedTherapy)
      .map((item: any) => {
        return item.therapy.cost * item.qty;
      })
      .reduce((s, n) => s + n, 0);
    const xrayCost = Object.values(selectedXray)
      .map((item: any) => {
        return item.xray.cost * item.qty;
      })
      .reduce((s, n) => s + n, 0);
    return feeCost + addonCost + examCost + xrayCost + therapyCost;
  };
  const getCarePlan = () => {
    return {
      adjustments: selectedData,
      exams: selectedExam,
      xrays: selectedXray,
      addons: selectedAddons,
      therapies: selectedTherapy,
    };
  };
  const context = {
    user,
    setUser,
    loading,
    selectedData,
    setSelectedData,
    selectedExam,
    setSelectedExam,
    selectedXray,
    setSelectedXray,
    selectedTherapy,
    setSelectedTherapy,
    selectedAddons,
    setSelectedAddons,
    getTotalCost,
    getCarePlan,
    cost,
  };

  const getUser = async (refresh: string) => {
    const res = await refreshUser(refresh);
    setUser(res.user);
    setLoading(false);
  };

  useEffect(() => {
    const plan = getCarePlan();
    if (!plan) return;
    updateCost(plan);
  }, [
    selectedAddons,
    selectedData,
    selectedExam,
    selectedTherapy,
    selectedXray,
  ]);

  const updateCost = async (plan: any) => {
    const userInsurance = await user.primaryInsurance;
    let { userCost, insuranceCost } = calculateCost(plan, userInsurance);
    if (userCost < 0) {
      userCost = 0;
    } else if (insuranceCost < 0) {
      insuranceCost = 0;
    }
    setCost({ insuranceCost, userCost });
  };

  useEffect(() => {
    const refresh = localStorage.getItem("refresh");
    if (!refresh) {
      setLoading(false);
      return;
    }
    getUser(refresh);
    // const user = users.find((usr) => {
    //   return email?.includes(usr.email);
    // });
    // console.log(user, typeof email);
    // setUser(user);
    // setLoading(false);
  }, []);
  return <AppContext.Provider value={context}>{children}</AppContext.Provider>;
};
