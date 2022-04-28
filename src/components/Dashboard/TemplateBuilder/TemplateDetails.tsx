import React from "react";
import { FaWrench } from "react-icons/fa";
import { FiCopy } from "react-icons/fi";

const TemplateDetails = ({ data, edit }: any) => {
  const editTemplate = () => {
    edit(data);
    console.log(data);
  };
  return (
    <tr>
      <td>
        <FaWrench onClick={() => editTemplate()} />
      </td>
      <td>
        <FiCopy />
      </td>
      <td>{data.name}</td>
    </tr>
  );
};

export default TemplateDetails;
