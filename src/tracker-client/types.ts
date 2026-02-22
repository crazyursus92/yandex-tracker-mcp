export interface TrackerClientConfig {
  token: string;
  orgId?: string;
  cloudOrgId?: string;
  iamToken?: string;
  baseUrl?: string;
}

export interface Issue {
  id: string;
  key: string;
  version: number;
  summary: string;
  statusStartTime?: string;
  updatedAt: string;
  createdAt?: string;
  deadline?: string;
  description?: string;
  type?: IssueType;
  priority?: IssuePriority;
  status?: IssueStatus;
  assignee?: User;
  author?: User;
  queue?: Queue;
  followers?: User[];
  tags?: string[];
  [key: string]: any;
}

export interface IssueType {
  id?: string;
  key?: string;
  name: string;
  self?: string;
}

export interface IssuePriority {
  id?: string;
  key?: string;
  name: string;
  self?: string;
}

export interface User {
  id?: string;
  uid?: string;
  login?: string;
  display?: string;
  email?: string;
  self?: string;
  [key: string]: any;
}

export interface Queue {
  id?: string;
  key: string;
  name?: string;
  version?: number;
  self?: string;
  [key: string]: any;
}

export interface CreateIssueParams {
  queue: string;
  summary: string;
  type: IssueType | { name: string };
  description?: string;
  assignee?: string | User;
  priority?: string | IssuePriority;
  tags?: string[];
  followers?: string[] | User[];
  [key: string]: any;
}

export interface UpdateIssueParams {
  summary?: string;
  description?: string;
  type?: IssueType | { name: string };
  priority?: string | IssuePriority;
  assignee?: string | User;
  tags?: { add?: string[]; remove?: string[] };
  followers?: { add?: string[] | User[]; remove?: string[] | User[] };
  [key: string]: any;
}

export interface FindIssuesParams {
  filter?: Record<string, any>;
  query?: string;
  order?: string[];
  perPage?: number;
  page?: number;
}

export interface Transition {
  id: string;
  name: string;
  to?: IssueStatus;
  self?: string;
}

export interface IssueStatus {
  id?: string;
  key?: string;
  name: string;
  self?: string;
}

export interface ExecuteTransitionParams {
  comment?: string;
  resolution?: string;
  [key: string]: any;
}

export interface Attachment {
  id: string;
  name: string;
  contentType?: string;
  size?: number;
  createdAt?: string;
  createdBy?: User;
  self?: string;
}

export interface Comment {
  id: string;
  text: string;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: User;
  updatedBy?: User;
  attachments?: Attachment[];
  self?: string;
}

export interface CreateCommentParams {
  text: string;
  attachments?: string[];
}

export interface UpdateCommentParams {
  text: string;
}

export interface Link {
  id: string;
  type: LinkType;
  direction: 'inward' | 'outward';
  object: Issue;
  self?: string;
}

export interface LinkType {
  id?: string;
  key?: string;
  name: string;
  inward?: string;
  outward?: string;
  self?: string;
}

export interface CreateLinkParams {
  issue: string;
  relationship: string;
}

export interface RemoteLink {
  id: string;
  origin: string;
  key: string;
  relationship: string;
  self?: string;
}

export interface CreateRemoteLinkParams {
  origin: string;
  key: string;
  relationship: string;
}

export interface BulkChange {
  id: string;
  status: 'NEW' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';
  createdBy?: User;
  createdAt?: string;
  updatedAt?: string;
  self?: string;
}

export interface BulkUpdateParams {
  issues: string[] | Issue[];
  priority?: string | IssuePriority;
  tags?: { add?: string[]; remove?: string[] };
  assignee?: string | User;
  [key: string]: any;
}

export interface BulkTransitionParams {
  issues: string[] | Issue[];
  transition: string;
  priority?: string | IssuePriority;
  comment?: string;
  [key: string]: any;
}

export interface BulkMoveParams {
  issues: string[] | Issue[];
  queue: string;
}

export interface Worklog {
  id: string;
  issue?: { key: string; display?: string };
  comment?: string;
  createdBy?: User;
  updatedBy?: User;
  createdAt?: string;
  updatedAt?: string;
  start?: string;
  duration?: string;
  self?: string;
  [key: string]: any;
}

export interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
  assignee?: User;
  deadline?: string;
  [key: string]: any;
}

export interface QueueLocalField {
  id: string;
  key: string;
  name: string;
  type?: string;
  [key: string]: any;
}

export interface QueueTag {
  name: string;
  [key: string]: any;
}

export interface QueueVersion {
  id: string;
  name: string;
  queue?: Queue;
  startDate?: string;
  dueDate?: string;
  released?: boolean;
  [key: string]: any;
}

export interface GlobalField {
  id: string;
  key: string;
  name: string;
  type?: string;
  [key: string]: any;
}

// Boards

export interface Board {
  self?: string;
  id: number;
  version?: number;
  name: string;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: User;
  columns?: BoardColumnRef[];
  calendar?: { id: number };
  autoFilterSettings?: {
    addFilterSettings?: Record<string, any>;
    removeFilterSettings?: Record<string, any>;
  };
  [key: string]: any;
}

export interface BoardColumnRef {
  self?: string;
  id: number;
  display?: string;
}

export interface CreateBoardParams {
  name: string;
  owner?: string;
  boardPermissionsTemplate?: 'private' | 'public';
  backlogAvailable?: boolean;
  sprintsAvailable?: boolean;
  columns?: CreateBoardColumnDef[];
  backlogColumns?: CreateBoardColumnDef[];
  nonParametrizedColumns?: CreateBoardColumnDef[];
  autoFilters?: Record<string, any>;
}

export interface CreateBoardColumnDef {
  name: string;
  statuses?: string[];
  limit?: number;
}

export interface UpdateBoardParams {
  name?: string;
  backlogAvailable?: boolean;
  sprintsAvailable?: boolean;
  columns?: CreateBoardColumnDef[];
  backlogColumns?: CreateBoardColumnDef[];
  nonParametrizedColumns?: CreateBoardColumnDef[];
}

// Columns

export interface BoardColumn {
  self?: string;
  id: number;
  name: string;
  statuses?: IssueStatus[];
}

export interface CreateColumnParams {
  name: string;
  statuses: string[];
}

export interface UpdateColumnParams {
  name?: string;
  statuses?: string[];
}

// Sprints

export interface Sprint {
  self?: string;
  id: number;
  version?: number;
  name: string;
  board?: { self?: string; id: number; display?: string };
  status?: 'draft' | 'in_progress' | 'released' | 'archived';
  archived?: boolean;
  createdBy?: User;
  createdAt?: string;
  startDate?: string;
  endDate?: string;
  startDateTime?: string;
  endDateTime?: string;
  [key: string]: any;
}

export interface CreateSprintParams {
  name: string;
  board: { id: number };
  startDate: string;
  endDate: string;
}
