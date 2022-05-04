import {
  Button,
  Form,
  Input,
  InputNumber,
  Modal,
  notification,
  Select,
} from "antd";
import React, { useEffect, useState } from "react";
import { FiSettings } from "react-icons/fi";
import { CompanyCost } from "../../../types";
const { Option } = Select;

const UpdateModal = ({ item, updateData, loadData, deleteData }: any) => {
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [allCompanyCost, setAllCompanyCost] = useState<CompanyCost>({});
  const [companyCost, setCompanyCost] = useState<CompanyCost>({});

  const handleUpdate = async (values: any) => {
    setLoading(true);
    for (const [key, value] of Object.entries(values)) {
      if (!value) {
        delete values[key];
      }
    }
    console.log("values ", values);
    console.log("cost ", allCompanyCost);
    const res = await updateData(item._id, {
      ...values,
      companyCost: allCompanyCost,
    });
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

  const loadCompanyCost = () => {
    let companyCost = "";
    if (item.companyCost) {
      for (const [key, value] of Object.entries(item.companyCost)) {
        companyCost += `${key}: ${value} `;
      }
    } else {
      return "---";
    }
    return companyCost;
  };

  // company cost edit section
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
    if (item.companyCost) {
      setAllCompanyCost(item?.companyCost);
    }
  }, []);

  return (
    <>
      <tr key={item.code}>
        <td style={{ cursor: "pointer" }} onClick={() => setModal(true)}>
          <FiSettings />
        </td>
        <td>{item.code}</td>
        <td>{item.name}</td>
        <td>{item.cost}</td>
        <td>{loadCompanyCost()}</td>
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
          <Form.Item label="Company Cost">
            {Object.keys(allCompanyCost)?.map((cost) => (
              <span key={cost}>
                <Input defaultValue={cost} style={{ width: "40%" }} readOnly />{" "}
                :{" "}
                <Form.Item
                  name={["companyCost", cost]}
                  style={{ display: "inline-block" }}
                >
                  <InputNumber
                    defaultValue={allCompanyCost[cost]}
                    onChange={(e) => {
                      setAllCompanyCost({ ...allCompanyCost, [cost]: e });
                    }}
                  />
                </Form.Item>
              </span>
            ))}
          </Form.Item>
          <Form.Item label="Add company cost">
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
