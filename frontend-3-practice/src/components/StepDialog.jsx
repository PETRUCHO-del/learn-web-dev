import { useEffect, useRef } from 'react';

export default function StepDialog({ title, message, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog ref={dialogRef} className="step-dialog" aria-labelledby="dialog-title"
      onClose={onClose}>
      <h2 className="h2" id="dialog-title">{title}</h2>
      <p className="lead">{message}</p>
      <form method="dialog">
        <button className="btn" type="submit">Закрыть</button>
      </form>
    </dialog>
  );
}
