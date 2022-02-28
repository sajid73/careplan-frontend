import { Select } from "antd";
import React from "react";

const { Option } = Select;

interface selectProps {
  label: String;
  opt: {
    data: [];
  };
}

const SelectInput = ({ label, opt }: selectProps) => {
  const handleChange = (value: any) => {
    console.log(`selected ${value}`);
  };
  return (
    <>
      <Select
        defaultValue="lucy"
        style={{ width: 120 }}
        onChange={handleChange}
      >
        <Option value="jack">Jack</Option>
        <Option value="lucy">Lucy</Option>
        <Option value="Yiminghe">yiminghe</Option>
      </Select>
    </>
  );
};

export default SelectInput;
