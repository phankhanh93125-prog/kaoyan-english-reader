import type { AccentType } from '../types'

/**
 * Pronounces a word, phrase, or sentence using the browser's native Web Speech API.
 * Supports UK (en-GB) and US (en-US) accent preference cleanly.
 */
export function speakText(text: string, accent: AccentType = 'en-GB'): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false
  }
  const clean = text.trim()
  if (!clean) return false

  try {
    const synth = window.speechSynthesis
    synth.cancel()

    const utterance = new SpeechSynthesisUtterance(clean)
    utterance.lang = accent
    utterance.rate = clean.split(/\s+/).length > 4 ? 0.94 : 0.92
    utterance.pitch = 1

    const voices = synth.getVoices()
    if (voices.length > 0) {
      const exactVoice =
        voices.find((v) => v.lang.toLowerCase() === accent.toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(accent.toLowerCase().slice(0, 5))) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en'))
      if (exactVoice) {
        utterance.voice = exactVoice
      }
    }

    synth.speak(utterance)
    return true
  } catch {
    return false
  }
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}
