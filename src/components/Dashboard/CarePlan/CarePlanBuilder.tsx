import { Button, Col, Input, Modal, Radio, Row, Select, Space } from "antd";
import { useState } from "react";
import { FaPlusCircle, FaWrench } from "react-icons/fa";
import { ICareplan } from "../../../types";

export const NewCarePlanTemplate = () => {
  const [editName, setEditName] = useState(false);
  const [newTemplate, setNewTemplate] = useState<ICareplan>({} as ICareplan);
  const [builderInfo, setBuilderInfo] = useState({});
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const openBuilder = () => {
    setOpenModal(true);
  };

  const handleChange = (e: any) => {
    const updatedInfo = { ...builderInfo, [e.target.name]: e.target.value };
    setBuilderInfo(updatedInfo);
  };
  const handleBuildSubmit = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOpenModal(false);
    }, 2000);
    console.log("Handleing submit");
  };
  const handleCancel = () => {
    console.log("Clicked cancel button");
    setOpenModal(false);
  };
  return (
    <>
      <Button type="primary" style={{ display: "flex", alignItems: "center", gap: "10px" }} onClick={openBuilder}>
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
          <Button key="submit" type="primary" loading={loading} onClick={handleBuildSubmit}>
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
                readOnly={!editName}
                name="planName"
                onChange={handleChange}
                prefix={<FaWrench onClick={() => setEditName(!editName)} />}
              />
            </div>
            <div>
              <Select placeholder="Stage of Care" defaultValue={""} onChange={handleChange}>
                <Select.Option value="Initial Intensive Care">Initial Intensive Care</Select.Option>
                <Select.Option value="Corrective Care">Corrective Care</Select.Option>
                <Select.Option value="Wellness Care">Wellness Care</Select.Option>
              </Select>
            </div>
            <div>
              <select placeholder="Template">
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
                      defaultValue={36}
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
                      defaultValue={4}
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
                    defaultValue={0}
                    min={0}
                    onChange={handleChange}
                  />{" "}
                  week(s)
                </p>
                <p>
                  4 times per week for{" "}
                  <Input
                    type="number"
                    name="fourperweek"
                    className="inputNumber"
                    defaultValue={0}
                    min={0}
                    onChange={handleChange}
                  />{" "}
                  week(s)
                </p>
                <p>
                  3 times per week for{" "}
                  <Input
                    type="number"
                    name="threeperweek"
                    className="inputNumber"
                    defaultValue={4}
                    min={0}
                    onChange={handleChange}
                  />{" "}
                  week(s)
                </p>
                <p>
                  2 times per week for{" "}
                  <Input
                    type="number"
                    name="twoperweek"
                    className="inputNumber"
                    defaultValue={12}
                    min={0}
                    onChange={handleChange}
                  />{" "}
                  week(s)
                </p>
                <p>
                  1 times per week for{" "}
                  <Input
                    type="number"
                    name="oneperweek"
                    className="inputNumber"
                    defaultValue={0}
                    min={0}
                    onChange={handleChange}
                  />{" "}
                  week(s)
                </p>
                <p>
                  Every times per week for{" "}
                  <Input
                    type="number"
                    name="everyperweek"
                    className="inputNumber"
                    defaultValue={0}
                    min={0}
                    onChange={handleChange}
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
                <Input type="number" className="inputNumber" min={0} defaultValue={36} />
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
                <Input type="number" name="adjustmentsqty" min={0} className="inputNumber" defaultValue={36} />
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
                <Input type="number" className="inputNumber" min={0} defaultValue={36} />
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
                <Input type="number" className="inputNumber" min={0} defaultValue={36} />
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
                <Input type="number" className="inputNumber" min={0} defaultValue={36} />
              </Col>
            </Row>
          </div>
        </div>
      </Modal>
    </>
  );
};
