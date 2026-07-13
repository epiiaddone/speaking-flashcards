import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import HomeButton from "../components/HomeButton";
import { shuffleArray } from "../utils";


import { lessonsById } from "../data";

export default function ReviewPage() {
  const [correctCount, setCorrectCount] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const [searchParams] = useSearchParams();

  const lesson_id = searchParams.get("lesson_id");
  const sentences = lessonsById[lesson_id]['sentences']
  const [cards] = useState(() => shuffleArray([...sentences]));

  
  const mode = searchParams.get("mode");

  const lesson_title = lessonsById[lesson_id]['title'];

  const remainingCount = cards.length - currentIndex;


  useEffect(() => {
    if (currentIndex === cards.length) {
      localStorage.setItem(
        `flashcardScore:${lesson_id}:${mode}`,
        JSON.stringify({
          score: Math.round((correctCount * 100) / cards.length),
          completedAt: new Date().toISOString(),
        })
      );
    }
  }, [currentIndex, correctCount, cards.length, lesson_title]);

  return (
    <div className="min-h-screen bg-gray-100 px-2 py-2">    

      
      <div className=" rounded-lg bg-white p-2 shadow">      
       
        <div className="flex items-center justify-between">
          <HomeButton />
          <div className="text-center font-bold">{`${lesson_title}`}</div>
          <div className="text-green-600 font-semibold">
            {correctCount} Correct
          </div>
          <div className="text-red-500 font-semibold">
            {currentIndex - correctCount} Incorrect
          </div>
          <div className="text-gray-600">
            {remainingCount} Remaining
          </div>
        </div>
      </div>

      {/* Flashcard */}
      {!!remainingCount && (
        <div className="mx-auto mt-3 max-w-xl rounded-xl bg-white p-3 shadow-lg">

      
          {/* Question E->J */}
          {mode === 'ej' && (
          <div className="text-center text-lg font-medium text-gray-800">
            {cards[currentIndex]['english']}
          </div>
          )}
          {/* Answer E->J */}
          {mode === 'ej' && showAnswer && (
            <div>
            <div className="mt-2 text-lg rounded-lg bg-gray-50 p-2 text-center text-gray-700">
              {cards[currentIndex]['kanji']}
            </div>
            <div className="mt-2 text-lg rounded-lg bg-gray-50 p-2 text-center text-gray-700">
              {cards[currentIndex]['hiragana']}
            </div>
            <div className="mt-2 text-lg rounded-lg bg-gray-50 p-2 text-center text-gray-700">
              {cards[currentIndex]['romaji']}
            </div>
            </div>
          )}

          {/* Question J->E */}
          {mode === 'je' && (
                        <div>
            <div className="mt-2 text-lg rounded-lg bg-gray-50 p-2 text-center text-gray-700">
              {cards[currentIndex]['kanji']}
            </div>
            <div className="mt-2 text-lg rounded-lg bg-gray-50 p-2 text-center text-gray-700">
              {cards[currentIndex]['hiragana']}
            </div>
            <div className="mt-2 text-lg rounded-lg bg-gray-50 p-2 text-center text-gray-700">
              {cards[currentIndex]['romaji']}
            </div>
            </div>
          )}
          {/* Answer J->E */}
          {mode === 'je' && showAnswer && (
          <div className="text-center text-lg font-medium text-gray-800">
            {cards[currentIndex]['english']}
          </div>
          )}

          {/* Actions */}
          <div className="mt-3 flex flex-col gap-3">
            {!showAnswer && (
              <button
                onClick={() => setShowAnswer(true)}
                className="cursor-pointer rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
              >
                Show Answer
              </button>
            )}

            {showAnswer && (
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setCurrentIndex((prev) => prev + 1);
                    setCorrectCount((prev) => prev + 1);
                    setShowAnswer(false);
                  }}
                  className="cursor-pointer flex-1 rounded-lg bg-green-500 px-4 py-2 text-white hover:bg-green-600"
                >
                  Correct
                </button>

                <button
                  onClick={() => {
                    setCurrentIndex((prev) => prev + 1);
                    setShowAnswer(false);
                  }}
                  className="cursor-pointer flex-1 rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                >
                  Incorrect
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Final score */}
      {!remainingCount && (
        <div className="mx-auto mt-10 max-w-xl rounded-xl bg-white p-8 text-center shadow-lg">
          <div className="text-2xl font-bold text-gray-800">
            Finished!
          </div>

          <div className="mt-2 text-lg text-gray-600">
            Score:{" "}
            <span className="font-bold text-blue-600">
              {Math.round((correctCount * 100) / cards.length)}%
            </span>
          </div>
           <HomeButton />
        </div>
      )}
    </div>
  );
}