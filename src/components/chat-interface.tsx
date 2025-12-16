'use client';

import { useState, useRef, useEffect } from 'react';
import { useActionState } from 'react';
import { Send, Bot, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { models } from '@/lib/mock-data';
import type { ChatMessage } from '@/lib/types';
import { generateResponse } from '@/lib/actions';
import { ChatBubble } from './chat-bubble';
import { ThemeToggle } from './theme-toggle';

const initialMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: "Welcome to Prompt Forge! Select a model, adjust the parameters, and type your prompt below to get started.",
  },
];

export function ChatInterface() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [prompt, setPrompt] = useState('');
  const [model, setModel] = useState(models[0].id);
  const [temperature, setTemperature] = useState([0.5]);
  const [maxTokens, setMaxTokens] = useState([512]);

  const [state, formAction, isPending] = useActionState(generateResponse, null);

  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state?.response) {
      setMessages((prev) => [...prev, state.response!]);
      setPrompt('');
    }
    if (state?.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state, toast]);
  
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);


  return (
    <div className="grid md:grid-cols-[340px_1fr] h-screen bg-secondary/40">
      {/* Settings Panel */}
      <aside className="hidden md:flex flex-col border-r bg-background p-4">
        <div className="p-2">
          <h1 className="text-2xl font-bold font-headline">Prompt Forge</h1>
          <p className="text-muted-foreground text-sm">Forge your perfect AI prompt.</p>
        </div>
        <form className="flex-1 flex flex-col justify-between">
          <div className="space-y-6 p-2">
            <div>
              <Label htmlFor="model-select" className="text-sm font-medium">Model</Label>
              <Select name="model" value={model} onValueChange={setModel}>
                <SelectTrigger id="model-select" className="w-full mt-2">
                  <SelectValue asChild>
                    <span>{models.find(m => m.id === model)?.name}</span>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {models.map((m) => (
                    <SelectItem key={m.id} value={m.id}>
                      <div className="flex flex-col">
                        <span className="font-semibold">{m.name}</span>
                        <span className="text-xs text-muted-foreground whitespace-normal">{m.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <div className="flex justify-between items-center">
                <Label htmlFor="temperature-slider" className="text-sm font-medium">Temperature</Label>
                <span className="text-sm text-muted-foreground">{temperature[0].toFixed(2)}</span>
              </div>
              <Slider
                id="temperature-slider"
                name="temperature"
                min={0}
                max={1}
                step={0.01}
                value={temperature}
                onValueChange={setTemperature}
                className="mt-2"
              />
              <p className="text-xs text-muted-foreground mt-2">Controls randomness. Lower is more deterministic.</p>
            </div>

            <div>
              <div className="flex justify-between items-center">
                <Label htmlFor="maxtokens-slider" className="text-sm font-medium">Max Tokens</Label>
                <span className="text-sm text-muted-foreground">{maxTokens[0]}</span>
              </div>
              <Slider
                id="maxtokens-slider"
                name="maxTokens"
                min={10}
                max={8192}
                step={1}
                value={maxTokens}
                onValueChange={setMaxTokens}
                className="mt-2"
              />
              <p className="text-xs text-muted-foreground mt-2">The maximum number of tokens to generate.</p>
            </div>
          </div>

          <div className="p-2">
            <ThemeToggle />
          </div>
        </form>
      </aside>

      {/* Main Chat Panel */}
      <main className="flex flex-col h-screen bg-background">
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full" ref={scrollAreaRef}>
            <div className="p-4 md:p-8 space-y-6">
              {messages.map((message) => (
                <ChatBubble key={message.id} message={message} />
              ))}
              {isPending && (
                <div className="flex items-start gap-4 animate-in fade-in">
                  <Avatar className="h-9 w-9 border">
                    <AvatarFallback className="bg-muted">
                      <Bot className="h-5 w-5 text-muted-foreground" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="max-w-[75%] rounded-lg p-3 text-sm shadow-sm bg-card flex items-center space-x-2">
                    <Loader2 className="h-4 w-4 animate-spin text-muted-foreground"/>
                    <span className="text-muted-foreground italic">Assistant is thinking...</span>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
        
        <div className="p-4 border-t bg-background">
          <form
            action={(formData) => {
              setMessages((prev) => [
                ...prev,
                { id: 'user-prompt', role: 'user', content: formData.get('prompt') as string },
              ]);
              formAction(formData);
            }}
            className="relative"
          >
             <input type="hidden" name="model" value={model} />
             <input type="hidden" name="temperature" value={temperature[0]} />
             <input type="hidden" name="maxTokens" value={maxTokens[0]} />
            <Textarea
              name="prompt"
              placeholder="Type your prompt here..."
              className="pr-16 min-h-[60px] resize-none"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (!isPending && prompt.trim()) {
                    (e.target as HTMLTextAreaElement).closest('form')?.requestSubmit();
                  }
                }
              }}
              required
              disabled={isPending}
            />
            <Button 
              type="submit" 
              size="icon" 
              className="absolute top-1/2 right-3 -translate-y-1/2" 
              disabled={isPending || !prompt.trim()}
              aria-label="Send prompt"
            >
              {isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
