"use client";

/** 하율이의 오답노트 마스코트 - 하얀 곰 캐릭터 SVG */
export default function GanadiCharacter({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      {/* 귀 (왼쪽) */}
      <circle cx="36" cy="28" r="14" fill="#F5F5F5" stroke="#E0E0E0" strokeWidth="2" />
      <circle cx="36" cy="28" r="8" fill="#FFD6E7" opacity="0.8" />

      {/* 귀 (오른쪽) */}
      <circle cx="84" cy="28" r="14" fill="#F5F5F5" stroke="#E0E0E0" strokeWidth="2" />
      <circle cx="84" cy="28" r="8" fill="#FFD6E7" opacity="0.8" />

      {/* 머리 */}
      <ellipse cx="60" cy="60" rx="34" ry="32" fill="#FAFAFA" stroke="#E0E0E0" strokeWidth="2" />

      {/* 볼터치 */}
      <ellipse cx="38" cy="68" rx="10" ry="6.5" fill="#FFB3C6" opacity="0.5" />
      <ellipse cx="82" cy="68" rx="10" ry="6.5" fill="#FFB3C6" opacity="0.5" />

      {/* 눈 */}
      <circle cx="49" cy="55" r="7.5" fill="white" stroke="#E0E0E0" strokeWidth="1" />
      <circle cx="71" cy="55" r="7.5" fill="white" stroke="#E0E0E0" strokeWidth="1" />
      <circle cx="50" cy="55" r="4.5" fill="#2C2C2C" />
      <circle cx="72" cy="55" r="4.5" fill="#2C2C2C" />
      <circle cx="52" cy="53" r="1.8" fill="white" />
      <circle cx="74" cy="53" r="1.8" fill="white" />
      <circle cx="48.5" cy="57" r="0.9" fill="white" />
      <circle cx="70.5" cy="57" r="0.9" fill="white" />

      {/* 코 */}
      <ellipse cx="60" cy="65" rx="7" ry="5" fill="#F5F5F5" stroke="#E0E0E0" strokeWidth="1.2" />
      <ellipse cx="60" cy="64" rx="3.5" ry="2.5" fill="#FFAABB" />

      {/* 입 */}
      <path d="M 56 69 Q 60 74 64 69" stroke="#FFAABB" strokeWidth="1.8" fill="none" strokeLinecap="round" />

      {/* 몸통 */}
      <ellipse cx="60" cy="116" rx="28" ry="30" fill="#FAFAFA" stroke="#E0E0E0" strokeWidth="2" />

      {/* 배 */}
      <ellipse cx="60" cy="118" rx="18" ry="22" fill="#FFF0F7" stroke="#FFD6E7" strokeWidth="1" />

      {/* 앞발 (왼쪽) */}
      <ellipse cx="32" cy="122" rx="10" ry="14" fill="#F5F5F5" stroke="#E0E0E0" strokeWidth="1.5" transform="rotate(18 32 122)" />
      <ellipse cx="27" cy="131" rx="4.5" ry="3" fill="#E0E0E0" opacity="0.7" />

      {/* 앞발 (오른쪽) */}
      <ellipse cx="88" cy="122" rx="10" ry="14" fill="#F5F5F5" stroke="#E0E0E0" strokeWidth="1.5" transform="rotate(-18 88 122)" />
      <ellipse cx="93" cy="131" rx="4.5" ry="3" fill="#E0E0E0" opacity="0.7" />

      {/* 꼬리 */}
      <circle cx="88" cy="112" r="8" fill="#FAFAFA" stroke="#E0E0E0" strokeWidth="1.5" />

      {/* 반짝이 장식 */}
      <path d="M 18 45 L 20 41 L 22 45 L 26 47 L 22 49 L 20 53 L 18 49 L 14 47 Z" fill="#FFD6E7" opacity="0.8" />
      <path d="M 96 38 L 97.5 35 L 99 38 L 102 39.5 L 99 41 L 97.5 44 L 96 41 L 93 39.5 Z" fill="#FFB3C6" opacity="0.7" />
    </svg>
  );
}
