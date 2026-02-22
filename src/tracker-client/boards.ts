import type { TrackerClient } from './client.js';
import type {
  Board,
  CreateBoardParams,
  UpdateBoardParams,
  BoardColumn,
  CreateColumnParams,
  UpdateColumnParams,
  Sprint,
  CreateSprintParams,
} from './types.js';

export class BoardsManager {
  constructor(private client: TrackerClient) {}

  async getAll(): Promise<Board[]> {
    return this.client.request<Board[]>('GET', '/v3/boards');
  }

  async get(boardId: number): Promise<Board> {
    return this.client.request<Board>('GET', `/v3/boards/${boardId}`);
  }

  async create(params: CreateBoardParams): Promise<Board> {
    return this.client.request<Board>('POST', '/v3/liveBoards/', params);
  }

  async update(boardId: number, params: UpdateBoardParams): Promise<Board> {
    return this.client.request<Board>('PATCH', `/v3/boards/${boardId}`, params);
  }

  async delete(boardId: number): Promise<void> {
    await this.client.request('DELETE', `/v3/boards/${boardId}`);
  }

  // Columns

  async getColumns(boardId: number): Promise<BoardColumn[]> {
    return this.client.request<BoardColumn[]>('GET', `/v3/boards/${boardId}/columns`);
  }

  async getColumn(boardId: number, columnId: number): Promise<BoardColumn> {
    return this.client.request<BoardColumn>('GET', `/v3/boards/${boardId}/columns/${columnId}`);
  }

  async createColumn(boardId: number, boardVersion: number, params: CreateColumnParams): Promise<BoardColumn> {
    return this.client.request<BoardColumn>('POST', `/v3/boards/${boardId}/columns/`, params, {
      headers: { 'If-Match': String(boardVersion) },
    });
  }

  async updateColumn(boardId: number, columnId: number, boardVersion: number, params: UpdateColumnParams): Promise<BoardColumn> {
    return this.client.request<BoardColumn>('PATCH', `/v3/boards/${boardId}/columns/${columnId}`, params, {
      headers: { 'If-Match': String(boardVersion) },
    });
  }

  async deleteColumn(boardId: number, columnId: number, boardVersion: number): Promise<void> {
    await this.client.request('DELETE', `/v3/boards/${boardId}/columns/${columnId}`, undefined, {
      headers: { 'If-Match': String(boardVersion) },
    });
  }

  // Sprints

  async getSprints(boardId: number): Promise<Sprint[]> {
    return this.client.request<Sprint[]>('GET', `/v3/boards/${boardId}/sprints`);
  }

  async getSprint(sprintId: number): Promise<Sprint> {
    return this.client.request<Sprint>('GET', `/v3/sprints/${sprintId}`);
  }

  async createSprint(params: CreateSprintParams): Promise<Sprint> {
    return this.client.request<Sprint>('POST', '/v3/sprints', params);
  }
}
