import { useId } from 'react';

export function ParameterSlider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
}) {
  const inputId = useId();

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <label
          htmlFor={inputId}
          className="font-medium text-zinc-700 dark:text-zinc-300"
        >
          {label}
        </label>
        <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
          {value}
          {unit}
        </span>
      </div>

      <input
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200 accent-emerald-600 focus:outline-2 focus:outline-offset-2 focus:outline-emerald-500 dark:bg-zinc-700"
      />
    </div>
  );
}