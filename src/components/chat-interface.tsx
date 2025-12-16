'use client';

import { useState, useRef, useEffect } from 'react';
import { useActionState } from 'react';
import { Send, Bot, Loader2, Mic, Plus, Settings, User, Sparkles, Wand2, Paperclip, Image, Telescope, ShoppingBag, Lightbulb, MoreHorizontal, ChevronRight, Gavel } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SidebarTrigger } from '@/components/ui/sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from './theme-toggle';


import { models } from '@/lib/mock-data';
import type { ChatMessage } from '@/lib/types';
import { generateResponse } from '@/lib/actions';
import { ChatBubble } from './chat-bubble';
import { cn } from '@/lib/utils';

const initialMessages: ChatMessage[] = [];

function SoundWaveIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 10v4" />
      <path d="M6 7v10" />
      <path d="M10 4v16" />
      <path d="M14 7v10" />
      <path d="M18 10v4" />
    </svg>
  )
}

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="currentColor"
    >
      <path d="M5.636 18.364a9 9 0 1 1 12.728 0A9 9 0 0 1 5.636 18.364ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
      <path d="M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
    </svg>
  )
}

export function ChatInterface() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [prompt, setPrompt] = useState('');
  const [model, setModel] = useState(models[0].id);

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
    <div className="flex flex-col h-screen">
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="md:hidden" />
          <Select name="model" value={model} onValueChange={setModel}>
            <SelectTrigger id="model-select" className="w-auto border-0 shadow-none text-lg font-semibold">
               <SelectValue>
                {models.find((m) => m.id === model)?.name}
              </SelectValue>
            </SelectTrigger>
            <SelectContent align="start">
              {models.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  <div className="flex items-center gap-2">
                    {m.id.startsWith('gpt-4') ? <Sparkles className="w-4 h-4" /> : <Wand2 className="w-4 h-4" />}
                    <div className="flex flex-col">
                      <span className="font-semibold">{m.name}</span>
                      <span className="text-xs text-muted-foreground whitespace-normal">{m.description}</span>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://picsum.photos/seed/user/32/32" alt="User" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem>
            <DropdownMenuSeparator />
            <ThemeToggle />
            <DropdownMenuSeparator />
            <DropdownMenuItem>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      <main className="flex-1 overflow-hidden">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
          <div className="p-4 md:p-8 space-y-6 max-w-3xl mx-auto">
            {messages.length === 0 && !isPending && (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <h2 className="text-3xl font-bold mb-2">What's on your mind today?</h2>
              </div>
            )}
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
      </main>
      
      <div className="p-4 bg-background/95 backdrop-blur-sm">
        <form
          action={(formData) => {
            setMessages((prev) => [
              ...prev,
              { id: 'user-prompt', role: 'user', content: formData.get('prompt') as string },
            ]);
            formAction(formData);
          }}
          className="relative max-w-3xl mx-auto"
        >
           <input type="hidden" name="model" value={model} />
           <input type="hidden" name="temperature" value={0.5} />
           <input type="hidden" name="maxTokens" value={512} />
          <div className="relative flex items-center">
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" variant="ghost" size="icon" className="absolute left-2.5">
                  <Plus className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Paperclip className="mr-2 h-4 w-4" />
                  <span>Add photos & files</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Image className="mr-2 h-4 w-4" />
                  <span>Create image</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Telescope className="mr-2 h-4 w-4" />
                  <span>Deep research</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  <span>Shopping research</span>
                </DropdownMenuItem>
                 <DropdownMenuItem>
                  <Lightbulb className="mr-2 h-4 w-4" />
                  <span>Thinking</span>
                </DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>
                    <MoreHorizontal className="mr-2 h-4 w-4" />
                    <span>More</span>
                  </DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                      <DropdownMenuItem>More Option 1</DropdownMenuItem>
                      <DropdownMenuItem>More Option 2</DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>
              </DropdownMenuContent>
            </DropdownMenu>
            <Textarea
              name="prompt"
              placeholder="Ask anything..."
              className="pl-12 pr-24 min-h-[52px] resize-none rounded-full border-2 shadow-sm"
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
            <div className="absolute right-2.5 flex items-center gap-1">
              <Button type="button" variant="ghost" size="icon">
                <Mic className="h-5 w-5" />
              </Button>
              <Button 
                type="submit" 
                size="icon" 
                disabled={isPending || !prompt.trim()}
                aria-label="Send prompt"
                className="rounded-full bg-black text-white hover:bg-black/80 disabled:bg-muted disabled:text-muted-foreground"
              >
                {isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <SoundWaveIcon className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
