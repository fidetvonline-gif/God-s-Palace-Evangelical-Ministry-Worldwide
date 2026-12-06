import { Link } from 'react-router-dom';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb?: string;
}

export function PageHeader({ eyebrow, title, description, breadcrumb }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#252B3B] bg-[#10141D] text-[#FAF7F0]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(223,194,132,0.13),transparent_56%),radial-gradient(ellipse_at_bottom_left,rgba(22,42,76,0.42),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#DFC284]/45 to-transparent"
      />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-18 lg:py-20">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#A8A29E] mb-4">
          <Link to="/" className="hover:text-[#FAF7F0] transition-colors">
            Home
          </Link>
          <span aria-hidden="true" className="text-[#57534E]">
            /
          </span>
          <span className="text-[#DFC284]">{breadcrumb || eyebrow}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#FAF7F0] tracking-[0.005em] max-w-3xl leading-[1.06]">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#DED8CC] tracking-[0.01em] max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
