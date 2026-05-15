import { Controller, Post, Body } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBody } from '@nestjs/swagger';
import { AiService } from './ai.service';

@ApiTags('ai')
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('analyze')
  @ApiOperation({ summary: 'Analyze data using AI' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: { type: 'object' },
        },
        prompt: {
          type: 'string',
          description: 'Additional instructions for the AI analysis',
          nullable: true,
        },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'The analyzed data.' })
  async analyze(@Body() body: { data: any[]; prompt?: string }) {
    return this.aiService.analyzeData(body.data, body.prompt);
  }
}
