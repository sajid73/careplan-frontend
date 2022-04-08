import { Col, Input, Spin } from "antd";
import React, { useEffect, useState } from "react";
import { IExams } from "../../../types";

const CareOptionsTemplate = ({
  type,
  options,
  setoptions,
  gettingData,
  setData,
  data,
}: any) => {
  const [values, setValues] = useState<IExams[]>([]);

  const isChecked = (code: number | string): boolean => {
    return !!options[code];
  };

  const handleCheck = (e: any, item: IExams) => {
    const { value, checked } = e.target;
    if (checked) {
      setoptions({ ...options, [value]: { item, qty: 1 } });
      data.push({
        code: item.code,
        cost: item.cost,
        qty: 1,
        companyCost: { ...item.companyCost },
      });
      setData(data);
    } else {
      const newSelection = { ...options };
      delete newSelection[value];
      setoptions(newSelection);
      const found = data.find((element: any) => element.code === item.code);
      const index = data.indexOf(found);
      data.splice(index, 1);
    }
  };

  const handleQty = (e: any, code: number | string) => {
    if (options[code]) {
      const update = { ...options[code], qty: e.target.valueAsNumber };
      setoptions({ ...options, [code]: update });
    }
    const found = data.find((element: any) => element.code === code);
    const index = data.indexOf(found);
    data.splice(index, 1);
    data.push({
      code: found.code,
      cost: found.cost,
      qty: e.target.valueAsNumber,
      companyCost: { ...found.companyCost },
    });
    setData(data);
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
      <Col span={2} style={{ minWidth: "200px", margin: "5px 20px" }}>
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
                value={options[item.code]?.qty || 0}
              />{" "}
            </div>
          </div>
        ))}
      </Col>
    </Spin>
  );
};

export default CareOptionsTemplate;
