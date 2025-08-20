import React, { useState, useRef } from 'react';
import { VolumeIcon } from 'lucide-react';
import { WordType } from '../types/word';
interface WordCardProps {
  word: WordType;
}
export function WordCard({
  word
}: WordCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const handlePlayPronunciation = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  // This is a fallback for the audio element if we don't have a real pronunciation URL
  const audioUrl = `https://api.dictionaryapi.dev/media/pronunciations/en/${word.word.toLowerCase()}.mp3`;
  return <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl shadow-md p-6 border border-blue-100">
      <div className="absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 bg-blue-200 rounded-full opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 -ml-6 -mb-6 bg-indigo-200 rounded-full opacity-30"></div>
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-3xl font-bold text-gray-800">{word.word}</h2>
          <button onClick={handlePlayPronunciation} className={`p-2 rounded-full ${isPlaying ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'} hover:bg-blue-200 transition-colors`} aria-label="Play pronunciation">
            <VolumeIcon size={20} />
          </button>
          <audio ref={audioRef} src={audioUrl} onEnded={() => setIsPlaying(false)} onError={e => console.log('Audio error:', e)} />
        </div>
        <div className="mb-4">
          <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            {word.partOfSpeech}
          </span>
          <p className="text-lg text-gray-700 mt-1">{word.definition}</p>
        </div>
        {word.example && <div className="bg-white bg-opacity-60 p-3 rounded-lg border-l-4 border-blue-400">
            <p className="text-gray-600 italic">"{word.example}"</p>
          </div>}
      </div>
    </div>;
}