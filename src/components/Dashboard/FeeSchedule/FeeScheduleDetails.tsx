import { Button, Checkbox, Input, message, Modal } from "antd";
import React, { useState } from "react";
import { FaWrench } from "react-icons/fa";
import { updateFeeSchedule } from "../../../api";
import { ISchedule } from "../../../types";

type Props = {
  item: ISchedule;
};

const FeeScheduleDetails = ({ item }: Props) => {
  const [scheduleModal, setScheduleModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [updateSchedule, setUpdateSchedule] = useState<ISchedule>(item);
  const handleChange = (e: any) => {
    const updates = { ...updateSchedule, [e.target.name]: e.target.value };
    setUpdateSchedule(updates);
  };
  const toggleAllow = (e: any) => {
    const { name, checked } = e.target;
    if (checked) {
      setUpdateSchedule({ ...updateSchedule, [name]: true });
    }
    if (!checked) {
      setUpdateSchedule({ ...updateSchedule, [name]: false });
    }
  };
  const validateForm = () => {
    const { scheduleName, code, description, category, cost } = updateSchedule;
    if (scheduleName && code && description && category && cost) {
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

    const addResponse = await updateFeeSchedule(updateSchedule);
    console.log(addResponse);
    if (addResponse) {
      setLoading(false);
      setUpdateSchedule({} as ISchedule);
      setScheduleModal(false);
      message.success("Fee schedule updated");
      return;
    }
    setLoading(false);
    message.error("Failed to update schedule.");
  };
  return (
    <>
      <tr>
        <td>
          <FaWrench
            style={{ cursor: "pointer" }}
            onClick={() => setScheduleModal(true)}
          />{" "}
          {item.scheduleName}
        </td>
        <td>{item.description} </td>
        <td>$ {item.cost} </td>
        <td>{item.caseType} </td>
      </tr>
      <Modal
        title="Edit Schedule"
        visible={scheduleModal}
        onOk={handleAddSchedule}
        confirmLoading={loading}
        onCancel={() => setScheduleModal(false)}
        footer={[
          <Button key="back" onClick={() => setScheduleModal(false)}>
            Cancel
          </Button>,
          <Button
            key="submit"
            type="primary"
            loading={loading}
            onClick={handleAddSchedule}
          >
            Update Schedule
          </Button>,
        ]}
      >
        <div className="form">
          <Input
            onChange={handleChange}
            value={updateSchedule.scheduleName}
            name="scheduleName"
            placeholder="Schedule name"
          />
          <Input
            onChange={handleChange}
            value={updateSchedule.description}
            name="description"
            placeholder="Description"
          />
          <Input
            onChange={handleChange}
            value={updateSchedule.category}
            name="category"
            placeholder="Category"
            type="text"
          />
          <Input
            onChange={handleChange}
            value={updateSchedule.cost}
            name="cost"
            min={0}
            type="number"
            placeholder="cost"
          />
          <Input
            onChange={handleChange}
            value={updateSchedule.code}
            name="code"
            min={0}
            type="number"
            placeholder="Code"
          />
          <Input
            onChange={handleChange}
            value={updateSchedule.caseType}
            name="caseType"
            placeholder="Case type"
            type="text"
          />
          <Input
            onChange={handleChange}
            value={updateSchedule.discount}
            name="discount"
            type="number"
            min={0}
            aria-label="Discount"
            placeholder="Discount"
          />
          <Checkbox
            onChange={toggleAllow}
            name="disallow"
            checked={updateSchedule.disallow}
          >
            Disallow
          </Checkbox>
          <br />
          <Checkbox
            onChange={toggleAllow}
            checked={updateSchedule.salesTax}
            name="salesTax"
          >
            Sales Tax
          </Checkbox>
        </div>
      </Modal>
    </>
  );
};

export default FeeScheduleDetails;
