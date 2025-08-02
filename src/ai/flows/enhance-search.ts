// src/ai/flows/enhance-search.ts
'use server';

/**
 * @fileOverview Enhances search queries by identifying synonyms and related concepts using GenAI.
 *
 * - enhanceSearch - A function that enhances a given search query.
 * - EnhanceSearchInput - The input type for the enhanceSearch function.
 * - EnhanceSearchOutput - The return type for the enhanceSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceSearchInputSchema = z.object({
  query: z.string().describe('The original search query.'),
});
export type EnhanceSearchInput = z.infer<typeof EnhanceSearchInputSchema>;

const EnhanceSearchOutputSchema = z.object({
  enhancedQuery: z.string().describe('The enhanced search query with synonyms and related concepts.'),
  relatedTerms: z.array(z.string()).describe('List of related search terms identified by the model'),
});
export type EnhanceSearchOutput = z.infer<typeof EnhanceSearchOutputSchema>;

export async function enhanceSearch(input: EnhanceSearchInput): Promise<EnhanceSearchOutput> {
  return enhanceSearchFlow(input);
}

const enhanceSearchPrompt = ai.definePrompt({
  name: 'enhanceSearchPrompt',
  input: {schema: EnhanceSearchInputSchema},
  output: {schema: EnhanceSearchOutputSchema},
  prompt: `You are an AI assistant designed to enhance search queries for a personal digital journal application.

The goal is to expand the search by identifying synonyms and related concepts to ensure the user doesn't miss relevant entries.

Original Query: {{{query}}}

Based on the original query, identify related search terms and create an enhanced query that includes these terms.

Return also a list of related terms that the model identified as useful for search.

Ensure the enhanced query is clear, concise, and incorporates the essence of the original query while expanding its scope.
`,
});

const enhanceSearchFlow = ai.defineFlow(
  {
    name: 'enhanceSearchFlow',
    inputSchema: EnhanceSearchInputSchema,
    outputSchema: EnhanceSearchOutputSchema,
  },
  async input => {
    const {output} = await enhanceSearchPrompt(input);
    return output!;
  }
);
