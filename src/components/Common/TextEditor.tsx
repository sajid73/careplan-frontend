import { Button, notification } from "antd";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import React, { useCallback, useEffect, useState } from "react";
import { createNewTemplate, getTemplateByType } from "../../api";

const TOOLBAR_OPTIONS = [
  [{ header: [1, 2, 3, 4, 5, 6, false] }],
  [{ font: [] }],
  [{ list: "ordered" }, { list: "bullet" }],
  ["bold", "italic", "underline"],
  [{ color: [] }, { background: [] }],
  [{ script: "sub" }, { script: "super" }],
  [{ align: [] }],
  ["image", "blockquote", "code-block"],
  ["clean"],
];

export default function TextEditor({ data }: any) {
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
    console.log(quill.getContents());
    if (!name) {
      notification["error"]({
        message: "Invalid name!",
        description: "A template should have a name.",
      });
    }
    const response = await createNewTemplate({
      name: name,
      data: quill.getContents(),
      type: "Correctness-Care",
    });
    console.log(response);
  };

  const gettingData = async () => {
    const res = await getTemplateByType("Correctness-Care");
    if (res?.data.template.data) {
      quill?.setContents(res?.data.template.data);
      console.log(res?.data?.template.data);
    }
  };

  useEffect(() => {
    if (data) {
      quill?.setContents(data.data);
    }
  }, [data]);

  return (
    <div>
      <div style={{ margin: "1rem 1.5rem", textAlign: "center" }}>
        Template Name{" "}
        <input
          value={data.name ? data.name : ""}
          name="name"
          onChange={handleChange}
          type="text"
        />
      </div>
      <div id="texteditor" ref={wrapperRef}></div>
      <Button onClick={handleData} style={{ margin: "2rem" }} type="primary">
        Save Template
      </Button>
    </div>
  );
}
