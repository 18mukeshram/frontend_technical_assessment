import BaseNode from "./BaseNode";

export default function DelayNode({ id }) {
  return (
    <BaseNode
      title="Delay"
      inputs={[{ id: `${id}-input`, top: "50%" }]}
      outputs={[{ id: `${id}-output`, top: "50%" }]}
    >
      <div style={{ fontSize: 12 }}>Delays execution before continuing.</div>
    </BaseNode>
  );
}
