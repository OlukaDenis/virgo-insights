import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';
import csv from 'csv-parser';
import * as XLSX from 'xlsx';
import { Readable } from 'stream';

@Injectable()
export class IngestionService {
  async fetchFromApi(url: string, headers: Record<string, string> = {}): Promise<any[]> {
    try {
      const response = await axios.get(url, { headers });
      return this.normalizeData(response.data);
    } catch (error: any) {
      throw new HttpException(
        `Failed to fetch data from API: ${error.message}`,
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async parseCsv(buffer: Buffer): Promise<any[]> {
    return new Promise((resolve, reject) => {
      const results: any[] = [];
      const stream = Readable.from(buffer);
      stream
        .pipe(csv())
        .on('data', (data: any) => results.push(data))
        .on('end', () => resolve(this.normalizeData(results)))
        .on('error', (error: any) => reject(error));
    });
  }

  async parseJson(buffer: Buffer): Promise<any[]> {
    try {
      const data = JSON.parse(buffer.toString());
      return this.normalizeData(data);
    } catch (error) {
      throw new HttpException('Invalid JSON file', HttpStatus.BAD_REQUEST);
    }
  }

  async parseXlsx(buffer: Buffer): Promise<any[]> {
    try {
      const workbook = XLSX.read(buffer, { type: 'buffer' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const data = XLSX.utils.sheet_to_json(worksheet);
      return this.normalizeData(data);
    } catch (error) {
      throw new HttpException('Invalid Excel file', HttpStatus.BAD_REQUEST);
    }
  }

  private normalizeData(data: any): any[] {
    // If data is an object with a results/data key, extract it
    if (!Array.isArray(data)) {
      if (data.results && Array.isArray(data.results)) return data.results;
      if (data.data && Array.isArray(data.data)) return data.data;
      if (typeof data === 'object') return [data]; // Wrap single object
      return [];
    }
    return data;
  }
}
