import { useState } from "react";
import BaseNode from "./BaseNode";

export default function InputNode({ id, data }) {
  const [name, setName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );
  const [type, setType] = useState(data?.inputType || "Text");

  return (
    <BaseNode title="Input" outputs={[{ id: `${id}-value`, top: "50%" }]}>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label className="node-label">
          Name
          <input
            className="node-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "100%" }}
          />
        </label>

        <label>
          Type
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            style={{ width: "100%" }}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}
