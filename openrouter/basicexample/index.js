import { OpenRouter } from '@openrouter/sdk';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.APIKey;

console.log('API Key loaded:', apiKey ? '✓' : '✗ (not found)');

const openRouter = new OpenRouter({
  apiKey: apiKey,
});

const completion = await openRouter.chat.send({
  model: 'openai/gpt-5.2',
  messages: [
    {
      role: 'user',
      content: 'Who was the lead singer of Thin Lizzy?',
    },
  ],
  stream: false,
});

console.log(completion.choices[0].message.content);
