import { Skeleton } from "antd";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TemplateEditor from "../components/Common/TemplateEditor";
import { NoPermission } from "../components/Dashboard/NoPermission/NoPermission";
import TemplateDetails from "../components/Dashboard/TemplateBuilder/TemplateDetails";
import { AppContext } from "../states/app.context";

const TemplateBuilder = () => {
  const { templateList, gettingTemplateBuilderList, user } = useContext(AppContext);
  const navigate = useNavigate();
  const [edit, setEdit] = useState();
  const [mode, setMode] = useState();

  useEffect(() => {
    gettingTemplateBuilderList();
  }, []);

  return (
    <>
      {
        user.role === "administrator" ? <div>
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
        </div> : <NoPermission />
      }
    </>
  );
};

export default TemplateBuilder;
