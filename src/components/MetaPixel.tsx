"use client";
import { useEffect } from "react";

declare global {
  interface Window {
    fbq: any;
    fbqInitialized?: boolean;
  }
}

const MetaPixel = () => {
  useEffect(() => {
    if (window.fbqInitialized) return;

    // Load Facebook Pixel script
    (function (f: Window, b: Document, e: string, v: string) {
      let n: any;
      let t: HTMLScriptElement;
      let s: Element | null;

      if ((f as any).fbq) return;

      n = (f as any).fbq = function () {
        if (n.callMethod) {
          n.callMethod.apply(n, arguments);
        } else {
          n.queue.push(arguments);
        }
      };

      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];

      t = b.createElement(e) as HTMLScriptElement;
      t.async = true;
      t.src = v;

      s = b.getElementsByTagName(e)[0];
      s?.parentNode?.insertBefore(t, s);
    })(
      window,
      document,
      "script",
      "https://connect.facebook.net/en_US/fbevents.js"
    );

    // Initialize Facebook Pixel
    window.fbq("init", "1388195005723381");
    window.fbq("track", "PageView");

    // Set initialized flag
    window.fbqInitialized = true;
  }, []);

  return null;
};

export default MetaPixel;
