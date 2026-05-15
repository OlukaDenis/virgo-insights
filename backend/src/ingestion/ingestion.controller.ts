import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  Body,
  Get,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiOperation, ApiResponse, ApiTags, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { IngestionService } from './ingestion.service';

@ApiTags('ingestion')
@Controller('ingestion')
export class IngestionController {
  constructor(private readonly ingestionService: IngestionService) { }

  @Post('upload')
  @UseInterceptors(FileInterceptor('file', {
    limits: {
      fileSize: 50 * 1024 * 1024, // 50MB
    },
  }))
  @ApiOperation({ summary: 'Upload a CSV or JSON file' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiResponse({ status: 201, description: 'The file has been successfully parsed.' })
  async uploadFile(@UploadedFile() file: Express.Multer.File) {
    if (file.originalname.endsWith('.csv')) {
      return this.ingestionService.parseCsv(file.buffer);
    } else if (file.originalname.endsWith('.json')) {
      return this.ingestionService.parseJson(file.buffer);
    } else if (file.originalname.endsWith('.xlsx') || file.originalname.endsWith('.xls')) {
      return this.ingestionService.parseXlsx(file.buffer);
    }
    return { error: 'Unsupported file type' };
  }

  @Post('fetch')
  @ApiOperation({ summary: 'Fetch data from an external API' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        url: { type: 'string' },
        headers: { type: 'object', additionalProperties: { type: 'string' } },
      },
      required: ['url'],
    },
  })
  @ApiResponse({ status: 201, description: 'The data has been successfully fetched.' })
  async fetchFromApi(@Body() body: { url: string; headers?: Record<string, string> }) {
    return this.ingestionService.fetchFromApi(body.url, body.headers);
  }
}
