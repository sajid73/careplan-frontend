import { Button, Checkbox, Input, InputNumber, Modal, Select } from "antd";
import React, { useState } from 'react';
import { FaPlusCircle, FaWrench } from 'react-icons/fa';
import styles from "./FeeSchedule.module.scss";

const { Option } = Select;

interface codeStruct {
  id: number,
  code?: number,
  description?: string,
  category?: string,
  amount?: number,
  salesTax?: boolean,
  disallow?: boolean,
}

const AddSchedule = () => {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [totalCode, setTotalCode] = useState(1);
  const [codeList, setCodeList] = useState<codeStruct[]>([{ id: 1 }]);
  const [feeScheduleMain, setfeeScheduleMain] = useState({});

  const handleChange = (e: any) => {
    // setfeeScheduleMain({ ...feeScheduleMain, [e.target.name]: e.target.value })
    // console.log(e.target.name);
    // console.log(e.target.value);
    console.log(e);
  }

  const handleAddSchedule = async (e: any) => {
    console.log(feeScheduleMain);
  };

  const handleCodeListChange = async (id: any, e: any) => {
    // need to convert this to if else condition for different input
    console.log("ID: ", id);
    console.log("e: ", e);
  }
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: "space-between" }}>
        <Button type="primary" className="addmember" onClick={() => setVisible(true)}>
          <FaPlusCircle /> Add Schedule
        </Button>
        <InputNumber onChange={handleChange} name="salesTax" addonBefore="Sales Tax" />
      </div>
      {/* modal section start */}
      <Modal
        title="Add Fee Schedule"
        visible={visible}
        onOk={handleAddSchedule}
        confirmLoading={loading}
        onCancel={() => setVisible(false)}
        width={700}
        footer={[
          <Button
            key="submit"
            type="primary"
            loading={loading}
            onClick={handleAddSchedule}
          >
            Save
          </Button>,
        ]}
      >
        <div className={styles.feeScheduleTopbar}>
          <Input
            onChange={handleChange}
            style={{ width: '200px' }}
            suffix={<FaWrench />}
            name="scheduleName"
            placeholder="Schedule name"
          />
          <Select size="middle" placeholder="Case Type" onChange={handleChange} style={{ width: 200 }}>
            <Option value={"cash"}>Cash</Option>
            <Option value={"insurance"}>Insurance</Option>
            <Option value={"medicare"}>Medicare</Option>
            <Option value={"personalInjury"}>Personal Injury</Option>
            <Option value={"workersComp"}>Workers Comp</Option>
          </Select>
          <Checkbox onChange={handleChange} name="discount" className={styles.feeScheduleCheckbox}>Discounts</Checkbox>
          <Button onClick={() => {
            setTotalCode(totalCode + 1);
            setCodeList([...codeList, { id: totalCode }]);
          }}><FaPlusCircle style={{ margin: '0 5px' }} /> Add Code</Button>
        </div>
        <table style={{ width: '100%', marginTop: '1rem', borderTop: '2px solid black' }}>
          <tr>
            <th>Code</th>
            <th>Description</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Sales Tax</th>
            <th>Disallow</th>
          </tr>
          {
            codeList.map(code => (<tr key={code.id}>
              <td><InputNumber name="code" placeholder="Code" onChange={(e) => handleCodeListChange(code.id, e)} /></td>
              <td><Input name="description" placeholder="Description" onChange={(e) => handleCodeListChange(code.id, e)} /></td>
              <td>
                <Select size="middle" placeholder="Category" onChange={(e) => handleCodeListChange(code.id, e)}>
                  <Option value={"adjustments"}>Adjustments</Option>
                  <Option value={"exams"}>Exams</Option>
                  <Option value={"xRays"}>X-rays</Option>
                  <Option value={"therapies"}>Therapies</Option>
                  <Option value={"addOns"}>Add Ons</Option>
                </Select>
              </td>
              <td><InputNumber name="amount" onChange={(e) => handleCodeListChange(code.id, e)} /></td>
              <td><Checkbox onChange={(e) => handleCodeListChange(code.id, e)} name="salesTax" style={{ display: 'flex', justifyContent: 'center' }}></Checkbox></td>
              <td><Checkbox onChange={(e) => handleCodeListChange(code.id, e)} name="disallow" style={{ display: 'flex', justifyContent: 'center' }}></Checkbox></td>
            </tr>))
          }
        </table>
      </Modal>
    </div>
  );
};

export default AddSchedule;