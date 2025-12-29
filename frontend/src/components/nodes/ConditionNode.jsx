import BaseNode from "./BaseNode";

export default function ConditionNode({ id }) {
  return (
    <BaseNode
      title="Condition"
      inputs={[{ id: `${id}-input`, top: "50%" }]}
      outputs={[
        { id: `${id}-true`, top: "30%" },
        { id: `${id}-false`, top: "70%" },
      ]}
    >
      <div style={{ fontSize: 12 }}>Routes data based on a condition.</div>
    </BaseNode>
  );
}
