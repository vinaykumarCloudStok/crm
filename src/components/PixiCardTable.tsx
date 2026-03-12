import { useEffect, useRef } from "react";
import { Application, Sprite, Assets  } from "pixi.js";
import gsap from "gsap";

export default function PixiCardTable() {

  const containerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);

  useEffect(() => {

    const initPixi = async () => {

      const app = new Application();

      await app.init({
        width: 1000,
        height: 600,
        backgroundAlpha: 0
      });

      appRef.current = app;

      containerRef.current?.appendChild(app.canvas);

      const deckPos = { x: 500, y: 120 };

      const cardSlots = [
        { x: 350, y: 350 },
        { x: 500, y: 350 },
        { x: 650, y: 350 }
      ];

      /* -----------------------------
         TEXTURES
      ------------------------------*/

    const cardBack = await Assets.load("/suit.png");

const realTextures = await Promise.all([
  Assets.load("/suit.png"),
  Assets.load("/suit.png"),
  Assets.load("/suit.png")
]);

      /* -----------------------------
         CREATE CARDS
      ------------------------------*/

      const cards: Sprite[] = [];

      cardSlots.forEach((pos) => {

        const card = new Sprite(cardBack);

        card.anchor.set(0.5);

        card.x = pos.x;
        card.y = pos.y;

        card.alpha = 0;

        card.scale.set(1);

        app.stage.addChild(card);

        cards.push(card);

      });

      /* -----------------------------
         SHOW CARDS
      ------------------------------*/

      function showCards() {

        cards.forEach((card, index) => {

          gsap.to(card, {
            alpha: 1,
            duration: 0.3,
            delay: index * 0.4
          });

        });

      }

      /* -----------------------------
         FLIP REVEAL
      ------------------------------*/

      function revealCards() {

        cards.forEach((card, index) => {

          const tl = gsap.timeline({
            delay: index * 0.3
          });

          tl.to(card.scale, {
            x: 0,
            duration: 0.2
          });

          tl.call(() => {
            card.texture = realTextures[index];
          });

          tl.to(card.scale, {
            x: 1,
            duration: 0.2
          });

        });

      }

      /* -----------------------------
         COLLECT CARDS
      ------------------------------*/

      function collectCards() {

        cards.forEach((card, index) => {

          gsap.to(card, {

            x: deckPos.x,
            y: deckPos.y,
            rotation: Math.random() * 0.5,
            duration: 0.5,
            delay: index * 0.1,

            onComplete: () => {

              card.alpha = 0;
              card.rotation = 0;

              card.texture = cardBack;

              card.x = cardSlots[index].x;
              card.y = cardSlots[index].y;

            }

          });

        });

      }

      /* -----------------------------
         DEMO TIMELINE
      ------------------------------*/

      setTimeout(showCards, 2000);
      setTimeout(revealCards, 5000);
      setTimeout(collectCards, 9000);

    };

    initPixi();

    /* -----------------------------
       CLEANUP (FIXED)
    ------------------------------*/

    return () => {

      if (appRef.current) {

        appRef.current.destroy();

        if (containerRef.current?.firstChild) {
          containerRef.current.removeChild(containerRef.current.firstChild);
        }

        appRef.current = null;

      }

    };

  }, []);

  return <div ref={containerRef}></div>;

}