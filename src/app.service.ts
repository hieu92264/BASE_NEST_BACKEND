import { Injectable } from '@nestjs/common'

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!'
  }

  getHealth() {
    return {
      status: 'ok',
      service: 'base_nest_backend',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    }
  }
}
