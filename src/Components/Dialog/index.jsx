import { useEffect, useRef } from 'react';

export default function Dialog({ className, labelledBy, onDismiss, children }) {
  const dialog = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const container = dialog.current;
    container.showModal();
    return () => {
      if (container.open) container.close();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className={className}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      <div className="dialog-content">{children}</div>
    </dialog>
  );
}
