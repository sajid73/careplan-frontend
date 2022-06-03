import { createContext, useEffect, useState } from "react";
import { getTemplateList, refreshUser } from "../api";
import {
  AddonsData,
  ExamData,
  ISchedule,
  Itemplate,
  ScheduleData,
  TherapyData,
  XrayData
} from "../types";
import { calculateCost } from "../utils/calculatePay";
import { caseType, demoInsurance } from "./demoDb";

export const AppContext = createContext<any>({});
export const AppContextProvider = ({ children }: any) => {
  const [user, setUser] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [cost, setCost] = useState({ insuranceCost: 0, userCost: 0 });
  const [selectedCode, setSelectedCode] = useState({
    Adjustments: {},
    Exams: {},
    XRays: {},
    Therapies: {},
    AddOns: {}
  });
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
  const [templateList, setTemplateList] = useState<Itemplate[]>([]);

  const getTotalCost = () => {
    const feeCost = selectedData.total;
    const addonCost = Object.values(selectedAddons)
      .map((item: any) => {
        return item.item.cost * item.qty;
      })
      .reduce((s, n) => s + n, 0);
    const examCost = Object.values(selectedExam)
      .map((item: any) => {
        return item.item.cost * item.qty;
      })
      .reduce((s, n) => s + n, 0);
    const therapyCost = Object.values(selectedTherapy)
      .map((item: any) => {
        return item.item.cost * item.qty;
      })
      .reduce((s, n) => s + n, 0);
    const xrayCost = Object.values(selectedXray)
      .map((item: any) => {
        return item.item.cost * item.qty;
      })
      .reduce((s, n) => s + n, 0);
    return feeCost + addonCost + examCost + xrayCost + therapyCost;
  };
  const gettingTemplateBuilderList = async () => {
    const res = await getTemplateList();
    if (res) setTemplateList(res);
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
    templateList,
    gettingTemplateBuilderList,
    selectedCode, setSelectedCode
  };

  const getUser = async (refresh: string) => {
    const res = await refreshUser(refresh);
    setUser(res.user);
    setLoading(false);
  };

  const updateCost = async (plan: any) => {
    const userInsurance = await user.primaryInsurance;
    let { userCost, insuranceCost } = calculateCost(
      plan,
      userInsurance || demoInsurance
    );
    if (userCost < 0) {
      userCost = 0;
    } else if (insuranceCost < 0) {
      insuranceCost = 0;
    }
    setCost({ insuranceCost, userCost });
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

  useEffect(() => {
    const refresh = localStorage.getItem("refresh");
    if (!refresh) {
      setLoading(false);
      return;
    }
    getUser(refresh);
  }, []);
  return <AppContext.Provider value={context}>{children}</AppContext.Provider>;
};
