import React from "react";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Poses from "./components/Poses";
import FAQ from "./components/FAQ";
import QuestionBox from "./components/QuestionBox";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <div className="max-w-5xl mx-auto p-4 space-y-10">
        <Benefits />
        <Poses />
        <FAQ />
        <QuestionBox />
      </div>
    </div>
  );
};

export default App;
