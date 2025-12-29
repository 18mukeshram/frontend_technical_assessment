import { useState } from "react";
import BaseNode from "./BaseNode";

export default function OutputNode({ id, data }) {
  const [name, setName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );
  const [type, setType] = useState(data?.outputType || "Text");

  return (
    <BaseNode title="Output" inputs={[{ id: `${id}-value`, top: "50%" }]}>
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
            <option value="Image">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}
