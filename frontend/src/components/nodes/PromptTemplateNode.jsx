import BaseNode from "./BaseNode";

export default function PromptTemplateNode({ id }) {
  return (
    <BaseNode
      title="Prompt Template"
      inputs={[{ id: `${id}-input`, top: "50%" }]}
      outputs={[{ id: `${id}-output`, top: "50%" }]}
    >
      <div style={{ fontSize: 12 }}>Formats prompts dynamically.</div>
    </BaseNode>
  );
}
