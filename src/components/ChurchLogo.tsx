import gpemwwLogo from '../assets/images/gpemww_logo.png';

interface ChurchLogoProps {
  className?: string;
  framed?: boolean;
  alt?: string;
}

export function ChurchLogo({
  className = 'w-9 h-9',
  framed = false,
  alt = "God's Palace Evangelical Ministry Worldwide (GPEMWW) official emblem",
}: ChurchLogoProps) {
  if (framed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg bg-[#FAF7F0] p-1.5 ring-1 ring-[#DFC284]/45 shadow-sm shrink-0 ${className}`}
      >
        <img
          src={gpemwwLogo}
          alt={alt}
          className="w-full h-full object-contain"
          loading="eager"
          decoding="async"
        />
      </span>
    );
  }

  return (
    <img
      src={gpemwwLogo}
      alt={alt}
      className={`object-contain shrink-0 ${className}`}
      loading="eager"
      decoding="async"
    />
  );
}
