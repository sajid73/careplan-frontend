import { message } from "antd";

const columnsData = [
  {
    title: "Placeholder (click to copy)",
    dataIndex: "placeholder",
    key: "placeholder",
    render: (text) => (
      <em
        onClick={() => {
          navigator.clipboard.writeText(text);
          message.info(`${text} copied`, 0.5);
        }}
      >
        {text}
      </em>
    ),
  },
  {
    title: "Details",
    dataIndex: "details",
    key: "details",
  },
];

const placeholders = [
  {
    placeholder: "{totalCost}",
    details: "Total amount",
  },
  {
    placeholder: "{totalVisit}",
    details: "Total number of visit",
  },
  {
    placeholder: "{totalMonths}",
    details: "Total number of months",
  },
  {
    placeholder: "{fivePerWeek}",
    details: "5 visits per week",
  },
  {
    placeholder: "{fourPerWeek}",
    details: "4 visits per week",
  },
  {
    placeholder: "{threePerWeek}",
    details: "3 visits per week",
  },
  {
    placeholder: "{twoPerWeek}",
    details: "2 visits per week",
  },
  {
    placeholder: "{onePerWeek}",
    details: "1 visit per week",
  },
  {
    placeholder: "{everyPerWeek}",
    details: "Every day visits per week",
  },
  {
    placeholder: "{stageOfCare}",
    details: "Selected stage of care",
  },
  {
    placeholder: "{adjustmentCode}",
    details: "Adjustment Code",
  },
  {
    placeholder: "{adjustmentDefaultAmount}",
    details: "Adjustment Default Amount",
  },
  {
    placeholder: "{adjustmentTotalDefaultCost}",
    details: "Adjustment Total Default Cost",
  },
  {
    placeholder: "{adjustmentCareplanAmount}",
    details: "Adjustment Careplan Amount",
  },
  {
    placeholder: "{adjustmentTotalCareplanCost}",
    details: "Adjustment Total Careplan Amount",
  },
  {
    placeholder: "{monthlyPrice}",
    details: "Cost per months",
  },
  // {
  //   placeholder: "{stageOfCare}",
  //   details: "",
  // },
];

export { columnsData, placeholders };

