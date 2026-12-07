import type { McpServer } from "@modelcontextprotocol/server";

export function registerConnectionTool(server: McpServer) {
  server.registerTool(
    "check_mcp_connection",
    {
      description:
        "Check whether the SmartHRMS MCP server is running correctly.",
      inputSchema: {}
    },
    async () => ({
      content: [
        {
          type: "text" as const,
          text: "SmartHRMS MCP Server is running successfully."
        }
      ]
    })
  );
}