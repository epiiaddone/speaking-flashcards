import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ReviewPage from "./pages/ReviewPage";
import ViewFlashcardsPage from "./pages/ViewFlashcardsPage";
import './app.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="review/" element={<ReviewPage />} />
        <Route path="flashcards/" element={<ViewFlashcardsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;