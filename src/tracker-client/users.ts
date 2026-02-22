import type { TrackerClient } from './client.js';
import type { User } from './types.js';

export class UsersManager {
  constructor(private client: TrackerClient) {}

  async getCurrent(): Promise<User> {
    return this.client.request<User>('GET', '/v2/myself');
  }

  async get(userId: string): Promise<User> {
    return this.client.request<User>('GET', `/v2/users/${userId}`);
  }

  async search(query: string): Promise<User[]> {
    return this.client.request<User[]>('GET', `/v2/users?search=${encodeURIComponent(query)}`);
  }

  async getAll(page?: number, perPage?: number): Promise<User[]> {
    const params = new URLSearchParams();
    if (page !== undefined) params.append('page', page.toString());
    if (perPage !== undefined) params.append('perPage', perPage.toString());
    const queryString = params.toString();
    return this.client.request<User[]>('GET', `/v2/users${queryString ? `?${queryString}` : ''}`);
  }
}
