import React, { useEffect, useState } from 'react';
import { getWordHistory } from '../utils/wordUtils';
import { WordType } from '../types/word';
import { WordHistoryItem } from '../components/WordHistoryItem';
export function History() {
  const [wordHistory, setWordHistory] = useState<WordType[]>([]);
  useEffect(() => {
    const history = getWordHistory();
    setWordHistory(history);
  }, []);
  return <div className="py-8">
      <h1 className="text-2xl font-bold text-center mb-8 text-gray-800">
        Word History
      </h1>
      {wordHistory.length === 0 ? <div className="text-center p-8 bg-white rounded-lg shadow-sm border border-gray-100">
          <p className="text-gray-500">No words in your history yet.</p>
          <p className="text-gray-400 text-sm mt-2">
            Check back after viewing some daily words!
          </p>
        </div> : <div className="space-y-4">
          {wordHistory.map((word, index) => <WordHistoryItem key={word.id} word={word} index={index} />)}
        </div>}
    </div>;
}