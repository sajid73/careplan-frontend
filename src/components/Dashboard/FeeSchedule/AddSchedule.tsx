import { Button, Checkbox, Input, Modal } from "antd";
import React, { useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import { ISchedule, IUser } from "../../../types";

export const AddSchedule = () => {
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
    setNewSchedule({...newSchedule, [name]: true})
  }
  if(!checked){
    setNewSchedule({ ...newSchedule, [name]: false })
  }
  };
  const validateForm = () => {
    const { scheduleName, code, description, category, amount } = newSchedule;
    if (scheduleName && code && description && category && amount) {
      console.log("valid first name");
    }
    return true;
  };
  const handleAddMember = async () => {
    const isValid = validateForm();
    if (!isValid) {
      alert("Please fill all the information");
      return;
    }
    setLoading(true);

    // const addResponse = await addTeamMember(newMember);
    // console.log(addResponse);
    // if (addResponse) {
    //   setVisible(false);
    //   setLoading(false);
    //   setNewMember({});
    //   setMembers([...members, addResponse]);
    //   return;
    // }
    setLoading(false);
    alert("Failed to add patient. Please try again.");
  };

  const handleCancel = () => {
    console.log("Clicked cancel button");
    setVisible(false);
  };
  return (
    <div>
      <Button type="primary" onClick={showModal}>
        <FaPlusCircle /> Add Schedule
      </Button>
      <Modal
        title="Add New Schedule"
        visible={visible}
        onOk={handleAddMember}
        confirmLoading={loading}
        onCancel={handleCancel}
        footer={[
          <Button key="back" onClick={handleCancel}>
            Cancel
          </Button>,
          <Button key="submit" type="primary" loading={loading} onClick={handleAddMember}>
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
          <Input onChange={handleChange} value={newSchedule.amount} name="amount" type="number" placeholder="amount" />
          <Input onChange={handleChange} value={newSchedule.code} name="code" type="number" placeholder="Code" />
          <Input
            onChange={handleChange}
            value={newSchedule.caseType}
            name="casetype"
            placeholder="Case type"
            type="text"
          />
          <Input
            onChange={handleChange}
            value={newSchedule.discount}
            name="discount"
            type="number"
            aria-label="Discount"
          />
          <Checkbox onChange={toggleAllow} checked={newSchedule.disallow}>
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
