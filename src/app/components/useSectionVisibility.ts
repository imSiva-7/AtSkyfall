"use client";

import { useEffect, type RefObject } from "react";

export function observeVisibility<T extends HTMLElement>(
  elements: Iterable<T>,
  onChange?: (visible: boolean, element: T) => void,
) {
  const targets = [...elements];
  const update = (element: T, inView: boolean) => {
    const visible = inView && !document.hidden;
    if (element.dataset.visible === String(visible)) return;
    element.dataset.visible = String(visible);
    onChange?.(visible, element);
  };
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      update(entry.target as T, entry.isIntersecting);
    }
  });
  const updateDocumentVisibility = () => {
    if (document.hidden) {
      for (const element of targets) update(element, false);
    } else {
      // Recheck positions in case layout or scroll changed in the background.
      observer.disconnect();
      for (const element of targets) observer.observe(element);
    }
  };

  for (const element of targets) {
    update(element, false);
    observer.observe(element);
  }
  document.addEventListener("visibilitychange", updateDocumentVisibility);

  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", updateDocumentVisibility);
    for (const element of targets) delete element.dataset.visible;
  };
}

export default function useSectionVisibility(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    return observeVisibility([section]);
  }, [ref]);
}
