import { Skeleton } from "antd";
import React, { useEffect, useState } from "react";
import { getTemplateList } from "../api";
import TextEditor from "../components/Common/TextEditor";
import TemplateDetails from "../components/Dashboard/TemplateBuilder/TemplateDetails";
import { Itemplate } from "../types";

const TemplateBuilder = () => {
  const [templateList, setTemplateList] = useState<Itemplate[]>([]);
  const [edit, setEdit] = useState();
  const [mode, setMode] = useState();
  const gettingList = async () => {
    const res = await getTemplateList();
    if (res) setTemplateList(res);
  };

  useEffect(() => {
    gettingList();
  }, []);

  return (
    <div>
      <h1>Template Builder {templateList.length}</h1>
      <table>
        <thead>
          <tr>
            <td></td>
            <td></td>
            <td>Template Name</td>
          </tr>
        </thead>
        <tbody>
          {templateList.length !== 0 ? (
            templateList?.map((item) => (
              <TemplateDetails
                data={item}
                key={item._id}
                edit={setEdit}
                setMode={setMode}
              />
            ))
          ) : (
            <Skeleton active />
          )}
        </tbody>
      </table>
      <TextEditor data={edit} mode={mode} />
    </div>
  );
};

export default TemplateBuilder;
