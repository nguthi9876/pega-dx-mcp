import { BaseTool } from '../../registry/base-tool.js';
import { toolRegistry } from '../../registry/tool-registry.js';

export class ShowMcpServersTool extends BaseTool {
  static getCategory() {
    return 'services';
  }

  static getDefinition() {
    return {
      name: 'show_mcp_servers',
      description: 'List all available MCP tools registered in this Pega DX MCP server, organized by category with descriptions. Use this to discover what tools are available.',
      inputSchema: {
        type: 'object',
        properties: {},
        required: []
      }
    };
  }

  async execute(_params) {
    try {
      const stats = toolRegistry.getStats();
      const toolInfos = toolRegistry.getAllToolInfo();
      const categories = toolRegistry.getCategoryNames();

      let response = `## Pega DX MCP Server\n\n`;
      response += `- **Server**: pega-dx-mcp\n`;
      response += `- **Total Tools**: ${stats.totalTools}\n`;
      response += `- **Categories**: ${stats.categories}\n\n`;

      response += `### Tools by Category\n\n`;
      for (const category of categories) {
        const tools = toolInfos.filter(t => t.category === category);
        response += `#### ${category} (${tools.length})\n`;
        for (const tool of tools) {
          response += `- \`${tool.name}\` — ${tool.definition.description}\n`;
        }
        response += '\n';
      }

      return {
        content: [{ type: 'text', text: response }]
      };
    } catch (error) {
      return {
        content: [{
          type: 'text',
          text: `## Error: Show MCP Servers\n\n**Error**: ${error.message}\n\n*Error occurred at: ${new Date().toISOString()}*`
        }]
      };
    }
  }
}
