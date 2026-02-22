import { z } from 'zod';
import type { TrackerClient } from '../tracker-client/index.js';
import type { ToolDefinition } from './types.js';
import { wrapExecute } from './types.js';

export function createIssueTools(client: TrackerClient): ToolDefinition[] {
  return [
    {
      name: 'issue_get',
      description: 'Get a Yandex Tracker issue by its key (e.g., "MYQUEUE-42"). Returns full issue data including summary, description, status, priority, assignee, etc.',
      schema: z.object({
        issue_id: z.string().describe('Issue key (e.g., "MYQUEUE-42")'),
        include_description: z.boolean().optional().describe('Whether to include the description field'),
      }),
      execute: wrapExecute(async (args: { issue_id: string; include_description?: boolean }) => {
        const issue = await client.issues.getData(args.issue_id);
        if (!args.include_description) {
          const { description, ...rest } = issue;
          return rest;
        }
        return issue;
      }),
    },
    {
      name: 'issue_get_url',
      description: 'Get the web URL for a Yandex Tracker issue by its key',
      schema: z.object({
        issue_id: z.string().describe('Issue key (e.g., "MYQUEUE-42")'),
      }),
      execute: wrapExecute(async (args: { issue_id: string }) => {
        return { url: `https://tracker.yandex.ru/${args.issue_id}` };
      }),
    },
    {
      name: 'issue_create',
      description: 'Create a new issue in Yandex Tracker. Requires queue key, summary, and type. Optionally accepts description, assignee, priority, tags, and followers.',
      schema: z.object({
        queue: z.string().describe('Queue key (e.g., "MYQUEUE")'),
        summary: z.string().describe('Issue title/summary'),
        type: z.object({ name: z.string() }).describe('Issue type (e.g., { name: "Bug" }, { name: "Task" })'),
        description: z.string().optional().describe('Issue description'),
        assignee: z.string().optional().describe('Assignee login'),
        priority: z.string().optional().describe('Priority name (e.g., "critical", "normal", "minor")'),
        tags: z.array(z.string()).optional().describe('Tags array'),
        followers: z.array(z.string()).optional().describe('Follower logins array'),
      }),
      execute: wrapExecute(async (args: any) => {
        return client.issues.create(args);
      }),
    },
    {
      name: 'issue_update',
      description: 'Update an existing issue in Yandex Tracker. Can update summary, description, type, priority, assignee, tags, and followers.',
      schema: z.object({
        issue_id: z.string().describe('Issue key (e.g., "MYQUEUE-42")'),
        summary: z.string().optional().describe('New summary'),
        description: z.string().optional().describe('New description'),
        type: z.object({ name: z.string() }).optional().describe('New issue type'),
        priority: z.string().optional().describe('New priority name'),
        assignee: z.string().optional().describe('New assignee login'),
        tags: z.object({
          add: z.array(z.string()).optional(),
          remove: z.array(z.string()).optional(),
        }).optional().describe('Tags to add or remove'),
        followers: z.object({
          add: z.array(z.string()).optional(),
          remove: z.array(z.string()).optional(),
        }).optional().describe('Followers to add or remove'),
      }),
      execute: wrapExecute(async (args: any) => {
        const { issue_id, ...params } = args;
        return client.issues.update(issue_id, params);
      }),
    },
    {
      name: 'issues_find',
      description: 'Find Yandex Tracker issues by query string or filter. Supports Yandex Tracker query language (e.g., "Queue: MYQUEUE Assignee: me()"), pagination and sorting.',
      schema: z.object({
        query: z.string().optional().describe('Search query in Yandex Tracker query language'),
        filter: z.record(z.string(), z.any()).optional().describe('Filter object (alternative to query)'),
        order: z.array(z.string()).optional().describe('Sort order fields'),
        per_page: z.number().optional().describe('Items per page (default 50)'),
        page: z.number().optional().describe('Page number (1-based)'),
        include_description: z.boolean().optional().describe('Whether to include issue descriptions'),
      }),
      execute: wrapExecute(async (args: any) => {
        const params: any = {};
        if (args.query) params.query = args.query;
        if (args.filter) params.filter = args.filter;
        if (args.order) params.order = args.order;
        if (args.per_page) params.perPage = args.per_page;
        if (args.page) params.page = args.page;
        const issues = await client.issues.find(params);
        if (!args.include_description) {
          return issues.map((issue: any) => {
            const { description, ...rest } = issue;
            return rest;
          });
        }
        return issues;
      }),
    },
    {
      name: 'issues_count',
      description: 'Get the count of Yandex Tracker issues matching a query',
      schema: z.object({
        query: z.string().describe('Search query in Yandex Tracker query language'),
      }),
      execute: wrapExecute(async (args: { query: string }) => {
        const issues = await client.issues.find({ query: args.query });
        return { count: Array.isArray(issues) ? issues.length : 0 };
      }),
    },
  ];
}
