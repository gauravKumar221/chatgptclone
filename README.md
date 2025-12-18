# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.
# **App Name**: Prompt Forge

## Core Features:

- AI Model Selection: Allow users to choose from a selection of AI models (e.g., GPT-3.5, GPT-4) using a dropdown menu or similar UI component, with mock data.
- Prompt Input: Provide a text area for users to input their prompts.
- Parameter Adjustment: Implement sliders for users to adjust AI model parameters like temperature and max tokens. Sliders include accessibility features.
- AI Response Display: Display the AI-generated response in a visually distinct chat bubble format.  Incorporate graceful handling of long outputs.
- Theme Toggle: Implement a toggle for switching between light and dark themes, applying appropriate CSS styles.
- Reasoning about relevant tools: Use AI to decide, based on the prompt, whether or not to apply default settings. For example, set a specific maximum number of tokens, if the AI tool thinks it will improve the quality of the response.
- Basic Accessibility: Ensure the interface supports keyboard navigation and visible focus states for all interactive elements.

## Style Guidelines:

- Primary color: Indigo (#4F46E5) to evoke creativity and intelligence.
- Background color: Very light gray (#F5F3FF).
- Accent color: Purple (#7C3AED), to bring a feeling of clarity.
- Body and headline font: 'Inter' sans-serif for a clean, modern, neutral look.
- Use simple, outline-style icons for settings and controls.
- Responsive layout adapting to mobile, tablet, and desktop screens, using Tailwind CSS grid and flexbox utilities.
- Subtle fade-in animations for AI responses.