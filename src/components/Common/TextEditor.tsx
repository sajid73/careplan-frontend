import { Button, notification } from "antd";
import { saveAs } from "file-saver";
import Quill from "quill";
import { pdfExporter } from "quill-to-pdf";
import "quill/dist/quill.snow.css";
import React, { useCallback, useContext, useEffect, useState } from "react";
import { createNewTemplate, updateTemplate } from "../../api";
import { AppContext } from "../../states/app.context";

const TOOLBAR_OPTIONS = [
  [{ header: [1, 2, 3, 4, 5, 6, false] }],
  [{ font: [] }],
  [{ list: "ordered" }, { list: "bullet" }],
  ["bold", "italic", "underline", "strike", "blockquote"],
  [{ color: [] }, { background: [] }],
  [{ script: "sub" }, { script: "super" }],
  [{ align: [] }],
  ["image", "blockquote", "code-block", "link"],
  [{ indent: "-1" }, { indent: "+1" }],
  ["clean"],
];

export default function TextEditor({ data, mode }: any) {
  const { gettingTemplateBuilderList } = useContext(AppContext);
  const [quill, setQuill] = useState<Quill>();
  const [name, setName] = useState();
  const wrapperRef = useCallback((wrapper) => {
    if (wrapper == null) return;

    wrapper.innerHTML = "";
    const editor = document.createElement("div");
    wrapper.append(editor);
    const q = new Quill(editor, {
      theme: "snow",
      modules: { toolbar: TOOLBAR_OPTIONS },
    });
    setQuill(q);
  }, []);

  const handleChange = (e: any) => {
    setName(e.target.value);
  };

  const handleData = async () => {
    if (quill == null) return;
    if (mode === "pdf") {
      const quillDelta = quill.getContents();
      const pdfBlob = await pdfExporter.generatePdf(quillDelta);
      saveAs(pdfBlob, `${data.name}.pdf`);
    }
    if (!name && mode !== "edit") {
      notification["error"]({
        message: "Invalid name!",
        description: "A template should have a name.",
      });
    }
    let response;
    if (mode === "edit") {
      response = await updateTemplate(
        {
          name: name,
          data: quill.getContents(),
          type: "Correctness-Care",
        },
        data._id
      );
    } else if (mode === "clone") {
      response = await createNewTemplate({
        name: name,
        data: quill.getContents(),
        type: "Correctness-Care",
      });
    } else {
      response = await createNewTemplate({
        name: name,
        data: quill.getContents(),
        type: "Correctness-Care",
      });
    }
    if (response?.status === (200 || 201)) {
      notification["success"]({
        message: `${mode} done`,
        description: `Template ${mode} completed`,
      });
      if (mode !== "pdf") {
        gettingTemplateBuilderList();
      }
    }
  };

  useEffect(() => {
    if (data) {
      quill?.setContents(data.data);
    }
  }, [data]);

  return (
    <div>
      <div style={{ margin: "0rem 1.5rem", textAlign: "center" }}>
        {mode === "pdf" ? (
          <h1>{data?.name}</h1>
        ) : (
          <p>
            Template Name{" "}
            <input
              name="name"
              placeholder={data ? data.name : "Enter name"}
              defaultValue={data ? data.name : ""}
              onChange={handleChange}
              type="text"
            />
          </p>
        )}
      </div>
      <div id="texteditor" ref={wrapperRef}></div>
      {mode !== "pdf" ? (
        <Button onClick={handleData} style={{ margin: "2rem" }} type="primary">
          {mode === "edit" ? "Edit" : mode === "clone" ? "Clone" : "Save"}{" "}
          template
        </Button>
      ) : (
        <Button onClick={handleData} style={{ margin: "2rem" }} type="primary">
          Print template
        </Button>
      )}
    </div>
  );
}
