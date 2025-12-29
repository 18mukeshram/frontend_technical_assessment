export function extractVariables(text) {
  if (!text) return [];

  const regex = /{{\s*([\w-]+)\s*}}/g;
  const variables = new Set();
  let match;

  while ((match = regex.exec(text)) !== null) {
    variables.add(match[1]);
  }

  return Array.from(variables);
}
