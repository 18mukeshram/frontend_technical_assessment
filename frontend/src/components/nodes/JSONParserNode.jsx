import BaseNode from "./BaseNode";

export default function JSONParserNode({ id }) {
  return (
    <BaseNode
      title="JSON Parser"
      inputs={[{ id: `${id}-input`, top: "50%" }]}
      outputs={[{ id: `${id}-output`, top: "50%" }]}
    >
      <div style={{ fontSize: 12 }}>Parses JSON into structured data.</div>
    </BaseNode>
  );
}
