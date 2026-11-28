/** Web Speech API helpers — Vietnamese text-to-speech for kids. */

let cachedVoice: SpeechSynthesisVoice | null = null;

function pickVietnameseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  if (cachedVoice) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  cachedVoice =
    voices.find((v) => v.lang === 'vi-VN') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('vi')) ||
    null;
  return cachedVoice;
}

// Some browsers populate voices asynchronously.
if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = null;
    pickVietnameseVoice();
  };
}

/** Convert digits 0-9 in a string to Vietnamese spoken words. */
function digitsToVietnamese(text: string): string {
  const digitWords: Record<string, string> = {
    '0': 'không',
    '1': 'một',
    '2': 'hai',
    '3': 'ba',
    '4': 'bốn',
    '5': 'năm',
    '6': 'sáu',
    '7': 'bảy',
    '8': 'tám',
    '9': 'chín',
  };
  return text.replace(/\d/g, (d) => digitWords[d] ?? d);
}

/**
 * Convert a math expression string into Vietnamese spoken words.
 * Replaces symbols (×, ÷, =, %, +, −, -, x, :) with their Vietnamese
 * equivalents, then converts digits to words so the TTS engine reads
 * expressions like "hai nhân ba bằng sáu" instead of "2 x 3 = 6".
 */
function mathToVietnamese(text: string): string {
  let out = text;
  out = out.replace(/\s*[*x×X]\s*/gi, ' nhân ');
  out = out.replace(/\s*[/:÷]\s*/gi, ' chia ');
  out = out.replace(/\s*=\s*/g, ' bằng ');
  out = out.replace(/\s*%\s*/g, ' phần trăm ');
  out = out.replace(/\s*\+\s*/g, ' cộng ');
  out = out.replace(/\s*[−-]\s*/g, ' trừ ');
  out = out.replace(/\s*\?\s*/g, ' bằng mấy');
  out = out.replace(/\s+/g, ' ').trim();
  out = digitsToVietnamese(out);
  return out;
}

export function speakVietnamese(text: string, opts: { rate?: number; enabled?: boolean } = {}) {
  const { rate = 0.9, enabled = true } = opts;
  if (!enabled) return;
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const spoken = mathToVietnamese(text);
    const utter = new SpeechSynthesisUtterance(spoken);
    utter.lang = 'vi-VN';
    utter.rate = rate;
    utter.pitch = 1.1;
    const voice = pickVietnameseVoice();
    if (voice) utter.voice = voice;
    window.speechSynthesis.speak(utter);
  } catch {
    /* speech not available */
  }
}

export function stopSpeaking() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    /* noop */
  }
}
