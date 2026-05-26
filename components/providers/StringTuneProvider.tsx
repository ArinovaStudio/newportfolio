// components/providers/string-tune-provider.tsx

"use client";

import { useEffect } from "react";

export default function StringTuneProvider() {
  useEffect(() => {
    let mounted = true;

    async function init() {
      const StringTune = await import("@fiddle-digital/string-tune");

      if (!mounted) return;

      const stringTune =
        StringTune.StringTune.getInstance();

      stringTune.use(StringTune.StringProgress);

      stringTune.start(0);

      // optional global reference
      // @ts-ignore
      window.StringTuneContext = stringTune;
    }

    init();

    return () => {
      mounted = false;
    };
  }, []);

  return null;
}