import { Link } from 'react-router-dom';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb?: string;
}

export function PageHeader({ eyebrow, title, description, breadcrumb }: PageHeaderProps) {
  return (
    <section className="border-b border-[#E4DFD5] bg-[#EFECE5]/65">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#78716C] mb-4">
          <Link to="/" className="hover:text-[#162C4E] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#846338]">{breadcrumb || eyebrow}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-[#171614] tracking-tight max-w-3xl leading-[1.08]">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#57534E] max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
