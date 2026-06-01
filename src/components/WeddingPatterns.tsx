// WeddingPatterns.tsx
import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

// ─── Палитра ──────────────────────────────────────────────────────────────────
const C1 = '#7A6248'; // основной тёмно-бежевый
const C2 = '#9A7D5F'; // средний коричневый
const C3 = '#5C4733'; // тёмно-коричневый (акцент)
const C4 = '#B89A6A'; // золотистый

// ─── Роза — точная геометрия ──────────────────────────────────────────────────
function RoseSVG({ size = 100, color = C1 }: { size?: number; color?: string }) {
  const cx = 50, cy = 46;
  // Лепестки строятся по спирали Ферма: 5 слоёв × 8 лепестков
  const layers = [
    { r: 18, petalRx: 12, petalRy: 5.5, count: 8, offsetAngle: 0 },
    { r: 11, petalRx: 9,  petalRy: 4.5, count: 8, offsetAngle: 22 },
    { r:  6, petalRx: 6,  petalRy: 3,   count: 6, offsetAngle: 10 },
  ];

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      {/* Стебель */}
      <path
        d={`M${cx} ${cy + 20} C${cx - 4} ${cy + 35} ${cx + 4} ${cy + 48} ${cx} ${cy + 58}`}
        stroke={C3} strokeWidth={2} fill="none" opacity={0.8} strokeLinecap="round"
      />
      {/* Листья */}
      <path
        d={`M${cx} ${cy + 36} C${cx - 14} ${cy + 28} ${cx - 18} ${cy + 40} ${cx - 4} ${cy + 44} Z`}
        fill={C3} opacity={0.55}
      />
      <path
        d={`M${cx} ${cy + 40} C${cx + 14} ${cy + 32} ${cx + 18} ${cy + 44} ${cx + 4} ${cy + 48} Z`}
        fill={C3} opacity={0.5}
      />
      {/* Чашелистики */}
      {[0, 60, 120, 180, 240, 300].map((a, i) => {
        const r = (a * Math.PI) / 180;
        return (
          <ellipse
            key={`sep-${i}`}
            cx={cx + 9 * Math.cos(r)}
            cy={cy + 20 + 9 * Math.sin(r)}
            rx={3} ry={1.5}
            fill={C3} opacity={0.45}
            transform={`rotate(${a}, ${cx + 9 * Math.cos(r)}, ${cy + 20 + 9 * Math.sin(r)})`}
          />
        );
      })}
      {/* Лепестки от внешних к внутренним */}
      {[...layers].reverse().map((layer, li) =>
        Array.from({ length: layer.count }).map((_, i) => {
          const angle = (i * 360) / layer.count + layer.offsetAngle;
          const rad = (angle * Math.PI) / 180;
          const px = cx + layer.r * Math.cos(rad);
          const py = cy + layer.r * Math.sin(rad);
          const op = 0.82 - li * 0.08;
          return (
            <ellipse
              key={`p-${li}-${i}`}
              cx={px} cy={py}
              rx={layer.petalRx} ry={layer.petalRy}
              fill={color} opacity={op}
              transform={`rotate(${angle + 90}, ${px}, ${py})`}
            />
          );
        })
      )}
      {/* Сердцевина */}
      <circle cx={cx} cy={cy} r={4.5} fill={C3} opacity={0.9} />
      <circle cx={cx} cy={cy} r={2.5} fill={C4} opacity={0.95} />
    </svg>
  );
}

