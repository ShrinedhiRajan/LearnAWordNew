import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { WordType } from '../types/word';
interface WordHistoryItemProps {
  word: WordType;
  index: number;
}
export function WordHistoryItem({
  word,
  index
}: WordHistoryItemProps) {
  const [expanded, setExpanded] = useState(false);
  // Alternate background colors for better readability
  const bgColor = index % 2 === 0 ? 'bg-white' : 'bg-gray-50';
  return <div className={`${bgColor} rounded-lg shadow-sm border border-gray-100 overflow-hidden`}>
      <div className="p-4 flex justify-between items-center cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <div>
          <h3 className="font-bold text-gray-800">{word.word}</h3>
          <span className="text-xs text-gray-500">{word.partOfSpeech}</span>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          {expanded ? <ChevronUpIcon size={20} /> : <ChevronDownIcon size={20} />}
        </button>
      </div>
      {expanded && <div className="px-4 pb-4 border-t border-gray-100 pt-2">
          <p className="text-gray-700 mb-2">{word.definition}</p>
          {word.example && <p className="text-gray-600 italic text-sm">"{word.example}"</p>}
          <div className="text-xs text-gray-400 mt-2">
            First seen on {new Date(word.dateAdded).toLocaleDateString()}
          </div>
        </div>}
    </div>;
}