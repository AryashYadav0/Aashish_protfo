import { useEffect, useRef, useState } from "react";

// An original supplied with the project always takes precedence over a local preview.
const files = import.meta.glob<string>("../assets/aashish-h2.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
});
const publishedPhoto: string | null = Object.values(files)[0] ?? null;

function photoStore(file?: File): Promise<Blob | null> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("aashish-original-portrait", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("photos");
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const transaction = db.transaction("photos", file ? "readwrite" : "readonly");
      const store = transaction.objectStore("photos");
      const request = file ? store.put(file, "hall-h2") : store.get("hall-h2");
      transaction.oncomplete = () => {
        db.close();
        resolve(request.result instanceof Blob ? request.result : null);
      };
      transaction.onabort = () => {
        db.close();
        reject(transaction.error);
      };
    };
  });
}

export function usePortrait() {
  const [src, setSrc] = useState<string | null>(publishedPhoto);
  const currentUrl = useRef<string | null>(null);
  const selection = useRef(0);

  useEffect(() => {
    let mounted = true;
    if (!publishedPhoto) {
      void photoStore().then((file) => {
        if (!file || !mounted || selection.current) return;
        currentUrl.current = URL.createObjectURL(file);
        setSrc(currentUrl.current);
      }).catch(() => { /* Browsing without local storage still works. */ });
    }
    return () => {
      mounted = false;
      if (currentUrl.current) URL.revokeObjectURL(currentUrl.current);
    };
  }, []);

  async function selectOriginal(file: File): Promise<boolean> {
    if (publishedPhoto) throw new Error("The published portrait is already set.");
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      throw new Error("Please choose a JPG, PNG or WebP photograph.");
    }
    if (!file.size || file.size > 32 * 1024 * 1024) {
      throw new Error("Please choose a non-empty photo smaller than 32 MB.");
    }
    const version = ++selection.current;
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.src = url;
    try {
      await image.decode();
    } catch {
      URL.revokeObjectURL(url);
      throw new Error("This file could not be opened as a photograph.");
    }
    if (version !== selection.current) {
      URL.revokeObjectURL(url);
      return false;
    }
    if (currentUrl.current) URL.revokeObjectURL(currentUrl.current);
    currentUrl.current = url;
    setSrc(url);
    try {
      await photoStore(file);
      return true;
    } catch {
      return false;
    }
  }

  return { src, published: Boolean(publishedPhoto), selectOriginal };
}

export type PortraitState = ReturnType<typeof usePortrait>;