export function extractJsonFromText(text: string): string {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenced) return fenced[1].trim();

  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start !== -1 && end > start) {
    return text.slice(start, end + 1);
  }

  return text.trim();
}

export function repairJson(jsonStr: string): string {
  let repaired = jsonStr
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "")
    .replace(/,\s*([}\]])/g, "$1");

  repaired = repaired.replace(
    /"(title|content|layout)"\s*:\s*"((?:[^"\\]|\\.)*)"/g,
    (_, key: string, value: string) => {
      const escaped = value
        .replace(/\\/g, "\\\\")
        .replace(/"/g, '\\"')
        .replace(/\n/g, "\\n")
        .replace(/\r/g, "\\r")
        .replace(/\t/g, "\\t");
      return `"${key}": "${escaped}"`;
    }
  );

  return repaired;
}

export function safeParseJson<T>(text: string): T {
  const raw = extractJsonFromText(text);

  try {
    return JSON.parse(raw) as T;
  } catch {
    return JSON.parse(repairJson(raw)) as T;
  }
}
