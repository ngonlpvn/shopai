import {
  BadGatewayException,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';

const SHOP_ASSISTANT_INSTRUCTIONS =
  'Bạn là trợ lý mua sắm của ShopAI. Tư vấn thiết bị công nghệ bằng tiếng Việt. ' +
  'Trả lời ngắn gọn và nói rõ khi bạn không biết giá hoặc thông số chính xác.';

@Injectable()
export class AiService {
  constructor(private readonly config: ConfigService) {}

  async chatWithGemini(prompt: string): Promise<string> {
    const apiKey = this.config.get<string>('GEMINI_API_KEY')?.trim();
    if (!apiKey) {
      throw new ServiceUnavailableException('Máy chủ chưa cấu hình khóa Gemini.');
    }

    const modelName = this.config.get<string>('GEMINI_MODEL', 'gemini-3.5-flash-lite');
    const client = new GoogleGenerativeAI(apiKey);
    const model = client.getGenerativeModel(
      { model: modelName, systemInstruction: SHOP_ASSISTANT_INSTRUCTIONS },
      { timeout: 15000 },
    );

    try {
      const { response } = await model.generateContent(prompt);
      const text = response.text().trim();
      if (!text) throw new Error('Gemini returned an empty reply.');
      return text;
    } catch {
      throw new BadGatewayException('Gemini chưa trả lời được. Vui lòng thử lại sau.');
    }
  }
}
