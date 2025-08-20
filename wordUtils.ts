import { WordType } from '../types/word';
import { sampleWords } from '../data/words';
const HISTORY_KEY = 'vocabulary_app_word_history';
const LAST_WORD_DATE_KEY = 'vocabulary_app_last_word_date';
// Get word history from localStorage
export function getWordHistory(): WordType[] {
  const historyString = localStorage.getItem(HISTORY_KEY);
  if (!historyString) return [];
  try {
    return JSON.parse(historyString);
  } catch (error) {
    console.error('Error parsing word history:', error);
    return [];
  }
}
// Add a word to history
export function addWordToHistory(word: WordType): void {
  const history = getWordHistory();
  // Check if word already exists in history
  const exists = history.some(item => item.id === word.id);
  if (!exists) {
    const updatedHistory = [word, ...history];
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  }
}
// Check if we need a new word today
function needsNewWordToday(): boolean {
  const lastWordDateString = localStorage.getItem(LAST_WORD_DATE_KEY);
  if (!lastWordDateString) return true;
  const lastWordDate = new Date(parseInt(lastWordDateString));
  const today = new Date();
  return lastWordDate.getDate() !== today.getDate() || lastWordDate.getMonth() !== today.getMonth() || lastWordDate.getFullYear() !== today.getFullYear();
}
// Set today as the last word date
function updateLastWordDate(): void {
  localStorage.setItem(LAST_WORD_DATE_KEY, Date.now().toString());
}
// Get a random word that hasn't been shown before
function getRandomUniqueWord(): WordType {
  const history = getWordHistory();
  const usedWordIds = new Set(history.map(word => word.id));
  // Filter out words that have already been shown
  const availableWords = sampleWords.filter(word => !usedWordIds.has(word.id));
  // If all words have been shown, reset by using all words
  const wordsToChooseFrom = availableWords.length > 0 ? availableWords : sampleWords;
  // Select a random word
  const randomIndex = Math.floor(Math.random() * wordsToChooseFrom.length);
  const selectedWord = wordsToChooseFrom[randomIndex];
  // Add current timestamp
  return {
    ...selectedWord,
    dateAdded: Date.now()
  };
}
// Get the word of the day
export async function getWordOfTheDay(): Promise<WordType> {
  // Check if we need a new word today
  if (needsNewWordToday()) {
    const newWord = getRandomUniqueWord();
    addWordToHistory(newWord);
    updateLastWordDate();
    return newWord;
  }
  // Otherwise, return the most recent word from history
  const history = getWordHistory();
  if (history.length > 0) {
    return history[0];
  }
  // Fallback: if history is empty but we don't need a new word
  const newWord = getRandomUniqueWord();
  addWordToHistory(newWord);
  updateLastWordDate();
  return newWord;
}