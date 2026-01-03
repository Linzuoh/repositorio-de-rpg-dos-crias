import "@/index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import { Toaster } from "./components/ui/sonner";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import CreateCharacter from "./pages/CreateCharacter";
import CharacterResult from "./pages/CharacterResult";
import Gallery from "./pages/Gallery";
import Favorites from "./pages/Favorites";

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreateCharacter />} />
            <Route path="/character/:id" element={<CharacterResult />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </Layout>
        <Toaster 
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1c1917',
              border: '1px solid #44403c',
              color: '#e7e5e4',
            },
          }}
        />
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
