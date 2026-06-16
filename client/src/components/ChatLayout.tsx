import { useState } from 'react';
import { useChat } from '@/hooks/useChat';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
import { VoiceChat } from './VoiceChat';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/card';
import { Headphones, BrainCircuit, Phone, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { LiveChatModal } from './LiveChatModal';
import { cn } from '@/lib/utils'; // <-- Import the cn utility for conditional classes

interface ChatLayoutProps {
  sessionId: string;
}

type ChatMode = 'text' | 'voice';

export function ChatLayout({ sessionId }: ChatLayoutProps) {
  const {
    messages,
    input,
    isLoading,
    handleInputChange,
    sendMessage,
    uploadFile,
  } = useChat(sessionId);
  
  const [isTextRagEnabled, setIsTextRagEnabled] = useState(false);
  const [isLiveChatOpen, setIsLiveChatOpen] = useState(false);
  const [isVoiceRagEnabled, setIsVoiceRagEnabled] = useState(false);
  const [chatMode, setChatMode] = useState<ChatMode>('text');

  return (
    <Card className="h-full w-full max-w-3xl flex flex-col shadow-xl">
      <CardHeader className="border-b flex flex-row items-center justify-between p-4">
        <CardTitle className="flex items-center gap-2">
          {chatMode === 'voice' ? (
            <>
              <Phone className="h-5 w-5" />
              Voice Support
            </>
          ) : (
            <>
              <MessageSquare className="h-5 w-5" />
              AI Chatbot
            </>
          )}
        </CardTitle>
        <div className="flex items-center gap-4">
        </div>
      </CardHeader>

      {/* Conditional Rendering: Text Chat or Voice Chat */}
      {chatMode === 'text' ? (
        <>
          <CardContent className="flex-1 p-0 overflow-hidden">
            <MessageList messages={messages} isLoading={isLoading} />
          </CardContent>
          <CardFooter className="p-0 border-t">
            <ChatInput
              input={input}
              isLoading={isLoading}
              handleInputChange={handleInputChange}
              sendMessage={sendMessage}
              uploadFile={uploadFile}
              isRagEnabled={isTextRagEnabled}
              onRagToggle={setIsTextRagEnabled}
            />
          </CardFooter>
        </>
      ) : (
        <CardContent className="flex-1 p-0 overflow-hidden flex items-center justify-center">
          <VoiceChat sessionId={sessionId} />
        </CardContent>
      )}

      <LiveChatModal
        isOpen={isLiveChatOpen}
        onOpenChange={setIsLiveChatOpen}
        isRagEnabled={isVoiceRagEnabled}
        sessionId={sessionId}
      />
    </Card>
  );
}