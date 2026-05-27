"use client";

/** 정하율이의 오답노트 마스코트 - 핑크 리본 SVG */
export default function GanadiCharacter({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      {/* 왼쪽 꼬리 (스트리머) */}
      <path
        d="M 52 78 Q 38 100 30 130 Q 38 132 46 128 Q 54 110 60 92 Z"
        fill="#FF9FBE"
        stroke="#E5577E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M 50 92 Q 44 108 40 122" stroke="#E5577E" strokeWidth="1" fill="none" opacity="0.4" />

      {/* 오른쪽 꼬리 (스트리머) */}
      <path
        d="M 68 78 Q 82 100 90 130 Q 82 132 74 128 Q 66 110 60 92 Z"
        fill="#FF9FBE"
        stroke="#E5577E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M 70 92 Q 76 108 80 122" stroke="#E5577E" strokeWidth="1" fill="none" opacity="0.4" />

      {/* 왼쪽 리본 루프 */}
      <path
        d="M 60 65 Q 28 38 16 62 Q 10 78 28 82 Q 46 84 60 75 Z"
        fill="#FFB3D1"
        stroke="#E5577E"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <ellipse cx="28" cy="62" rx="6" ry="4" fill="#FFD6E7" opacity="0.7" />

      {/* 오른쪽 리본 루프 */}
      <path
        d="M 60 65 Q 92 38 104 62 Q 110 78 92 82 Q 74 84 60 75 Z"
        fill="#FFB3D1"
        stroke="#E5577E"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <ellipse cx="92" cy="62" rx="6" ry="4" fill="#FFD6E7" opacity="0.7" />

      {/* 중앙 매듭 */}
      <rect
        x="50"
        y="58"
        width="20"
        height="22"
        rx="5"
        fill="#FF7FA8"
        stroke="#E5577E"
        strokeWidth="2"
      />
      <path d="M 53 64 Q 60 66 67 64" stroke="#FFD6E7" strokeWidth="1.5" fill="none" opacity="0.7" />
      <path d="M 53 72 Q 60 74 67 72" stroke="#FFD6E7" strokeWidth="1.5" fill="none" opacity="0.7" />

      {/* 반짝이 장식 */}
      <path d="M 14 30 L 16 26 L 18 30 L 22 32 L 18 34 L 16 38 L 14 34 L 10 32 Z" fill="#FFD6E7" opacity="0.9" />
      <path d="M 100 24 L 101.5 21 L 103 24 L 106 25.5 L 103 27 L 101.5 30 L 100 27 L 97 25.5 Z" fill="#FFB3C6" opacity="0.8" />
      <circle cx="58" cy="45" r="2" fill="#FFD6E7" opacity="0.7" />
      <circle cx="62" cy="48" r="1.3" fill="#FFE0EC" opacity="0.8" />
    </svg>
  );
}
