// src/components/VoiceChat.tsx
import { Mic, MicOff, Volume2, Phone, PhoneOff } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { useVoiceChat } from '@/hooks/useVoiceSupport';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface VoiceChatProps {
  sessionId: string;
}

export function VoiceChat({ sessionId }: VoiceChatProps) {
  const { isListening, isSpeaking, isProcessing, transcript, startListening, stopSession } = useVoiceChat({
    sessionId,
  });

  const handleStartListening = () => startListening();
  const handleStop = () => stopSession();

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg">
      <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <CardTitle className="flex items-center gap-2">
          <Phone className="h-5 w-5" />
          Voice Support Assistant
        </CardTitle>
      </CardHeader>

      <CardContent className="p-6 space-y-6">
        {/* Status Display */}
        <div className="text-center p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
          <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
            {isListening && !isSpeaking && 'Listening...'}
            {isProcessing && 'Processing your request...'}
            {isSpeaking && 'Speaking...'}
            {!isListening && !isProcessing && !isSpeaking && 'Ready to assist'}
          </div>

          {/* Animated Status Indicator */}
          <div className="flex justify-center gap-2 my-4">
            <div
              className={`w-3 h-3 rounded-full ${
                isListening ? 'bg-blue-500 animate-pulse' : 'bg-gray-300'
              }`}
            />
            <div
              className={`w-3 h-3 rounded-full ${
                isProcessing ? 'bg-yellow-500 animate-pulse' : 'bg-gray-300'
              }`}
            />
            <div
              className={`w-3 h-3 rounded-full ${
                isSpeaking ? 'bg-green-500 animate-pulse' : 'bg-gray-300'
              }`}
            />
          </div>
        </div>

        {/* Transcript Display */}
        {transcript && (
          <div className="p-4 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">You said:</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">"{transcript}"</p>
          </div>
        )}

        {/* Controls */}
        <div className="flex gap-3 justify-center">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  onClick={handleStartListening}
                  disabled={isListening || isProcessing}
                  size="lg"
                  className={`gap-2 rounded-full ${
                    isListening
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {isListening ? (
                    <>
                      <MicOff className="h-5 w-5" />
                      Listening...
                    </>
                  ) : (
                    <>
                      <Mic className="h-5 w-5" />
                      Start Listening
                    </>
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {isListening ? 'Listening - Click stop to cancel' : 'Click to start voice input'}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  onClick={handleStop}
                  disabled={!isListening && !isSpeaking}
                  size="lg"
                  variant="outline"
                  className="gap-2 rounded-full"
                >
                  {isSpeaking ? (
                    <>
                      <Volume2 className="h-5 w-5" />
                      Stop
                    </>
                  ) : (
                    <>
                      <PhoneOff className="h-5 w-5" />
                      End Call
                    </>
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent>Stop current operation</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        {/* Instructions */}
        <div className="p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg text-sm">
          <p className="font-medium text-green-900 dark:text-green-300 mb-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1 text-green-800 dark:text-green-400">
            <li>Click "Start Listening" button</li>
            <li>Speak your question clearly</li>
            <li>Wait for the bot to process and respond</li>
            <li>Listen to the spoken answer</li>
            <li>Ask another question or click "End Call"</li>
          </ol>
        </div>

        {/* Supported Equipment */}
        <div className="p-4 bg-purple-50 dark:bg-purple-900/30 border border-purple-200 dark:border-purple-800 rounded-lg text-sm">
          <p className="font-medium text-purple-900 dark:text-purple-300 mb-2">I can help with:</p>
          <div className="grid grid-cols-2 gap-2 text-purple-800 dark:text-purple-400">
            <span>✓ Air Conditioners</span>
            <span>✓ Washing Machines</span>
            <span>✓ Refrigerators</span>
            <span>✓ Fans</span>
            <span>✓ Water Heaters</span>
            <span>✓ Microwaves</span>
            <span>✓ Ovens</span>
            <span>✓ TVs & Monitors</span>
            <span>✓ Dishwashers</span>
            <span>✓ Vacuums</span>
            <span>✓ And more...</span>
            <span>✓ Safety Tips</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
