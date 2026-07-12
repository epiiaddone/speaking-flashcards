import { Link, createSearchParams } from "react-router-dom";

import { lessons } from "../data";
import { lessonsById } from "../data";

import DaysAgo from "../components/DaysAgo";
import ReviewSummaryBox from "../components/ReviewSummaryBox";
import { getBgDifficultyColorClass } from "../utils";

export default function HomePage() {
  
  return (
    <div className="flex flex-wrap justify-center gap-2 bg-gray-100 p-6 space-y-4">
      {lessons.map((lesson) => {
        const je_saved = JSON.parse(
          localStorage.getItem(`flashcardScore:${lesson.id}:je`) ?? "null"
        );
        const ej_saved = JSON.parse(
          localStorage.getItem(`flashcardScore:${lesson.id}:ej`) ?? "null"
        );

        return (
          <div
            key={lesson.id}
            className={` 
              ${getBgDifficultyColorClass(lessonsById[lesson.id].difficulty)}
              rounded-lg p-3 shadow 
              ${!ej_saved && !je_saved ? "opacity-70" : ""}
                  `}
          >
            <div className="flex items-center justify-between">
                {/* Lesson name */}
              <div className="font-semibold text-gray-800">
                {lesson.title}
              </div>
                          {/* Days ago */}
              <div className="text-xs text-gray-500">
                {DaysAgo(lesson.id)}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Link
                  className="rounded border bg-gray-100 border-gray-300 px-1.5 py-1 text-xs text-gray-700 hover:bg-gray-100"
                  to={{
                    pathname: "/flashcards/",
                    search: createSearchParams({
                      lesson_id: lesson.id,
                    }).toString(),
                  }}
                >
                  View Cards
                </Link>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 mt-2">
            {/* J->E */}
              <ReviewSummaryBox mode="je" lessonId={lesson.id}/>


            {/* E->J */}
            <ReviewSummaryBox mode="ej" lessonId={lesson.id}/>
            </div>
          </div>
        );
      })}
    </div>
  );
}