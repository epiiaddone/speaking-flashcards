import { Link, createSearchParams } from "react-router-dom";
import { lessonsById } from "../data";

export default function ReviewSummaryBox({mode, lessonId} ){
            

      
            const je_saved = JSON.parse(
              localStorage.getItem(`flashcardScore:${lessonId}:je`) ?? "null"
            );
            const ej_saved = JSON.parse(
              localStorage.getItem(`flashcardScore:${lessonId}:ej`) ?? "null"
            );

    return(
    <div className={`bg-gray-100
    flex items-center justify-between gap-1.5 rounded-lg border border-gray-300  p-1 shadow-sm`}>
    
      
        {mode==="je" && (
            <>
<div className="flex items-center gap-1 font-semibold">
<div className="flex items-center gap-1">
  <img
    src="https://flagcdn.com/jp.svg"
    alt="JP"
    className="h-4 w-6"
  />
  <span>→</span>
  <img
    src="https://flagcdn.com/gb.svg"
    alt="EN"
    className="h-4 w-6"
  />
</div>
    </div>
    <div className="text-sm text-gray-600">
      {je_saved ? (
        <span className="rounded-full bg-green-100 px-1 py-0.5 font-bold text-green-700 w-5">
          {je_saved.score}%
        </span>
      ) : (
        <span className="rounded-full bg-gray-100 px-1 py-0.5 text-gray-400 w-5">
          
        </span>
      )}
    </div>
  <Link
      className="rounded-lg bg-blue-600 px-1 py-0.5 text-xs font-medium text-white transition hover:bg-blue-700"
    to={{
      pathname: "/review/",
      search: createSearchParams({
        mode: mode,
        lesson_id: lessonId,
      }).toString(),
    }}
  >
    Review
  </Link>
  </>
  )}


  {mode==="ej" && (
            <>
<div className="flex items-center gap-1 font-semibold">
<div className="flex items-center gap-1">
      <img
    src="https://flagcdn.com/gb.svg"
    alt="EN"
    className="h-4 w-6"
  />
  <span>→</span>
  <img
    src="https://flagcdn.com/jp.svg"
    alt="JP"
    className="h-4 w-6"
  />
</div>
    </div>
    <div className="text-sm text-gray-600">
      {ej_saved ? (
        <span className="rounded-full bg-green-100 px-1 py-0.5 font-bold text-green-700 w-5">
          {ej_saved.score}%
        </span>
      ) : (
        <span className="rounded-full bg-gray-100 px-1 py-0.5 text-gray-400 w-5">
          
        </span>
      )}
    </div>
  <Link
    className="rounded-lg bg-blue-600 px-1 py-0.5 text-xs font-medium text-white transition hover:bg-blue-700"
    to={{
      pathname: "/review/",
      search: createSearchParams({
        mode: mode,
        lesson_id: lessonId,
      }).toString(),
    }}
  >
    Review
  </Link>
  </>
  )}
</div>
    )
}