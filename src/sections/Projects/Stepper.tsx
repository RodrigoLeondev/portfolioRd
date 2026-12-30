interface StepperProps {
  label: string;
  steps: readonly string[];
}

export function Stepper({ label, steps }: StepperProps) {
  return (
    <ol aria-label={label} className="grid grid-cols-2 gap-y-5 sm:grid-cols-4">
      {steps.map((step, index) => (
        <li
          key={step}
          className="relative pt-5 pr-3 before:absolute before:top-1 before:right-0 before:left-3 before:h-px before:bg-border"
        >
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 size-2.5 rounded-full border border-accent bg-surface"
          />
          <span aria-hidden="true" className="block font-mono text-xs text-accent">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="mt-1 block text-sm">{step}</span>
        </li>
      ))}
    </ol>
  );
}
