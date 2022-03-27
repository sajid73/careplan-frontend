import { IAddons, IExams, ISchedule, ITherapy, IXrays } from "../types";

export const users = [
  {
    email: "admin@email.com",
    name: "Dr. Shane Davidson",
    role: "administrator",
    permissions: ["insurance-tab", "fee-schedules", "build-care-plan", "patient", "team-member"],
  },
  {
    email: "test@ishtiak.com",
    name: "Ishtiak Ahmed",
    role: "management",
    permissions: ["insurance-tab", "fee-schedules"],
  },
  {
    email: "test@ishtiak.co",
    name: "Ishtiak",
    role: "management",
    permissions: ["insurance-tab"],
  },
  { email: "john@doe.com", name: "John Doe", role: "patient", permissions: [] },
  { email: "jane@doe.com", name: "Jane Doe", role: "patient", permissions: [] },
];

export const feeSchedulesData: ISchedule[] = [
  {
    _id: 1,
    scheduleName: "Personal Injury 1",
    caseType: "Cash",
    amount: 45,
    category: "Adjustment",
    code: 99021,
    description: "Demo Schedule Description",
    disallow: false,
    discount: 0,
    salesTax: false,
  },
  {
    _id: 2,
    scheduleName: "Personal Injury 2",
    caseType: "Insurance",
    amount: 48,
    category: "New Patient",
    code: 99023,
    description: "Demo Schedule Description",
    disallow: false,
    discount: 0,
    salesTax: false,
  },
  {
    _id: 3,
    scheduleName: "Personal Injury 3",
    caseType: "Insurance",
    amount: 43,
    category: "Adjustment",
    code: 99024,
    description: "Demo Schedule Description",
    disallow: false,
    discount: 0,
    salesTax: false,
  },
  {
    _id: 4,
    scheduleName: "Medicare schedule 1",
    caseType: "Medicare",
    amount: 50,
    category: "New Patient",
    code: 99041,
    description: "Demo Schedule Description",
    disallow: false,
    discount: 0,
    salesTax: false,
  },
  {
    _id: 5,
    scheduleName: "Medicare schedule 1",
    caseType: "Personal Injury",
    amount: 45.5,
    category: "New Patient",
    code: 99061,
    description: "Demo Schedule Description",
    disallow: false,
    discount: 0,
    salesTax: false,
  },
];

export const examsDemoData: IExams[] = [
  { name: "Demo Exams 1", code: 55011, cost: 35 },
  { name: "Demo Exams 2", code: 55021, cost: 44 },
  { name: "Demo Exams 3", code: 55012, cost: 45 },
];

export const xraysDemoData: IXrays[] = [
  { name: "Demo xrays 1", code: 75011, cost: 55 },
  { name: "Demo xrays 2", code: 75021, cost: 50 },
  { name: "Demo xrays 3", code: 75012, cost: 48 },
];

export const therapiesDemoData: ITherapy[] = [
  { name: "Therapy demo 1", code: 88011, cost: 24 },
  { name: "Therapy demo 2", code: 88012, cost: 30 },
];
export const addonsDemoData: IAddons[] = [
  { name: "Foam Roller", code: 33011, cost: 20 },
  { name: "Denne Roller", code: 33012, cost: 20 },
];

export const caseType = ["Personal Injury", "Insurance", "Medicare", "Cash"];
