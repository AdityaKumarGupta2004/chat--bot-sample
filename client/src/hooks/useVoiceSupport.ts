// src/hooks/useVoiceSupport.ts
import { useState, useCallback, useRef } from 'react';
import apiClient from '@/api/client';
import toast from 'react-hot-toast';

interface VoiceChatOptions {
  sessionId: string;
}

export const useVoiceChat = ({ sessionId }: VoiceChatOptions) => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const recognitionRef = useRef<any>(null);
  const finalTranscriptRef = useRef('');

  const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
  const SpeechSynthesis = window.speechSynthesis;

  const speakText = useCallback(
    (text: string) => {
      if (!SpeechSynthesis) {
        toast.error('Speech synthesis not supported in your browser.');
        return;
      }

      SpeechSynthesis.cancel();
      setIsSpeaking(false);

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = (event) => {
        toast.error(`Speech error: ${event.error || 'Unknown error'}`);
        setIsSpeaking(false);
      };

      SpeechSynthesis.speak(utterance);
    },
    [SpeechSynthesis]
  );

  const stopSession = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }
    if (SpeechSynthesis) {
      SpeechSynthesis.cancel();
    }
    setIsListening(false);
    setIsSpeaking(false);
  }, [SpeechSynthesis]);

  const handleVoiceMessage = useCallback(
    async (message: string) => {
      if (!message.trim()) return;

      setIsProcessing(true);
      try {
        const response = await apiClient.post('/chat', {
          session_id: sessionId,
          message: message.trim(),
          use_rag: false,
        });

        const botResponse = response.data.response;
        if (botResponse) {
          speakText(botResponse);
        }
      } catch (error) {
        toast.error('Failed to get response from support bot.');
        console.error('Voice chat error:', error);
      } finally {
        setIsProcessing(false);
      }
    },
    [sessionId, speakText]
  );

  const startListening = useCallback(() => {
    if (!SpeechRecognition) {
      toast.error('Speech recognition not supported in your browser. Use Chrome or Edge.');
      return;
    }

    stopSession();

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    finalTranscriptRef.current = '';
    setTranscript('');

    recognition.onstart = () => {
      setIsListening(true);
      finalTranscriptRef.current = '';
    };

    recognition.onresult = (event: any) => {
      let localTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const speechSegment = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscriptRef.current += speechSegment;
        } else {
          localTranscript += speechSegment;
        }
      }

      setTranscript(finalTranscriptRef.current + localTranscript);
    };

    recognition.onerror = (event: any) => {
      toast.error(`Microphone error: ${event.error || 'Unknown error'}`);
      setIsListening(false);
      recognition.abort();
      recognitionRef.current = null;
    };

    recognition.onend = async () => {
      setIsListening(false);
      recognitionRef.current = null;

      const finalTranscript = finalTranscriptRef.current.trim();
      if (finalTranscript) {
        setTranscript(finalTranscript);
        await handleVoiceMessage(finalTranscript);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [SpeechRecognition, handleVoiceMessage, stopSession]);

  return {
    isListening,
    isSpeaking,
    isProcessing,
    transcript,
    startListening,
    stopSession,
  };
};
