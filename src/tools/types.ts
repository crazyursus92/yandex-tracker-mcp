import type { z } from 'zod';

export interface ToolDefinition {
  name: string;
  description: string;
  schema: z.ZodSchema;
  execute: (args: any) => Promise<ToolResult>;
}

export interface ToolResult {
  content: Array<{ type: string; text: string }>;
  isError?: boolean;
}

export function success(data: any): ToolResult {
  return {
    content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
    isError: false,
  };
}

export function error(message: string): ToolResult {
  return {
    content: [{ type: 'text', text: message }],
    isError: true,
  };
}

export function wrapExecute(fn: (args: any) => Promise<any>): (args: any) => Promise<ToolResult> {
  return async (args: any) => {
    try {
      const result = await fn(args);
      return success(result);
    } catch (err) {
      return error(`Error: ${err instanceof Error ? err.message : String(err)}`);
    }
  };
}
