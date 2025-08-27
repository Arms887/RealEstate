import React from "react";
import styles from "./modal.module.scss";
import { useEffect } from "react";
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, children }: ModalProps) {
useEffect(() => {
  if (isOpen) {
    document.body.style.overflow = "hidden"; // блокируем фон
  } else {
    document.body.style.overflow = "auto";   // возвращаем при закрытии
  }
}, [isOpen]);
  if (!isOpen) return null;
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>
          &times;
        </button>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
