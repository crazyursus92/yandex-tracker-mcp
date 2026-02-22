import type { TrackerClient } from './client.js';
import type { Queue, QueueLocalField, QueueVersion } from './types.js';

export class QueuesManager {
  constructor(private client: TrackerClient) {}

  async getData(key: string): Promise<Queue> {
    return this.client.request<Queue>('GET', `/v2/queues/${key}`);
  }

  async getAll(): Promise<Queue[]> {
    return this.client.request<Queue[]>('GET', '/v2/queues');
  }

  async getLocalFields(queueKey: string): Promise<QueueLocalField[]> {
    return this.client.request<QueueLocalField[]>('GET', `/v2/queues/${queueKey}/localFields`);
  }

  async getTags(queueKey: string): Promise<any[]> {
    return this.client.request<any[]>('GET', `/v2/queues/${queueKey}/tags`);
  }

  async getVersions(queueKey: string): Promise<QueueVersion[]> {
    return this.client.request<QueueVersion[]>('GET', `/v2/queues/${queueKey}/versions`);
  }
}
