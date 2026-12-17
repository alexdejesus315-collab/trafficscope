import { useEffect, useState } from "react";

export default function TextoAnimado({ texto }: { texto: string }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    // pausa maior quando a frase está completa, depois recomeça
    const t = setTimeout(
      () => setN(n < texto.length ? n + 1 : 0),
      n < texto.length ? 55 : 2500
    );
    return () => clearTimeout(t);
  }, [n, texto]);

  return (
    <p aria-label={texto} className="min-h-[4rem] text-center text-xl md:text-2xl font-semibold text-foreground">
      <span aria-hidden="true">
        {texto.slice(0, n)}
        <span className="animate-pulse">|</span>
      </span>
    </p>
  );
}
