import React, { useState } from "react";
import StarBackground from "../components/StarBackground";

const qualities = [
  {
    id: 1,
    name: "The Sunshine",
    symbol: "☀",
    message:
      "You have this little way of making ordinary days feel brighter. Never underestimate how much light you bring into people's lives.",
    x: 15,
    y: 25,
  },
  {
    id: 2,
    name: "The Mischief",
    symbol: "✧",
    message:
      "A little chaos, a lot of drama, and an unmatched talent for being adorably annoying. Honestly, life would be boring without it.",
    x: 38,
    y: 12,
  },
  {
    id: 3,
    name: "The Heart",
    symbol: "♡",
    message:
      "Beneath all the madness is a heart that cares deeply. Your consciousness is one of the truest ways you show how much you care.",
    x: 61,
    y: 30,
  },
  {
    id: 4,
    name: "The Dreamer",
    symbol: "☾",
    message:
      "Keep dreaming big, Bontu. I hope you never stop being curious about the world or believing in all the beautiful things waiting for you.",
    x: 82,
    y: 14,
  },
  {
    id: 5,
    name: "The Original",
    symbol: "✦",
    message:
      "There is nobody quite like you. Not in this galaxy, not in a million others. And that's your superpower (being annoying 😜)",
    x: 49,
    y: 66,
  },
];

export default function Constellation({ onBack, onContinue }) {
  const [selected, setSelected] = useState(null);

  const selectedQuality = qualities.find(
    (quality) => quality.id === selected
  );

  return (
    <main className="constellation-page">
      <StarBackground />

      <nav className="constellation-nav">
        <button className="back-button" onClick={onBack}>
          <span>←</span> Back to memories
        </button>

        <span className="memory-nav-label">
          ✧ THE CONSTELLATION OF YOU ✧
        </span>
      </nav>

      <section className="constellation-heading">
        <p className="eyebrow">A SKY FULL OF LITTLE THINGS</p>

        <h1>
          Written in the
          <br />
          <span>stars.</span>
        </h1>

        <p>
          If I had to map the things that make you special,
          <br className="desktop-break" />
          this is what your constellation would look like.
        </p>
      </section>

      <section className="constellation-scene">
        <div className="constellation-moon">
          <span>☾</span>
        </div>

        <svg
          className="constellation-lines"
          viewBox="0 0 100 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M15 25 L38 12 L61 30 L82 14 L49 66 L15 25" />
        </svg>

        {qualities.map((quality) => (
          <button
            key={quality.id}
            className={`constellation-star ${
              selected === quality.id ? "star-selected" : ""
            }`}
            style={{
              left: `${quality.x}%`,
              top: `${quality.y}%`,
            }}
            onClick={() => setSelected(quality.id)}
            aria-label={`Discover ${quality.name}`}
          >
            <span className="constellation-star-symbol">
              {quality.symbol}
            </span>
            <span className="constellation-star-name">
              {quality.name}
            </span>
          </button>
        ))}
      </section>

      <p className="constellation-hint">
        ✧ Tap a star to discover something about you ✧
      </p>

      <section className="quality-reveal">
        {selectedQuality ? (
          <div className="quality-card" key={selectedQuality.id}>
            <span className="quality-card-symbol">
              {selectedQuality.symbol}
            </span>

            <p className="eyebrow">A LITTLE PIECE OF YOU</p>

            <h2>{selectedQuality.name}</h2>

            <p>{selectedQuality.message}</p>

            <button
              className="quality-reset"
              onClick={() => setSelected(null)}
            >
              Let me admire the stars again ✧
            </button>
          </div>
        ) : (
          <div className="quality-empty">
            <span>✧</span>
            <p>Choose a star. There's a little story hidden inside.</p>
          </div>
        )}
      </section>

      <div className="constellation-bottom">
        <p>
          Five little stars. Countless reasons to love you.
          <br />
          And still, this sky could never hold them all.
        </p>

        <button
          className="next-destination-button"
          onClick={onContinue}
        >
          Wander into the garden of wishes
          <span>→</span>
        </button>
      </div>

      <footer className="portal-footer">
        YOU ARE MADE OF STARDUST AND MAGIC <span>♡</span>
      </footer>
    </main>
  );
}