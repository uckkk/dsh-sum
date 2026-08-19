import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "求和";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "sum",
    description: "对数字数组求和。",
    parameters: {"numbers":{"type":"array","required":true,"items":{"type":"number"},"description":"数字数组"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: a.numbers.reduce((s, n) => s + n, 0) }))(args),
  }));
}

export { apply, inject, name };
