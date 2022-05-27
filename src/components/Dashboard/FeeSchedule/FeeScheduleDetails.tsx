import { Button, Checkbox, Form, Input, InputNumber, message, Modal, notification, Select } from "antd";
import React, { useEffect, useState } from "react";
import { AiFillStar } from "react-icons/ai";
import { FaPlusCircle, FaWrench } from "react-icons/fa";
import { createNewCode, getCodeList, getDefaultFeeSchedule, setDefaultFeeSchedule, updateCode, updateFeeSchedule } from "../../../api";
import { codeStruct } from "../../../types";
import styles from './FeeSchedule.module.scss';

const { Option } = Select;

const FeeScheduleDetails = ({ item, fslist }: any) => {
  const [scheduleModal, setScheduleModal] = useState(false);
  const [defaultfs, setDefaultfs] = useState({ name: '' });
  const [loading, setLoading] = useState(false);
  const [addCode, setAddCode] = useState(false);
  const [updateSchedule, setUpdateSchedule] = useState(item);
  const [codeList, setCodeList] = useState<codeStruct[]>([]);
  const handleChange = (e: any) => {
    const updates = { ...updateSchedule, [e.target.name]: e.target.value };
    setUpdateSchedule(updates);
  };
  const handleCodeListChange = async (id: any, e: any) => {
    let res;
    const code = codeList.find(obj => {
      return obj._id === id;
    });
    if (typeof (e) === "number") {
      res = await updateCode({
        amount: {
          ...code?.amount, [item.name]: e,
        }
      }, id);
    } else {
      res = await updateCode({
        [e.target.name]: {
          [item.name]: e.target.checked
        }
      }, id);
    }
    if (res?.status === 200) {
      // notification['success']({
      //   message: 'Code updated',
      //   description:
      //     `Code updated successful`,
      // });
      fslist();
    } else {
      notification['error']({
        message: 'Something went wrong!',
        description:
          `Something went wrong!`,
      });
    }
  }
  const handleSetDefault = async () => {
    const res = await setDefaultFeeSchedule(item._id);
    if (res?.status === 200) {
      notification['success']({
        message: 'Default set',
        description:
          `${item.name} set as default fee schedule`,
      });
      fslist();
    } else {
      notification['error']({
        message: 'Something went wrong!',
        description:
          `${item.name} is not set as default fee schedule!`,
      });
    }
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
  const handleAddSchedule = async () => {
    setLoading(true);
    const addResponse = await updateFeeSchedule(updateSchedule);
    // console.log(addResponse);
    if (addResponse) {
      setLoading(false);
      // setUpdateSchedule({});
      setScheduleModal(false);
      message.success("Fee schedule updated");
      return;
    }
    setLoading(false);
    message.error("Failed to update schedule.");
  };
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
    <>
      <tr>
        <td><FaWrench
          style={{ cursor: "pointer" }}
          onClick={() => setScheduleModal(true)}
        /></td>
        <td>{item.default ? <AiFillStar /> : ""} {item.name}</td>
        <td>{item.caseType} </td>
      </tr>
      <Modal
        title="Add Fee Schedule"
        visible={scheduleModal}
        onOk={handleAddSchedule}
        confirmLoading={loading}
        onCancel={() => setScheduleModal(false)}
        width={700}
        footer={[
          <Button
            key="defaultFS"
            type="ghost"
            onClick={handleSetDefault}
          >
            Set as default
          </Button>,
          <Button
            key="submit"
            type="primary"
            loading={loading}
            onClick={handleAddSchedule}
          >
            Save
          </Button>
        ]}
      >
        <div className={styles.feeScheduleTopbar}>
          <Input
            onChange={handleChange}
            style={{ width: '200px' }}
            suffix={<FaWrench />}
            name="name"
            placeholder="Fee Schedule name"
            defaultValue={item.name}
          />
          <Select size="middle" placeholder="Case Type" onChange={handleChange} style={{ width: 200 }} defaultValue={item.caseType}>
            <Option value={"Cash"}>Cash</Option>
            <Option value={"Insurance"}>Insurance</Option>
            <Option value={"Medicare"}>Medicare</Option>
            <Option value={"Personal Injury"}>Personal Injury</Option>
            <Option value={"Worker's Comp"}>Worker&apos;s Comp</Option>
          </Select>
          <Checkbox onChange={handleChange} name="discount" defaultChecked={item.discount} className={styles.feeScheduleCheckbox}>Discounts</Checkbox>
          <Button onClick={() => {
            setAddCode(true);
          }}><FaPlusCircle style={{ margin: '0 5px' }} /> Add Code</Button>
        </div>
        <Modal title="Add Code"
          visible={addCode}
          onCancel={() => setAddCode(false)}
          width={480}
          footer={[]}>
          <Form name="adding code" labelCol={{ span: 8 }}
            wrapperCol={{ span: 16 }} onFinish={addingCode}>
            <Form.Item label="Code" name={"code"} rules={[{ required: true, message: 'Please input code!' }]}>
              <Input />
            </Form.Item>
            <Form.Item label="Description" name={"description"} rules={[{ required: true, message: 'Please input description!' }]}>
              <Input.TextArea />
            </Form.Item>
            <Form.Item label="Category" name={"category"} rules={[{ required: true, message: 'Please input category!' }]}>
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
            codeList.map(code => (<tr key={code._id}>
              <td>{code.code}</td>
              <td>{code.description.slice(0, 15)}...</td>
              <td>{code.category}</td>
              <td><InputNumber name="amount" onChange={(e) => handleCodeListChange(code._id, e)} defaultValue={code.amount[item.name] ? code.amount[item.name] : 0} /></td>
              <td><Checkbox onChange={(e) => handleCodeListChange(code._id, e)} name="salesTax" style={{ display: 'flex', justifyContent: 'center' }} defaultChecked={code.salesTax[item.name] ? code.salesTax[item.name] : false}></Checkbox></td>
              <td><Checkbox onChange={(e) => handleCodeListChange(code._id, e)} name="disallow" style={{ display: 'flex', justifyContent: 'center' }} defaultChecked={code.disallow[item.name] ? code.disallow[item.name] : false}></Checkbox></td>
            </tr>))
          }
        </table>
      </Modal>
    </>
  );
};

export default FeeScheduleDetails;
