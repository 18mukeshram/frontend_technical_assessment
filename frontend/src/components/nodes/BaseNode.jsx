import { Handle, Position } from "reactflow";

export default function BaseNode({
  title,
  children,
  inputs = [],
  outputs = [],
}) {
  return (
    <div
      className="relative w-[220px] rounded-lg border border-slate-200 bg-white shadow-sm
                transition-shadow hover:shadow-md"
    >
      {/* Header */}
      <div className="rounded-t-lg border-b border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">
        {title}
      </div>

      {/* Body */}
      <div className="px-3 py-2 text-sm text-slate-700">{children}</div>

      {/* Input Handles */}
      {inputs.map((handle) => (
        <Handle
          key={handle.id}
          type="target"
          position={Position.Left}
          id={handle.id}
          className="!bg-slate-400"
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
          className="!bg-slate-400"
          style={{ top: handle.top }}
        />
      ))}
    </div>
  );
}
