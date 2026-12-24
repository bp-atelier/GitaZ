import { motion } from 'framer-motion';

export function ProgressBar({ total, current, showCounter = true }) {
  const safeTotal = Math.max(total, 1);
  const useContinuous = safeTotal > 12;

  if (useContinuous) {
    const ratio = (current + 1) / safeTotal;
    return (
      <div
        className={`progress-row progress-continuous ${showCounter ? '' : 'no-counter'}`}
        role="progressbar"
        aria-valuenow={current + 1}
        aria-valuemin={1}
        aria-valuemax={safeTotal}
      >
        <div className="progress-segment active">
          <motion.div
            className="progress-fill"
            initial={false}
            animate={{ scaleX: ratio }}
            transition={{ type: 'spring', stiffness: 260, damping: 28, mass: 0.7 }}
          />
        </div>
        {showCounter && (
          <span className="progress-counter">
            {current + 1} / {safeTotal}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className="progress-row"
      role="progressbar"
      aria-valuenow={current + 1}
      aria-valuemin={1}
      aria-valuemax={safeTotal}
    >
      {Array.from({ length: safeTotal }).map((_, idx) => {
        const isFilled = idx <= current;
        const isActive = idx === current;
        const status = idx < current ? 'completed' : isActive ? 'active' : '';
        return (
          <div key={idx} className={`progress-segment ${status}`}>
            <motion.div
              className="progress-fill"
              initial={false}
              animate={{ scaleX: isFilled ? 1 : 0 }}
              transition={
                isActive
                  ? { type: 'spring', stiffness: 260, damping: 28, mass: 0.7 }
                  : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
              }
            />
          </div>
        );
      })}
    </div>
  );
}
