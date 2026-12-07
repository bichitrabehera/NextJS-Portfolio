"use client";

import { useEffect, useState } from "react";

interface SnowAccumulationProps {
  maxHeight?: number;
  growthSpeed?: number;
}

export default function SnowAccumulation({
  maxHeight = 45,
  growthSpeed = 0.5,
}: SnowAccumulationProps) {
  const [height, setHeight] = useState(2);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeight((current) => Math.min(current + growthSpeed, maxHeight));
    }, 1500);

    return () => clearInterval(interval);
  }, [growthSpeed, maxHeight]);

  return (
    <div
      className="pointer-events-none absolute bottom-full left-0 z-20 w-full"
      style={{ height: `${height}px` }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="snow-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>

          <filter id="snow-shadow" x="-10%" y="-30%" width="120%" height="160%">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>

        {/* Soft shadow below the snow */}
        <path
          d="M0 45 Q100 30 200 42 T400 40 T600 35 T800 42 T1000 38 V100 H0 Z"
          fill="#94a3b8"
          opacity="0.25"
          filter="url(#snow-shadow)"
        />

        {/* Accumulated snow */}
        <path
          d="
            M0 32
            C40 25 65 34 100 29
            C145 20 170 32 210 27
            C260 19 290 33 330 28
            C370 22 400 35 450 27
            C500 18 530 30 570 26
            C620 18 650 34 700 28
            C745 20 780 32 820 27
            C865 18 900 32 940 26
            Q970 23 1000 30
            L1000 100
            L0 100 Z
          "
          fill="url(#snow-gradient)"
        />

        {/* Tiny snow highlights */}
        <path
          d="M0 32 Q100 23 200 27 T400 27 T600 26 T800 27 T1000 30"
          fill="none"
          stroke="white"
          strokeWidth="3"
          opacity="0.9"
        />
      </svg>
    </div>
  );
}
