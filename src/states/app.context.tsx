import React, { createContext, useEffect, useState } from "react";
import { refreshUser } from "../api";
import { IExams, ISchedule, ITherapy, IXrays } from "../types";
import { caseType } from "./demoDb";

type ScheduleData = {
  caseType?: string;
  feeSchedule?: ISchedule;
  quantity: number;
  total: number;
};

export type ExamData = {
  exam: IExams;
  qty: number;
};
export type XrayData = {
  xray: IXrays;
  qty: number;
};
export type TherapyData = {
  therapy: ITherapy;
  qty: number;
};

export type AddonsData = {
  therapy: ITherapy;
  qty: number;
};

export const AppContext = createContext<any>({});
export const AppContextProvider = ({ children }: any) => {
  const [user, setUser] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [selectedData, setSelectedData] = useState<ScheduleData>({
    caseType: caseType[0],
    quantity: 0,
    total: 0,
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
  };

  const getUser = async (refresh: string) => {
    const res = await refreshUser(refresh);
    setUser(res.user);
    setLoading(false);
  };

  useEffect(() => {
    console.log(context);
  }, []);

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
