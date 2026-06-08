import "./Modal.css";
import Button from "../Button/Button";

export default function Modal({ isOpen, title, children, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <section className="modal">
        <header className="modal-header">
          <h2>{title}</h2>
          <Button variant="secondary" size="small" onClick={onClose}>
            Close
          </Button>
        </header>

        <div className="modal-body">{children}</div>
      </section>
    </div>
  );
}