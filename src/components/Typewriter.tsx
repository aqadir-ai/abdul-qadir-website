"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "model fish behaviour with machine learning 🐟",
  "track multiple objects in computer vision 🔬",
  "build data-efficient predictive models 📊",
  "analyse spatio-temporal biological behaviour 🧠",
  "publish on aquaculture and computer vision 📄",
];

export function Typewriter() {
  const [text, setText] = useState("");

  useEffect(() => {
    let phrase = 0;
    let index = 0;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const current = PHRASES[phrase];
      if (deleting) index -= 1;
      else index += 1;
      setText(current.slice(0, Math.max(index, 0)));

      let speed = deleting ? 30 : 50;
      if (!deleting && index === current.length) {
        speed = 2000;
        deleting = true;
      } else if (deleting && index === 0) {
        deleting = false;
        phrase = (phrase + 1) % PHRASES.length;
        speed = 300;
      }
      timer = window.setTimeout(tick, speed);
    };

    timer = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <span className="typewriter-wrapper">
      <span className="typewriter">{text}</span>
      <span className="typewriter-cursor">|</span>
    </span>
  );
}
