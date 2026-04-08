export const validateAudio = async (file: File): Promise<{ isValid: boolean; error?: string }> => {
  const MAX_SIZE_MB = 50;
  const MAX_DURATION_MIN = 20;

  // 1. Format tekshiruvi
  const allowedExtensions = ['.mp3', '.wav', '.flac', '.m4a'];
  const fileName = file.name.toLowerCase();
  const isValidExtension = allowedExtensions.some(ext => fileName.endsWith(ext));

  if (!isValidExtension) {
    return { isValid: false, error: "Noto'g'ri format. Ruxsat etilgan: MP3, WAV, FLAC, M4A" };
  }

  // 2. Hajm tekshiruvi
  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    return { isValid: false, error: `Fayl hajmi juda katta. Maksimal: ${MAX_SIZE_MB} MB` };
  }

  // 3. Davomiylik tekshiruvi (HTML5 Audio yordamida)
  return new Promise((resolve) => {
    const audio = new Audio();
    audio.src = URL.createObjectURL(file);
    audio.onloadedmetadata = () => {
      URL.revokeObjectURL(audio.src);
      const durationMin = audio.duration / 60;
      if (durationMin > MAX_DURATION_MIN) {
        resolve({ isValid: false, error: `Audio juda uzun. Maksimal: ${MAX_DURATION_MIN} daqiqa` });
      } else {
        resolve({ isValid: true });
      }
    };
    audio.onerror = () => resolve({ isValid: false, error: "Audio faylni o'qib bo'lmadi" });
  });
};