// ─── Венок — два слоя листьев + цветки ───────────────────────────────────────
function WreathSVG({ size = 220, color = C1 }: { size?: number; color?: string }) {
  const cx = 110, cy = 110, R = 82;

  return (
    <svg width={size} height={size} viewBox="0 0 220 220" fill="none">
      {/* Направляющая окружность */}
      <circle cx={cx} cy={cy} r={R} stroke={color} strokeWidth={1} fill="none" opacity={0.2} />

      {/* Внешний ряд листьев (20 шт) */}
      {Array.from({ length: 20 }).map((_, i) => {
        const angle = (i * 360) / 20;
        const rad = (angle * Math.PI) / 180;
        const lx = cx + R * Math.cos(rad);
        const ly = cy + R * Math.sin(rad);
        return (
          <g key={`ol-${i}`} transform={`translate(${lx},${ly}) rotate(${angle + 90})`}>
            <ellipse cx={0} cy={0} rx={5} ry={14} fill={color} opacity={0.72} />
            {/* Жилка листа */}
            <line x1={0} y1={-12} x2={0} y2={12} stroke={C3} strokeWidth={0.6} opacity={0.4} />
          </g>
        );
      })}

      {/* Внутренний ряд листьев (16 шт, со смещением) */}
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16 + 11.25;
        const rad = (angle * Math.PI) / 180;
        const lx = cx + (R - 14) * Math.cos(rad);
        const ly = cy + (R - 14) * Math.sin(rad);
        return (
          <g key={`il-${i}`} transform={`translate(${lx},${ly}) rotate(${angle + 90})`}>
            <ellipse cx={0} cy={0} rx={4} ry={11} fill={C2} opacity={0.62} />
            <line x1={0} y1={-9} x2={0} y2={9} stroke={C3} strokeWidth={0.5} opacity={0.35} />
          </g>
        );
      })}

      {/* Цветки на венке (8 шт) */}
      {Array.from({ length: 8 }).map((_, fi) => {
        const angle = (fi * 360) / 8;
        const rad = (angle * Math.PI) / 180;
        const fx = cx + R * Math.cos(rad);
        const fy = cy + R * Math.sin(rad);
        return (
          <g key={`wf-${fi}`}>
            {/* 6 лепестков */}
            {[0, 60, 120, 180, 240, 300].map((pa, pi) => {
              const pr = (pa * Math.PI) / 180;
              return (
                <ellipse
                  key={pi}
                  cx={fx + 6 * Math.cos(pr)}
                  cy={fy + 6 * Math.sin(pr)}
                  rx={5} ry={2.2}
                  fill={C4} opacity={0.85}
                  transform={`rotate(${pa}, ${fx + 6 * Math.cos(pr)}, ${fy + 6 * Math.sin(pr)})`}
                />
              );
            })}
            <circle cx={fx} cy={fy} r={3} fill={C3} opacity={0.95} />
            <circle cx={fx} cy={fy} r={1.2} fill={C4} opacity={1} />
          </g>
        );
      })}

      {/* Декоративная окружность по центру */}
      <circle cx={cx} cy={cy} r={R - 28}
        stroke={C2} strokeWidth={0.8} fill="none" opacity={0.18} strokeDasharray="5 4"
      />
    </svg>
  );
}

// ─── Ветка с листьями и бутонами ─────────────────────────────────────────────
function BranchSVG({ size = 200, color = C1, flip = false }: { size?: number; color?: string; flip?: boolean }) {
  // Кубическая кривая Безье: P0=(15,185) P1=(55,130) P2=(110,60) P3=(185,15)
  const P = (t: number) => {
    const mt = 1 - t;
    return {
      x: mt*mt*mt*15 + 3*mt*mt*t*55 + 3*mt*t*t*110 + t*t*t*185,
      y: mt*mt*mt*185 + 3*mt*mt*t*130 + 3*mt*t*t*60 + t*t*t*15,
    };
  };
  // Производная (касательная)
  const dP = (t: number) => {
    const mt = 1 - t;
    return {
      dx: 3*(mt*mt*(55-15) + 2*mt*t*(110-55) + t*t*(185-110)),
      dy: 3*(mt*mt*(130-185) + 2*mt*t*(60-130) + t*t*(15-60)),
    };
  };

  const leafPositions = [0.1, 0.2, 0.32, 0.44, 0.56, 0.68, 0.80, 0.90];
  const budPositions  = [0.15, 0.38, 0.62, 0.85];

  return (
    <svg
      width={size} height={size}
      viewBox="0 0 200 200" fill="none"
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
    >
      {/* Основная ветка */}
      <path
        d="M15 185 C55 130 110 60 185 15"
        stroke={color} strokeWidth={2.8} fill="none"
        opacity={0.8} strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Второстепенные веточки */}
      {[0.25, 0.50, 0.75].map((t, i) => {
        const { x, y } = P(t);
        const { dx, dy } = dP(t);
        const len = Math.hypot(dx, dy);
        const nx = -dy / len, ny = dx / len;
        const side = i % 2 === 0 ? 1 : -1;
        return (
          <path
            key={`sub-${i}`}
            d={`M${x.toFixed(1)} ${y.toFixed(1)} Q${(x + nx*side*12 + dx/len*8).toFixed(1)} ${(y + ny*side*12 + dy/len*8).toFixed(1)} ${(x + nx*side*22 + dx/len*14).toFixed(1)} ${(y + ny*side*22 + dy/len*14).toFixed(1)}`}
            stroke={C2} strokeWidth={1.4} fill="none" opacity={0.6} strokeLinecap="round"
          />
        );
      })}
      {/* Листья */}
      {leafPositions.map((t, i) => {
        const { x, y } = P(t);
        const { dx, dy } = dP(t);
        const angle = Math.atan2(dy, dx) * 180 / Math.PI;
        const side = i % 2 === 0 ? 1 : -1;
        return (
          <g key={`leaf-${i}`} transform={`translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(angle + side*50).toFixed(1)})`}>
            {/* Форма листа */}
            <path
              d="M0 0 C4 -5 8 -14 0 -20 C-8 -14 -4 -5 0 0Z"
              fill={color} opacity={0.68}
            />
            {/* Жилка */}
            <line x1={0} y1={0} x2={0} y2={-18} stroke={C3} strokeWidth={0.7} opacity={0.45} />
            {/* Боковые жилки */}
            <line x1={0} y1={-7}  x2={4}  y2={-10} stroke={C3} strokeWidth={0.4} opacity={0.3} />
            <line x1={0} y1={-7}  x2={-4} y2={-10} stroke={C3} strokeWidth={0.4} opacity={0.3} />
            <line x1={0} y1={-13} x2={3}  y2={-16} stroke={C3} strokeWidth={0.4} opacity={0.3} />
            <line x1={0} y1={-13} x2={-3} y2={-16} stroke={C3} strokeWidth={0.4} opacity={0.3} />
          </g>
        );
      })}
      {/* Бутоны и цветки */}
      {budPositions.map((t, i) => {
        const { x, y } = P(t);
        return (
          <g key={`bud-${i}`}>
            {[0, 60, 120, 180, 240, 300].map((pa, j) => {
              const pr = (pa * Math.PI) / 180;
              return (
                <ellipse
                  key={j}
                  cx={x + 5.5 * Math.cos(pr)}
                  cy={y + 5.5 * Math.sin(pr)}
                  rx={4.5} ry={2}
                  fill={C4} opacity={0.82}
                  transform={`rotate(${pa}, ${x + 5.5*Math.cos(pr)}, ${y + 5.5*Math.sin(pr)})`}
                />
              );
            })}
            <circle cx={x} cy={y} r={2.8} fill={C3} opacity={0.92} />
            <circle cx={x} cy={y} r={1.2} fill={C4} opacity={1} />
          </g>
        );
      })}
    </svg>
  );
}

