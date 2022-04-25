import { Button, Col, Input, Modal, notification, Row } from "antd";
import { useContext, useState } from "react";
import { FaPlusCircle, FaWrench } from "react-icons/fa";
import {
  createCarePlanType,
  getAddonList,
  getExamList,
  getTherapyList,
  getXrayList,
} from "../../../api";
import { AppContext } from "../../../states/app.context";
import CareOptionsTemplate from "./CareOptionsTemplate";

export const NewCarePlanTemplate = () => {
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
  const [builderInfo, setBuilderInfo] = useState({
    visits: 0,
    months: 0,
    frequency: {
      fiveperweek: 0,
      fourperweek: 0,
      threeperweek: 0,
      twoperweek: 0,
      oneperweek: 0,
      everyperweek: 0,
    },
  });
  const [visits, setVisits] = useState(0);
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [exams, setExams] = useState([]);
  const [therapies, setTherapies] = useState([]);
  const [xrays, setXrays] = useState([]);
  const [addons, setAddons] = useState([]);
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
        description: "This care plan added successfully!",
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
    for (const [key, value] of Object.entries(updateFrequency)) {
      let times = 1;
      if (key === "fiveperweek") times = 5;
      if (key === "fourperweek") times = 4;
      if (key === "threeperweek") times = 3;
      if (key === "twoperweek") times = 2;
      if (key === "oneperweek") times = 1;
      if (key === "everyperweek") times = 7;
      totalVisits = totalVisits + value * times;
      totalWeeks = totalWeeks + value;
    }
    const updatedInfo = { ...builderInfo, frequency: updateFrequency };
    updatedInfo.visits = totalVisits;
    updatedInfo.months = Math.ceil(totalWeeks / 4);
    setVisits(totalVisits);
    setBuilderInfo(updatedInfo);
  };
  const handleCancel = () => {
    setOpenModal(false);
  };
  return (
    <>
      <Button
        type="primary"
        style={{ display: "flex", alignItems: "center", gap: "10px" }}
        onClick={openBuilder}
      >
        <FaPlusCircle /> Add Care Plan
      </Button>
      <Modal
        title="Add Care Plan"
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
            Add Care Plan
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
                prefix={<FaWrench />}
                required
              />
            </div>
            <div>
              <select
                placeholder="Stage of Care"
                onChange={handleChange}
                name="stageOfCare"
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
            {/* <div>
              <select placeholder="Template" defaultValue={"template"}>
                <option value="template">Template</option>
                <option value="jack">Jack</option>
                <option value="lucy">Lucy</option>
                <option value="Yiminghe">yiminghe</option>
              </select>
            </div> */}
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
                      value={visits}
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
                options={selectedAddons}
                setoptions={setSelectedAddons}
                gettingData={getAddonList}
                setData={setAddons}
                data={addons}
              />
              <CareOptionsTemplate
                type="Exams"
                options={selectedExam}
                setoptions={setSelectedExam}
                gettingData={getExamList}
                setData={setExams}
                data={exams}
              />
              <CareOptionsTemplate
                type="Therapies"
                options={selectedTherapy}
                setoptions={setSelectedTherapy}
                gettingData={getTherapyList}
                setData={setTherapies}
                data={therapies}
              />
              <CareOptionsTemplate
                type="Xrays"
                options={selectedXray}
                setoptions={setSelectedXray}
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
