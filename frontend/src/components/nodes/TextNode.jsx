import { useState } from "react";
import BaseNode from "./BaseNode";

export default function TextNode({ id, data }) {
  const [text, setText] = useState(data?.text || "{{input}}");

  return (
    <BaseNode title="Text" outputs={[{ id: `${id}-output`, top: "50%" }]}>
      <label
        className="node-label"
        style={{ display: "flex", flexDirection: "column", gap: 4 }}
      >
        Text
        <input
          className="node-input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ width: "100%" }}
        />
      </label>
    </BaseNode>
  );
}
