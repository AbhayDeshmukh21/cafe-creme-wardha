export function CircularText({ text }: { text: string }) {
  const letters = Array.from(text);

  return (
    <div aria-hidden="true" className="relative size-[70px] lg:size-[90px]">
      {letters.map((letter, index) => (
        <span
          key={index}
          className="absolute inset-0 text-center font-mono text-[8px] font-medium leading-none"
          style={{ transform: `rotate(${360 * index / letters.length}deg)` }}
        >
          {letter}
        </span>
      ))}
    </div>
  );
}
