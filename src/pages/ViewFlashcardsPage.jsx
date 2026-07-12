import { useSearchParams } from "react-router-dom";
import HomeButton from "../components/homeButton";
import { lessonsById } from "../data";


export default function ViewFlashcardsPage() {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode");
  const lesson_id = searchParams.get("lesson_id");

  const sentence_groups = lessonsById[lesson_id].sentences;
  const lesson_title = lessonsById[lesson_id].title;

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6">
      <HomeButton />

      {/* Header */}
      <div className="mx-auto mb-6 max-w-5xl">
        <h1 className="text-2xl font-bold text-gray-800">
          Flashcards
        </h1>
        <p className="text-sm text-gray-500">
          {lesson_title || "All cards"}
        </p>
      </div>

      {/* Cards grid */}
      <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sentence_groups.map((sentences, index) => (
          <div
            key={index}
            className="rounded-xl bg-white p-5 shadow hover:shadow-lg transition"
          >
            {/* Front */}
            <div className=" font-semibold text-gray-800">
              {sentences['english']}
            </div>

            {/* Divider */}
            <div className="my-3 border-t border-gray-200"></div>

            {/* Back */}
            <div className=" text-gray-600">
              {sentences['kanji']}
            </div>
            <div className=" text-gray-600 py-1">
              {sentences['hiragana']}
            </div>
              <div className=" text-gray-600">
              {sentences['romaji']}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}