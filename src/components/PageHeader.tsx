import { Link } from 'react-router-dom';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb?: string;
}

export function PageHeader({ eyebrow, title, description, breadcrumb }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#1D2D44] bg-[#0B1524] text-[#F8F6F1]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(216,190,148,0.12),transparent_55%)]"
      />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#A8A29E] mb-4">
          <Link to="/" className="hover:text-[#F8F6F1] transition-colors">
            Home
          </Link>
          <span aria-hidden="true" className="text-[#57534E]">
            /
          </span>
          <span className="text-[#D8BE94]">{breadcrumb || eyebrow}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold text-[#F8F6F1] tracking-tight max-w-3xl leading-[1.06]">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#D6D3CD] max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
