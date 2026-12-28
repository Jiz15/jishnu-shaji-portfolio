interface RollingTextProps {
  text: string;
  className?: string;
}

/**
 * Vertical slot-machine hover swap inspired by daofor.design.
 */
export function RollingText({ text, className = '' }: RollingTextProps) {
  return (
    <span className={`roll-trigger ${className}`}>
      <span className="roll-inner relative block">
        <span className="block">{text}</span>
        <span aria-hidden="true" className="block absolute left-0 top-full w-full">
          {text}
        </span>
      </span>
    </span>
  );
}
