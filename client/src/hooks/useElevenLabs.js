/**
 * useElevenLabs Hook
 * Handles text-to-speech using ElevenLabs via backend API
 */

import { useState, useCallback, useRef } from 'react';
import axiosInstance from '../utils/axios';

const useElevenLabs = ({ voiceId = null, autoPlay = true } = {}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const audioRef = useRef(null);
  const audioQueueRef = useRef([]);

  // Convert text to speech and play
  const speak = useCallback(async (text, options = {}) => {
    if (!text || text.trim() === '') {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await axiosInstance.post('/chat/tts', {
        text: text.trim(),
        voiceId: options.voiceId || voiceId,
      });

      if (response.data.success && response.data.audio) {
        const audioData = `data:${response.data.format || 'audio/mpeg'};base64,${response.data.audio}`;
        const audio = new Audio(audioData);

        audioRef.current = audio;

        audio.onplay = () => {
          setIsSpeaking(true);
          setIsLoading(false);
        };

        audio.onended = () => {
          setIsSpeaking(false);
          audioRef.current = null;

          // Play next in queue if exists
          if (audioQueueRef.current.length > 0) {
            const nextText = audioQueueRef.current.shift();
            speak(nextText, options);
          }
        };

        audio.onerror = (err) => {
          console.error('Audio playback error:', err);
          setError('Failed to play audio');
          setIsSpeaking(false);
          setIsLoading(false);
          audioRef.current = null;
        };

        if (autoPlay) {
          await audio.play();
        }

        return audio;
      } else {
        throw new Error(response.data.error || 'Failed to generate speech');
      }
    } catch (err) {
      console.error('TTS Error:', err);
      setError(err.message || 'Failed to convert text to speech');
      setIsLoading(false);
      throw err;
    }
  }, [voiceId, autoPlay]);

  // Stop speaking
  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    audioQueueRef.current = [];
    setIsSpeaking(false);
    setIsLoading(false);
  }, []);

  // Pause speaking
  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, []);

  // Resume speaking
  const resume = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  }, []);

  // Queue text to speak
  const queue = useCallback((text) => {
    if (isSpeaking || isLoading) {
      audioQueueRef.current.push(text);
    } else {
      speak(text);
    }
  }, [isSpeaking, isLoading, speak]);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    speak,
    stop,
    pause,
    resume,
    queue,
    isSpeaking,
    isLoading,
    error,
    clearError,
  };
};

export default useElevenLabs;
