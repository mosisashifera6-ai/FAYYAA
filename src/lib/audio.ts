import { LanguageCode } from "@/types";

class MultilingualAudioEngine {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public speak(text: string, language: LanguageCode, onEnd?: () => void, onError?: () => void): boolean {
    if (!this.synth) return false;

    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Select speech synthesis language code
    if (language === 'om') {
      utterance.lang = 'om-ET'; // Afaan Oromoo (Ethiopia) or fallback to en-US/am-ET
    } else if (language === 'am') {
      utterance.lang = 'am-ET'; // Amharic (Ethiopia)
    } else {
      utterance.lang = 'en-US'; // English
    }

    utterance.rate = 0.95; // Slightly slower for clear medical educational pronunciation

    utterance.onend = () => {
      this.currentUtterance = null;
      if (onEnd) onEnd();
    };

    utterance.onerror = (e) => {
      console.warn("Speech synthesis notice:", e);
      this.currentUtterance = null;
      if (onError) onError();
    };

    this.currentUtterance = utterance;
    this.synth.speak(utterance);
    return true;
  }

  public stop(): void {
    if (this.synth) {
      this.synth.cancel();
      this.currentUtterance = null;
    }
  }

  public pause(): void {
    if (this.synth) {
      this.synth.pause();
    }
  }

  public resume(): void {
    if (this.synth) {
      this.synth.resume();
    }
  }

  public isSpeaking(): boolean {
    return !!this.synth && this.synth.speaking;
  }
}

export const audioEngine = new MultilingualAudioEngine();
