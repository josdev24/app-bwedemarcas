import { useCallback, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SearchOverlay } from "./components/SearchOverlay";
import { SmoothScroll } from "./components/SmoothScroll";
import Home from "./pages/Home";
import Category from "./pages/Category";
import Article from "./pages/Article";

function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  return (
    <div className="App min-h-screen bg-white">
      <BrowserRouter>
        <SmoothScroll />
        <Header onSearch={() => setSearchOpen(true)} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categoria/:slug" element={<Category />} />
          <Route path="/materia/:slug" element={<Article />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
        <SearchOverlay open={searchOpen} onClose={closeSearch} />
      </BrowserRouter>
    </div>
  );
}

export default App;
