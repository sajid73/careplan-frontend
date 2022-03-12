import { useContext, useEffect, useState } from "react";
import { FaPlusCircle, FaWrench } from "react-icons/fa";
import { addTeamMember, getAllTeamMember, updateTeamMember } from "../../../api";
import { AppContext } from "../../../states/app.context";
import { IUser } from "../../../types";
import { MemberRow } from "./MemberRow";
import styles from "./TeamMembers.module.scss";

const TeamMembers = () => {
  const { user } = useContext(AppContext);
  const [members, setMembers] = useState<IUser[]>([]);

  const getTeam = async () => {
    const memberRes = await getAllTeamMember();
    if (memberRes) setMembers(memberRes);
  };
  useEffect(() => {
    getTeam();
  }, []);
  const isAdmin = user.role === "administrator";

  const addMember = async () => {
    // const member: User = {
    //   firstName: "Ishtiak",
    //   lastName: "Ahmed",
    //   password: "helloworld",
    //   role: "management",
    //   permissions: ["team-member"],
    //   email: "test@ishtiak.com",
    // };
    // const addRes = await addTeamMember(member);
    // console.log(addRes);
  };

  return (
    <div>
      <h2>Teams: {members.length}</h2>
      {isAdmin && (
        <h3 className={styles.addmember}>
          <FaPlusCircle onClick={addMember} /> Add New Team Member
        </h3>
      )}
      <table className={styles.teamTable}>
        <thead>
          <th>Team Member Name</th>
          <th>Email</th>
          <th>Permissions</th>
        </thead>
        <tbody>
          {members.map((member) => (
            <MemberRow key={member._id} member={member} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TeamMembers;
