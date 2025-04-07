
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, ChevronDown, Send, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import AIMessage from "./AIMessage";
import UserMessage from "./UserMessage";

type Message = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
};

const WELCOME_MESSAGE = {
  id: "welcome",
  role: "assistant" as const,
  content: "¡Hola! Soy el asistente virtual de Descubre Suiza. ¿En qué puedo ayudarte hoy? Puedo recomendarte tours, informarte sobre nuestros servicios o responder a tus preguntas sobre Suiza.",
  timestamp: new Date(),
};

const SUGGESTIONS = [
  "¿Qué tours ofrecen en Zurich?",
  "¿Cuáles son los mejores lugares para visitar en Suiza?",
  "¿Hablan español en los tours?",
  "¿Pueden organizar un tour personalizado?",
];

const AIChatModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const [chatSuggestions, setChatSuggestions] = useState<string[]>(SUGGESTIONS);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setMessage("");
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("ai-assistant", {
        body: {
          messages: [
            ...messages.filter((m) => m.role !== "system"),
            newUserMessage,
          ].map(({ role, content }) => ({ role, content })),
        },
      });

      if (error) throw error;

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      
      // Remove used suggestions
      setChatSuggestions((prev) => 
        prev.filter(suggestion => suggestion !== text)
      );
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "No se pudo enviar el mensaje. Inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(message);
  };

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion);
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (isMinimized && !isOpen) {
      setIsMinimized(false);
    }
  };

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 rounded-full w-16 h-16 flex items-center justify-center bg-red-600 hover:bg-red-700 shadow-lg z-50"
      >
        {isOpen ? <X size={24} /> : <Bot size={24} />}
      </Button>

      {/* Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 right-6 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 w-[380px] overflow-hidden"
            style={{ height: isMinimized ? "60px" : "500px" }}
          >
            {/* Chat Header */}
            <div 
              className="flex items-center justify-between bg-red-600 text-white p-3 cursor-pointer"
              onClick={toggleMinimize}
            >
              <div className="flex items-center">
                <Bot className="mr-2" size={20} />
                <h3 className="text-lg font-medium">Asistente Virtual</h3>
              </div>
              <ChevronDown 
                size={20} 
                className={`transition-transform duration-300 ${isMinimized ? "transform rotate-180" : ""}`}
              />
            </div>

            {/* Chat Content - hidden when minimized */}
            {!isMinimized && (
              <>
                <ScrollArea className="flex-1 p-4 h-[380px]">
                  <div className="space-y-4">
                    {messages.map((msg) => (
                      msg.role === "user" ? (
                        <UserMessage key={msg.id} message={msg.content} />
                      ) : (
                        <AIMessage key={msg.id} message={msg.content} />
                      )
                    ))}
                    {isLoading && (
                      <AIMessage message="Escribiendo..." isLoading={true} />
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Suggestions */}
                {chatSuggestions.length > 0 && (
                  <div className="px-4 py-2 bg-gray-50 border-t border-gray-200">
                    <p className="text-xs text-gray-500 mb-2">Sugerencias:</p>
                    <div className="flex flex-wrap gap-2">
                      {chatSuggestions.map((suggestion, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          className="text-xs bg-white"
                          onClick={() => handleSuggestionClick(suggestion)}
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Chat Input */}
                <form 
                  onSubmit={handleSubmit} 
                  className="p-3 border-t border-gray-200 flex gap-2"
                >
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escribe tu mensaje..."
                    className="flex-1 resize-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit(e);
                      }
                    }}
                  />
                  <Button 
                    type="submit" 
                    className="bg-red-600 hover:bg-red-700"
                    disabled={isLoading || !message.trim()}
                  >
                    <Send size={18} />
                  </Button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatModal;
