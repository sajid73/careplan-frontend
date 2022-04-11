import {
  Button,
  Form,
  Input,
  InputNumber,
  Modal,
  notification,
  Select,
} from "antd";
import React, { useState } from "react";
import { FiSettings } from "react-icons/fi";
const { Option } = Select;

const UpdateModal = ({ item, updateData, loadData, deleteData }: any) => {
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (values: any) => {
    setLoading(true);
    for (const [key, value] of Object.entries(values)) {
      if (!value) {
        delete values[key];
      }
    }
    const res = await updateData(item._id, values);
    interationFunc(res);
  };

  const handleDelete = async () => {
    const res = await deleteData(item._id);
    interationFunc(res);
  };

  const interationFunc = (res: any) => {
    if (!res || res.status !== 200) {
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
        message: `${item.code} updated`,
        description: "Data updated sucessful",
      });
    }
    loadData();
  };

  return (
    <>
      <tr key={item.code}>
        <td style={{ cursor: "pointer" }} onClick={() => setModal(true)}>
          <FiSettings />
        </td>
        <td>{item.code}</td>
        <td>{item.name}</td>
        <td>{item.cost}</td>
      </tr>
      <Modal
        title={`Update ${item.code}`}
        visible={modal}
        confirmLoading={loading}
        onCancel={() => setModal(false)}
        footer={null}
      >
        <Form
          name={item.name}
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 18 }}
          onFinish={handleUpdate}
        >
          <Form.Item label="Name" name="name">
            <Input defaultValue={item.name} />
          </Form.Item>

          <Form.Item label="Code" name="code">
            <InputNumber
              min={0}
              style={{ width: "100%" }}
              defaultValue={item.code}
            />
          </Form.Item>

          <Form.Item label="Cost" name="cost">
            <InputNumber
              min={0}
              style={{ width: "100%" }}
              defaultValue={item.cost}
            />
          </Form.Item>
          {/* Company cost section */}
          {}
          {/* Company cost section */}
          <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
          <Button
            type="primary"
            danger
            style={{ position: "absolute", bottom: "20px", right: "25px" }}
            onClick={() => handleDelete()}
          >
            Delete
          </Button>
        </Form>
      </Modal>
    </>
  );
};

export default UpdateModal;
