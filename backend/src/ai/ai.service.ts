import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class AiService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is not set');
    } else {
      this.genAI = new GoogleGenerativeAI(apiKey);
      this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    }
  }

  async analyzeData(data: any[], userPrompt?: string): Promise<any> {
    if (!this.model) {
      throw new HttpException('AI service not configured', HttpStatus.SERVICE_UNAVAILABLE);
    }

    const schema = this.extractSchema(data);
    const samples = data.slice(0, 3);

    const prompt = `
      Act as a Data Visualization Expert. Analyze the following data schema and sample rows:
      Schema: ${JSON.stringify(schema)}
      Samples: ${JSON.stringify(samples)}

      ${userPrompt ? `USER INSTRUCTIONS: ${userPrompt}` : ''}

      Generate a Dashboard Configuration JSON object. Requirements:
      1. CRITICAL: Identify true numerical METRICS 
      2. NEVER use "ID", "Code", "Name", or "Date" as a Y-axis metric (yKeys). These are DIMENSIONS.
      3. For frequency/count charts, the Y-axis should be a virtual metric.
      4. Suggest visualization widgets.
      5. For each widget, specify:
         - type: 'bar' | 'line' | 'pie' | 'heatmap' | 'stat'
         - title: String (Clear and descriptive)
         - xKey: The dimension field name (Categorical or Temporal)
         - yKeys: Array of numerical metric field names. If you want to count occurrences, use a key that doesn't exist in the data and I will handle the counting.
         - colorScheme: Suggested hex codes
      6. Ensure the JSON strictly follows this structure:
      {
        "dashboardId": "unique-id",
        "name": "Suggested Dashboard Name",
        "layout": [],
        "widgets": [ { "id": "uuid", "type": "...", "title": "...", "config": { "xKey": "...", "yKeys": [...], "colors": [...] } } ]
      }
      7. Also populate the "layout" array with position and size for each widget:
         { "id": "uuid", "x": 0, "y": 0, "w": 6, "h": 4 }
      
      Return ONLY the JSON object.
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Extract JSON from response (handling potential markdown blocks)
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('Failed to parse AI response as JSON');
    } catch (error) {
      throw new HttpException(
        `AI Analysis failed: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private extractSchema(data: any[]): Record<string, string> {
    if (data.length === 0) return {};
    const firstRow = data[0];
    const schema: Record<string, string> = {};
    Object.keys(firstRow).forEach((key) => {
      schema[key] = typeof firstRow[key];
    });
    return schema;
  }
}
