import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Modal,
  notification,
  Skeleton,
} from "antd";
import React, { useEffect, useState } from "react";
import { CompanyCost } from "../../../types";
import UpdateModal from "./UpdateModal";

interface IOptions {
  name: string;
  code: number | string;
  cost: number;
}

const OptionsTemplate = ({
  data,
  type,
  addData,
  updateData,
  deleteData,
}: any) => {
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [allCompanyCost, setAllCompanyCost] = useState<CompanyCost>({});
  const [companyCost, setCompanyCost] = useState<CompanyCost>({});
  const [loadSkeleton, setLoadSkeleton] = useState(false);
  const [list, setList] = useState([]);
  const handleGettingData = async () => {
    setLoadSkeleton(true);
    const res = await data();
    setLoadSkeleton(false);
    setList(res);
  };
  const handleSubmit = async (values: any) => {
    setLoading(true);
    const res = await addData({ ...values, companyCost: allCompanyCost });
    console.log({ ...values, companyCost: allCompanyCost });
    if (!res || res.status !== 201) {
      setLoading(false);
      setModal(false);
      notification["error"]({
        message: "Something went wrong!",
        description: "Please try again.",
      });
      return;
    } else {
      setLoading(false);
      setModal(false);
      notification["success"]({
        message: `A new ${type} added`,
        description: "Data added sucessful",
      });
      handleGettingData();
    }
  };

  const handleCompanyName = (e: any) => {
    setCompanyCost({
      [e.target.value]: companyCost[Object.keys(companyCost)?.[0]] || 0,
    });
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
      Modal.error({
        title: "company name already exists",
        content: "Make sure to enter correct company name",
      });
      return;
    }
    setAllCompanyCost({
      ...allCompanyCost,
      [Object.keys(companyCost)[0]]: Object.values(companyCost)[0],
    });
    setCompanyCost({});
  };

  useEffect(() => {
    handleGettingData();
  }, []);
  return (
    <>
      {loadSkeleton ? (
        <Skeleton active />
      ) : (
        <Card
          title={type}
          extra={
            <Button type="primary" onClick={() => setModal(!modal)}>
              Add
            </Button>
          }
          style={{ width: 300, margin: "15px" }}
        >
          <table style={{ textAlign: "center", width: "100%" }}>
            <tr>
              <th></th>
              <th>Code</th>
              <th>Name</th>
              <th>Cost</th>
            </tr>
            {list.map((item: IOptions) => (
              <UpdateModal
                key={item.code}
                item={item}
                updateData={updateData}
                loadData={handleGettingData}
                deleteData={deleteData}
              />
            ))}
          </table>
        </Card>
      )}
      {/* modal section  */}
      <Modal
        title={`Add new ${type}`}
        visible={modal}
        confirmLoading={loading}
        onCancel={() => setModal(false)}
        // width={600}
        footer={null}
      >
        <Form
          name={type}
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 16 }}
          onFinish={handleSubmit}
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please input name" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Code"
            name="code"
            rules={[{ required: true, message: "Please input code" }]}
          >
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            label="Cost"
            name="cost"
            rules={[{ required: true, message: "Please input cost" }]}
          >
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item label="Company Cost">
            <Input
              type="text"
              value={Object.keys(companyCost)?.[0] || ""}
              onChange={handleCompanyName}
              placeholder="Enter company name"
              style={{ width: "50%", marginRight: "10px" }}
            />
            <InputNumber
              min={0}
              value={companyCost[Object.keys(companyCost)?.[0]] || 0}
              placeholder="Company cost"
              onChange={handleCompanyCost}
            />
            <Button
              type="primary"
              ghost
              onClick={addCompanyCost}
              style={{ marginTop: "10px" }}
            >
              Add Company Cost
            </Button>
          </Form.Item>
          <div style={{ textAlign: "center", margin: "20px" }}>
            {Object.keys(allCompanyCost)?.map((cost) => (
              <p key={cost}>
                <strong>{cost}</strong>: {allCompanyCost[cost]}{" "}
              </p>
            ))}
          </div>
          <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default OptionsTemplate;
