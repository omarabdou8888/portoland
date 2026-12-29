import type { CSSProperties } from "react";
import styles from "./Confetti.module.css";

const COLORS = ["#009c3b", "#ffdf00", "#1f4fc4", "#ffffff", "#087a3a", "#ffdf00"];

export function Confetti() {
  return (
    <div className={styles.layer} aria-hidden="true">
      {Array.from({ length: 32 }, (_, index) => {
        const style = {
          "--x": `${(index * 37) % 100}%`,
          "--delay": `${(index % 9) * 0.16}s`,
          "--duration": `${2.6 + (index % 5) * 0.35}s`,
          "--drift": `${((index % 7) - 3) * 26}px`,
          "--rot": `${(index * 53) % 360}deg`,
          "--color": COLORS[index % COLORS.length],
          "--shape": index % 4 === 0 ? "50%" : "2px",
        } as CSSProperties;
        return <span key={index} className={styles.piece} style={style} />;
      })}
    </div>
  );
}
