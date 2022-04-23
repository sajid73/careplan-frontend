import { Button, Col, Input, Modal, notification, Row } from "antd";
import { useContext, useState } from "react";
import { FaWrench } from "react-icons/fa";
import { VscCopy } from "react-icons/vsc";
import {
  createCarePlanType,
  getAddonList,
  getExamList,
  getTherapyList,
  getXrayList,
} from "../../../api";
import { AppContext } from "../../../states/app.context";
import CareOptionsTemplate from "./CareOptionsTemplate";

export const CloneCarePlan = ({ item }: { item: any }) => {
  const {
    selectedExam,
    setSelectedExam,
    selectedAddons,
    setSelectedAddons,
    selectedTherapy,
    setSelectedTherapy,
    selectedXray,
    setSelectedXray,
  } = useContext(AppContext);
  const [builderInfo, setBuilderInfo] = useState<any>({
    visits: item.visits,
    months: item.months,
    frequency: item.frequency,
  });
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [exams, setExams] = useState(item.exams);
  const [therapies, setTherapies] = useState(item.therapies);
  const [xrays, setXrays] = useState(item.xrays);
  const [addons, setAddons] = useState(item.addons);
  const openBuilder = () => {
    setOpenModal(true);
  };

  const handleChange = async (e: any) => {
    const updatedInfo = { ...builderInfo, [e.target.name]: e.target.value };
    setBuilderInfo(updatedInfo);
  };
  const handleBuildSubmit = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // setOpenModal(false);
    }, 2000);
    const careBuilder = {
      ...builderInfo,
      exams: exams,
      addons: addons,
      therapies: therapies,
      xrays: xrays,
    };
    console.log(careBuilder);
    const res = await createCarePlanType(careBuilder);
    if (res?.status === 201) {
      setOpenModal(false);
      notification["success"]({
        message: "Care plan type added",
        description: "This care plan Cloned successfully!",
      });
    } else {
      notification["warning"]({
        message: "Failed!",
        description: "Something went wrong!",
      });
    }
  };

  const handleFrequency = (e: any) => {
    let totalVisits = 0;
    let totalWeeks = 0;
    const values = e.target.value * 1;
    const updateFrequency = {
      ...builderInfo.frequency,
      [e.target.name]: values,
    };
    for (const property in updateFrequency) {
      let times = 1;
      if (property === "fiveperweek") times = 5;
      if (property === "fourperweek") times = 4;
      if (property === "threeperweek") times = 3;
      if (property === "twoperweek") times = 2;
      if (property === "oneperweek") times = 1;
      if (property === "everyperweek") times = 7;
      totalVisits = totalVisits + updateFrequency[property] * times;
      totalWeeks = totalWeeks + updateFrequency[property];
    }
    const updatedInfo = { ...builderInfo, frequency: updateFrequency };
    updatedInfo.visits = totalVisits;
    updatedInfo.months = Math.ceil(totalWeeks / 4);
    setBuilderInfo(updatedInfo);
  };
  const handleCancel = () => {
    setOpenModal(false);
  };
  const cloneCarePlanType = () => {
    const cloned = { ...item };
    delete cloned.id;
    delete cloned._id;
    delete cloned.__v;
    cloned.planName = `Copy of ${cloned.planName}`;
    console.log("cloning care plan", cloned);
    setBuilderInfo({ ...cloned });
  };
  return (
    <>
      <Button
        type="primary"
        style={{ display: "flex", alignItems: "center", gap: "10px" }}
        onClick={openBuilder}
      >
        <VscCopy onClick={cloneCarePlanType} />
      </Button>
      <Modal
        title="Cloning Care Plan"
        visible={openModal}
        onOk={handleBuildSubmit}
        confirmLoading={loading}
        onCancel={() => setOpenModal(false)}
        width={1200}
        footer={[
          <Button key="back" onClick={handleCancel}>
            Cancel
          </Button>,
          <Button
            key="submit"
            type="primary"
            loading={loading}
            onClick={handleBuildSubmit}
          >
            Save Care Plan
          </Button>,
        ]}
      >
        <div className="care_plan_builder">
          <div className="menu">
            <div>
              <Input
                type="text"
                placeholder="Demo Care Plan"
                name="planName"
                onChange={handleChange}
                value={builderInfo.planName}
                prefix={<FaWrench />}
                required
              />
            </div>
            <div>
              <select
                placeholder="Stage of Care"
                onChange={handleChange}
                name="stageOfCare"
                defaultValue={item.stageOfCare}
                style={{ marginLeft: "1.5rem" }}
              >
                <option value="Initial Intensive Care">
                  Initial Intensive Care
                </option>
                <option value="Corrective Care">Corrective Care</option>
                <option value="Wellness Care">Wellness Care</option>
                <option value="Maintenance Care">Maintenance Care</option>
              </select>
            </div>
          </div>
          <div>
            <Row justify="start">
              <Col span={4}>
                <Row justify="start">
                  <Col>
                    Total Visits <br />
                    <Input
                      type="number"
                      className="inputNumber"
                      name="visits"
                      value={builderInfo.visits}
                      min={0}
                      onChange={handleChange}
                    />
                  </Col>
                </Row>
                <Row justify="start" style={{ marginTop: "1rem" }}>
                  <Col>
                    Total Months <br />
                    <Input
                      name="months"
                      type="number"
                      className="inputNumber"
                      value={builderInfo.months}
                      min={1}
                      onChange={handleChange}
                    />
                  </Col>
                </Row>
              </Col>
              <Col span={14}>
                <h4>Frequency</h4>
                <p>
                  5 times per week for{" "}
                  <Input
                    type="number"
                    name="fiveperweek"
                    className="inputNumber"
                    defaultValue={builderInfo.frequency.fiveperweek}
                    min={0}
                    onChange={handleFrequency}
                  />{" "}
                  week(s)
                </p>
                <p>
                  4 times per week for{" "}
                  <Input
                    type="number"
                    name="fourperweek"
                    className="inputNumber"
                    defaultValue={builderInfo.frequency.fourperweek}
                    min={0}
                    onChange={handleFrequency}
                  />{" "}
                  week(s)
                </p>
                <p>
                  3 times per week for{" "}
                  <Input
                    type="number"
                    name="threeperweek"
                    className="inputNumber"
                    defaultValue={builderInfo.frequency.threeperweek}
                    min={0}
                    onChange={handleFrequency}
                  />{" "}
                  week(s)
                </p>
                <p>
                  2 times per week for{" "}
                  <Input
                    type="number"
                    name="twoperweek"
                    className="inputNumber"
                    defaultValue={builderInfo.frequency.twoperweek}
                    min={0}
                    onChange={handleFrequency}
                  />{" "}
                  week(s)
                </p>
                <p>
                  1 times per week for{" "}
                  <Input
                    type="number"
                    name="oneperweek"
                    className="inputNumber"
                    defaultValue={builderInfo.frequency.oneperweek}
                    min={0}
                    onChange={handleFrequency}
                  />{" "}
                  week(s)
                </p>
                <p>
                  Every times per week for{" "}
                  <Input
                    type="number"
                    name="everyperweek"
                    className="inputNumber"
                    defaultValue={builderInfo.frequency.everyperweek}
                    min={0}
                    onChange={handleFrequency}
                  />{" "}
                  week(s)
                </p>
              </Col>
            </Row>
            <Row gutter={4}>
              <CareOptionsTemplate
                type="Add ons"
                gettingData={getAddonList}
                setData={setAddons}
                data={addons}
              />
              <CareOptionsTemplate
                type="Exams"
                gettingData={getExamList}
                setData={setExams}
                data={exams}
              />
              <CareOptionsTemplate
                type="Therapies"
                gettingData={getTherapyList}
                setData={setTherapies}
                data={therapies}
              />
              <CareOptionsTemplate
                type="Xrays"
                gettingData={getXrayList}
                setData={setXrays}
                data={xrays}
              />
            </Row>
          </div>
        </div>
      </Modal>
    </>
  );
};
