import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: string;
  aside?: string;
  className?: string;
};

export function SectionHeading({ index, label, title, aside, className = "" }: Props) {
  return (
    <Reveal className={`flex flex-wrap items-end justify-between gap-5 ${className}`}>
      <div>
        <p className="eyebrow mb-4">
          {index} — {label}
        </p>
        <h2 className="h2 max-w-[18ch]">{title}</h2>
      </div>
      {aside && <p className="max-w-[44ch] text-mute">{aside}</p>}
    </Reveal>
  );
}
