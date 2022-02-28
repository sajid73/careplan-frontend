import { Button, Form, Input } from "antd";
import React from "react";
import "./UserSettings.scss";

const UserSettings = () => {
  const handleSubmit = (e: any) => {
    e.preventDefault();
    // console.log(e.target.firstname.value);
    // console.log(e.target.lastname.value);
  };
  return (
    <div className="usersettings">
      <div>
        <form onSubmit={handleSubmit}>
          <table className="usersettings-basics">
            <tbody>
              <tr>
                <td>
                  <label htmlFor="firstname">First Name</label>
                </td>
                <td>
                  <input type="text" name="firstname" />
                </td>
              </tr>
              <tr>
                <td>
                  <label htmlFor="lastname">Last Name</label>
                </td>
                <td>
                  <input type="text" name="lastname" />
                </td>
              </tr>
            </tbody>
          </table>
          <input type="submit" value="submit" />
        </form>
      </div>
      <div className="usersettings-changepass">
        {/* <h3 className="muted">Change password</h3>
        <label>
          Current Password
          <input type="password" name="current-pass" id="current-pass" />
        </label>
        <br />
        <label>
          New Password
          <input type="password" name="new-pass" id="new-pass" />
        </label>
        <br />
        <label>
          Re-Type Password
          <input type="password" name="retype-pass" id="retype-pass" />
        </label>
        <br />
        <p className="muted">Can&apos;t remember your current password?</p>
        <p id="link">Reset Password By Email</p> */}
        <Form
          name="basic"
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 16 }}
          initialValues={{ remember: true }}
          autoComplete="off"
        >
          <Form.Item
            label="Current Password"
            name="current-pass"
            rules={[
              {
                required: true,
                message: "Please input your current password!",
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="New Password"
            name="new-pass"
            rules={[
              { required: true, message: "Please input your new password!" },
            ]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item
            label="Re-Type Password"
            name="retype-pass"
            rules={[
              {
                required: true,
                message: "Please input your new password again!",
              },
            ]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
          <p className="muted">Can&apos;t remember your current password?</p>
          <p id="link">Reset Password By Email</p>
        </Form>
      </div>
    </div>
  );
};

export default UserSettings;
