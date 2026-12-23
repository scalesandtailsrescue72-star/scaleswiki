interface SpeciesStatProps {
  label: string;
  value: string;
  description?: string;
  accent?: "green" | "blue" | "orange" | "purple";
}

const accentStyles = {
  green: "text-green-400",
  blue: "text-blue-400",
  orange: "text-orange-400",
  purple: "text-purple-400",
};

export function SpeciesStat({
  label,
  value,
  description,
  accent = "green",
}: SpeciesStatProps) {
  return (
    <div className="min-w-0 rounded-2xl border border-white/10 bg-[#101B15] p-4 transition sm:rounded-3xl sm:p-8 hover:border-green-500/40 hover:bg-[#14201a]">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-400">
        {label}
      </p>

      <h3
        className={`mt-2 text-2xl font-bold [overflow-wrap:anywhere] sm:mt-4 sm:text-4xl ${accentStyles[accent]}`}
      >
        {value}
      </h3>

      {description && (
        <p className="mt-3 leading-7 sm:mt-6 text-gray-300">
          {description}
        </p>
      )}
    </div>
  );
}