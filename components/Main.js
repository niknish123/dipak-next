"use client";

import React, { useState, useEffect, useRef } from "react";
import BackgroundCanvas from "./BackgroundCanvas";
import Image from "next/image";

const Main = () => {
  const [screen, setScreen] = useState(1);

  // NO button position state
  const [noPosition, setNoPosition] = useState({
    top: 300,
    left: 500,
  });

  // Video refs
  const videoScreen2Ref = useRef(null);
  const videoCongratsRef = useRef(null);

  // =============================
  // CONFETTI EFFECT
  // =============================
  useEffect(() => {
    if (screen === 3) {
      const canvas = document.createElement("canvas");

      Object.assign(canvas.style, {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 1000,
        pointerEvents: "none",
      });

      document.body.appendChild(canvas);

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const colors = [
        "#fcf403",
        "#62fc03",
        "#f4fc03",
        "#03e7fc",
        "#03fca5",
        "#a503fc",
        "#fc03ad",
        "#fc03c2",
      ];

      const confetti = Array.from({ length: 100 }).map(() => ({
        x: Math.random() * canvas.width,
        y: canvas.height,
        r: Math.random() * 6 + 4,
        c: colors[Math.floor(Math.random() * colors.length)],
        vx: Math.random() * 6 - 3,
        vy: -(Math.random() * 6 + 4),
      }));

      let frames = 0;

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confetti.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.15;

          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });

        frames++;
        frames < 120 ? requestAnimationFrame(animate) : canvas.remove();
      };

      animate();
    }
  }, [screen]);

  // =============================
  // Screen 2 Video Autoplay
  // =============================
  useEffect(() => {
    if (screen === 2 && videoScreen2Ref.current) {
      videoScreen2Ref.current.currentTime = 0;
      videoScreen2Ref.current.play().catch(() => {});
    }
  }, [screen]);

  // =============================
  // Congratulations Video Control
  // =============================
  useEffect(() => {
    if (videoCongratsRef.current) {
      videoCongratsRef.current.pause();
    }

    if (screen === 3 && videoCongratsRef.current) {
      videoCongratsRef.current.currentTime = 0;
      videoCongratsRef.current.play().catch(() => {});
    }
  }, [screen]);

  // =============================
  // Move NO button randomly
  // =============================
  const moveNoButton = () => {
    const padding = 120;

    const maxX = window.innerWidth - padding;
    const maxY = window.innerHeight - padding;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    setNoPosition({
      left: randomX,
      top: randomY,
    });
  };

  return (
    <section className="main-sec">
      <div className="container">

        {/* SCREEN 1 */}
        <section className={`screen screen-1 ${screen === 1 ? "active" : ""}`}>
          <div className="heart" onClick={() => setScreen(2)}>
            ❤️
            <span className="heart-text">Touch Me</span>
          </div>
        </section>

        {/* SCREEN 2 */}
        <section className={`screen screen-2 ${screen === 2 ? "active" : ""}`}>
          <BackgroundCanvas />

          <div className="inner">
            <video
              ref={videoScreen2Ref}
              className="man-hold-chocolate"
              width={320}
              height={400}
              autoPlay
              playsInline
              preload="auto"
            >
              <source src="/images/video-2.mp4" type="video/mp4" />
            </video>

            <div className="content">
              <h1>Will you be my Valentine, Wifey? 💖</h1>

              <div className="buttons">
                <button
                  className="btn-yes"
                  onClick={() => setScreen(3)}
                >
                  Yes
                </button>

                <button
                  className="btn-no"
                  onMouseEnter={moveNoButton}
                  onTouchStart={moveNoButton}
                  style={{
                    position: "fixed",
                    left: noPosition.left,
                    top: noPosition.top,
                    transition: "0.2s ease",
                  }}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SCREEN 3 */}
        <section className={`screen screen-3 ${screen === 3 ? "active" : ""}`}>
          <h1>🎉 Congratulations 🎉</h1>
          <p>“You made the right ✅ choice, babe! 😄💕”</p>

          <Image
            src="/images/chocolate.png"
            alt="Man holding chocolate"
            width={300}
            height={300}
            priority
            className="screen-image3"
          />
        </section>

      </div>
    </section>
  );
};

export default Main;
