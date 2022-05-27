import axios from "axios";
import {
  IExams,
  IInsurance, ITherapy,
  IUser,
  IXrays
} from "../types";
import { IAddons } from "./../types.d";

// const base = "http://localhost:3305";
// const base = "https://secret-mesa-25481.herokuapp.com";
const base = "https://dry-wave-62399.herokuapp.com";


export const registerUser = async (user: IUser) => {
  try {
    const res = await axios.post(`${base}/users/register`, user);
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("refresh", res.data.refresh);
    if (res) return res.data.user;
  } catch (error) {
    console.log(error);
  }
};

export const refreshUser = async (refresh: string) => {
  const config = {
    headers: {
      refresh,
    },
  };
  try {
    const res = await axios.get(`${base}/users/refresh`, config);
    if (res.data) localStorage.setItem("token", res.data.token);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const loginUser = async (data: any) => {
  try {
    const res = await axios.post(`${base}/users/login`, data);
    if (res.data) localStorage.setItem("token", res.data.token);
    if (res.data) localStorage.setItem("refresh", res.data.refresh);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const getAllPatient = async () => {
  try {
    const config = {
      headers: {
        token: localStorage.getItem("token") || "",
      },
    };
    const res = await axios.get(`${base}/patients`, config);
    return res.data.patients;
  } catch (error) {
    console.log(error);
  }
};

export const getAllTeamMember = async () => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.get(`${base}/team-member`, { headers });
    return res.data.members;
  } catch (error) {
    console.log(error);
  }
};

export const updateTeamMember = async (id: string, update: any) => {
  try {
    const config = {
      headers: {
        token: localStorage.getItem("token") || "",
      },
    };
    const res = await axios.patch(`${base}/team-member/${id}`, update, config);
    console.log(res);
    return res.data.member;
  } catch (error) {
    console.log(error);
  }
};

export const addTeamMember = async (member: IUser) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.post(`${base}/team-member`, member, { headers });
    console.log(res);
    return res.data.member;
  } catch (error) {
    console.log(error);
  }
};

export const addPatient = async (member: IUser) => {
  console.log("adding patient..");
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.post(`${base}/patients`, member, { headers });
    console.log(res);
    return res.data.patient;
  } catch ({ message }) {
    console.log(message);
  }
};

export const addPrimaryInsurance = async (
  primaryInsurance: IInsurance,
  pid: string
) => {
  console.log("saving primary insurance..", pid);
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.patch(
      `${base}/patients/primaryinsurance/${pid}`,
      { primaryInsurance },
      { headers }
    );
    console.log(res);
    return res.data;
  } catch ({ message }) {
    console.log(message);
  }
};

export const addSecondaryInsurance = async (
  secondaryInsurance: IInsurance,
  pid: string
) => {
  console.log("saving secondary insurance..", pid);
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.patch(
      `${base}/patients/secondaryinsurance/${pid}`,
      { secondaryInsurance },
      { headers }
    );
    console.log(res);
    return res.data;
  } catch ({ message }) {
    console.log(message);
  }
};

export const logoutUserApi = async () => {
  try {
    const headers = {
      token: localStorage.getItem("refresh") || "",
    };
    const res = await axios.delete(`${base}/users/logout`, { headers });
    return res;
  } catch ({ message }) {
    console.log(message);
  }
};

export const changePassword = async (value: any) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.patch(`${base}/users/update-password`, value, {
      headers,
    });
    return res.status;
  } catch (error) {
    console.log(error);
    return error;
  }
};

// reset password
export const sendResetPassEmail = async (email: any) => {
  try {
    console.log(email);
    const res = await axios.post(`${base}/users/reset-password`, email);
    console.log(res);
    return res;
  } catch (error) {
    console.log(error);
    return error;
  }
};

// update reset password
export const resetPassword = async (token: any, pass: string) => {
  try {
    const res = await axios.post(`${base}/users/reset-pass/${token}`, {
      password: pass,
    });
    return res;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const updateUser = async (user: IUser) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.patch(`${base}/users/update`, user, {
      headers,
    });
    return res.status;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const getUserData = async () => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.get(`${base}/users/me`, {
      headers,
    });
    return res;
  } catch (error) {
    console.log(error);
    return error;
  }
};

// fee schedule
export const getAllSchedule = async () => {
  try {
    const config = {
      headers: {
        token: localStorage.getItem("token") || "",
      },
    };
    const res = await axios.get(`${base}/fee-schedule`, config);
    return res;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const getDefaultFeeSchedule = async () => {
  try {
    const config = {
      headers: {
        token: localStorage.getItem("token") || "",
      },
    };
    const res = await axios.get(`${base}/fee-schedule/default`, config);
    return res;
  } catch (error) {
    console.log(error);
    return error;
  }
}

export const setDefaultFeeSchedule = async (id: string) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.get(`${base}/fee-schedule/default/${id}`, { headers });
    console.log(res);
    return res;
  } catch ({ message }) {
    console.log(message);
  }
};

export const addFeeSchedule = async (schedule: any) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.post(`${base}/fee-schedule`, schedule, { headers });
    console.log(res);
    return res;
  } catch ({ message }) {
    console.log(message);
  }
};

export const updateFeeSchedule = async (schedule: any) => {
  const sID = schedule._id;
  delete schedule._id;
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.patch(`${base}/fee-schedule/${sID}`, schedule, {
      headers,
    });
    console.log(res);
    return res.data.schedule;
  } catch ({ message }) {
    console.log(message);
  }
};

// member section
export const deleteMember = async (tid: any) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.delete(`${base}/team-member/${tid}`, { headers });
    return res;
  } catch ({ message }) {
    console.log(message);
  }
};

