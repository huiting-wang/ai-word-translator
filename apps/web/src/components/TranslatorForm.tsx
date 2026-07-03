"use client";

import { useState } from "react";

export function TranslatorForm() {
  const [word, setWord] = useState("");

  return (
    <form className="flex gap-2" onSubmit={(event) => event.preventDefault()}>
      <input
        aria-label="English word"
        className="rounded border px-3 py-2"
        onChange={(event) => setWord(event.target.value)}
        placeholder="Enter an English word"
        value={word}
      />
      <button className="rounded bg-black px-4 py-2 text-white" type="submit">
        Translate
      </button>
    </form>
  );
}
