import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      status: 'up',
      message: 'VirgoInsights API service is up and running',
      timestamp: new Date().toISOString(),
    };
  }
}
