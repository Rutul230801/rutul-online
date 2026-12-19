import { Reveal } from "./Reveal";

type Props = {
  id?: string;
  index: string;
  label: string;
  title: string;
  aside?: string;
  className?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({ id, index, label, title, aside, className = "", tone = "light" }: Props) {
  return (
    <Reveal className={`flex flex-wrap items-end justify-between gap-5 ${className}`}>
      <div>
        <p className={`eyebrow mb-3 ${tone === "dark" ? "text-night-mute" : ""}`}>
          {index} — {label}
        </p>
        <h2 id={id} className={`h2 max-w-[20ch] ${tone === "dark" ? "text-white" : ""}`}>
          {title}
        </h2>
      </div>
      {aside && <p className="max-w-[42ch] text-mute">{aside}</p>}
    </Reveal>
  );
}
