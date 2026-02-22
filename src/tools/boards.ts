import { z } from 'zod';
import type { TrackerClient } from '../tracker-client/index.js';
import type { ToolDefinition } from './types.js';
import { wrapExecute } from './types.js';

export function createBoardTools(client: TrackerClient): ToolDefinition[] {
  return [
    // Boards
    {
      name: 'boards_get_all',
      description: 'Get all boards in Yandex Tracker. Returns board IDs, names, columns, and settings.',
      schema: z.object({}),
      execute: wrapExecute(async () => {
        return client.boards.getAll();
      }),
    },
    {
      name: 'board_get',
      description: 'Get a specific board by ID in Yandex Tracker. Returns board details, columns, and settings.',
      schema: z.object({
        board_id: z.number().describe('Board ID'),
      }),
      execute: wrapExecute(async (args: any) => {
        return client.boards.get(args.board_id);
      }),
    },
    {
      name: 'board_create',
      description: 'Create a new board in Yandex Tracker. Optionally configure backlog, sprints, columns, and access permissions.',
      schema: z.object({
        name: z.string().describe('Board name'),
        owner: z.string().optional().describe('Owner login or UID'),
        board_permissions_template: z.enum(['private', 'public']).optional().describe('Access rights: "private" or "public"'),
        backlog_available: z.boolean().optional().describe('Enable backlog feature'),
        sprints_available: z.boolean().optional().describe('Enable sprints feature'),
        columns: z.array(z.object({
          name: z.string(),
          statuses: z.array(z.string()).optional(),
          limit: z.number().optional(),
        })).optional().describe('Board column definitions'),
      }),
      execute: wrapExecute(async (args: any) => {
        return client.boards.create({
          name: args.name,
          owner: args.owner,
          boardPermissionsTemplate: args.board_permissions_template,
          backlogAvailable: args.backlog_available,
          sprintsAvailable: args.sprints_available,
          columns: args.columns,
        });
      }),
    },
    {
      name: 'board_update',
      description: 'Update an existing board in Yandex Tracker. Can update name, backlog/sprint settings, and columns.',
      schema: z.object({
        board_id: z.number().describe('Board ID'),
        name: z.string().optional().describe('New board name'),
        backlog_available: z.boolean().optional().describe('Enable/disable backlog'),
        sprints_available: z.boolean().optional().describe('Enable/disable sprints'),
        columns: z.array(z.object({
          name: z.string(),
          statuses: z.array(z.string()).optional(),
          limit: z.number().optional(),
        })).optional().describe('Updated column definitions'),
      }),
      execute: wrapExecute(async (args: any) => {
        const { board_id, backlog_available, sprints_available, ...rest } = args;
        return client.boards.update(board_id, {
          ...rest,
          backlogAvailable: backlog_available,
          sprintsAvailable: sprints_available,
        });
      }),
    },
    {
      name: 'board_delete',
      description: 'Delete a board from Yandex Tracker',
      schema: z.object({
        board_id: z.number().describe('Board ID'),
      }),
      execute: wrapExecute(async (args: any) => {
        await client.boards.delete(args.board_id);
        return { success: true, message: `Board ${args.board_id} deleted` };
      }),
    },

    // Columns
    {
      name: 'board_get_columns',
      description: 'Get all columns of a board in Yandex Tracker. Returns column IDs, names, and associated statuses.',
      schema: z.object({
        board_id: z.number().describe('Board ID'),
      }),
      execute: wrapExecute(async (args: any) => {
        return client.boards.getColumns(args.board_id);
      }),
    },
    {
      name: 'board_get_column',
      description: 'Get a specific column of a board in Yandex Tracker',
      schema: z.object({
        board_id: z.number().describe('Board ID'),
        column_id: z.number().describe('Column ID'),
      }),
      execute: wrapExecute(async (args: any) => {
        return client.boards.getColumn(args.board_id, args.column_id);
      }),
    },
    {
      name: 'board_create_column',
      description: 'Create a new column on a board in Yandex Tracker. Requires the current board version (from board_get) for optimistic concurrency.',
      schema: z.object({
        board_id: z.number().describe('Board ID'),
        board_version: z.number().describe('Current board version (get from board_get)'),
        name: z.string().describe('Column name'),
        statuses: z.array(z.string()).describe('Array of status keys that will appear in this column'),
      }),
      execute: wrapExecute(async (args: any) => {
        return client.boards.createColumn(args.board_id, args.board_version, {
          name: args.name,
          statuses: args.statuses,
        });
      }),
    },
    {
      name: 'board_update_column',
      description: 'Update a column on a board in Yandex Tracker. Requires the current board version for optimistic concurrency.',
      schema: z.object({
        board_id: z.number().describe('Board ID'),
        column_id: z.number().describe('Column ID'),
        board_version: z.number().describe('Current board version (get from board_get)'),
        name: z.string().optional().describe('New column name'),
        statuses: z.array(z.string()).optional().describe('Updated array of status keys'),
      }),
      execute: wrapExecute(async (args: any) => {
        const params: any = {};
        if (args.name) params.name = args.name;
        if (args.statuses) params.statuses = args.statuses;
        return client.boards.updateColumn(args.board_id, args.column_id, args.board_version, params);
      }),
    },
    {
      name: 'board_delete_column',
      description: 'Delete a column from a board in Yandex Tracker. Requires the current board version for optimistic concurrency.',
      schema: z.object({
        board_id: z.number().describe('Board ID'),
        column_id: z.number().describe('Column ID'),
        board_version: z.number().describe('Current board version (get from board_get)'),
      }),
      execute: wrapExecute(async (args: any) => {
        await client.boards.deleteColumn(args.board_id, args.column_id, args.board_version);
        return { success: true, message: `Column ${args.column_id} deleted from board ${args.board_id}` };
      }),
    },

    // Sprints
    {
      name: 'board_get_sprints',
      description: 'Get all sprints of a board in Yandex Tracker. Returns sprint names, dates, statuses (draft, in_progress, released, archived).',
      schema: z.object({
        board_id: z.number().describe('Board ID'),
      }),
      execute: wrapExecute(async (args: any) => {
        return client.boards.getSprints(args.board_id);
      }),
    },
    {
      name: 'sprint_get',
      description: 'Get a specific sprint by ID in Yandex Tracker',
      schema: z.object({
        sprint_id: z.number().describe('Sprint ID'),
      }),
      execute: wrapExecute(async (args: any) => {
        return client.boards.getSprint(args.sprint_id);
      }),
    },
    {
      name: 'sprint_create',
      description: 'Create a new sprint in Yandex Tracker for a specific board',
      schema: z.object({
        name: z.string().describe('Sprint name'),
        board_id: z.number().describe('Board ID'),
        start_date: z.string().describe('Sprint start date (YYYY-MM-DD)'),
        end_date: z.string().describe('Sprint end date (YYYY-MM-DD)'),
      }),
      execute: wrapExecute(async (args: any) => {
        return client.boards.createSprint({
          name: args.name,
          board: { id: args.board_id },
          startDate: args.start_date,
          endDate: args.end_date,
        });
      }),
    },
  ];
}
