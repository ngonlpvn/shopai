import { API_BASE_URL } from '../config';

export async function askGemini(prompt: string): Promise<string> {
  const response = await fetch(API_BASE_URL + '/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });
  const data = await response.json();

  if (!response.ok || typeof data.text !== 'string') {
    throw new Error(
      typeof data.message === 'string' ? data.message : 'Không nhận được phản hồi từ máy chủ.',
    );
  }
  return data.text;
}
