import { Button, Col, Input, Modal, Radio, Row, Space } from "antd";
import { useState } from "react";
import { FaPlusCircle, FaWrench } from "react-icons/fa";
import { ICareplan } from "../../../types";

export const NewCarePlanTemplate = () => {
  const [newTemplate, setNewTemplate] = useState<ICareplan>({} as ICareplan);
  const [builderInfo, setBuilderInfo] = useState({
    planName: "",
    stage: "",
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
  const openBuilder = () => {
    setOpenModal(true);
  };

  const handleChange = (e: any) => {
    const updatedInfo = { ...builderInfo, [e.target.name]: e.target.value };
    setBuilderInfo(updatedInfo);
    console.log(updatedInfo);
  };
  const handleBuildSubmit = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOpenModal(false);
    }, 2000);
    console.log("Handleing submit");
    console.log(builderInfo);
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
    console.log("Clicked cancel button");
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
              />
            </div>
            <div>
              <select
                placeholder="Stage of Care"
                defaultValue={"Initial Intensive Care"}
                onChange={handleChange}
                name="stage"
                style={{ marginLeft: "1.5rem" }}
              >
                <option value="Initial Intensive Care">
                  Initial Intensive Care
                </option>
                <option value="Corrective Care">Corrective Care</option>
                <option value="Wellness Care">Wellness Care</option>
              </select>
            </div>
            <div>
              <select placeholder="Template" defaultValue={"template"}>
                <option value="template">Template</option>
                <option value="jack">Jack</option>
                <option value="lucy">Lucy</option>
                <option value="Yiminghe">yiminghe</option>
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
            <Row gutter={16}>
              <Col span={2}>
                <select placeholder="Stage of Care">
                  <option value="jack">Jack</option>
                  <option value="lucy">Lucy</option>
                  <option value="Yiminghe">yiminghe</option>
                </select>
                <Radio.Group>
                  <Space direction="vertical">
                    <Radio value={1}>option A</Radio>
                    <Radio value={2}>option B</Radio>
                    <Radio value={3}>option C</Radio>
                  </Space>
                </Radio.Group>
              </Col>
              <Col>
                Qty:
                <Input
                  type="number"
                  className="inputNumber"
                  min={0}
                  defaultValue={36}
                />
              </Col>
              <Col span={2}>
                <select placeholder="Stage of Care">
                  <option value="jack">Jack</option>
                  <option value="lucy">Lucy</option>
                  <option value="Yiminghe">yiminghe</option>
                </select>
                <Radio.Group>
                  <Space direction="vertical">
                    <Radio value={1}>option A</Radio>
                    <Radio value={2}>option B</Radio>
                    <Radio value={3}>option C</Radio>
                  </Space>
                </Radio.Group>
              </Col>
              <Col>
                Qty:
                <Input
                  type="number"
                  name="adjustmentsqty"
                  min={0}
                  className="inputNumber"
                  defaultValue={36}
                />
              </Col>
              <Col span={2}>
                <select placeholder="Stage of Care">
                  <option value="jack">Jack</option>
                  <option value="lucy">Lucy</option>
                  <option value="Yiminghe">yiminghe</option>
                </select>
                <Radio.Group>
                  <Space direction="vertical">
                    <Radio value={1}>option A</Radio>
                    <Radio value={2}>option B</Radio>
                    <Radio value={3}>option C</Radio>
                  </Space>
                </Radio.Group>
              </Col>
              <Col>
                Qty:
                <Input
                  type="number"
                  className="inputNumber"
                  min={0}
                  defaultValue={36}
                />
              </Col>
              <Col span={2}>
                <select placeholder="Stage of Care">
                  <option value="jack">Jack</option>
                  <option value="lucy">Lucy</option>
                  <option value="Yiminghe">yiminghe</option>
                </select>
                <Radio.Group>
                  <Space direction="vertical">
                    <Radio value={1}>option A</Radio>
                    <Radio value={2}>option B</Radio>
                    <Radio value={3}>option C</Radio>
                  </Space>
                </Radio.Group>
              </Col>
              <Col>
                Qty:
                <Input
                  type="number"
                  className="inputNumber"
                  min={0}
                  defaultValue={36}
                />
              </Col>
              <Col span={2}>
                <select placeholder="Stage of Care">
                  <option value="jack">Jack</option>
                  <option value="lucy">Lucy</option>
                  <option value="Yiminghe">yiminghe</option>
                </select>
                <Radio.Group>
                  <Space direction="vertical">
                    <Radio value={1}>option A</Radio>
                    <Radio value={2}>option B</Radio>
                    <Radio value={3}>option C</Radio>
                  </Space>
                </Radio.Group>
              </Col>
              <Col>
                Qty:
                <Input
                  type="number"
                  className="inputNumber"
                  min={0}
                  defaultValue={36}
                />
              </Col>
            </Row>
          </div>
        </div>
      </Modal>
    </>
  );
};
