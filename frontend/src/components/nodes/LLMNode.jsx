import BaseNode from "./BaseNode";

export default function LLMNode({ id }) {
  return (
    <BaseNode
      title="LLM"
      inputs={[
        { id: `${id}-system`, top: "33%" },
        { id: `${id}-prompt`, top: "66%" },
      ]}
      outputs={[{ id: `${id}-response`, top: "50%" }]}
    >
      <div style={{ fontSize: 12 }}>This is an LLM.</div>
    </BaseNode>
  );
}