// addons api
export const getAddonList = async () => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.get(`${base}/addons`, { headers });
    return res.data.addOnsList;
  } catch (error) {
    console.log(error);
  }
};

export const createAddOn = async (info: IAddons) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.post(`${base}/addons`, info, { headers });
    return res;
  } catch (error) {
    console.log(error);
  }
};

export const updateAddon = async (id: string, update: any) => {
  try {
    const config = {
      headers: {
        token: localStorage.getItem("token") || "",
      },
    };
    const res = await axios.patch(`${base}/addons/${id}`, update, config);
    return res;
  } catch (error) {
    console.log(error);
  }
};

export const deleteAddon = async (id: any) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.delete(`${base}/addons/${id}`, { headers });
    return res;
  } catch ({ message }) {
    console.log(message);
  }
};

// xray api
export const createXray = async (info: IXrays) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.post(`${base}/xrays`, info, { headers });
    return res;
  } catch (error) {
    console.log(error);
  }
};

export const getXrayList = async () => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.get(`${base}/xrays`, { headers });
    return res.data.XrayList;
  } catch (error) {
    console.log(error);
  }
};

export const updateXray = async (id: string, update: any) => {
  try {
    const config = {
      headers: {
        token: localStorage.getItem("token") || "",
      },
    };
    const res = await axios.patch(`${base}/xrays/${id}`, update, config);
    return res;
  } catch (error) {
    console.log(error);
  }
};

export const deleteXray = async (id: any) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.delete(`${base}/xrays/${id}`, { headers });
    return res;
  } catch ({ message }) {
    console.log(message);
  }
};

// exams api
export const getExamList = async () => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.get(`${base}/exams`, { headers });
    return res.data.examList;
  } catch (error) {
    console.log(error);
  }
};

export const createExam = async (info: IExams) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.post(`${base}/exams`, info, { headers });
    return res;
  } catch (error) {
    console.log(error);
  }
};

export const updateExam = async (id: string, update: any) => {
  try {
    const config = {
      headers: {
        token: localStorage.getItem("token") || "",
      },
    };
    const res = await axios.patch(`${base}/exams/${id}`, update, config);
    return res;
  } catch (error) {
    console.log(error);
  }
};

export const deleteExam = async (id: any) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.delete(`${base}/exams/${id}`, { headers });
    return res;
  } catch ({ message }) {
    console.log(message);
  }
};

// therapies api
export const getTherapyList = async () => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.get(`${base}/therapies`, { headers });
    return res.data.therapyList;
  } catch (error) {
    console.log(error);
  }
};

export const createTherapy = async (info: ITherapy) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.post(`${base}/therapies`, info, { headers });
    return res;
  } catch (error) {
    console.log(error);
  }
};

export const updateTherapy = async (id: string, update: any) => {
  try {
    const config = {
      headers: {
        token: localStorage.getItem("token") || "",
      },
    };
    const res = await axios.patch(`${base}/therapies/${id}`, update, config);
    return res;
  } catch (error) {
    console.log(error);
  }
};

export const deleteTherapy = async (id: any) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.delete(`${base}/therapies/${id}`, { headers });
    return res;
  } catch ({ message }) {
    console.log(message);
  }
};

// care plan api
export const createCarePlan = async (info: any) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.post(`${base}/careplan/template`, info, {
      headers,
    });
    return res;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const getPreviousCarePlan = async (id: string) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.get(`${base}/careplan/${id}`, { headers });
    return res;
  } catch (error) {
    console.log(error);
  }
};

// care plan type api
export const createCarePlanType = async (info: any) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.post(`${base}/careplan/type`, info, {
      headers,
    });
    return res;
  } catch (error) {
    console.log(error);
  }
};

export const getCarePlanTypeList = async () => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.get(`${base}/careplan/type`, { headers });
    return res.data.plansType;
  } catch (error) {
    console.log(error);
  }
};

export const updateCarePlanType = async (info: any, id: string) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.patch(`${base}/careplan/type/${id}`, info, {
      headers,
    });
    return res;
  } catch (error) {
    console.log(error);
  }
};

// template builder section
export const createNewTemplate = async (data: any) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.post(`${base}/template`, data, {
      headers,
    });
    return res;
  } catch (error) {
    console.log(error);
  }
};

export const getTemplateByType = async (type: any) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.get(`${base}/template/type/${type}`, { headers });
    return res;
  } catch (error) {
    console.log(error);
  }
};

export const getTemplateList = async () => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.get(`${base}/template`, { headers });
    return res?.data.templates;
  } catch (error) {
    console.log(error);
  }
};

export const getTemplateById = async (id: string) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.get(`${base}/template/${id}`, { headers });
    return res?.data.template;
  } catch (error) {
    return error;
  }
};

export const updateTemplate = async (data: any, id: string) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.patch(`${base}/template/${id}`, data, {
      headers,
    });
    return res;
  } catch (error) {
    return error;
  }
};

// code list section

export const getCodeList = async () => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.get(`${base}/code`, { headers });
    return res;
  } catch (error) {
    return error;
  }
}

export const createNewCode = async (data: any) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.post(`${base}/code`, data, {
      headers,
    });
    return res;
  } catch (error) {
    return error;
  }
};

export const updateCode = async (data: any, id: string) => {
  try {
    const headers = {
      token: localStorage.getItem("token") || "",
    };
    const res = await axios.patch(`${base}/code/${id}`, data, {
      headers,
    });
    return res;
  } catch (error) {
    return error;
  }
}