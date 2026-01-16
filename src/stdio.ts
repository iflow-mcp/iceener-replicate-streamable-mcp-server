#!/usr/bin/env node
/**
 * Stdio entry point for Replicate MCP Server.
 * Allows running the MCP server via stdio transport.
 */

import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { config } from './config/env.js';
import { buildServer } from './core/mcp.js';
import { serverMetadata } from './config/metadata.js';

async function main(): Promise<void> {
  try {
    // Build MCP server
    const server = buildServer({
      name: config.MCP_TITLE || serverMetadata.title,
      version: config.MCP_VERSION,
      instructions: serverMetadata.instructions,
    });

    // Create stdio transport
    const transport = new StdioServerTransport();

    // Connect server to transport
    await server.connect(transport);

    // Keep process alive
    process.on('SIGINT', async () => {
      await server.close();
      process.exit(0);
    });

    process.on('SIGTERM', async () => {
      await server.close();
      process.exit(0);
    });

  } catch (error) {
    console.error('Failed to start stdio server:', error);
    process.exit(1);
  }
}

void main();