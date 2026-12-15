
import React, { useState } from "react";
import StarBackground from "../components/StarBackground";

const confettiPieces = Array.from({ length: 55 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  delay: `${(index % 12) * 0.18}s`,
  duration: `${3 + (index % 5) * 0.5}s`,
  rotation: `${index * 47}deg`,
}));

export default function Celebration({ onBack }) {
  const [wished, setWished] = useState(false);

  return (
    <main className={`celebration-page ${wished ? "wish-made" : ""}`}>
      <StarBackground />

      <div className="celebration-confetti" aria-hidden="true">
        {confettiPieces.map((piece) => (
          <span
            key={piece.id}
            className="confetti-piece"
            style={{
              left: piece.left,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              transform: `rotate(${piece.rotation})`,
            }}
          />
        ))}
      </div>

      <nav className="celebration-nav">
        <button className="back-button" onClick={onBack}>
          <span>←</span> Back to the garden
        </button>

        <span className="memory-nav-label">
          ✧ THE GRAND FINALE ✧
        </span>
      </nav>

      <section className="celebration-content">
        <div className="celebration-kicker">
          <span>✦</span> TODAY, THE COSMOS HAS A FAVOURITE PERSON <span>✦</span>
        </div>

        <p className="celebration-small-title">
          A VERY SPECIAL DAY FOR A VERY SPECIAL STAR
        </p>

        <h1 className="celebration-title">
          Happy Birthday,
          <br />
          <span>Chandrika!</span>
        </h1>

        <p className="celebration-nickname">
          To my one and only Bontu ♡
        </p>

        <div className="birthday-scene">
          <div className="cake-aura" />
          <div className="cake-orbit cake-orbit-one" />
          <div className="cake-orbit cake-orbit-two" />

          <span className="cake-star cake-star-one">✦</span>
          <span className="cake-star cake-star-two">✧</span>
          <span className="cake-star cake-star-three">✦</span>
          <span className="cake-star cake-star-four">✧</span>

          <div className="birthday-cake">
            <div className="cake-candles">
              <span className="candle">
                <i className="candle-flame" />
              </span>
              <span className="candle candle-middle">
                <i className="candle-flame" />
              </span>
              <span className="candle">
                <i className="candle-flame" />
              </span>
            </div>

            <div className="cake-top">
              <span>♡</span>
            </div>
            <div className="cake-middle">
              <span className="cake-decoration">✦</span>
              <span className="cake-decoration">♡</span>
              <span className="cake-decoration">✦</span>
            </div>
            <div className="cake-bottom">
              <span className="cake-decoration">✧</span>
              <span className="cake-decoration">✧</span>
              <span className="cake-decoration">✧</span>
            </div>
            <div className="cake-plate" />
          </div>
        </div>

        <div className="birthday-message">
          <p className="birthday-message-heading">
            The universe has a little announcement...
          </p>

          <p>
            One of its brightest stars is getting another trip around the sun!
            And honestly, the universe is pretty lucky to have you in it.
          </p>

          <p>
            May this year bring you ridiculous amounts of happiness,
            exciting adventures, dreams coming true, and countless reasons
            to laugh until your cheeks hurt.
          </p>

          <p className="birthday-message-special">
            Keep shining, keep being wonderfully you,
            and never let anyone dim your sparkle.
          </p>
        </div>

        <div className="wish-interaction">
          {!wished ? (
            <>
              <p className="wish-prompt">
                Close your eyes, Bontu. It's wish time.
              </p>

              <button
                className="make-wish-button"
                onClick={() => setWished(true)}
              >
                <span>✧</span> MAKE A WISH <span>✧</span>
              </button>
            </>
          ) : (
            <div className="wish-complete">
              <span className="wish-complete-star">✧</span>
              <h2>Your wish is somewhere among the stars.</h2>
              <p>
                Now let the universe work its magic. You deserve all the
                beautiful things coming your way. ♡
              </p>
              <span className="wish-complete-signoff">
                Happy Birthday, Bontu da! ✨
              </span>
            </div>
          )}
        </div>
      </section>

      <footer className="celebration-footer">
        <span>MADE WITH ALL THE LOVE IN THIS UNIVERSE</span>
        <span className="footer-heart">♡</span>
        <span>AND A LITTLE EXTRA JUST FOR YOU</span>
      </footer>
    </main>
  );
}