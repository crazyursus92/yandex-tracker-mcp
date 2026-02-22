import type { TrackerClient } from './client.js';
import type {
  Issue,
  CreateIssueParams,
  UpdateIssueParams,
  FindIssuesParams,
} from './types.js';

export class IssuesManager {
  constructor(private client: TrackerClient) {}

  async getData(key: string): Promise<Issue> {
    return this.client.request<Issue>('GET', `/v2/issues/${key}`);
  }

  async create(params: CreateIssueParams): Promise<Issue> {
    return this.client.request<Issue>('POST', '/v2/issues', params);
  }

  async update(key: string, params: UpdateIssueParams): Promise<Issue> {
    return this.client.request<Issue>('PATCH', `/v2/issues/${key}`, params);
  }

  async find(params: FindIssuesParams | string = {}): Promise<Issue[]> {
    if (typeof params === 'string') {
      const query = encodeURIComponent(params);
      return this.client.request<Issue[]>('GET', `/v2/issues?query=${query}`);
    }

    const queryParams = new URLSearchParams();

    if (params.query) {
      queryParams.append('query', params.query);
    } else if (params.filter) {
      const filterStr = this.buildFilterQuery(params.filter);
      if (filterStr) {
        queryParams.append('filter', filterStr);
      }
    }

    if (params.order && params.order.length > 0) {
      queryParams.append('order', params.order.join(','));
    }

    if (params.perPage) {
      queryParams.append('perPage', params.perPage.toString());
    }

    if (params.page) {
      queryParams.append('page', params.page.toString());
    }

    const queryString = queryParams.toString();
    return this.client.request<Issue[]>(
      'GET',
      `/v2/issues${queryString ? `?${queryString}` : ''}`
    );
  }

  async getComments(issueKey: string): Promise<any[]> {
    return this.client.request<any[]>('GET', `/v2/issues/${issueKey}/comments`);
  }

  async createComment(issueKey: string, params: { text: string }): Promise<any> {
    return this.client.request<any>('POST', `/v2/issues/${issueKey}/comments`, params);
  }

  async updateComment(issueKey: string, commentId: string, params: { text: string }): Promise<any> {
    return this.client.request<any>('PATCH', `/v2/issues/${issueKey}/comments/${commentId}`, params);
  }

  async deleteComment(issueKey: string, commentId: string): Promise<void> {
    await this.client.request('DELETE', `/v2/issues/${issueKey}/comments/${commentId}`);
  }

  async getTransitions(issueKey: string): Promise<any[]> {
    return this.client.request<any[]>('GET', `/v2/issues/${issueKey}/transitions`);
  }

  async executeTransition(issueKey: string, transitionId: string, params: { comment?: string; resolution?: string } = {}): Promise<any[]> {
    return this.client.request<any[]>('POST', `/v2/issues/${issueKey}/transitions/${transitionId}/_execute`, params);
  }

  async getLinks(issueKey: string): Promise<any[]> {
    return this.client.request<any[]>('GET', `/v2/issues/${issueKey}/links`);
  }

  async getAttachments(issueKey: string): Promise<any[]> {
    return this.client.request<any[]>('GET', `/v2/issues/${issueKey}/attachments`);
  }

  async getWorklogs(issueKey: string): Promise<any[]> {
    return this.client.request<any[]>('GET', `/v2/issues/${issueKey}/worklog`);
  }

  async getChecklist(issueKey: string): Promise<any[]> {
    return this.client.request<any[]>('GET', `/v2/issues/${issueKey}/checklistItems`);
  }

  private buildFilterQuery(filter: Record<string, any>): string {
    const parts: string[] = [];

    for (const [key, value] of Object.entries(filter)) {
      if (value === null || value === undefined) {
        continue;
      }

      if (typeof value === 'object' && !Array.isArray(value)) {
        if (value.from) {
          parts.push(`${key}: >=${value.from}`);
        }
        if (value.to) {
          parts.push(`${key}: <=${value.to}`);
        }
      } else if (Array.isArray(value)) {
        parts.push(`${key}: ${value.join(' OR ')}`);
      } else {
        parts.push(`${key}: ${value}`);
      }
    }

    return parts.join(' AND ');
  }
}
