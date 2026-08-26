type Props = {
  icon: string;
  label: string;
  value: number;

  tone:
    | "blue"
    | "green"
    | "red";
};

export default function StatCard({
  icon,
  label,
  value,
  tone,
}: Props) {
  const toneClass =
    tone === "green"
      ? "stat-icon stat-icon-green"
      : tone === "red"
      ? "stat-icon stat-icon-red"
      : "stat-icon stat-icon-blue";

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-[#181818] p-5 transition duration-200 hover:-translate-y-1 hover:border-white/12 hover:shadow-xl">

      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-2xl ${toneClass}`}
      >
        {icon}
      </div>

      <div>

        <p className="text-sm text-zinc-400">
          {label}
        </p>

        <p className="mt-1 text-3xl font-semibold">
          {value}
        </p>

      </div>

    </div>
  );
}