// ─── Сердце — параметрическое ─────────────────────────────────────────────────
function HeartSVG({ size = 60, color = C1 }: { size?: number; color?: string }) {
  // Классическая параметрическая формула сердца
  const n = 48;
  const points = Array.from({ length: n + 1 }).map((_, i) => {
    const t = (i / n) * 2 * Math.PI;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13*Math.cos(t) - 5*Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t));
    return `${(30 + x * 1.55).toFixed(2)},${(30 + y * 1.55).toFixed(2)}`;
  }).join(' ');

  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      {/* Тень/глубина */}
      <polygon points={points} fill={C3} opacity={0.15} transform="translate(1,1)" />
      {/* Основная фигура */}
      <polygon points={points} fill={color} opacity={0.72} />
      {/* Контур */}
      <polygon points={points} stroke={C3} strokeWidth={1.2} fill="none" opacity={0.6} />
      {/* Блик */}
      <ellipse cx={24} cy={22} rx={5} ry={3} fill="white" opacity={0.15} transform="rotate(-20,24,22)" />
    </svg>
  );
}

// ─── Кольца с бриллиантом ────────────────────────────────────────────────────
function RingsSVG({ size = 120, color = C1 }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      {/* Кольцо 1 (левое, за) */}
      <circle cx={46} cy={62} r={26} stroke={C3} strokeWidth={4} fill="none" opacity={0.25} />
      <circle cx={46} cy={62} r={26} stroke={color} strokeWidth={2.5} fill="none" opacity={0.8} />
      {/* Гравировка на кольце 1 */}
      <circle cx={46} cy={62} r={22} stroke={color} strokeWidth={0.6} fill="none" opacity={0.3} strokeDasharray="3 3" />

      {/* Кольцо 2 (правое, за) */}
      <circle cx={74} cy={62} r={26} stroke={C3} strokeWidth={4} fill="none" opacity={0.25} />
      <circle cx={74} cy={62} r={26} stroke={C2} strokeWidth={2.5} fill="none" opacity={0.8} />
      {/* Гравировка на кольце 2 */}
      <circle cx={74} cy={62} r={22} stroke={C2} strokeWidth={0.6} fill="none" opacity={0.3} strokeDasharray="3 3" />

      {/* Бриллиант (огранка Princess) */}
      {/* Корона — вид сверху */}
      <polygon points="46,12 54,20 46,28 38,20" fill={C4} opacity={0.9} />
      {/* Грани короны */}
      <polygon points="46,12 54,20 46,16" fill={C3} opacity={0.45} />
      <polygon points="46,12 38,20 46,16" fill="white" opacity={0.2} />
      <polygon points="38,20 46,28 46,24" fill={C3} opacity={0.3} />
      <polygon points="54,20 46,28 46,24" fill={C3} opacity={0.2} />
      {/* Рундист */}
      <rect x={40} y={27} width={12} height={2} fill={C3} opacity={0.5} rx={0.5} />
      {/* Павильон */}
      <polygon points="40,29 52,29 46,38" fill={C3} opacity={0.35} />
      <line x1={46} y1={29} x2={46} y2={37} stroke={C3} strokeWidth={0.6} opacity={0.4} />
      {/* Оправа */}
      <line x1={46} y1={38} x2={46} y2={46} stroke={color} strokeWidth={2} opacity={0.7} strokeLinecap="round" />

      {/* Блик на кольцах */}
      <path d="M34 50 Q38 46 42 50" stroke="white" strokeWidth={1.2} fill="none" opacity={0.25} strokeLinecap="round" />
      <path d="M62 50 Q66 46 70 50" stroke="white" strokeWidth={1.2} fill="none" opacity={0.2} strokeLinecap="round" />
    </svg>
  );
}

