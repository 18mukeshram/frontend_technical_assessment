import { Handle, Position } from "reactflow";

export default function BaseNode({
  title,
  children,
  inputs = [],
  outputs = [],
}) {
  return (
    <div
      style={{
        width: 220,
        border: "1px solid #000",
        borderRadius: 6,
        padding: 8,
        background: "#fff",
      }}
    >
      {/* Header */}
      <div style={{ fontWeight: "bold", marginBottom: 8 }}>{title}</div>

      {/* Body */}
      <div>{children}</div>

      {/* Input Handles */}
      {inputs.map((handle) => (
        <Handle
          key={handle.id}
          type="target"
          position={Position.Left}
          id={handle.id}
          style={{ top: handle.top }}
        />
      ))}

      {/* Output Handles */}
      {outputs.map((handle) => (
        <Handle
          key={handle.id}
          type="source"
          position={Position.Right}
          id={handle.id}
          style={{ top: handle.top }}
        />
      ))}
    </div>
  );
}
