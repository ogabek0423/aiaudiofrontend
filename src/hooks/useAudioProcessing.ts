import { useState } from 'react';
import axios from 'axios';

interface AudioMetadata {
  filename: string;
  duration_seconds: number;
  file_size_mb: number;
  format: string;
}

interface ProcessResponse {
  success: boolean;
  original_url: string;
  enhanced_url: string;
  metadata: AudioMetadata;
  processing_time_seconds: number;
}

export const useAudioProcessing = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ProcessResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const processAudio = async (file: File, mode: number) => {
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('mode', mode.toString());

    try {
      // Backend URL (FastAPI default porti 8000)
      const response = await axios.post('http://localhost:8000/api/process-audio', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setResult(response.data);
    } catch (err: any) {
      const message = err.response?.data?.detail || "Audio qayta ishlashda xatolik yuz berdi";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return { processAudio, loading, result, error };
};