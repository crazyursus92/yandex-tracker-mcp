import type { TrackerClientConfig } from './types.js';
import { TrackerError, NotFound, Unauthorized, Forbidden, BadRequest, ServerError } from './exceptions.js';
import { IssuesManager } from './issues.js';
import { QueuesManager } from './queues.js';
import { BulkChangeManager } from './bulkchange.js';
import { UsersManager } from './users.js';
import { BoardsManager } from './boards.js';

export class TrackerClient {
  private readonly baseUrl: string;
  private readonly token: string;
  private readonly orgId?: string;
  private readonly cloudOrgId?: string;
  private readonly iamToken?: string;

  public readonly issues: IssuesManager;
  public readonly queues: QueuesManager;
  public readonly bulkchange: BulkChangeManager;
  public readonly users: UsersManager;
  public readonly boards: BoardsManager;

  public getBaseUrl(): string {
    return this.baseUrl;
  }

  public getToken(): string {
    return this.token;
  }

  public getIamToken(): string | undefined {
    return this.iamToken;
  }

  public getOrgId(): string | undefined {
    return this.orgId;
  }

  public getCloudOrgId(): string | undefined {
    return this.cloudOrgId;
  }

  constructor(config: TrackerClientConfig) {
    if (!config.token && !config.iamToken) {
      throw new Error('Either token or iamToken must be provided');
    }
    if (!config.orgId && !config.cloudOrgId) {
      throw new Error('Either orgId or cloudOrgId must be provided');
    }

    this.baseUrl = config.baseUrl || 'https://api.tracker.yandex.net';
    this.token = config.token || '';
    this.iamToken = config.iamToken;
    this.orgId = config.orgId;
    this.cloudOrgId = config.cloudOrgId;

    this.issues = new IssuesManager(this);
    this.queues = new QueuesManager(this);
    this.bulkchange = new BulkChangeManager(this);
    this.users = new UsersManager(this);
    this.boards = new BoardsManager(this);
  }

  async request<T>(
    method: string,
    path: string,
    body?: any,
    options: { headers?: Record<string, string> } = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.iamToken) {
      headers['Authorization'] = `OAuth ${this.iamToken}`;
    } else {
      headers['Authorization'] = `OAuth ${this.token}`;
    }

    if (this.cloudOrgId) {
      headers['X-Cloud-Org-Id'] = this.cloudOrgId;
    } else if (this.orgId) {
      headers['X-Org-Id'] = this.orgId;
    }

    const fetchOptions: RequestInit = {
      method,
      headers,
    };

    if (body && method !== 'GET' && method !== 'HEAD') {
      fetchOptions.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(url, fetchOptions);

      if (!response.ok) {
        await this.handleError(response);
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        return {} as T;
      }

      const data = await response.json();
      return data as T;
    } catch (error) {
      if (error instanceof TrackerError) {
        throw error;
      }
      throw new TrackerError(`Request failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  private async handleError(response: Response): Promise<never> {
    let errorData: any;
    try {
      errorData = await response.json();
    } catch {
      errorData = { message: response.statusText };
    }

    const message = errorData.message || errorData.errorMessages?.join(', ') || response.statusText;

    switch (response.status) {
      case 400:
        throw new BadRequest(message, errorData);
      case 401:
        throw new Unauthorized(message, errorData);
      case 403:
        throw new Forbidden(message, errorData);
      case 404:
        throw new NotFound(message, errorData);
      case 500:
      case 502:
      case 503:
        throw new ServerError(message, errorData);
      default:
        throw new TrackerError(message, response.status, errorData);
    }
  }
}
