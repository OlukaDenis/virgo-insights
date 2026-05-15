import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('health')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Check API service status' })
  @ApiResponse({ status: 200, description: 'Returns the status of the API service.' })
  getHello() {
    return this.appService.getHello();
  }
}
