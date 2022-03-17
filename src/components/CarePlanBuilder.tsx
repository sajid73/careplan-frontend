import { Button, Col, Form, Input, Radio, Row, Select, Space } from "antd";
import React, { useContext, useEffect, useState } from "react";
import { FaWrench } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../states/app.context";
import { ICareplan } from "../types";

export const CarePlanBuilder = () => {
  const [builderInfo, setBuilderInfo] = useState<ICareplan>();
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
    console.log(updatedInfo);
  };
  const handleBuildSubmit = async () => {
    console.log(builderInfo);
    console.log("Handleing submit");
  };
  return (
    <Form className="care_plan_builder" onFinish={handleBuildSubmit}>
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
          <Space size={"small"}>
            <Col>
              <Select defaultValue={"adjustment"} onChange={handleChange}>
                <Select.Option value="adjustment">Adjustment</Select.Option>
                <Select.Option value="lucy">Lucy</Select.Option>
                <Select.Option value="Yiminghe">yiminghe</Select.Option>
              </Select>
              <Radio.Group defaultValue={"98940"}>
                <Radio value={"98940"}>98940</Radio>
                <Radio value={"98941"}>98941</Radio>
                <Radio value={"98942"}>98942</Radio>
              </Radio.Group>
            </Col>
            <Col>
              Qty: <br />
              <Input type="number" className="inputNumber" defaultValue={36} />
            </Col>
            <Col>
              <Select defaultValue={"exam"} onChange={handleChange}>
                <Select.Option value="exam">Exams</Select.Option>
                <Select.Option value="lucy">Lucy</Select.Option>
                <Select.Option value="Yiminghe">yiminghe</Select.Option>
              </Select>
              <Radio.Group defaultValue={"99212"}>
                <Radio value={"99212"}>99212</Radio>
                <Radio value={"99213"}>99213</Radio>
                <Radio value={"99214"}>99214</Radio>
                <Radio value={"99215"}>99215</Radio>
              </Radio.Group>
            </Col>
            <Col>
              Qty: <br />
              <Input type="number" className="inputNumber" defaultValue={36} />
            </Col>
            <Col>
              <Select defaultValue={"x-rays"} onChange={handleChange}>
                <Select.Option value="x-rays">X-rays</Select.Option>
                <Select.Option value="lucy">Lucy</Select.Option>
                <Select.Option value="Yiminghe">yiminghe</Select.Option>
              </Select>
              <Radio.Group defaultValue={"98940"}>
                <Radio value={"98940"}>98940</Radio>
                <Radio value={"98941"}>98941</Radio>
                <Radio value={"98942"}>98942</Radio>
              </Radio.Group>
            </Col>
            <Col>
              Qty: <br />
              <Input type="number" className="inputNumber" defaultValue={36} />
            </Col>
            <Col>
              <Select defaultValue={"adjustment"} onChange={handleChange}>
                <Select.Option value="adjustment">Adjustment</Select.Option>
                <Select.Option value="lucy">Lucy</Select.Option>
                <Select.Option value="Yiminghe">yiminghe</Select.Option>
              </Select>
              <Radio.Group defaultValue={"98940"}>
                <Radio value={"98940"}>98940</Radio>
                <Radio value={"98941"}>98941</Radio>
                <Radio value={"98942"}>98942</Radio>
              </Radio.Group>
            </Col>
            <Col>
              Qty: <br />
              <Input type="number" className="inputNumber" defaultValue={36} />
            </Col>
            <Col>
              <Select defaultValue={"adjustment"} onChange={handleChange}>
                <Select.Option value="adjustment">Adjustment</Select.Option>
                <Select.Option value="lucy">Lucy</Select.Option>
                <Select.Option value="Yiminghe">yiminghe</Select.Option>
              </Select>
              <Radio.Group defaultValue={"98940"}>
                <Radio value={"98940"}>98940</Radio>
                <Radio value={"98941"}>98941</Radio>
                <Radio value={"98942"}>98942</Radio>
              </Radio.Group>
            </Col>
            <Col>
              Qty: <br />
              <Input type="number" className="inputNumber" defaultValue={36} />
            </Col>
          </Space>
        </Row>
      </div>
      <div>
        <Button type="primary">Save</Button>
      </div>
    </Form>
  );
};
