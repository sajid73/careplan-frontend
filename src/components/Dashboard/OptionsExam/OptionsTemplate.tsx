import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Modal,
  notification,
  Select,
  Skeleton,
} from "antd";
import React, { useEffect, useState } from "react";
import UpdateModal from "./UpdateModal";
const { Option } = Select;

interface IOptions {
  name: string;
  code: number | string;
  cost: number;
  companyCost: {
    [key: string]: number;
  };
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
  const [loadSkeleton, setLoadSkeleton] = useState(false);
  const [list, setList] = useState([]);

  // update modal section
  const [updateModal, setUpdateModal] = useState(false);
  const [UpdateLoading, setUpdateLoading] = useState(false);

  const handleGettingData = async () => {
    setLoadSkeleton(true);
    const res = await data();
    setLoadSkeleton(false);
    setList(res);
  };
  const handleSubmit = async (values: any) => {
    setLoading(true);
    const res = await addData(values);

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
            <thead>
              <th> </th>
              <th>Code</th>
              <th>Name</th>
              <th>Cost</th>
            </thead>
            <tbody>
              {list.map((item: IOptions) => (
                <UpdateModal
                  key={item.code}
                  item={item}
                  updateData={updateData}
                  loadData={handleGettingData}
                  deleteData={deleteData}
                />
              ))}
            </tbody>
          </table>
        </Card>
      )}
      {/* modal section  */}
      <Modal
        title={`Add new ${type}`}
        visible={modal}
        confirmLoading={loading}
        onCancel={() => setModal(false)}
        footer={null}
      >
        <Form
          name={type}
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 18 }}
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
          {/* Company cost section */}
          <Form.Item label="Company Cost">
            <Input.Group compact>
              <Form.Item
                name={["companyCost", "name"]}
                noStyle
                rules={[{ required: false, message: "Name is required" }]}
              >
                <Select placeholder="Select name">
                  <Option value="red">Red</Option>
                  <Option value="yellow">Yellow</Option>
                </Select>
              </Form.Item>
              <Form.Item
                name={["companyCost", "cost"]}
                noStyle
                rules={[{ required: false, message: "Cost is required" }]}
              >
                <Input
                  style={{ width: "50%" }}
                  placeholder="Input company cost"
                />
              </Form.Item>
            </Input.Group>
          </Form.Item>
          {/* Company cost section */}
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
