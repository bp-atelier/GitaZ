import { useEffect } from 'react';
import { motion, useDragControls } from 'framer-motion';

export function Sheet({ labelledBy, onClose, className = '', panelBackdrop = null, children }) {
  const dragControls = useDragControls();

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  function handleDragEnd(_event, info) {
    if (info.offset.y > 90 || info.velocity.y > 420) {
      onClose();
    }
  }

  return (
    <motion.div
      className="sheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className={`sheet-panel ${className}`.trim()}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: '100%', opacity: 0.9 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0.85 }}
        transition={{ type: 'spring', damping: 32, stiffness: 320, mass: 0.85 }}
        drag="y"
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.04, bottom: 0.45 }}
        onDragEnd={handleDragEnd}
      >
        {panelBackdrop}
        <div
          className="sheet-handle-zone"
          aria-hidden="true"
          onPointerDown={(e) => dragControls.start(e)}
        >
          <div className="sheet-handle" />
        </div>
        <div className="sheet-scroll">{children}</div>
      </motion.div>
    </motion.div>
  );
}
