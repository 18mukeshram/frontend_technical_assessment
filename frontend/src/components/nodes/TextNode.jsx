import { useEffect, useRef, useState } from "react";
import BaseNode from "./BaseNode";
import { extractVariables } from "./utils";

export default function TextNode({ id, data }) {
  const [text, setText] = useState(data?.text || "{{input}}");
  const textareaRef = useRef(null);

  const variables = extractVariables(text);

  // Auto resize
  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
  }, [text]);

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);

    const vars = extractVariables(value);
    data?.onChange?.({
      text: value,
      variables: vars,
    });
  };

  const inputHandles = variables.map((variable, index) => ({
    id: `${id}-${variable}`,
    top: `${((index + 1) / (variables.length + 1)) * 100}%`,
  }));

  return (
    <BaseNode
      title="Text"
      inputs={inputHandles}
      outputs={[{ id: `${id}-output`, top: "50%" }]}
    >
      <label className="node-label">
        Text
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleChange}
          rows={1}
          className="node-input resize-none overflow-hidden"
        />
      </label>
    </BaseNode>
  );
}
