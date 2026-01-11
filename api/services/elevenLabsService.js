/**
 * ElevenLabs TTS Service
 * Handles text-to-speech conversion using ElevenLabs API
 */

const ELEVENLABS_API_URL = "https://api.elevenlabs.io/v1";

/**
 * Convert text to speech using ElevenLabs API
 * @param {string} text - Text to convert to speech
 * @param {Object} options - TTS options
 * @returns {Promise<Buffer>} Audio buffer
 */
const textToSpeech = async (text, options = {}) => {
  const apiKey = process.env.ELEVENLABS_API_KEY;

  if (!apiKey) {
    throw new Error("ELEVENLABS_API_KEY is not configured");
  }

  const voiceId = options.voiceId || process.env.ELEVENLABS_VOICE_ID || "21m00Tcm4TlvDq8ikWAM"; // Default: Rachel
  const modelId = options.modelId || "eleven_monolingual_v1";

  const voiceSettings = {
    stability: options.stability || 0.5,
    similarity_boost: options.similarityBoost || 0.75,
    style: options.style || 0,
    use_speaker_boost: options.useSpeakerBoost !== false,
  };

  try {
    const response = await fetch(
      `${ELEVENLABS_API_URL}/text-to-speech/${voiceId}`,
      {
        method: "POST",
        headers: {
          "Accept": "audio/mpeg",
          "Content-Type": "application/json",
          "xi-api-key": apiKey,
        },
        body: JSON.stringify({
          text,
          model_id: modelId,
          voice_settings: voiceSettings,
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`ElevenLabs API error: ${response.status} - ${error}`);
    }

    // Return the audio buffer
    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (error) {
    console.error("ElevenLabs TTS Error:", error);
    throw error;
  }
};

/**
 * Convert text to speech and return as base64
 * @param {string} text - Text to convert
 * @param {Object} options - TTS options
 * @returns {Promise<string>} Base64 encoded audio
 */
const textToSpeechBase64 = async (text, options = {}) => {
  const audioBuffer = await textToSpeech(text, options);
  return audioBuffer.toString("base64");
};

/**
 * Get available voices from ElevenLabs
 * @returns {Promise<Array>} List of available voices
 */
const getVoices = async () => {
  const apiKey = process.env.ELEVENLABS_API_KEY;

  if (!apiKey) {
    throw new Error("ELEVENLABS_API_KEY is not configured");
  }

  try {
    const response = await fetch(`${ELEVENLABS_API_URL}/voices`, {
      headers: {
        "xi-api-key": apiKey,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch voices: ${response.status}`);
    }

    const data = await response.json();
    return data.voices || [];
  } catch (error) {
    console.error("Get Voices Error:", error);
    throw error;
  }
};

/**
 * Stream text to speech (for longer texts)
 * @param {string} text - Text to convert
 * @param {Object} options - TTS options
 * @returns {Promise<ReadableStream>} Audio stream
 */
const textToSpeechStream = async (text, options = {}) => {
  const apiKey = process.env.ELEVENLABS_API_KEY;

  if (!apiKey) {
    throw new Error("ELEVENLABS_API_KEY is not configured");
  }

  const voiceId = options.voiceId || process.env.ELEVENLABS_VOICE_ID || "21m00Tcm4TlvDq8ikWAM";

  try {
    const response = await fetch(
      `${ELEVENLABS_API_URL}/text-to-speech/${voiceId}/stream`,
      {
        method: "POST",
        headers: {
          "Accept": "audio/mpeg",
          "Content-Type": "application/json",
          "xi-api-key": apiKey,
        },
        body: JSON.stringify({
          text,
          model_id: "eleven_monolingual_v1",
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`ElevenLabs stream error: ${response.status}`);
    }

    return response.body;
  } catch (error) {
    console.error("ElevenLabs Stream Error:", error);
    throw error;
  }
};

/**
 * Clean text for TTS (remove markdown, emojis that might not be spoken well)
 */
const cleanTextForTTS = (text) => {
  return text
    // Remove markdown bold/italic
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/__/g, "")
    .replace(/_/g, " ")
    // Remove markdown headers
    .replace(/#{1,6}\s/g, "")
    // Remove markdown links but keep text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    // Remove code blocks
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`]+`/g, "")
    // Keep common emojis readable or remove
    .replace(/🏨/g, "hotel")
    .replace(/📍/g, "location")
    .replace(/📅/g, "date")
    .replace(/👤/g, "guest")
    .replace(/👥/g, "guests")
    .replace(/📞/g, "phone")
    .replace(/💰/g, "price")
    .replace(/🌙/g, "nights")
    .replace(/🎉/g, "")
    .replace(/✅/g, "")
    .replace(/❌/g, "")
    .replace(/⭐/g, "star")
    // Remove other emojis
    .replace(/[\u{1F600}-\u{1F64F}]/gu, "")
    .replace(/[\u{1F300}-\u{1F5FF}]/gu, "")
    .replace(/[\u{1F680}-\u{1F6FF}]/gu, "")
    .replace(/[\u{2600}-\u{26FF}]/gu, "")
    .replace(/[\u{2700}-\u{27BF}]/gu, "")
    // Clean up multiple spaces/newlines
    .replace(/\n+/g, ". ")
    .replace(/\s+/g, " ")
    .trim();
};

/**
 * Recommended voices for hotel booking assistant
 */
const RECOMMENDED_VOICES = {
  rachel: {
    id: "21m00Tcm4TlvDq8ikWAM",
    name: "Rachel",
    description: "Calm, professional female voice",
  },
  domi: {
    id: "AZnzlk1XvdvUeBnXmlld",
    name: "Domi",
    description: "Friendly, warm female voice",
  },
  bella: {
    id: "EXAVITQu4vr4xnSDxMaL",
    name: "Bella",
    description: "Soft, gentle female voice",
  },
  josh: {
    id: "TxGEqnHWrfWFTfGW9XjX",
    name: "Josh",
    description: "Professional male voice",
  },
  arnold: {
    id: "VR6AewLTigWG4xSOukaG",
    name: "Arnold",
    description: "Deep, confident male voice",
  },
};

module.exports = {
  textToSpeech,
  textToSpeechBase64,
  textToSpeechStream,
  getVoices,
  cleanTextForTTS,
  RECOMMENDED_VOICES,
};
