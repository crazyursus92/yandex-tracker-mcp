import type { TrackerClient } from '../tracker-client/index.js';
import type { ToolDefinition } from './types.js';
import { createIssueTools } from './issues.js';
import { createQueueTools } from './queues.js';
import { createCommentTools } from './comments.js';
import { createTransitionTools } from './transitions.js';
import { createUserTools } from './users.js';
import { createWorklogTools } from './worklogs.js';
import { createChecklistTools } from './checklists.js';
import { createAttachmentTools } from './attachments.js';
import { createLinkTools } from './links.js';
import { createBulkTools } from './bulk.js';
import { createMetadataTools } from './metadata.js';
import { createBoardTools } from './boards.js';

export function createAllTools(client: TrackerClient): ToolDefinition[] {
  return [
    ...createIssueTools(client),
    ...createQueueTools(client),
    ...createCommentTools(client),
    ...createTransitionTools(client),
    ...createUserTools(client),
    ...createWorklogTools(client),
    ...createChecklistTools(client),
    ...createAttachmentTools(client),
    ...createLinkTools(client),
    ...createBulkTools(client),
    ...createMetadataTools(client),
    ...createBoardTools(client),
  ];
}

export type { ToolDefinition, ToolResult } from './types.js';
