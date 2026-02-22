export class TrackerError extends Error {
  constructor(message: string, public statusCode?: number, public response?: any) {
    super(message);
    this.name = 'TrackerError';
    Object.setPrototypeOf(this, TrackerError.prototype);
  }
}

export class NotFound extends TrackerError {
  constructor(message: string = 'Resource not found', response?: any) {
    super(message, 404, response);
    this.name = 'NotFound';
    Object.setPrototypeOf(this, NotFound.prototype);
  }
}

export class Unauthorized extends TrackerError {
  constructor(message: string = 'Unauthorized', response?: any) {
    super(message, 401, response);
    this.name = 'Unauthorized';
    Object.setPrototypeOf(this, Unauthorized.prototype);
  }
}

export class Forbidden extends TrackerError {
  constructor(message: string = 'Forbidden', response?: any) {
    super(message, 403, response);
    this.name = 'Forbidden';
    Object.setPrototypeOf(this, Forbidden.prototype);
  }
}

export class BadRequest extends TrackerError {
  constructor(message: string = 'Bad request', response?: any) {
    super(message, 400, response);
    this.name = 'BadRequest';
    Object.setPrototypeOf(this, BadRequest.prototype);
  }
}

export class ServerError extends TrackerError {
  constructor(message: string = 'Server error', response?: any) {
    super(message, 500, response);
    this.name = 'ServerError';
    Object.setPrototypeOf(this, ServerError.prototype);
  }
}
