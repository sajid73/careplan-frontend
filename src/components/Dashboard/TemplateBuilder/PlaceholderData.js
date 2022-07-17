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
    placeholder: "{fiveperweek}",
    details: "5 visits per week",
  },
  {
    placeholder: "{fourperweek}",
    details: "4 visits per week",
  },
  {
    placeholder: "{threeperweek}",
    details: "3 visits per week",
  },
  {
    placeholder: "{twoperweek}",
    details: "2 visits per week",
  },
  {
    placeholder: "{oneperweek}",
    details: "1 visit per week",
  },
  {
    placeholder: "{everyperweek}",
    details: "Every day visits per week",
  },
  {
    placeholder: "{stageOfCare}",
    details: "Selected stage of care",
  },
];

export { columnsData, placeholders };

