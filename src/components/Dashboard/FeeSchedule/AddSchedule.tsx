import { Button, Checkbox, Input, Modal, Select } from "antd";
import React, { useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import { addFeeSchedule } from "../../../api";
import { ISchedule, IUser } from "../../../types";

type IProps = {
  setSchedules: any;
};

const caseType = ["Personal Injury", "Insurance", "Cash", "Medicare"];

export const AddSchedule = ({ setSchedules }: IProps) => {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newSchedule, setNewSchedule] = useState<ISchedule>({});
  const showModal = () => {
    setVisible(true);
  };
  const handleChange = (e: any) => {
    const updates = { ...newSchedule, [e.target.name]: e.target.value };
    setNewSchedule(updates);
  };
  const toggleAllow = (e: any) => {
    const { name, checked } = e.target;
    if (checked) {
      setNewSchedule({ ...newSchedule, [name]: true });
    }
    if (!checked) {
      setNewSchedule({ ...newSchedule, [name]: false });
    }
  };
  const validateForm = () => {
    const { scheduleName, code, description, category, amount } = newSchedule;
    if (scheduleName && code && description && category && amount) {
      console.log("valid first name");
    }
    return true;
  };
  const handleAddSchedule = async () => {
    const isValid = validateForm();
    if (!isValid) {
      alert("Please fill all the information");
      return;
    }
    setLoading(true);

    const addResponse = await addFeeSchedule(newSchedule);
    console.log(addResponse);
    if (addResponse) {
      setVisible(false);
      setLoading(false);
      setNewSchedule({});
      setSchedules((schedules: ISchedule[]) => [...schedules, addResponse]);
      return;
    }
    setLoading(false);
    alert("Failed to add patient. Please try again.");
  };

  const handleCancel = () => {
    console.log("Clicked cancel button");
    setVisible(false);
  };
  const handleCaseType = (e: any) => {
    const updates = { ...newSchedule, caseType: e };
    setNewSchedule(updates);
  };
  return (
    <div>
      <Button type="primary" className="addmember" onClick={showModal}>
        <FaPlusCircle /> Add Schedule
      </Button>
      <Modal
        title="Add New Schedule"
        visible={visible}
        onOk={handleAddSchedule}
        confirmLoading={loading}
        onCancel={handleCancel}
        footer={[
          <Button key="back" onClick={handleCancel}>
            Cancel
          </Button>,
          <Button key="submit" type="primary" loading={loading} onClick={handleAddSchedule}>
            Add Schedule
          </Button>,
        ]}
      >
        <div className="form">
          <Input
            onChange={handleChange}
            value={newSchedule.scheduleName}
            name="scheduleName"
            placeholder="Schedule name"
          />
          <Input onChange={handleChange} value={newSchedule.description} name="description" placeholder="Description" />
          <Input
            onChange={handleChange}
            value={newSchedule.category}
            name="category"
            placeholder="Category"
            type="text"
          />
          <Input
            onChange={handleChange}
            value={newSchedule.amount}
            name="amount"
            min={0}
            type="number"
            placeholder="amount"
          />
          <Input
            onChange={handleChange}
            value={newSchedule.code}
            name="code"
            min={0}
            type="number"
            placeholder="Code"
          />
          <Select defaultValue={newSchedule.caseType} onChange={handleCaseType}>
            {caseType.map((type) => (
              <Select.Option value={type} key={type}>
                {type}{" "}
              </Select.Option>
            ))}
          </Select>
          <Input
            onChange={handleChange}
            value={newSchedule.discount}
            name="discount"
            type="number"
            min={0}
            aria-label="Discount"
            placeholder="Discount"
          />
          <Checkbox onChange={toggleAllow} name="disallow" checked={newSchedule.disallow}>
            Disallow
          </Checkbox>
          <br />
          <Checkbox onChange={toggleAllow} checked={newSchedule.salesTax} name="salesTax">
            Sales Tax
          </Checkbox>
        </div>
      </Modal>
    </div>
  );
};
