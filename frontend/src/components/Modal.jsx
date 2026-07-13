import { X } from "lucide-react";

const Modal = ({ children, onClose, title, subtitle, size = "md" }) => (
  <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
    <section
      className={`app-modal modal-${size}`}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(event) => event.stopPropagation()}
    >
      {(title || onClose) && (
        <header className="modal-header">
          <div>
            {title && <h2>{title}</h2>}
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close dialog">
            <X size={20} />
          </button>
        </header>
      )}
      {children}
    </section>
  </div>
);

export default Modal;