// ─── Голубь мира ─────────────────────────────────────────────────────────────
function DoveSVG({ size = 80, color = C1 }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      {/* Левое крыло (за телом) */}
      <path
        d="M38 38 C28 26 10 24 12 36 C14 46 28 46 38 40Z"
        fill={C2} opacity={0.6}
      />
      {/* Маховые перья левого крыла */}
      <path d="M14 34 C12 30 18 26 22 30" stroke={C3} strokeWidth={0.8} fill="none" opacity={0.4} />
      <path d="M18 38 C15 33 22 29 26 34" stroke={C3} strokeWidth={0.8} fill="none" opacity={0.4} />

      {/* Тело */}
      <ellipse cx={42} cy={42} rx={13} ry={10} fill={color} opacity={0.85} />

      {/* Правое крыло (перед телом) */}
      <path
        d="M42 36 C54 24 70 26 68 38 C66 48 52 46 42 42Z"
        fill={color} opacity={0.78}
      />
      {/* Маховые перья правого крыла */}
      <path d="M66 36 C68 32 62 28 58 32" stroke={C3} strokeWidth={0.8} fill="none" opacity={0.4} />
      <path d="M62 40 C65 35 58 31 54 36" stroke={C3} strokeWidth={0.8} fill="none" opacity={0.4} />

      {/* Голова */}
      <circle cx={34} cy={34} r={7} fill={color} opacity={0.9} />

      {/* Клюв */}
      <path d="M28 33 L24 35 L27 37 Z" fill={C4} opacity={0.85} />

      {/* Глаз */}
      <circle cx={31} cy={32} r={2.2} fill={C3} opacity={0.9} />
      <circle cx={31} cy={32} r={1} fill="white" opacity={0.8} />
      <circle cx={31.4} cy={31.6} r={0.4} fill={C3} />

      {/* Хвост */}
      <path
        d="M53 46 C56 50 52 56 50 52 C50 52 52 48 50 52 C48 56 44 54 46 50 C44 54 40 54 41 50Z"
        fill={color} opacity={0.7}
      />

      {/* Лапки */}
      <path d="M40 52 L38 58 M40 52 L42 58" stroke={C3} strokeWidth={1} opacity={0.5} strokeLinecap="round" />
      <path d="M38 58 L36 60 M38 58 L38 61 M38 58 L40 60" stroke={C3} strokeWidth={0.7} opacity={0.45} strokeLinecap="round" />
      <path d="M42 58 L40 60 M42 58 L42 61 M42 58 L44 60" stroke={C3} strokeWidth={0.7} opacity={0.45} strokeLinecap="round" />

      {/* Ветка оливы в клюве */}
      <path d="M24 35 C20 32 16 33 14 30" stroke={C3} strokeWidth={1.2} fill="none" opacity={0.6} strokeLinecap="round" />
      <ellipse cx={20} cy={31} rx={3} ry={1.5} fill={C3} opacity={0.55} transform="rotate(-30,20,31)" />
      <ellipse cx={15} cy={30} rx={2.5} ry={1.2} fill={C3} opacity={0.5} transform="rotate(-20,15,30)" />
    </svg>
  );
}

