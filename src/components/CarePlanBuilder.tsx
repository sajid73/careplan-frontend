import { Col, InputNumber, Radio, Row, Select, Space } from "antd";
import React, { useContext, useEffect, useState } from "react";
import { FaWrench } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../states/app.context";

const { Option } = Select;

export const CarePlanBuilder = () => {
  const [editName, setEditName] = useState(false);
  const { user } = useContext(AppContext);
  const navigate = useNavigate();
  const hasPermission = user?.permissions?.includes("care-plan");
  useEffect(() => {
    if (!hasPermission) {
      console.log("no permissions");
      navigate("/");
    }
  }, []);
  return (
    <div className="care_plan_builder">
      <div className="menu">
        <div>
          <input type="text" defaultValue={"Demo Care Plan"} readOnly={!editName} />
          <FaWrench onClick={() => setEditName(!editName)} />
        </div>
        <div>
          <Select placeholder="Stage of Care">
            <Option value="jack">Jack</Option>
            <Option value="lucy">Lucy</Option>
            <Option value="Yiminghe">yiminghe</Option>
          </Select>
        </div>
        <div>
          <Select placeholder="Template">
            <Option value="jack">Jack</Option>
            <Option value="lucy">Lucy</Option>
            <Option value="Yiminghe">yiminghe</Option>
          </Select>
        </div>
      </div>
      <div>
        <Row justify="start">
          <Col span={4}>
            <Row justify="start">
              <Col>
                Total Visits <br />
                <InputNumber defaultValue={38} />
              </Col>
            </Row>
            <Row justify="start" style={{ marginTop: "1rem" }}>
              <Col>
                Total Months <br />
                <InputNumber defaultValue={4} />
              </Col>
            </Row>
          </Col>
          <Col span={14}>
            <h4>Frequency</h4>
            <p>
              5 times per week for <InputNumber defaultValue={0} /> week(s)
            </p>
            <p>
              4 times per week for <InputNumber defaultValue={0} /> week(s)
            </p>
            <p>
              3 times per week for <InputNumber defaultValue={4} /> week(s)
            </p>
            <p>
              2 times per week for <InputNumber defaultValue={12} /> week(s)
            </p>
            <p>
              1 times per week for <InputNumber defaultValue={0} /> week(s)
            </p>
            <p>
              Every times per week for <InputNumber defaultValue={0} /> week(s)
            </p>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={2}>
            <Select placeholder="Stage of Care">
              <Option value="jack">Jack</Option>
              <Option value="lucy">Lucy</Option>
              <Option value="Yiminghe">yiminghe</Option>
            </Select>
            <Radio.Group>
              <Space direction="vertical">
                <Radio value={1}>Option A</Radio>
                <Radio value={2}>Option B</Radio>
                <Radio value={3}>Option C</Radio>
              </Space>
            </Radio.Group>
          </Col>
          <Col>
            Qty:
            <InputNumber defaultValue={36} />
          </Col>
          <Col span={2}>
            <Select placeholder="Stage of Care">
              <Option value="jack">Jack</Option>
              <Option value="lucy">Lucy</Option>
              <Option value="Yiminghe">yiminghe</Option>
            </Select>
            <Radio.Group>
              <Space direction="vertical">
                <Radio value={1}>Option A</Radio>
                <Radio value={2}>Option B</Radio>
                <Radio value={3}>Option C</Radio>
              </Space>
            </Radio.Group>
          </Col>
          <Col>
            Qty:
            <InputNumber defaultValue={36} />
          </Col>
          <Col span={2}>
            <Select placeholder="Stage of Care">
              <Option value="jack">Jack</Option>
              <Option value="lucy">Lucy</Option>
              <Option value="Yiminghe">yiminghe</Option>
            </Select>
            <Radio.Group>
              <Space direction="vertical">
                <Radio value={1}>Option A</Radio>
                <Radio value={2}>Option B</Radio>
                <Radio value={3}>Option C</Radio>
              </Space>
            </Radio.Group>
          </Col>
          <Col>
            Qty:
            <InputNumber defaultValue={36} />
          </Col>
          <Col span={2}>
            <Select placeholder="Stage of Care">
              <Option value="jack">Jack</Option>
              <Option value="lucy">Lucy</Option>
              <Option value="Yiminghe">yiminghe</Option>
            </Select>
            <Radio.Group>
              <Space direction="vertical">
                <Radio value={1}>Option A</Radio>
                <Radio value={2}>Option B</Radio>
                <Radio value={3}>Option C</Radio>
              </Space>
            </Radio.Group>
          </Col>
          <Col>
            Qty:
            <InputNumber defaultValue={36} />
          </Col>
          <Col span={2}>
            <Select placeholder="Stage of Care">
              <Option value="jack">Jack</Option>
              <Option value="lucy">Lucy</Option>
              <Option value="Yiminghe">yiminghe</Option>
            </Select>
            <Radio.Group>
              <Space direction="vertical">
                <Radio value={1}>Option A</Radio>
                <Radio value={2}>Option B</Radio>
                <Radio value={3}>Option C</Radio>
              </Space>
            </Radio.Group>
          </Col>
          <Col>
            Qty:
            <InputNumber defaultValue={36} />
          </Col>
        </Row>
      </div>
      <div>
        <button>Save</button>
      </div>
    </div>
  );
};
