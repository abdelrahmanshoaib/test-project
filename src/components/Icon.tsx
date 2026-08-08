type IconProps = {
  name: string;
  className?: string;
  fill?: boolean;
};

export default function Icon({ name, className = "", fill = false }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-outlined ${fill ? "fill" : ""} ${className}`}
    >
      {name}
    </span>
  );
}
