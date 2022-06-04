import { Button, Checkbox, Form, Input, InputNumber, Modal, notification, Select } from "antd";
import React, { useEffect, useState } from 'react';
import { FaPlusCircle, FaWrench } from 'react-icons/fa';
import { addFeeSchedule, createNewCode, getCodeList, getDefaultFeeSchedule } from "../../../api";
import { codeStruct, FeeSchedule } from "../../../types";
import styles from "./FeeSchedule.module.scss";
import SalesTax from "./SalesTax";

const { Option } = Select;


const AddSchedule = ({ fslist }: any) => {
  const [visible, setVisible] = useState(false);
  const [addCode, setAddCode] = useState(false);
  const [taxId, setTaxId] = useState('');
  const [salesTax, setSalesTax] = useState(0);
  const [defaultfs, setDefaultfs] = useState({ name: '', _id: '' });
  const [loading, setLoading] = useState(false);
  const [codeList, setCodeList] = useState<codeStruct[]>([]);
  const [feeScheduleMain, setfeeScheduleMain] = useState<FeeSchedule>({
    name: '', discount: false, caseType: "", default: false
  });

  const handleChange = (e: any) => {
    if (typeof (e) === 'string') {
      setfeeScheduleMain({ ...feeScheduleMain, caseType: e });
    } else if (e.target.checked) {
      setfeeScheduleMain({ ...feeScheduleMain, [e.target.name]: e.target.checked })
    } else {
      setfeeScheduleMain({ ...feeScheduleMain, [e.target.name]: e.target.value })
    }
  }

  const handleAddSchedule = async (e: any) => {
    const response = await addFeeSchedule(feeScheduleMain);
    if (response?.status === 200) {
      notification['success']({
        message: 'Fee Schedule added',
        description:
          `'${response.data.schedule}' Fee schedule added!`,
      });
      fslist();
      setVisible(false);
    } else {
      notification['error']({
        message: 'Something went wrong!',
        description:
          `Fee schedule is not added! Please check all input`,
      });
    }
  };

  const handleCodeListChange = async (id: any, e: any) => {
    // need to convert this to if else condition for different input
    console.log("ID: ", id);
    console.log("e: ", e);
  }
  const addingCode = async (values: any) => {
    const createdCode = await createNewCode(values);
    if (createdCode?.status === 201) {
      notification['success']({
        message: 'Code added',
        description:
          `Code ${values.code} added!`,
      });
      setAddCode(false);
    } else {
      notification['error']({
        message: 'Something went wrong!',
        description:
          `Code ${values.code} is not added!`,
      });
    }
  }
  const gettingCodeList = async () => {
    const res = await getCodeList();
    const defaultFS = await getDefaultFeeSchedule();
    const resArray = res?.data?.codeList;
    setCodeList(resArray);
    setDefaultfs(defaultFS?.data.schedule);
  }
  useEffect(() => {
    gettingCodeList();
  }, [addCode])

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Button type="primary" className="addmember" onClick={() => setVisible(true)}>
          <FaPlusCircle /> Add Schedule
        </Button>
        <SalesTax />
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
          <Button key="submit" type="primary" loading={loading} onClick={handleAddSchedule}>
            Save
          </Button>,
        ]}
      >
        <div className={styles.feeScheduleTopbar}>
          <Input
            onChange={handleChange}
            style={{ width: "200px" }}
            suffix={<FaWrench />}
            name="name"
            placeholder="Fee Schedule name"
          />
          <Select size="middle" placeholder="Case Type" onChange={handleChange} style={{ width: 200 }}>
            <Option value={"Cash"}>Cash</Option>
            <Option value={"Insurance"}>Insurance</Option>
            <Option value={"Medicare"}>Medicare</Option>
            <Option value={"Personal Injury"}>Personal Injury</Option>
            <Option value={"Worker's Comp"}>Worker&apos;s Comp</Option>
          </Select>
          <Checkbox onChange={handleChange} name="discount" className={styles.feeScheduleCheckbox}>
            Discounts
          </Checkbox>
          <Button
            onClick={() => {
              setAddCode(true);
            }}
          >
            <FaPlusCircle style={{ margin: "0 5px" }} /> Add Code
          </Button>
        </div>
        <Modal title="Add Code" visible={addCode} onCancel={() => setAddCode(false)} width={480} footer={[]}>
          <Form name="adding code" labelCol={{ span: 8 }} wrapperCol={{ span: 16 }} onFinish={addingCode}>
            <Form.Item label="Code" name={"code"} rules={[{ required: true, message: "Please input code!" }]}>
              <Input />
            </Form.Item>
            <Form.Item
              label="Description"
              name={"description"}
              rules={[{ required: true, message: "Please input description!" }]}
            >
              <Input.TextArea />
            </Form.Item>
            <Form.Item
              label="Category"
              name={"category"}
              rules={[{ required: true, message: "Please input category!" }]}
            >
              <Select size="middle" placeholder="Category">
                <Option value={"Adjustments"}>Adjustments</Option>
                <Option value={"Exams"}>Exams</Option>
                <Option value={"X-rays"}>X-rays</Option>
                <Option value={"Therapies"}>Therapies</Option>
                <Option value={"Add Ons"}>Add Ons</Option>
              </Select>
            </Form.Item>

            <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
            </Form.Item>
          </Form>
        </Modal>
        <table style={{ width: "100%", marginTop: "1rem", borderTop: "2px solid black" }}>
          <tr>
            <th>Code</th>
            <th>Description</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Sales Tax</th>
            <th>Disallow</th>
          </tr>
          {codeList.map((code) => (
            <tr key={code._id}>
              <td>{code.code}</td>
              <td>{code.description.slice(0, 15)}...</td>
              <td>{code.category}</td>
              <td>
                <InputNumber
                  disabled
                  name="amount"
                  onChange={(e) => handleCodeListChange(code._id, e)}
                  defaultValue={code?.amount?.[defaultfs._id]}
                />
              </td>
              <td>
                <Checkbox
                  disabled
                  onChange={(e) => handleCodeListChange(code._id, e)}
                  name="salesTax"
                  style={{ display: "flex", justifyContent: "center" }}
                  defaultChecked={false}
                ></Checkbox>
              </td>
              <td>
                <Checkbox
                  disabled
                  onChange={(e) => handleCodeListChange(code._id, e)}
                  name="disallow"
                  style={{ display: "flex", justifyContent: "center" }}
                  defaultChecked={false}
                ></Checkbox>
              </td>
            </tr>
          ))}
        </table>
      </Modal>
    </div>
  );
};

export default AddSchedule;