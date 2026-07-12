import React, { useEffect, useRef } from "react";

export default function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let particles = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Create particles
    const particleCount = Math.min(60, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height + canvas.height, // Start off-screen or dispersed
        radius: Math.random() * 2 + 0.5,
        speedY: -(Math.random() * 0.8 + 0.2),
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
        color: i % 2 === 0 ? "#FF9933" : "#FFD700", // Saffron or Gold particles
      });
    }

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();

        // Update position
        p.y += p.speedY;
        p.x += p.speedX;

        // Reset if out of screen
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
          p.opacity = Math.random() * 0.5 + 0.1;
        }
        if (p.x < -10 || p.x > canvas.width + 10) {
          p.x = Math.random() * canvas.width;
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-10 bg-[#FFFDF6] overflow-hidden select-none pointer-events-none">
      
      {/* 1. Faded Premium Cultural Background (Generated Artwork) */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.08]"
        style={{ backgroundImage: `url('/cultural_background.png')` }}
      />

      {/* 2. Soft Rising Sun & Radial Rays */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150vw] h-[150vw] md:w-[100vw] md:h-[100vw] rounded-full bg-gradient-to-b from-[#FFF0D4] via-[#FFFDF6]/0 to-transparent opacity-60 blur-3xl" />
      
      {/* 3. Subtle Saffron Rays Effect */}
      <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[120vw] h-[120vw] max-w-[1200px] max-h-[1200px] opacity-[0.05] animate-sunray">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-kesari">
          {/* Radial ray path slices */}
          <polygon points="50,50 30,0 35,0" />
          <polygon points="50,50 45,0 50,0" />
          <polygon points="50,50 60,0 65,0" />
          <polygon points="50,50 75,10 80,13" />
          <polygon points="50,50 88,25 91,29" />
          <polygon points="50,50 95,43 97,48" />
          <polygon points="50,50 95,57 97,52" />
          <polygon points="50,50 88,75 91,71" />
          <polygon points="50,50 75,90 80,87" />
          <polygon points="50,50 60,100 65,100" />
          <polygon points="50,50 45,100 50,100" />
          <polygon points="50,50 30,100 35,100" />
          <polygon points="50,50 20,90 15,87" />
          <polygon points="50,50 9,75 6,71" />
          <polygon points="50,50 3,57 1,52" />
          <polygon points="50,50 3,43 1,48" />
          <polygon points="50,50 9,25 6,29" />
          <polygon points="50,50 20,10 15,13" />
        </svg>
      </div>

      {/* 4. Canvas Floating Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* 5. Smooth Flowing Tricolour Elements (Top & Bottom curves) */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-10 bg-radial-gradient from-kesari via-transparent to-transparent pointer-events-none blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 opacity-10 bg-radial-gradient from-marathi-green via-transparent to-transparent pointer-events-none blur-3xl" />

      {/* 6. Elegant sharp Vector Temple Silhouettes at the Bottom */}
      <div className="absolute bottom-0 left-0 w-full z-1 pointer-events-none overflow-hidden select-none h-[90px] sm:h-[140px] md:h-auto">
        <svg 
          viewBox="0 0 1440 220" 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[220%] sm:w-[150%] md:w-full h-auto translate-y-[4px]" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Back row - faded orange silhouette */}
          <path 
            d="M0,220 L0,180 L80,180 L90,165 L95,165 L100,145 L105,145 L110,120 L115,120 L115,100 L120,100 L120,70 L125,70 L125,50 L127,50 L127,30 L130,30 L130,50 L132,50 L132,70 L137,70 L137,100 L142,100 L142,120 L147,120 L152,145 L157,145 L162,165 L167,165 L177,180 L350,180 L365,160 L370,160 L375,135 L380,135 L385,100 L390,100 L390,80 L395,80 L395,50 L400,50 L400,20 L403,20 L403,20 L405,20 L405,50 L410,50 L410,80 L415,80 L415,100 L420,100 L425,135 L430,135 L435,160 L440,160 L455,180 L820,180 L830,160 L835,160 L840,130 L845,130 L850,90 L855,90 L855,70 L860,70 L860,40 L865,40 L865,10 L868,10 L868,10 L870,10 L870,40 L875,40 L875,70 L880,70 L880,90 L885,90 L890,130 L895,130 L900,160 L905,160 L915,180 L1180,180 L1190,165 L1195,165 L1200,145 L1205,145 L1210,120 L1215,120 L1215,100 L1220,100 L1220,70 L1225,70 L1225,50 L1227,50 L1227,30 L1230,30 L1230,50 L1232,50 L1232,70 L1237,70 L1237,100 L1242,100 L1242,120 L1247,120 L1252,145 L1257,145 L1262,165 L1267,165 L1277,180 L1440,180 L1440,220 Z" 
            fill="url(#gradient-temple-back)" 
            opacity="0.25"
          />
          {/* Front row - darker/solid cream-orange silhouette */}
          <path 
            d="M0,220 L0,195 L200,195 L215,180 L220,180 L225,150 L230,150 L235,110 L240,110 L240,85 L245,85 L245,60 L250,60 L250,30 L253,30 L255,30 L255,60 L260,60 L260,85 L265,85 L265,110 L270,110 L275,150 L280,150 L285,180 L290,180 L305,195 L600,195 L615,175 L620,175 L625,145 L630,145 L635,105 L640,105 L640,80 L645,80 L645,50 L650,50 L650,15 L653,15 L655,15 L655,50 L660,50 L660,80 L665,80 L665,105 L670,105 L675,145 L680,145 L685,175 L690,175 L705,195 L1000,195 L1015,180 L1020,180 L1025,150 L1030,150 L1035,110 L1040,110 L1040,85 L1045,85 L1045,60 L1050,60 L1050,30 L1053,30 L1055,30 L1055,60 L1060,60 L1060,85 L1065,85 L1065,110 L1070,110 L1075,150 L1080,150 L1085,180 L1090,180 L1105,195 L1440,195 L1440,220 Z" 
            fill="url(#gradient-temple-front)" 
            opacity="0.45"
          />
          <defs>
            <linearGradient id="gradient-temple-back" x1="720" y1="0" x2="720" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF9933" />
              <stop offset="100%" stopColor="#FFF8EC" />
            </linearGradient>
            <linearGradient id="gradient-temple-front" x1="720" y1="0" x2="720" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF5E00" />
              <stop offset="100%" stopColor="#FFF8EC" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 7. Subtle Outline Map of Bharat (Abstracted & Floating) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] max-w-[700px] h-auto opacity-[0.04] pointer-events-none select-none z-0">
        <svg 
          viewBox="0 0 800 900" 
          className="w-full h-full stroke-[#FF9933] fill-transparent stroke-[3]"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Recognizeable simplified outline of India (Bharat) */}
          <path d="M 400 50 
                   Q 410 40, 420 50
                   Q 430 60, 440 60
                   L 460 70 
                   L 470 90
                   L 460 110
                   Q 470 120, 480 120
                   L 490 100
                   Q 510 100, 520 120
                   Q 530 130, 520 150
                   L 500 170
                   L 505 190
                   L 520 200
                   L 515 220
                   L 540 240
                   L 560 230
                   Q 570 230, 580 240
                   L 600 245
                   L 605 260
                   Q 615 270, 630 270
                   Q 650 280, 660 300
                   Q 670 320, 690 320
                   L 710 310
                   L 720 320
                   Q 720 340, 700 350
                   L 670 350
                   L 650 365
                   L 655 380
                   L 680 390
                   L 720 390
                   L 740 380
                   L 750 395
                   L 730 420
                   L 700 420
                   L 670 410
                   Q 650 410, 640 430
                   L 630 450
                   L 615 445
                   L 590 420
                   L 570 425
                   L 560 415
                   L 540 420
                   L 520 440
                   L 530 460
                   L 550 480
                   L 570 485
                   Q 580 500, 560 520
                   L 535 520
                   L 520 535
                   L 520 550
                   L 535 570
                   L 530 590
                   L 500 620
                   L 490 645
                   L 470 680
                   L 460 720
                   L 445 760
                   L 440 780
                   L 442 800
                   L 435 830
                   L 430 850
                   Q 425 860, 420 870
                   Q 415 860, 410 850
                   L 400 810
                   L 390 770
                   L 380 730
                   L 370 700
                   L 360 670
                   L 345 640
                   L 330 610
                   L 315 580
                   L 300 560
                   L 290 540
                   L 270 515
                   L 255 490
                   L 240 460
                   L 230 440
                   L 210 420
                   L 190 410
                   L 180 395
                   L 150 390
                   L 120 375
                   L 100 370
                   Q 80 360, 90 340
                   Q 100 320, 110 330
                   Q 120 340, 140 330
                   L 155 315
                   L 150 300
                   Q 140 280, 160 270
                   L 180 275
                   L 200 260
                   Q 220 250, 240 260
                   L 255 270
                   L 270 255
                   L 280 260
                   L 290 250
                   Q 280 230, 290 220
                   L 310 225
                   L 320 215
                   L 310 200
                   L 330 190
                   L 340 160
                   L 345 130
                   L 330 110
                   L 340 90
                   L 360 85
                   L 370 70
                   Z" />
        </svg>
      </div>

    </div>
  );
}
