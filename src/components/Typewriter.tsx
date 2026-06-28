import { useEffect, useState } from "react";

export function Typewriter({ words, speed = 80, pause = 1400 }: { words: string[]; speed?: number; pause?: number }) {
  const [i, setI] = useState(0);
  const [t, setT] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const w = words[i % words.length];
    if (!del && t === w) {
      const id = setTimeout(() => setDel(true), pause);
      return () => clearTimeout(id);
    }
    if (del && t === "") {
      setDel(false);
      setI((p) => p + 1);
      return;
    }
    const id = setTimeout(
      () => setT(del ? w.slice(0, t.length - 1) : w.slice(0, t.length + 1)),
      del ? speed / 2 : speed,
    );
    return () => clearTimeout(id);
  }, [t, del, i, words, speed, pause]);

  return (
    <span className="font-mono text-bronze">
      {t}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-bronze align-middle" />
    </span>
  );
}
