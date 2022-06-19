import { Skeleton } from "antd";
import { useContext, useEffect, useState } from "react";
import TemplateEditor from "../components/Common/TemplateEditor";
import TemplateDetails from "../components/Dashboard/TemplateBuilder/TemplateDetails";
import { AppContext } from "../states/app.context";

const TemplateBuilder = () => {
  const { templateList, gettingTemplateBuilderList } = useContext(AppContext);
  const [edit, setEdit] = useState();
  const [mode, setMode] = useState();

  useEffect(() => {
    gettingTemplateBuilderList();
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
            templateList?.map((item: any) => (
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
      <TemplateEditor data={edit} mode={mode} />
    </div>
  );
};

export default TemplateBuilder;
