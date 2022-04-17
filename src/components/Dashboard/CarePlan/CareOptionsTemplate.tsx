import { Col, Input, Spin } from "antd";
import React, { useEffect, useState } from "react";
import { IExams } from "../../../types";

const CareOptionsTemplate = ({ type, gettingData, setData, data }: any) => {
  const [values, setValues] = useState<IExams[]>([]);
  const isChecked = (code: number | string): boolean => {
    return code in data;
  };

  const handleCheck = (e: any, item: IExams) => {
    const { value, checked } = e.target;
    if (checked) {
      const item = values.find((it) => it.code == value);
      setData({ ...data, [value]: { item, qty: 1 } });
    } else {
      const newData = { ...data };
      delete newData[value];
      setData(newData);
    }
  };

  const handleQty = (e: any, code: number | string) => {
    const item = { ...data[code], qty: e.target.value };
    setData({ ...data, [code]: item });
  };

  const getData = async () => {
    const valueList = await gettingData();
    if (valueList) setValues(valueList);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <Spin tip="Loading..." spinning={values.length === 0 ? true : false}>
      {/* <div style={{ margin: "5px 20px" }}> */}
      <b>{type}</b>
      {values.map((item: any) => (
        <div key={item.code} className="flex" style={{ margin: "10px 0" }}>
          <div className="flex">
            <input
              type="checkbox"
              value={item.code}
              onClick={(e) => handleCheck(e, item)}
              checked={isChecked(item.code)}
              key={item.code}
            />
            {item.code}
          </div>
          <div>
            {" "}
            <Input
              size="small"
              disabled={!isChecked(item.code)}
              type="number"
              onChange={(e) => handleQty(e, item.code)}
              min={1}
              value={data[item.code]?.qty || 0}
            />{" "}
          </div>
        </div>
      ))}
      {/* </div> */}
    </Spin>
  );
};

export default CareOptionsTemplate;
