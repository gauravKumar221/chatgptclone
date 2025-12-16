// This is a server-side file!
'use server';

/**
 * @fileOverview This file contains the intelligent defaults flow, which analyzes a prompt and
 * automatically adjusts parameters like max tokens to optimize the AI response.
 *
 * - intelligentDefaults - A function that applies intelligent defaults to a user prompt.
 * - IntelligentDefaultsInput - The input type for the intelligentDefaults function.
 * - IntelligentDefaultsOutput - The return type for the intelligentDefaults function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentDefaultsInputSchema = z.object({
  prompt: z.string().describe('The user-provided prompt.'),
});
export type IntelligentDefaultsInput = z.infer<typeof IntelligentDefaultsInputSchema>;

const IntelligentDefaultsOutputSchema = z.object({
  maxTokens: z.number().optional().describe('The optimized maximum number of tokens.'),
});
export type IntelligentDefaultsOutput = z.infer<typeof IntelligentDefaultsOutputSchema>;

export async function intelligentDefaults(input: IntelligentDefaultsInput): Promise<IntelligentDefaultsOutput> {
  return intelligentDefaultsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentDefaultsPrompt',
  input: {schema: IntelligentDefaultsInputSchema},
  output: {schema: IntelligentDefaultsOutputSchema},
  prompt: `Analyze the following user prompt and determine if a specific maximum number of tokens would improve the quality of the response.\n\nPrompt: {{{prompt}}}\n\nIf a specific maximum number of tokens is likely to improve the response, set the maxTokens field to that number. Otherwise, leave it undefined.  Return a JSON object.`, 
});

const intelligentDefaultsFlow = ai.defineFlow(
  {
    name: 'intelligentDefaultsFlow',
    inputSchema: IntelligentDefaultsInputSchema,
    outputSchema: IntelligentDefaultsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
