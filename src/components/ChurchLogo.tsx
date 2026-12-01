interface ChurchLogoProps {
  className?: string;
}

export function ChurchLogo({ className = 'w-7 h-7' }: ChurchLogoProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5.5 31.5V17.5C5.5 10.3203 11.0964 4.5 18 4.5C24.9036 4.5 30.5 10.3203 30.5 17.5V31.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M9.5 31.5V18C9.5 13.0294 13.3056 9 18 9C22.6944 9 26.5 13.0294 26.5 18V31.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      <path d="M3.5 31.5H32.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M18 12.5V26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M13.75 17.25H22.25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
