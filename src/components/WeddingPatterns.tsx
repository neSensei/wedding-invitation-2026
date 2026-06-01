import React from 'react';
import { motion } from 'framer-motion';

export function WeddingPatterns() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Верхний левый угол - венок */}
      <motion.div
        className="absolute -top-10 -left-10 w-64 h-64 opacity-10"
        animate={{
          rotate: [0, 5, 0, -5, 0],
          scale: [1, 1.02, 1, 0.98, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M50 100 C50 70, 70 50, 100 50 C130 50, 150 70, 150 100" stroke="#D4C5B5" strokeWidth="2" fill="none"/>
          <path d="M40 100 C40 65, 65 40, 100 40 C135 40, 160 65, 160 100" stroke="#D4C5B5" strokeWidth="1.5" fill="none"/>
          <path d="M30 100 C30 60, 60 30, 100 30 C140 30, 170 60, 170 100" stroke="#D4C5B5" strokeWidth="1" fill="none"/>
          {/* Листья */}
          {[45, 60, 75, 90, 105, 120, 135, 150].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x = 100 + 40 * Math.cos(rad);
            const y = 100 + 40 * Math.sin(rad);
            return (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx={8}
                ry={4}
                fill="#D4C5B5"
                opacity={0.3 * (i % 2 + 1)}
                transform={`rotate(${angle + 90}, ${x}, ${y})`}
              />
            );
          })}
          {/* Цветы */}
          {[50, 80, 130].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x = 100 + 35 * Math.cos(rad);
            const y = 100 + 35 * Math.sin(rad);
            return (
              <g key={`flower-${i}`}>
                {[0, 60, 120, 180, 240, 300].map((petalAngle, j) => {
                  const petalRad = (petalAngle * Math.PI) / 180;
                  const px = x + 5 * Math.cos(petalRad);
                  const py = y + 5 * Math.sin(petalRad);
                  return (
                    <ellipse
                      key={`petal-${j}`}
                      cx={px}
                      cy={py}
                      rx={4}
                      ry={2}
                      fill="#C4B5A5"
                      opacity={0.4}
                      transform={`rotate(${petalAngle}, ${px}, ${py})`}
                    />
                  );
                })}
                <circle cx={x} cy={y} r={2.5} fill="#B8A898" opacity={0.5} />
              </g>
            );
          })}
        </svg>
      </motion.div>

      {/* Правый верхний угол - растительный орнамент */}
      <motion.div
        className="absolute -top-5 -right-5 w-56 h-56 opacity-10"
        animate={{
          rotate: [0, -3, 0, 3, 0],
          scale: [1, 0.98, 1, 1.02, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Ветви */}
          {[0, 45, 90, 135, 180].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const endX = 100 + 50 * Math.cos(rad);
            const endY = 100 + 50 * Math.sin(rad);
            const midX = 100 + 25 * Math.cos(rad - 0.3);
            const midY = 100 + 25 * Math.sin(rad - 0.3);
            return (
              <path
                key={`branch-${i}`}
                d={`M100 100 Q${midX} ${midY} ${endX} ${endY}`}
                stroke="#D4C5B5"
                strokeWidth={1.5 - i * 0.2}
                fill="none"
              />
            );
          })}
          {/* Украшения на ветвях */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x = 100 + 30 * Math.cos(rad);
            const y = 100 + 30 * Math.sin(rad);
            return (
              <g key={`decor-${i}`}>
                <circle cx={x} cy={y} r={3} fill="#C4B5A5" opacity={0.4} />
                <circle cx={x} cy={y} r={1.5} fill="#B8A898" opacity={0.6} />
              </g>
            );
          })}
        </svg>
      </motion.div>

      {/* Нижний левый угол - свадебные кольца */}
      <motion.div
        className="absolute bottom-10 left-10 w-40 h-40 opacity-8"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.05, 1],
        }}
        transition={{
          rotate: {
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          },
          scale: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
      >
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx={55} cy={55} r={20} stroke="#C4B5A5" strokeWidth={2} fill="none" opacity={0.6}/>
          <circle cx={65} cy={65} r={20} stroke="#C4B5A5" strokeWidth={2} fill="none" opacity={0.6}/>
          {/* Бриллианты */}
          <polygon points="52,48 58,48 55,55" fill="#D4C5B5" opacity={0.4}/>
          <polygon points="62,58 68,58 65,65" fill="#D4C5B5" opacity={0.4}/>
        </svg>
      </motion.div>

      {/* Нижний правый угол - цветы */}
      <motion.div
        className="absolute bottom-16 right-16 w-48 h-48 opacity-10"
        animate={{
          rotate: [0, 4, 0, -4, 0],
          y: [0, -5, 0, 5, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Стебли */}
          <path d="M80 160 Q75 120 80 80 Q85 60 80 40" stroke="#D4C5B5" strokeWidth={1.5} fill="none"/>
          <path d="M60 155 Q55 125 65 95" stroke="#D4C5B5" strokeWidth={1} fill="none"/>
          <path d="M100 150 Q105 120 95 90" stroke="#D4C5B5" strokeWidth={1} fill="none"/>
          
          {/* Цветок 1 */}
          <g transform="translate(80, 35)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              return (
                <ellipse
                  key={`petal1-${i}`}
                  cx={10 * Math.cos(rad)}
                  cy={10 * Math.sin(rad)}
                  rx={6}
                  ry={3}
                  fill="#C4B5A5"
                  opacity={0.3 + i * 0.02}
                  transform={`rotate(${angle}, ${10 * Math.cos(rad)}, ${10 * Math.sin(rad)})`}
                />
              );
            })}
            <circle cx={0} cy={0} r={4} fill="#B8A898" opacity={0.5}/>
          </g>

          {/* Цветок 2 */}
          <g transform="translate(60, 90)">
            {[0, 60, 120, 180, 240, 300].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              return (
                <ellipse
                  key={`petal2-${i}`}
                  cx={8 * Math.cos(rad)}
                  cy={8 * Math.sin(rad)}
                  rx={5}
                  ry={2.5}
                  fill="#D4C5B5"
                  opacity={0.3 + i * 0.03}
                  transform={`rotate(${angle}, ${8 * Math.cos(rad)}, ${8 * Math.sin(rad)})`}
                />
              );
            })}
            <circle cx={0} cy={0} r={3} fill="#C4B5A5" opacity={0.5}/>
          </g>

          {/* Цветок 3 */}
          <g transform="translate(100, 85)">
            {[0, 72, 144, 216, 288].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              return (
                <ellipse
                  key={`petal3-${i}`}
                  cx={7 * Math.cos(rad)}
                  cy={7 * Math.sin(rad)}
                  rx={4.5}
                  ry={2}
                  fill="#D4C5B5"
                  opacity={0.35 + i * 0.025}
                  transform={`rotate(${angle}, ${7 * Math.cos(rad)}, ${7 * Math.sin(rad)})`}
                />
              );
            })}
            <circle cx={0} cy={0} r={2.5} fill="#B8A898" opacity={0.5}/>
          </g>
        </svg>
      </motion.div>

      {/* Центральные элементы - парящие цветы */}
      {[
        { x: '15%', y: '30%', delay: 0 },
        { x: '85%', y: '60%', delay: 2 },
        { x: '20%', y: '70%', delay: 4 },
        { x: '75%', y: '25%', delay: 6 },
      ].map((pos, i) => (
        <motion.div
          key={`floating-${i}`}
          className="absolute w-16 h-16 opacity-6"
          style={{ left: pos.x, top: pos.y }}
          animate={{
            y: [0, -10, 0, 10, 0],
            rotate: [0, 10, 0, -10, 0],
            opacity: [0.04, 0.08, 0.04, 0.06, 0.04],
          }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            delay: pos.delay,
            ease: "easeInOut"
          }}
        >
          <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            {/* Маленький цветок */}
            {[0, 72, 144, 216, 288].map((angle, j) => {
              const rad = (angle * Math.PI) / 180;
              return (
                <ellipse
                  key={`fp-${j}`}
                  cx={15 + 8 * Math.cos(rad)}
                  cy={15 + 8 * Math.sin(rad)}
                  rx={5}
                  ry={2}
                  fill="#D4C5B5"
                  opacity={0.5}
                  transform={`rotate(${angle}, ${15 + 8 * Math.cos(rad)}, ${15 + 8 * Math.sin(rad)})`}
                />
              );
            })}
            <circle cx={15} cy={15} r={3} fill="#C4B5A5" opacity={0.6}/>
          </svg>
        </motion.div>
      ))}

      {/* Вращающиеся декоративные элементы */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-3"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Внешний круг */}
          <circle cx={300} cy={300} r={280} stroke="#D4C5B5" strokeWidth={0.5} fill="none" opacity={0.3}/>
          
          {/* Внутренние круги */}
          <circle cx={300} cy={300} r={260} stroke="#D4C5B5" strokeWidth={0.3} fill="none" strokeDasharray="5,5" opacity={0.2}/>
          <circle cx={300} cy={300} r={240} stroke="#D4C5B5" strokeWidth={0.3} fill="none" strokeDasharray="3,8" opacity={0.2}/>
          
          {/* Звезды */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x = 300 + 270 * Math.cos(rad);
            const y = 300 + 270 * Math.sin(rad);
            return (
              <g key={`star-${i}`}>
                <line x1={x - 3} y1={y} x2={x + 3} y2={y} stroke="#D4C5B5" strokeWidth={0.5} opacity={0.4}/>
                <line x1={x} y1={y - 3} x2={x} y2={y + 3} stroke="#D4C5B5" strokeWidth={0.5} opacity={0.4}/>
              </g>
            );
          })}
        </svg>
      </motion.div>

      {/* Мелкие декоративные точки по углам */}
      {[
        { left: '2%', top: '2%' },
        { right: '2%', top: '2%' },
        { left: '2%', bottom: '2%' },
        { right: '2%', bottom: '2%' },
      ].map((pos, i) => (
        <motion.div
          key={`dots-${i}`}
          className="absolute w-24 h-24 opacity-5"
          style={pos}
          animate={{
            scale: [1, 1.1, 1, 0.9, 1],
            opacity: [0.03, 0.07, 0.03, 0.05, 0.03],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut"
          }}
        >
          <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            {[0, 10, 20, 30, 40, 50, 60, 70].map((x, j) => (
              <circle key={`dot-${j}`} cx={x} cy={40} r={1} fill="#D4C5B5" opacity={0.5}/>
            ))}
            {[0, 10, 20, 30, 40, 50, 60, 70].map((y, j) => (
              <circle key={`dot-${j}`} cx={40} cy={y} r={1} fill="#D4C5B5" opacity={0.5}/>
            ))}
          </svg>
        </motion.div>
      ))}
    </div>
  );
}