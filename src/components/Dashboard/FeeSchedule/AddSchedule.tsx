import { Button, Checkbox, Input, InputNumber, Modal, Select } from "antd";
import React, { useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import { addFeeSchedule } from "../../../api";
import { CompanyCost, ISchedule } from "../../../types";
<<<<<<< HEAD
=======
import { CompanyCost, ISchedule, IUser } from "../../../types";
>>>>>>> 2455ef8bc79d98c531a647d831e761d7b6f22613

type IProps = {
  setSchedules: any;
};

const caseType = ["Personal Injury", "Insurance", "Cash", "Medicare"];

export const AddSchedule = ({ setSchedules }: IProps) => {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newSchedule, setNewSchedule] = useState<ISchedule>({} as ISchedule);

  const [allCompanyCost, setAllCompanyCost] = useState<CompanyCost>({});
  const [companyCost, setCompanyCost] = useState<CompanyCost>({});
<<<<<<< HEAD
=======

>>>>>>> 2455ef8bc79d98c531a647d831e761d7b6f22613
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
    const { scheduleName, code, description, category, cost } = newSchedule;
    if (scheduleName && code && description && category && cost) {
      console.log("valid first name");
    }
    return true;
  };
  const handleCompanyName = (e: any) => {
<<<<<<< HEAD
    setCompanyCost({
      [e.target.value]: companyCost[Object.keys(companyCost)?.[0]] || 0,
    });
=======
    setCompanyCost({ [e.target.value]: companyCost[Object.keys(companyCost)?.[0]] || 0 });
>>>>>>> 2455ef8bc79d98c531a647d831e761d7b6f22613
  };
  const handleCompanyCost = (cost: number) => {
    setCompanyCost({ [Object.keys(companyCost)?.[0]]: cost });
  };

  const isCompanyExists = () => {
    if (Object.keys(companyCost)[0] in allCompanyCost) return true;
    return false;
  };

  const addCompanyCost = () => {
    const isExisting = isCompanyExists();
    if (isExisting) {
      alert("company name already exists");
      return;
    }
    setAllCompanyCost({ ...allCompanyCost, [Object.keys(companyCost)[0]]: Object.values(companyCost)[0] });
    setCompanyCost({});
  };

  const handleAddSchedule = async () => {
    const isValid = validateForm();
    if (!isValid) {
      alert("Please fill all the information");
      return;
    }
    setLoading(true);

    const addResponse = await addFeeSchedule({ ...newSchedule, companyCost: allCompanyCost });
    console.log(addResponse);
    if (addResponse) {
      setVisible(false);
      setLoading(false);
      setNewSchedule({} as ISchedule);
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
          <Button
            key="submit"
            type="primary"
            loading={loading}
            onClick={handleAddSchedule}
          >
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
          <Input
            onChange={handleChange}
            value={newSchedule.description}
            name="description"
            placeholder="Description"
          />
          <Input
            onChange={handleChange}
            value={newSchedule.category}
            name="category"
            placeholder="Category"
            type="text"
          />
          <Input
            onChange={handleChange}
            value={newSchedule.code}
            name="code"
            min={0}
            type="number"
            placeholder="Code"
          />
          <Input
            onChange={handleChange}
            value={newSchedule.cost}
            name="cost"
            min={0}
            type="number"
            placeholder="cost"
          />
          <div>
            <Input
              type="text"
              value={Object.keys(companyCost)?.[0] || ""}
              onChange={handleCompanyName}
              placeholder="Enter company name"
            />
            <InputNumber
              min={0}
              value={companyCost[Object.keys(companyCost)?.[0]] || 0}
              placeholder="Company cost"
              onChange={handleCompanyCost}
            />
            <button type="button" onClick={addCompanyCost}>
              Add Company Cost
            </button>
          </div>
          <div>
            {Object.keys(allCompanyCost)?.map((cost) => (
              <p key={cost}>
                <strong>{cost}</strong>: {allCompanyCost[cost]}{" "}
              </p>
            ))}
          </div>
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
          <Checkbox
            onChange={toggleAllow}
            name="disallow"
            checked={newSchedule.disallow}
          >
            Disallow
          </Checkbox>
          <br />
          <Checkbox
            onChange={toggleAllow}
            checked={newSchedule.salesTax}
            name="salesTax"
          >
            Sales Tax
          </Checkbox>
        </div>
      </Modal>
    </div>
  );
};
