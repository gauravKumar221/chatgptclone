// This is a server-side file!
'use server';

import { z } from 'zod';
import { intelligentDefaults } from '@/ai/flows/intelligent-defaults';
import type { ChatMessage } from './types';
import { models } from './mock-data';

const generateResponseSchema = z.object({
  prompt: z.string().min(1, { message: 'Prompt cannot be empty.' }),
  model: z.string(),
  temperature: z.coerce.number().min(0).max(1),
  maxTokens: z.coerce.number().min(10).max(8192),
});

type State = {
  response?: ChatMessage;
  error?: string | null;
}

export async function generateResponse(
  prevState: State | null,
  formData: FormData
): Promise<State> {

  const validatedFields = generateResponseSchema.safeParse({
    prompt: formData.get('prompt'),
    model: formData.get('model'),
    temperature: formData.get('temperature'),
    maxTokens: formData.get('maxTokens'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.prompt?.[0] || 'Invalid input.',
    };
  }

  const { prompt, model, temperature, maxTokens } = validatedFields.data;
  const selectedModel = models.find(m => m.id === model);

  try {
    const aiSettings = await intelligentDefaults({ prompt });
    const finalMaxTokens = aiSettings.maxTokens ?? maxTokens;
    
    // Simulate API call latency
    await new Promise(resolve => setTimeout(resolve, 1500));

    const mockResponseContent = 
`This is a mock AI response for your prompt:

> "${prompt}"

---
**Parameters Used:**
- **Model:** ${selectedModel?.name || model}
- **Temperature:** ${temperature}
- **Max Tokens:** ${finalMaxTokens} ${aiSettings.maxTokens ? `(AI-adjusted from ${maxTokens})` : '(user-defined)'}
`;

    const responseMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: mockResponseContent,
    };

    return { response: responseMessage };
  } catch (error) {
    console.error(error);
    return {
      error: 'An unexpected error occurred while generating the response. Please try again.',
    };
  }
}
