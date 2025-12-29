import { useEffect, useRef, useState } from "react";
import BaseNode from "./BaseNode";
import { extractVariables } from "./utils";

export default function TextNode({ id, data }) {
  const [text, setText] = useState(data?.text || "{{input}}");
  const textareaRef = useRef(null);
  const variables = extractVariables(text);
  console.log("TextNode variables:", variables);

  // Auto-resize textarea
  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
  }, [text]);

  return (
    <BaseNode title="Text" outputs={[{ id: `${id}-output`, top: "50%" }]}>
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
