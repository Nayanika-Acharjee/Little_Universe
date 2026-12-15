
import React, { useState } from "react";
import Portal from "./pages/Portal";
import Memories from "./pages/Memories";
import Constellation from "./pages/Constellation";
import Garden from "./pages/Garden";
import Celebration from "./pages/Celebration";

export default function App() {
  const [currentPage, setCurrentPage] = useState("portal");

  const goTo = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app">
      {currentPage === "portal" && (
        <Portal onExplore={() => goTo("memories")} />
      )}

      {currentPage === "memories" && (
        <Memories
          onBack={() => goTo("portal")}
          onContinue={() => goTo("constellation")}
        />
      )}

      {currentPage === "constellation" && (
        <Constellation
          onBack={() => goTo("memories")}
          onContinue={() => goTo("garden")}
        />
      )}

      {currentPage === "garden" && (
        <Garden
          onBack={() => goTo("constellation")}
          onContinue={() => goTo("celebration")}
        />
      )}

      {currentPage === "celebration" && (
        <Celebration onBack={() => goTo("garden")} />
      )}
    </div>
  );
}