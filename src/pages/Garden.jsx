import React, { useState } from "react";
import StarBackground from "../components/StarBackground";

const wishes = [
  {
    id: 1,
    flower: "🌷",
    title: "A life full of laughter",
    message:
      "May your days be filled with uncontrollable laughter, silly jokes, spontaneous adventures, and people who make your cheeks hurt from smiling.",
  },
  {
    id: 2,
    flower: "🌸",
    title: "Dreams that come true",
    message:
      "May you get to experience all the beautiful things you've quietly wished for. And may life surprise you with even more than you imagined.",
  },
  {
    id: 3,
    flower: "🌼",
    title: "A heart that stays happy",
    message:
      "I hope you always find reasons to smile, even on the difficult days. You deserve a happiness that feels peaceful, genuine, and endless.",
  },
  {
    id: 4,
    flower: "🪻",
    title: "Endless luxuries",
    message:
      "May you indulge, unwind, experience the finest things, create opulent memories, and enjoy a life of pure comfort and elegance for years to come.",
  },
  {
    id: 5,
    flower: "🌺",
    title: "Never stop being you",
    message:
      "Stay a little dramatic, a little unpredictable, wonderfully stubborn, and entirely yourself. The world needs your kind of magic, Jali.",
  },
];

export default function Garden({ onBack, onContinue }) {
  const [selected, setSelected] = useState(null);

  const activeWish = wishes.find((wish) => wish.id === selected);

  return (
    <main className="garden-page">
      <StarBackground />

      <nav className="garden-nav">
        <button className="back-button" onClick={onBack}>
          <span>←</span> Back to the stars
        </button>

        <span className="memory-nav-label">
          ✧ THE GARDEN OF WISHES ✧
        </span>
      </nav>

      <section className="garden-heading">
        <p className="eyebrow">SOME THINGS ARE TOO BEAUTIFUL TO KEEP QUIET</p>

        <h1>
          A garden full
          <br />
          <span>of wishes.</span>
        </h1>

        <p>
          Every flower holds a little wish for you.
          <br />
          Pick one and let the magic unfold.
        </p>
      </section>

      <section className="wish-garden">
        <div className="garden-moon">☾</div>

        <div className="garden-glow garden-glow-one" />
        <div className="garden-glow garden-glow-two" />

        <div className="garden-ground" />

        {wishes.map((wish, index) => (
          <button
            key={wish.id}
            className={`wish-flower wish-flower-${wish.id} ${
              selected === wish.id ? "flower-selected" : ""
            }`}
            onClick={() => setSelected(wish.id)}
            aria-label={`Open wish: ${wish.title}`}
          >
            <span className="flower-emoji">{wish.flower}</span>
            <span className="flower-sparkle">✧</span>
          </button>
        ))}

        {Array.from({ length: 12 }).map((_, index) => (
          <span
            key={index}
            className={`garden-firefly firefly-${index + 1}`}
          >
            ✦
          </span>
        ))}
      </section>

      <section className="garden-wish-reveal">
        {activeWish ? (
          <div className="garden-wish-card" key={activeWish.id}>
            <span className="wish-card-flower">
              {activeWish.flower}
            </span>

            <p className="eyebrow">A WISH JUST FOR YOU</p>

            <h2>{activeWish.title}</h2>

            <p>{activeWish.message}</p>

            <button
              className="quality-reset"
              onClick={() => setSelected(null)}
            >
              Return to the garden ✧
            </button>
          </div>
        ) : (
          <div className="garden-wish-empty">
            <span>❀</span>
            <p>There's a little wish waiting in every flower.</p>
          </div>
        )}
      </section>

      <section className="garden-bottom">
        <p>
          May your life bloom in a thousand beautiful ways.
          <br />
          And may you always know how loved you are.
        </p>

        <button
          className="next-destination-button garden-next-button"
          onClick={onContinue}
        >
          The universe has one last surprise
          <span>→</span>
        </button>
      </section>

      <footer className="portal-footer">
        MAY YOUR LITTLE WORLD ALWAYS BLOOM <span>♡</span>
      </footer>
    </main>
  );
}