import { createPortal } from "react-dom";
import { Card } from "@mantine/core";
import styles from "./Modal.module.css";
import type { ReactNode } from "react";

interface ModalProps {
  children: ReactNode;
  isOpen: boolean;
}

function Modal({ children, isOpen }: ModalProps) {
  const modalElement = document.getElementById("modal");

  if (!isOpen || !modalElement) {
    return null;
  }
  return createPortal(
    <div className={styles.modal}>
      <Card
        className={styles.card}
        shadow="sm"
        padding="md"
        radius="md"
        withBorder
      >
        {children}
      </Card>
    </div>,
    modalElement
  );
}

export default Modal;
