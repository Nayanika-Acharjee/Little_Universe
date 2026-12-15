

import React, { useState } from "react";
import StarBackground from "../components/StarBackground";

export default function Portal({ onExplore }) {
  const [entered, setEntered] = useState(false);

  return (
    <main className={`portal-page ${entered ? "portal-entered" : ""}`}>
      <StarBackground />

      <div className="top-label">
        <span className="top-star">✧</span>
        A LITTLE UNIVERSE, MADE JUST FOR YOU
        <span className="top-star">✧</span>
      </div>

      <section className="portal-content">
        {!entered ? (
          <>
            <p className="eyebrow">SOMEWHERE BEYOND THE STARS</p>

            <h1 className="main-title">
              Every universe
              <br />
              has a <span>special star.</span>
            </h1>

            <p className="intro-text">
              And somewhere in this endless cosmos,
              <br className="desktop-break" />
              there's a little world that exists just for you.
            </p>

            <div className="portal-scene">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />

              <div className="portal-glow" />

              <button
                className="portal-button"
                onClick={() => setEntered(true)}
                aria-label="Enter your universe"
              >
                <span className="portal-symbol">✧</span>
                <span className="portal-button-text">ENTER</span>
                <span className="portal-button-subtext">
                  YOUR UNIVERSE
                </span>
              </button>

              <span className="orbiting-star star-a">✦</span>
              <span className="orbiting-star star-b">✧</span>
              <span className="orbiting-star star-c">✦</span>
              <span className="orbiting-star star-d">✧</span>
            </div>

            <p className="scroll-hint">
              A little magic is waiting for you
              <span>↓</span>
            </p>
          </>
        ) : (
          <div className="welcome-screen">
            <div className="welcome-sparkle">✧</div>

            <p className="eyebrow">THE UNIVERSE HAS BEEN WAITING</p>

            <h1 className="welcome-title">
              Welcome,
              <br />
              <span>Chandrika.</span>
            </h1>

            <p className="welcome-nickname">
              Or should we say... Jali? ♡
            </p>

            <div className="welcome-divider">
              <span />
              ✦
              <span />
            </div>

            <p className="welcome-message">
              Today, the stars shine a little brighter,
              <br className="desktop-break" />
              the galaxies feel a little warmer,
              <br className="desktop-break" />
              and the entire universe has one reason to celebrate.
            </p>

            <p className="welcome-final">
              Because it's all about you.
            </p>

            <button
              className="explore-button"
              onClick={onExplore}
            >
              EXPLORE OUR GALAXY
              <span>→</span>
            </button>
          </div>
        )}
      </section>

      <footer className="portal-footer">
        MADE WITH LOVE, SPRINKLED WITH STARDUST
        <span>♡</span>
      </footer>
    </main>
  );
}