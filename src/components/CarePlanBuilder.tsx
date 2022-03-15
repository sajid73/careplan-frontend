import { Button, Col, Input, Radio, Row, Space } from "antd";
import React, { useContext, useEffect, useState } from "react";
import { FaWrench } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../states/app.context";

export const CarePlanBuilder = () => {
  const [editName, setEditName] = useState(false);
  const [builderInfo, setBuilderInfo] = useState({});
  const { user } = useContext(AppContext);
  const navigate = useNavigate();
  const hasPermission = user?.permissions?.includes("care-plan");
  useEffect(() => {
    if (!hasPermission) {
      console.log("no permissions");
      // navigate("/");
    }
  }, []);
  const handleChange = (e: any) => {
    const updatedInfo = { ...builderInfo, [e.target.name]: e.target.value };
    setBuilderInfo(updatedInfo);
    // console.log(updatedInfo);
  };
  const handleBuildSubmit = async () => {
    console.log("Handleing submit");
  };
  return (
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
          <select
            name="stage"
            placeholder="Stage of Care"
            onChange={handleChange}
          >
            <option value="jack">Jack</option>
            <option value="lucy">Lucy</option>
            <option value="Yiminghe">yiminghe</option>
          </select>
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
                  defaultValue={38}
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
            <Input type="number" className="inputNumber" defaultValue={36} />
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
            <Input type="number" className="inputNumber" defaultValue={36} />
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
            <Input type="number" className="inputNumber" defaultValue={36} />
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
            <Input type="number" className="inputNumber" defaultValue={36} />
          </Col>
        </Row>
      </div>
      <div>
        <Button type="primary" onClick={handleBuildSubmit}>
          Save
        </Button>
      </div>
    </div>
  );
};
