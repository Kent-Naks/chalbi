// "Travel that delivers care." with each word rising into place, then a hand-drawn underline.
export default function HeroWords({ text }: { text: string }) {
  return (
    <h1 aria-label={text} className="text-white text-[clamp(42px,7vw,84px)] leading-[1.02] mt-3.5 mb-4 max-w-[900px]">
      {text.split(" ").map((w, i) => (
        <span key={i} className="w" aria-hidden="true" style={{ ["--i" as string]: i }}><span>{w}</span></span>
      ))}
      <svg className="ul" viewBox="0 0 150 16" fill="none" aria-hidden="true"><path d="M3 11C30 3 60 3 90 7s40 3 57-2" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>
    </h1>
  );
}