// ─── Угловой орнамент ─────────────────────────────────────────────────────────
function CornerOrnamentSVG({ deg = 0 }: { deg: number }) {
  return (
    <svg
      width={140} height={140}
      viewBox="0 0 140 140" fill="none"
      style={{ transform: `rotate(${deg}deg)` }}
    >
      {/* Основные угловые линии */}
      <path d="M8 8 L56 8" stroke={C1} strokeWidth={1.8} opacity={0.75} strokeLinecap="round" />
      <path d="M8 8 L8 56" stroke={C1} strokeWidth={1.8} opacity={0.75} strokeLinecap="round" />

      {/* Внутренние линии */}
      <path d="M8 8 L48 8" stroke={C2} strokeWidth={0.8} opacity={0.5} strokeDasharray="4 3" />
      <path d="M8 8 L8 48" stroke={C2} strokeWidth={0.8} opacity={0.5} strokeDasharray="4 3" />

      {/* Дуга внешняя */}
      <path d="M56 8 Q8 8 8 56" stroke={C1} strokeWidth={1.5} fill="none" opacity={0.6} />
      {/* Дуга внутренняя */}
      <path d="M38 8 Q8 8 8 38" stroke={C2} strokeWidth={1} fill="none" opacity={0.45} />
      {/* Дуга малая */}
      <path d="M22 8 Q8 8 8 22" stroke={C3} strokeWidth={0.8} fill="none" opacity={0.4} />

      {/* Точки вдоль горизонтальной линии */}
      {[18, 30, 42, 54].map((x, j) => (
        <circle key={`hd-${j}`} cx={x} cy={8} r={2.2} fill={C2} opacity={0.7} />
      ))}
      {/* Точки вдоль вертикальной линии */}
      {[18, 30, 42, 54].map((y, j) => (
        <circle key={`vd-${j}`} cx={8} cy={y} r={2.2} fill={C2} opacity={0.7} />
      ))}

      {/* Угловой квадрат-ромб */}
      <rect x={4} y={4} width={8} height={8}
        fill={C4} opacity={0.8} rx={1}
        transform="rotate(45,8,8)"
      />

      {/* Центральный цветок */}
      {[0, 60, 120, 180, 240, 300].map((a, j) => {
        const r = (a * Math.PI) / 180;
        const px = 22 + 7 * Math.cos(r);
        const py = 22 + 7 * Math.sin(r);
        return (
          <ellipse
            key={`cf-${j}`}
            cx={px} cy={py}
            rx={4.5} ry={2}
            fill={C4} opacity={0.78}
            transform={`rotate(${a}, ${px}, ${py})`}
          />
        );
      })}
      <circle cx={22} cy={22} r={3.2} fill={C3} opacity={0.9} />
      <circle cx={22} cy={22} r={1.4} fill={C4} opacity={1} />

      {/* Маленький листик в углу */}
      <path d="M8 38 C4 32 10 28 14 34 Z" fill={C1} opacity={0.5} />
      <path d="M38 8 C32 4 28 10 34 14 Z" fill={C1} opacity={0.5} />
    </svg>
  );
}

// ─── Декоративная полоса ─────────────────────────────────────────────────────
function DividerSVG({ flipped = false }: { flipped?: boolean }) {
  return (
    <svg
      width="100%" height="40"
      viewBox="0 0 1200 40"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      style={{ transform: flipped ? 'scaleY(-1)' : undefined }}
    >
      {/* Основные линии */}
      <line x1={0}   y1={20} x2={520} y2={20} stroke={C2} strokeWidth={1.2} opacity={0.7} />
      <line x1={680} y1={20} x2={1200} y2={20} stroke={C2} strokeWidth={1.2} opacity={0.7} />

      {/* Утончение к центру */}
      <line x1={440} y1={20} x2={520} y2={20} stroke={C1} strokeWidth={0.6} opacity={0.5} />
      <line x1={680} y1={20} x2={760} y2={20} stroke={C1} strokeWidth={0.6} opacity={0.5} />

      {/* Точки-ромбы вдоль линий */}
      {[60, 160, 260, 360, 460].map((x) => (
        <polygon key={`ld-${x}`}
          points={`${x},17 ${x+5},20 ${x},23 ${x-5},20`}
          fill={C2} opacity={0.55}
        />
      ))}
      {[740, 840, 940, 1040, 1140].map((x) => (
        <polygon key={`rd-${x}`}
          points={`${x},17 ${x+5},20 ${x},23 ${x-5},20`}
          fill={C2} opacity={0.55}
        />
      ))}

      {/* Центральная группа */}
      {/* Боковые завитки */}
      <path d="M558 20 C558 12 568 8 575 14 C580 18 578 24 572 22" stroke={C1} strokeWidth={1.3} fill="none" opacity={0.7} strokeLinecap="round" />
      <path d="M642 20 C642 12 632 8 625 14 C620 18 622 24 628 22" stroke={C1} strokeWidth={1.3} fill="none" opacity={0.7} strokeLinecap="round" />

      {/* Центральный цветок */}
      {[0, 60, 120, 180, 240, 300].map((a, j) => {
        const r = (a * Math.PI) / 180;
        const px = 600 + 10 * Math.cos(r);
        const py = 20  + 10 * Math.sin(r);
        return (
          <ellipse
            key={j}
            cx={px} cy={py}
            rx={7} ry={3}
            fill={C4} opacity={0.8}
            transform={`rotate(${a}, ${px}, ${py})`}
          />
        );
      })}
      {[0, 60, 120, 180, 240, 300].map((a, j) => {
        const r = (a * Math.PI) / 180;
        const px = 600 + 5 * Math.cos(r);
        const py = 20  + 5 * Math.sin(r);
        return (
          <ellipse
            key={`i-${j}`}
            cx={px} cy={py}
            rx={4} ry={1.8}
            fill={C1} opacity={0.75}
            transform={`rotate(${a + 30}, ${px}, ${py})`}
          />
        );
      })}
      <circle cx={600} cy={20} r={4}   fill={C3} opacity={0.9} />
      <circle cx={600} cy={20} r={1.8} fill={C4} opacity={1} />

      {/* Листики по бокам цветка */}
      <path d="M582 20 C578 15 574 18 578 22 Z" fill={C1} opacity={0.55} />
      <path d="M618 20 C622 15 626 18 622 22 Z" fill={C1} opacity={0.55} />
    </svg>
  );
}

