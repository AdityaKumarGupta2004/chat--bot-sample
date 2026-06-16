// src/components/ChatInput.tsx
import { Paperclip, SendHorizonal, Loader2, BrainCircuit, Mic, MicOff } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useRef, useState, useCallback } from 'react';
import { cn } from '@/lib/utils'; // Import the cn utility for conditional classes
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip" // Import Tooltip components
import toast from 'react-hot-toast';

// Recommendation questions for different equipment
const RECOMMENDATIONS = [
  "My AC is not cooling",
  "Washing machine won't drain",
  "Fridge not cooling properly",
  "Fan making noise",
  "Water heater not heating",
  "Microwave not working",
  "TV won't turn on",
  "Vacuum no suction",
  "Dryer not heating",
  "Toaster not toasting",
  "Heater not warming up",
  "Air purifier not working",
  "Inverter battery backup failed",
  "Stabilizer light blinking",
  "UPS battery low",
  "Humidifier not misting",
];

interface ChatInputProps {
  input: string;
  isLoading: boolean;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  sendMessage: (e: React.FormEvent<HTMLFormElement>, isRagEnabled: boolean) => void;
  uploadFile: (file: File) => void;
  isRagEnabled: boolean;
  onRagToggle: (enabled: boolean) => void;
}

export function ChatInput({
  input,
  isLoading,
  handleInputChange,
  sendMessage,
  uploadFile,
  isRagEnabled,
  onRagToggle,
}: ChatInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  // Initialize Web Speech API
  const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
  const recognitionRef = useRef<any>(null);

  // Start listening for voice input
  const startListening = useCallback(() => {
    if (!SpeechRecognition) {
      toast.error('Voice input not supported in your browser');
      return;
    }

    if (!recognitionRef.current) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.language = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setTranscript('');
      };

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            setTranscript(transcript);
            // Auto-fill the input with the transcribed text
            const inputEvent = {
              target: { value: transcript },
            } as React.ChangeEvent<HTMLInputElement>;
            handleInputChange(inputEvent);
          } else {
            interimTranscript += transcript;
          }
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        toast.error(`Voice error: ${event.error}`);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    recognitionRef.current.start();
  }, [SpeechRecognition, handleInputChange]);

  // Stop listening
  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  }, []);

  // Handle recommendation click
  const handleRecommendationClick = (recommendation: string) => {
    const inputEvent = {
      target: { value: recommendation },
    } as React.ChangeEvent<HTMLInputElement>;
    handleInputChange(inputEvent);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      uploadFile(e.target.files[0]);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="p-4 bg-background w-full">
      <div className="flex items-center gap-2 mb-3">
        <Input
          id="file-upload"
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          disabled={isLoading}
        />
        {/* <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleUploadClick}
          disabled={isLoading}
          aria-label="Upload file"
        >
          <Paperclip className="h-5 w-5" />
        </Button> */}
        
        {/* The main chat input form */}
        <form onSubmit={(e) => sendMessage(e, isRagEnabled)} className="flex-1 flex items-center gap-2">
          <Input
            value={input}
            onChange={handleInputChange}
            placeholder={isRagEnabled ? "Ask about your documents..." : "Ask me anything..."}
            autoComplete="off"
            disabled={isLoading}
            className="flex-1"
          />

          {/* Voice Input Button */}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant={isListening ? "destructive" : "ghost"}
                  size="icon"
                  onClick={isListening ? stopListening : startListening}
                  disabled={isLoading}
                  aria-label={isListening ? "Stop listening" : "Start voice input"}
                  className={cn(isListening && "animate-pulse")}
                >
                  {isListening ? (
                    <MicOff className="h-5 w-5" />
                  ) : (
                    <Mic className="h-5 w-5" />
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {isListening ? "Stop listening" : "Voice input (click to speak)"}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <Button type="submit" size="icon" disabled={isLoading || !input.trim()} aria-label="Send message">
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <SendHorizonal className="h-5 w-5" />}
          </Button>
        </form>

        {/* --- THIS IS THE NEW, IMPROVED RAG TOGGLE BUTTON --- */}
        <TooltipProvider>
            <Tooltip>
                {/* <TooltipTrigger asChild>
                    <Button
                    type="button"
                    variant={isRagEnabled ? "secondary" : "ghost"} // Change variant based on state
                    size="icon"
                    onClick={() => onRagToggle(!isRagEnabled)} // Simple toggle on click
                    disabled={isLoading}
                    aria-label="Toggle RAG mode"
                    className={cn({
                        "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300": isRagEnabled,
                    })}
                    >
                    <BrainCircuit className="h-5 w-5" />
                    </Button>
                </TooltipTrigger> */}
                {/* <TooltipContent>
                    <p>Query Uploaded Files</p>
                </TooltipContent> */}
            </Tooltip>
        </TooltipProvider>

      </div>

      {/* Recommendation Buttons */}
      <div className="flex flex-wrap gap-2">
        {RECOMMENDATIONS.map((rec) => (
          <button
            key={rec}
            onClick={() => handleRecommendationClick(rec)}
            disabled={isLoading}
            className="px-3 py-1 text-sm bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 text-blue-700 dark:text-blue-300 rounded-full hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-900 dark:hover:to-blue-800 transition-all border border-blue-200 dark:border-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {rec}
          </button>
        ))}
      </div>
    </div>
  );
}