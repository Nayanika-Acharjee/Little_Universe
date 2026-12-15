
import React from "react";

const stars = Array.from({ length: 100 }, (_, index) => ({
  id: index,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  size: `${Math.random() * 2.5 + 1}px`,
  duration: `${Math.random() * 4 + 2}s`,
  delay: `${Math.random() * 5}s`,
}));

export default function StarBackground() {
  return (
    <div className="star-background" aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          className="star"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDuration: star.duration,
            animationDelay: star.delay,
          }}
        />
      ))}

      <div className="nebula nebula-one" />
      <div className="nebula nebula-two" />
      <div className="nebula nebula-three" />
      <div className="shooting-star" />
    </div>
  );
}
