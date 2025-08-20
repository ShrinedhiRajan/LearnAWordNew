import React, { useEffect, useState } from 'react';
import { WordCard } from '../components/WordCard';
import { getWordOfTheDay } from '../utils/wordUtils';
import { WordType } from '../types/word';
export function Home() {
  const [dailyWord, setDailyWord] = useState<WordType | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchWord = async () => {
      setLoading(true);
      const word = await getWordOfTheDay();
      setDailyWord(word);
      setLoading(false);
    };
    fetchWord();
  }, []);
  if (loading) {
    return <div className="flex justify-center items-center h-[80vh]">
        <div className="animate-pulse text-gray-500">
          Loading word of the day...
        </div>
      </div>;
  }
  return <div className="py-8">
      <h1 className="text-2xl font-bold text-center mb-8 text-gray-800">
        Word of the Day
      </h1>
      {dailyWord && <WordCard word={dailyWord} />}
    </div>;
}