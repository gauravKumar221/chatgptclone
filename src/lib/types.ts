export type Model = {
  id: string;
  name: string;
  description: string;
};

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};
