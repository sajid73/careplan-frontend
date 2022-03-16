import { Button } from "antd";
import React, { useContext } from "react";
import { FaWrench } from "react-icons/fa";
import { updateTeamMember } from "../../../api";
import { AppContext } from "../../../states/app.context";
import { IUser } from "../../../types";
import DeleteOutlined from "@ant-design/icons/DeleteOutlined";

import styles from "./TeamMembers.module.scss";

type Props = {
  member: IUser;
};

export const MemberRow = ({ member }: Props) => {
  const { user } = useContext(AppContext);
  const isAdmin = user.role === "administrator";
  const updateMember = async (data: any) => {
    const updateRes = await updateTeamMember(member._id || "", data);
    console.log(updateRes);
  };

  const handleChange = (e: any) => {
    let permissions: string[] = [];
    const { name, checked } = e.target;
    if (checked) permissions = [...(member.permissions || []), name];
    if (!checked) permissions = (member.permissions || []).filter((permission) => permission !== name);
    console.log(permissions, "permissions");
    updateMember({ permissions });
  };

  return (
    <tr>
      <td>
        <Button type="primary" danger size="small" icon={<DeleteOutlined />}></Button>
      </td>
      <td>
        {/* {isAdmin && <FaWrench />} */}
        {member.firstName} {member.lastName}
      </td>
      <td>{member.email} </td>
      <td className={styles.roles}>
        <label>
          <input
            name="insurance-tab"
            type="checkbox"
            defaultChecked={member.permissions?.includes("insurance-tab")}
            disabled={!isAdmin}
            readOnly={!isAdmin}
            onChange={handleChange}
          />
          Insurance Tab
        </label>
        <label>
          <input
            name="build-care-plan"
            type="checkbox"
            defaultChecked={member.permissions?.includes("build-care-plan")}
            disabled={!isAdmin}
            readOnly={!isAdmin}
            onChange={handleChange}
          />
          Build Care Plan
        </label>
        <label>
          <input
            name="fee-schedules"
            type="checkbox"
            defaultChecked={member.permissions?.includes("fee-schedules")}
            disabled={!isAdmin}
            readOnly={!isAdmin}
            onChange={handleChange}
          />
          Fee Schedules
        </label>
        <label>
          <input
            name="team-member"
            type="checkbox"
            defaultChecked={member.permissions?.includes("team-member")}
            disabled={!isAdmin}
            readOnly={!isAdmin}
            onChange={handleChange}
          />
          Team Members
        </label>
        <label>
          <input
            name="patient"
            type="checkbox"
            defaultChecked={member.permissions?.includes("patient")}
            disabled={!isAdmin}
            readOnly={!isAdmin}
            onChange={handleChange}
          />
          Patient List
        </label>
      </td>
    </tr>
  );
};