// ─── Хук прокрутки ───────────────────────────────────────────────────────────
function useScrollY() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  return scrollY;
}

// ─── Параллакс-элемент ───────────────────────────────────────────────────────
interface ParallaxItemProps {
  children: React.ReactNode;
  style: React.CSSProperties;
  scrollY: number;
  factor?: number;
  rotateFactor?: number;
  delay?: number;
  animateProps?: {
    y?: number[];
    x?: number[];
    rotate?: number[];
    scale?: number[];
    opacity?: number[];
  };
}

function ParallaxItem({
  children, style, scrollY,
  factor = 0.08, rotateFactor = 0, delay = 0, animateProps,
}: ParallaxItemProps) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ ...style, translateY: -scrollY * factor, rotate: scrollY * rotateFactor }}
      animate={animateProps ?? {
        opacity: [0.65, 0.9, 0.65],
        scale:   [1, 1.04, 1],
        y:       [0, -7, 0, 7, 0],
      }}
      transition={{ duration: 8 + delay, repeat: Infinity, delay, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

// ─── Главный компонент ────────────────────────────────────────────────────────
export function WeddingPatterns() {
  const scrollY = useScrollY();
  const { scrollYProgress } = useScroll();

  const bgRingRotate   = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const bgRingSpring   = useSpring(bgRingRotate, { stiffness: 25, damping: 18 });
  const leftWreathY    = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const rightWreathY   = useTransform(scrollYProgress, [0, 1], [0, -95]);
  const bottomBranchY  = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const bottomRWreathY = useTransform(scrollYProgress, [0, 1], [0, -175]);
  const divider1Y      = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const divider2Y      = useTransform(scrollYProgress, [0, 1], [0, -140]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">

      {/* ══ Большое кольцо (скролл-вращение) ══ */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30"
        style={{ rotate: bgRingSpring }}
      >
        <svg width={740} height={740} viewBox="0 0 740 740" fill="none">
          <circle cx={370} cy={370} r={350} stroke={C2} strokeWidth={1.6} fill="none" opacity={0.55} strokeDasharray="8 5" />
          <circle cx={370} cy={370} r={326} stroke={C1} strokeWidth={1}   fill="none" opacity={0.4} />
          <circle cx={370} cy={370} r={302} stroke={C2} strokeWidth={0.7} fill="none" opacity={0.35} strokeDasharray="4 6" />
          {/* Засечки */}
          {Array.from({ length: 36 }).map((_, i) => {
            const a = (i * 360) / 36;
            const r = (a * Math.PI) / 180;
            const isMain = i % 3 === 0;
            const r1 = isMain ? 340 : 345, r2 = 350;
            return (
              <line key={i}
                x1={370 + r1*Math.cos(r)} y1={370 + r1*Math.sin(r)}
                x2={370 + r2*Math.cos(r)} y2={370 + r2*Math.sin(r)}
                stroke={C1} strokeWidth={isMain ? 1.5 : 0.8} opacity={isMain ? 0.6 : 0.35}
              />
            );
          })}
          {/* Декоративные точки */}
          {Array.from({ length: 24 }).map((_, i) => {
            const a = (i * 360) / 24;
            const r = (a * Math.PI) / 180;
            return <circle key={i} cx={370 + 326*Math.cos(r)} cy={370 + 326*Math.sin(r)} r={3.5} fill={C2} opacity={0.6} />;
          })}
          {/* Звёзды по кругу */}
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * 360) / 8;
            const r = (a * Math.PI) / 180;
            const sx = 370 + 302*Math.cos(r), sy = 370 + 302*Math.sin(r);
            return (
              <g key={`st-${i}`}>
                {[0,45,90,135].map((sa, j) => {
                  const sr = (sa * Math.PI)/180;
                  return (
                    <line key={j}
                      x1={sx + 6*Math.cos(sr)} y1={sy + 6*Math.sin(sr)}
                      x2={sx - 6*Math.cos(sr)} y2={sy - 6*Math.sin(sr)}
                      stroke={C4} strokeWidth={1.2} opacity={0.65}
                    />
                  );
                })}
                <circle cx={sx} cy={sy} r={2.5} fill={C4} opacity={0.7} />
              </g>
            );
          })}
        </svg>
      </motion.div>

      {/* ══ Внутреннее кольцо (обратное вращение) ══ */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20"
        animate={{ rotate: [0, -360] }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
      >
        <svg width={520} height={520} viewBox="0 0 520 520" fill="none">
          <circle cx={260} cy={260} r={240} stroke={C1} strokeWidth={1.2} fill="none" opacity={0.5} strokeDasharray="12 6" />
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i * 360) / 16;
            const r = (a * Math.PI) / 180;
            return (
              <g key={i}>
                <circle cx={260 + 240*Math.cos(r)} cy={260 + 240*Math.sin(r)} r={5} fill={C2} opacity={0.6} />
                <circle cx={260 + 228*Math.cos(r)} cy={260 + 228*Math.sin(r)} r={2} fill={C4} opacity={0.5} />
              </g>
            );
          })}
          <circle cx={260} cy={260} r={220} stroke={C2} strokeWidth={0.6} fill="none" opacity={0.3} strokeDasharray="5 8" />
        </svg>
      </motion.div>

      {/* ══ Угловые венки и ветки ══ */}
      <motion.div
        className="absolute -top-8 -left-8 opacity-70"
        style={{ y: leftWreathY }}
        animate={{ rotate: [0, 2.5, 0, -2.5, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      >
        <WreathSVG size={250} color={C1} />
      </motion.div>

      <motion.div
        className="absolute -top-4 -right-4 opacity-65"
        style={{ y: rightWreathY }}
        animate={{ rotate: [0, -3, 0, 3, 0], scale: [1, 1.02, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      >
        <BranchSVG size={220} color={C1} flip />
      </motion.div>

      <motion.div
        className="absolute -bottom-4 -left-4 opacity-65"
        style={{ y: bottomBranchY }}
        animate={{ rotate: [0, 2.5, 0, -2.5, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      >
        <BranchSVG size={210} color={C2} />
      </motion.div>

      <motion.div
        className="absolute -bottom-12 -right-12 opacity-60"
        style={{ y: bottomRWreathY }}
        animate={{ rotate: [0, -360] }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        <WreathSVG size={240} color={C2} />
      </motion.div>

      {/* ══ Угловые орнаменты ══ */}
      {(
        [
          { pos: { top: 0, left: 0 },    deg: 0   },
          { pos: { top: 0, right: 0 },   deg: 90  },
          { pos: { bottom: 0, left: 0 }, deg: 270 },
          { pos: { bottom: 0, right: 0 },deg: 180 },
        ] as Array<{ pos: React.CSSProperties; deg: number }>
      ).map(({ pos, deg }, i) => (
        <motion.div
          key={`co-${i}`}
          className="absolute opacity-70"
          style={pos}
          animate={{ scale: [1, 1.05, 1, 0.97, 1], opacity: [0.6, 0.75, 0.6] }}
          transition={{ duration: 6 + i*1.2, repeat: Infinity, delay: i*0.8, ease: 'easeInOut' }}
        >
          <CornerOrnamentSVG deg={deg} />
        </motion.div>
      ))}

      {/* ══ Розы — боковые ══ */}
      <ParallaxItem
        style={{ left: '0.5%', top: '33%' }}
        scrollY={scrollY} factor={0.06} rotateFactor={0.018} delay={1}
        animateProps={{ opacity: [0.7, 0.92, 0.7], scale: [1, 1.05, 1], y: [0, -8, 0, 8, 0] }}
      >
        <RoseSVG size={110} color={C1} />
      </ParallaxItem>

      <ParallaxItem
        style={{ right: '0.5%', top: '40%' }}
        scrollY={scrollY} factor={0.09} rotateFactor={-0.02} delay={3}
        animateProps={{ opacity: [0.65, 0.88, 0.65], scale: [1, 1.04, 1], y: [0, -10, 0, 10, 0] }}
      >
        <RoseSVG size={100} color={C2} />
      </ParallaxItem>

      {/* ══ Кольца ══ */}
      <ParallaxItem
        style={{ left: '3%', top: '58%' }}
        scrollY={scrollY} factor={0.12} delay={2}
        animateProps={{ opacity: [0.68, 0.88, 0.68], scale: [1, 1.06, 1], y: [0, -6, 0, 6, 0] }}
      >
        <RingsSVG size={120} color={C1} />
      </ParallaxItem>

      <ParallaxItem
        style={{ right: '2.5%', top: '18%' }}
        scrollY={scrollY} factor={0.07} rotateFactor={0.01} delay={4}
        animateProps={{ opacity: [0.62, 0.85, 0.62], rotate: [0, 5, 0, -5, 0], y: [0, -10, 0, 10, 0] }}
      >
        <RingsSVG size={110} color={C2} />
      </ParallaxItem>

      {/* ══ Голуби ══ */}
      <ParallaxItem
        style={{ left: '43%', top: '5%' }}
        scrollY={scrollY} factor={0.04} delay={1.5}
        animateProps={{ opacity: [0.65, 0.88, 0.65], x: [0, 14, 0, -14, 0], y: [0, -5, 0, 5, 0] }}
      >
        <DoveSVG size={80} color={C1} />
      </ParallaxItem>

      <ParallaxItem
        style={{ right: '10%', top: '12%' }}
        scrollY={scrollY} factor={0.1} delay={5}
        animateProps={{ opacity: [0.6, 0.82, 0.6], x: [0, -10, 0, 10, 0], y: [0, -4, 0, 4, 0] }}
      >
        <DoveSVG size={64} color={C2} />
      </ParallaxItem>

      {/* ══ Сердца ══ */}
      {[
        { left: '6%',  top: '17%', size: 52, delay: 0.5, factor: 0.07, color: C1 },
        { left: '86%', top: '31%', size: 46, delay: 2.5, factor: 0.09, color: C2 },
        { left: '48%', top: '51%', size: 40, delay: 4,   factor: 0.06, color: C1 },
        { left: '16%', top: '76%', size: 56, delay: 1,   factor: 0.11, color: C4 },
        { left: '73%', top: '68%', size: 48, delay: 3,   factor: 0.08, color: C2 },
        { left: '33%', top: '12%', size: 38, delay: 6,   factor: 0.05, color: C1 },
      ].map((h, i) => (
        <ParallaxItem
          key={`h-${i}`}
          style={{ left: h.left, top: h.top }}
          scrollY={scrollY} factor={h.factor} delay={h.delay}
          animateProps={{ opacity: [0.62, 0.84, 0.62], scale: [1, 1.1, 1], y: [0, -8, 0, 8, 0] }}
        >
          <HeartSVG size={h.size} color={h.color} />
        </ParallaxItem>
      ))}

      {/* ══ Розочки по всей странице ══ */}
      {[
        { left: '20%', top: '26%', size: 70, delay: 2,   factor: 0.10, color: C1 },
        { left: '63%', top: '44%', size: 62, delay: 3.5, factor: 0.07, color: C2 },
        { left: '38%', top: '71%', size: 74, delay: 1.5, factor: 0.09, color: C4 },
        { left: '78%', top: '84%', size: 66, delay: 4.5, factor: 0.06, color: C1 },
        { left: '10%', top: '51%', size: 60, delay: 0.8, factor: 0.08, color: C2 },
      ].map((r, i) => (
        <ParallaxItem
          key={`r-${i}`}
          style={{ left: r.left, top: r.top }}
          scrollY={scrollY} factor={r.factor}
          rotateFactor={i % 2 === 0 ? 0.014 : -0.014}
          delay={r.delay}
          animateProps={{ opacity: [0.62, 0.85, 0.62], scale: [1, 1.04, 1], y: [0, -9, 0, 9, 0] }}
        >
          <RoseSVG size={r.size} color={r.color} />
        </ParallaxItem>
      ))}

      {/* ══ Горизонтальные разделители ══ */}
      <motion.div
        className="absolute left-0 right-0 opacity-50"
        style={{ top: '33%', y: divider1Y }}
      >
        <DividerSVG />
      </motion.div>

      <motion.div
        className="absolute left-0 right-0 opacity-50"
        style={{ top: '66%', y: divider2Y }}
      >
        <DividerSVG flipped />
      </motion.div>
    </div>
  );
}