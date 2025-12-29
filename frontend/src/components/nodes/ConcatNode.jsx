import BaseNode from "./BaseNode";

export default function ConcatNode({ id }) {
  return (
    <BaseNode
      title="Concat"
      inputs={[
        { id: `${id}-input-1`, top: "30%" },
        { id: `${id}-input-2`, top: "70%" },
      ]}
      outputs={[{ id: `${id}-output`, top: "50%" }]}
    >
      <div style={{ fontSize: 12 }}>Combines multiple inputs into one.</div>
    </BaseNode>
  );
}
