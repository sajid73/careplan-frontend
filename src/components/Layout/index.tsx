import { LaptopOutlined, UserOutlined } from "@ant-design/icons";
import { Breadcrumb, Layout, Menu } from "antd";
import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Navbar } from "../Navbar";
const { SubMenu } = Menu;
const { Header, Content, Sider } = Layout;

const index = () => {
  const routeLocation = useLocation().pathname.split("/");
  return (
    <Layout>
      {/* <Header className="header">
        <div className="logo" />
        <Menu theme="dark" mode="horizontal" defaultSelectedKeys={["2"]}>
          <Menu.Item key="1">nav 1</Menu.Item>
          <Menu.Item key="2">nav 2</Menu.Item>
          <Menu.Item key="3">nav 3</Menu.Item>
        </Menu>
      </Header> */}
      <Navbar />
      <Layout>
        <Sider width={200}>
          <Menu
            mode="inline"
            defaultSelectedKeys={["1"]}
            defaultOpenKeys={["sub1", "sub2"]}
            style={{ height: "100%", borderRight: 0 }}
          >
            <SubMenu key="sub1" icon={<UserOutlined />} title="Admin">
              <Menu.Item key="1">
                <Link to="/dashboard">User Settings</Link>
              </Menu.Item>
              <Menu.Item key="2">
                <Link to="/dashboard/patient-list">Patient List</Link>
              </Menu.Item>
              <Menu.Item key="3">
                <Link to="/dashboard/fee-schedule">Fee Schedule</Link>
              </Menu.Item>
              <Menu.Item key="4">
                <Link to="/dashboard/care-plans">Care Plans</Link>
              </Menu.Item>
              <Menu.Item key="5">
                <Link to="/dashboard/team-members">Team Members</Link>
              </Menu.Item>
            </SubMenu>
            <SubMenu key="sub2" icon={<LaptopOutlined />} title="Patient">
              <Menu.Item key="5">
                <Link to="/dashboard/new-insurance">Insurance</Link>
              </Menu.Item>
              <Menu.Item key="6">
                <Link to="/dashboard/create-care-plan">Create Care Plan</Link>
              </Menu.Item>
              <Menu.Item key="7">
                <Link to="/dashboard/previous-care-plans">Previous Care</Link>
              </Menu.Item>
            </SubMenu>
          </Menu>
        </Sider>
        <Layout style={{ padding: "0 24px 24px" }}>
          <Breadcrumb style={{ margin: "16px 0" }}>
            <Breadcrumb.Item>{routeLocation[1]}</Breadcrumb.Item>
            <Breadcrumb.Item>{routeLocation[2]}</Breadcrumb.Item>
          </Breadcrumb>
          <Content
            style={{
              padding: 24,
              margin: 0,
              minHeight: 280,
            }}
          >
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default index;
