import type { CSSProperties } from 'react';

import styles from './Snowfall.module.css';

type SnowflakeStyle = CSSProperties & {
  '--drift': string;
};

const snowflakes = Array.from({ length: 36 }, (_, index) => {
  const size = 2 + Math.random() * 3;
  const duration = 12 + Math.random() * 14;

  const style: SnowflakeStyle = {
    left: `${Math.random() * 100}%`,
    width: `${size}px`,
    height: `${size}px`,
    animationDuration: `${duration}s`,
    animationDelay: `-${Math.random() * duration}s`,
    '--drift': `${Math.random() * 80 - 40}px`,
  };

  return { id: index, style };
});

export default function Snowfall() {
  return (
    <div className={styles.container} aria-hidden="true">
      {snowflakes.map((snowflake) => (
        <span
          key={snowflake.id}
          className={styles.snowflake}
          style={snowflake.style}
        />
      ))}
    </div>
  );
}
