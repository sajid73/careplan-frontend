import Quill from "quill";
import "quill/dist/quill.snow.css";
import React, { useCallback, useState } from "react";

export default function TextEditor() {
  const [quill, setQuill] = useState<Quill>();
  const wrapperRef = useCallback((wrapper) => {
    if (wrapper == null) return;

    wrapper.innerHTML = "";
    const editor = document.createElement("div");
    wrapper.append(editor);
    const q = new Quill(editor, { theme: "snow" });
    console.log(q.getContents());
    quill?.on("text-change", (delta) => {
      console.log(delta);
    });
    // const q = new Quill(editor, {
    //   theme: "snow",
    // });
    // q.disable();
    // q.setText("Loading...");
    // setQuill(q);
  }, []);

  return <div id="container" ref={wrapperRef}></div>;
}
