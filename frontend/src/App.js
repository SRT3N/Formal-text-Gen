import React from "react";
import { Routes, Route } from "react-router-dom";
import IntroPage from "./pages/IntroPage";
import GeneratorPage from "./pages/GeneratorPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<IntroPage />} />
      <Route path="/generate" element={<GeneratorPage />} />
    </Routes>
  );
}

export default App;
