
import React from "react";
import StarBackground from "../components/StarBackground";
import memories from "../data/memories";

function MemoryCard({ memory, index }) {
  return (
    <article
      className={`memory-card memory-card-${index + 1}`}
      style={{ "--card-index": index }}
    >
      <div className="memory-image-wrap">
        <img
          src={memory.image}
          alt={memory.title}
          className="memory-image"
          onError={(event) => {
            event.currentTarget.style.display = "none";
            event.currentTarget.parentElement.classList.add("image-missing");
          }}
        />

        <div className="memory-placeholder">
          <span>✧</span>
          <p>Your memory goes here</p>
          <small>Add your photograph to public/images</small>
        </div>

        <span className="memory-number">
          0{index + 1}
        </span>
      </div>

      <div className="memory-info">
        <span className="memory-date">{memory.date}</span>
        <h2>{memory.title}</h2>
        <p>{memory.caption}</p>
        <span className="memory-heart">♡</span>
      </div>
    </article>
  );
}

export default function Memories({ onBack, onContinue }) {
  return (
    <main className="memories-page">
      <StarBackground />

      <nav className="memory-nav">
        <button className="back-button" onClick={onBack}>
          <span>←</span> Back to the portal
        </button>

        <span className="memory-nav-label">
          ✧ OUR LITTLE GALAXY ✧
        </span>
      </nav>

      <section className="memories-heading">
        <p className="eyebrow">A COLLECTION OF LITTLE FOREVERS</p>

        <h1>
          Our Galaxy of
          <br />
          <span>Memories.</span>
        </h1>

        <p className="memories-intro">
          Every little moment is a star.
          <br />
          And together, they make our favourite galaxy.
        </p>

        <div className="heading-star">✧</div>
      </section>

      <section className="memories-gallery">
        {memories.map((memory, index) => (
          <MemoryCard
            key={memory.id}
            memory={memory}
            index={index}
          />
        ))}
      </section>

      <div className="memories-note">
        <span>✦</span>
        <p>
          Different moments. Different stars.
          <br />
          One very special person at the centre of it all.
        </p>
        <span>✦</span>
      </div>

      <div className="memories-next">
        <p>And this is only the beginning, Bontu...</p>

        <button
          className="next-destination-button"
          onClick={onContinue}
        >
          Discover the next constellation
          <span>→</span>
        </button>
      </div>

      <footer className="portal-footer">
        A GALAXY MADE OF LITTLE MOMENTS <span>♡</span>
      </footer>
    </main>
  );
}