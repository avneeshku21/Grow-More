/**
 * ConfirmationDialog.jsx — Confirm before destructive actions.
 * Props: open, onClose, onConfirm, title, description, confirmLabel, dangerous
 */
import Modal from "./Modal";

export default function ConfirmationDialog({
  open, onClose, onConfirm,
  title = "Are you sure?",
  description = "This action cannot be undone.",
  confirmLabel = "Confirm",
  dangerous = false,
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="sm">
      <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>{description}</p>
      <div className="flex gap-3 justify-end">
        <button onClick={onClose} className="btn-secondary text-sm px-4 py-2">Cancel</button>
        <button
          onClick={() => { onConfirm(); onClose(); }}
          className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white rounded-lg transition-all"
          style={{ background: dangerous ? "#EF4444" : "var(--primary)" }}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
