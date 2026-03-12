// import { useEffect, useRef } from "react";
// import { Application, Sprite,Assets } from "pixi.js";

// import gsap from "gsap";
// import videoFile from '../assets/playerA1.mp4'
// import suitImage from "../assets/suit.png";
// export default function CasinoTable() {

//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const appRef = useRef<Application | null>(null);
//   const initialized = useRef(false);

//   useEffect(() => {

//     if (initialized.current) return;
//     initialized.current = true;

//     const initPixi = async () => {

//       if (!containerRef.current) return;

//       const app = new Application();

//       await app.init({
//         resizeTo: containerRef.current,
//         backgroundAlpha: 0,
//         antialias: true
//       });

//       containerRef.current.appendChild(app.canvas);
//       appRef.current = app;

//       const dealerPos = { x: 460, y: 120 };

//       const cardTargets = [
//         { x: 320, y: 330 },
//         { x: 380, y: 330 },
//         { x: 440, y: 330 },

//         { x: 540, y: 330 },
//         { x: 600, y: 330 },
//         { x: 660, y: 330 }
//       ];

// const texture = await Assets.load(suitImage);


//       const cards: Sprite[] = [];

//       function createCard(target: { x: number; y: number }) {

//       const card = new Sprite(texture);

//         card.width = 90;
//         card.height = 130;

//         card.anchor.set(0.5);

//         card.x = dealerPos.x;
//         card.y = dealerPos.y;

//         app.stage.addChild(card);

//         cards.push(card);

//         gsap.to(card, {
//           x: target.x,
//           y: target.y,
//           duration: 0.6,
//           ease: "power2.out"
//         });

//       }

//       cardTargets.forEach((pos, i) => {
//         setTimeout(() => createCard(pos), i * 400);
//       });

//       setTimeout(() => {

//         cards.forEach((card) => {

//           gsap.to(card, {
//             x: dealerPos.x,
//             y: dealerPos.y,
//             duration: 0.5,
//             ease: "power2.in"
//           });

//         });

//       }, 6000);

//     };

//     initPixi();

//     return () => {

//       if (appRef.current) {

//         appRef.current.destroy(true, true);
//         appRef.current = null;

//       }

//     };

//   }, []);

//   return (

//     <div className="table-container">

//       <video
//         src={videoFile}
//         autoPlay
//         muted
//         loop
//         className="dealer-video"
//       />

//       <div ref={containerRef} className="pixi-overlay" />

//     </div>

//   );

// }
import { useEffect, useRef } from "react";
import { Application, Sprite, Assets } from "pixi.js";

import videoFile from "../assets/playerA1.mp4";
import suitImage from "../assets/suit.png";

export default function CasinoTable() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const appRef = useRef<Application | null>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const initPixi = async () => {
      if (!containerRef.current) return;

      const app = new Application();

      await app.init({
        resizeTo: containerRef.current,
        backgroundAlpha: 0,
        antialias: true,
      });

      containerRef.current.appendChild(app.canvas);
      appRef.current = app;

      // card texture
   const texture = await Assets.load(suitImage)

      // table card positions
      const cardTargets = [
        { x: 320, y: 330 },
        { x: 380, y: 330 },
        { x: 440, y: 330 },

        { x: 540, y: 330 },
        { x: 600, y: 330 },
        { x: 660, y: 330 },
      ];
      console.log(cardTargets)

      // create static cards
      cardTargets.forEach((pos) => {
        const card = new Sprite(texture);

        card.width = 90;
        card.height = 130;

        card.anchor.set(0.5);

        card.x = pos.x;
        card.y = pos.y;

        app.stage.addChild(card);
      });
    };

    initPixi();

    return () => {
      if (appRef.current) {
        appRef.current.destroy(true, true);
        appRef.current = null;
      }
    };
  }, []);

  return (
    <div className="table-container">
      <video
        src={videoFile}
        autoPlay
        muted
        loop
        className="dealer-video"
      />

      <div ref={containerRef} className="pixi-overlay" />
    </div>
  );
}