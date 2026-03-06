import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-infographic-bg paper-texture">
      <main className="max-w-lg w-full mx-4 text-center">
        <div className="text-infographic-accent text-2xl mb-4 tracking-[0.5em]">&#10038; &#10038; &#10038;</div>
        <h1 className="font-(family-name:--font-playfair) text-3xl md:text-4xl font-bold text-infographic-ink mb-4">
          Cuộc kháng chiến chống Mỹ, cứu nước
        </h1>
        <div className="vintage-divider mx-auto max-w-xs mb-4" />
        <p className="font-(family-name:--font-source-serif) text-lg text-infographic-ink/70 italic mb-8">
          1954 – 1975
        </p>
        <Link
          href="/infographic"
          className="font-(family-name:--font-playfair) inline-flex items-center gap-2 aged-border bg-infographic-ink text-infographic-paper px-8 py-4 text-lg font-semibold hover:bg-infographic-ink/80 transition-colors"
        >
          Xem Infographic
          <span>&#10132;</span>
        </Link>
        <div className="text-infographic-accent text-2xl mt-8 tracking-[0.5em]">&#10038; &#10038; &#10038;</div>
      </main>
    </div>
  );
}
