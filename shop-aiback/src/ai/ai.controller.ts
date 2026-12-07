import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('chat')
  async chat(@Body('prompt') prompt: unknown) {
    if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > 2000) {
      throw new BadRequestException('Nhập câu hỏi từ 1 đến 2.000 ký tự.');
    }

    return { text: await this.aiService.chatWithGemini(prompt.trim()) };
  }
}
