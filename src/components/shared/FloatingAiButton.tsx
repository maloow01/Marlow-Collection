
"use client";

import { useState, useEffect, useRef, type FormEvent } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import Logo from '@/components/shared/Logo';
import { Input } from '@/components/ui/input';
import { Send, Bot, User, Loader2, X } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { marlowAiAssistant, type MarlowAiAssistantInput, type MarlowAiAssistantOutput } from '@/ai/flows/marlow-ai-assistant-flow';
import { useToast } from '@/hooks/use-toast';
import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'; // Keep for styling consistency

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export default function FloatingAiButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setMessages([
        {
          id: 'initial-ai-greeting',
          sender: 'ai',
          text: "Hello! I'm Marlow AI. How can I help you with the Marlow Collection?",
          timestamp: new Date(),
        },
      ]);
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setMessages([]);
      setInputValue('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [messages]);

  const handleSubmit = async (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    const userMessageText = inputValue.trim();
    if (!userMessageText || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userMessageText,
      timestamp: new Date(),
    };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const aiInput: MarlowAiAssistantInput = { query: userMessageText };
      const aiResponse: MarlowAiAssistantOutput = await marlowAiAssistant(aiInput);
      
      const aiResponseText = aiResponse.response?.trim();
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiResponseText || "I'm not quite sure how to respond to that. Could you try rephrasing?",
        timestamp: new Date(),
      };
      setMessages((prevMessages) => [...prevMessages, aiMessage]);

    } catch (error) {
      console.error("Error with Marlow AI assistant:", error);
      const errorMessage: Message = {
        id: `ai-error-${Date.now()}`,
        sender: 'ai',
        text: "Sorry, I encountered an issue. Please try again later.",
        timestamp: new Date(),
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
      toast({
        title: "AI Assistant Error",
        description: "Could not get a response from Marlow AI.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="default"
          size="default"
          className="fixed bottom-6 right-6 rounded-full shadow-lg w-12 h-12 p-0 flex items-center justify-center z-50 bg-primary hover:bg-primary/90 text-primary-foreground font-headline text-lg"
          aria-label="Toggle Marlow AI Chat"
        >
          {isOpen ? <X size={20} /> : <span className="select-none">M</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent 
        side="top" 
        align="end" 
        className="w-[380px] h-[60vh] flex flex-col p-0 rounded-xl shadow-2xl mr-2 mb-2"
        onOpenAutoFocus={(e) => e.preventDefault()} // Prevents stealing focus from input
      >
        <DialogHeader className="items-center text-center pt-2 pb-0 border-b">
          <div className="transform scale-75 mb-[-0.25rem]">
            <Logo />
          </div>
          <DialogTitle className="text-sm font-headline">Marlow AI</DialogTitle>
          <DialogDescription className="text-[0.7rem] pb-1">
            Your personal sneaker assistant.
          </DialogDescription>
        </DialogHeader>
        
        <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender === 'ai' && (
                  <div className="flex-shrink-0 bg-primary text-primary-foreground rounded-full p-2 w-8 h-8 items-center justify-center flex">
                    <Bot size={16} />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 text-sm shadow ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {msg.text.split('\n').map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
                 {msg.sender === 'user' && (
                  <div className="flex-shrink-0 bg-secondary text-secondary-foreground rounded-full p-2 w-8 h-8 items-center justify-center flex">
                    <User size={16} />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-end gap-2 justify-start">
                <div className="flex-shrink-0 bg-primary text-primary-foreground rounded-full p-2 w-8 h-8 items-center justify-center flex">
                  <Bot size={16} />
                </div>
                <div className="max-w-[70%] rounded-lg px-3 py-2 text-sm bg-muted text-muted-foreground shadow">
                  <div className="flex items-center space-x-1">
                    <Loader2 size={16} className="animate-spin" />
                    <span>Thinking...</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <form onSubmit={handleSubmit} className="border-t p-2">
          <div className="flex space-x-2">
            <Input
              ref={inputRef}
              type="text"
              placeholder="Ask about Marlow..."
              className="flex-1"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading || !inputValue.trim()}>
              {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send className="h-4 w-4" />}
              <span className="sr-only">Send message</span>
            </Button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  );
}
