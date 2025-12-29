import { useEffect, useRef, useState } from "react";
import BaseNode from "./BaseNode";
import { extractVariables } from "./utils";

export default function TextNode({ id, data }) {
  const [text, setText] = useState(data?.text || "{{input}}");
  const textareaRef = useRef(null);
  const variables = extractVariables(text);

  // Auto-resize textarea
  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
  }, [text]);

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
          onChange={(e) => setText(e.target.value)}
          rows={1}
          className="node-input resize-none overflow-hidden"
        />
      </label>
    </BaseNode>
  );
}
