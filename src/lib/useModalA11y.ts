"use client";

import { useEffect, useRef } from "react";

interface ModalA11yOptions {
  /** Where focus should land if the element that opened this dialog is gone. */
  fallbackFocusSelector?: string;
}

let openDialogs = 0;
let originalBodyOverflow: string | null = null;
let nextDialogId = 0;
const dialogStack: number[] = [];

function lockBodyScroll() {
  if (openDialogs === 0) {
    originalBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  openDialogs += 1;

  return () => {
    openDialogs = Math.max(0, openDialogs - 1);
    if (openDialogs === 0) {
      document.body.style.overflow = originalBodyOverflow ?? "";
      originalBodyOverflow = null;
    }
    return openDialogs;
  };
}

/**
 * Locks the page, moves focus into the dialog, keeps Tab inside it, handles
 * Escape and gives focus back to the trigger when the last dialog closes.
 *
 * Scroll locking and focus restoration are shared across dialogs so handing
 * off from the system menu to a channel cannot unlock the page behind a dialog
 * or leave focus on the menu underneath it.
 */
export function useModalA11y(
  onClose: () => void,
  { fallbackFocusSelector }: ModalA11yOptions = {},
) {
  const ref = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const id = (nextDialogId += 1);
    dialogStack.push(id);

    const node = ref.current;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const releaseScrollLock = lockBodyScroll();

    const focusTimer = window.requestAnimationFrame(() => {
      const target =
        node?.querySelector<HTMLElement>("[data-autofocus]") ?? node ?? null;
      target?.focus({ preventScroll: true });
    });

    const onKeyDown = (event: KeyboardEvent) => {
      // Only the newest dialog may trap keys. During a system-menu hand-off the
      // exiting menu is still mounted beneath the channel for a few frames.
      if (dialogStack[dialogStack.length - 1] !== id) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeRef.current();
        return;
      }

      if (event.key !== "Tab" || !node) return;

      const focusables = Array.from(
        node.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusables.length === 0) {
        event.preventDefault();
        node.focus({ preventScroll: true });
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", onKeyDown);

      const stackIndex = dialogStack.indexOf(id);
      if (stackIndex >= 0) dialogStack.splice(stackIndex, 1);

      const remainingDialogs = releaseScrollLock();

      // A dialog that is still mounted (for example, the channel launched from
      // the system menu) now owns focus and the scroll lock.
      if (remainingDialogs > 0) return;

      const fallback = fallbackFocusSelector
        ? document.querySelector<HTMLElement>(fallbackFocusSelector)
        : null;
      const focusTarget =
        previouslyFocused?.isConnected ? previouslyFocused : fallback;

      try {
        focusTarget?.focus({ preventScroll: true });
      } catch {
        /* the trigger may no longer exist after channel navigation */
      }
    };
  }, [fallbackFocusSelector]);

  return ref;
}
