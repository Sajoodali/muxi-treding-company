import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Card from './Card';

export default function CategoryCard({ category, href, compact = false }) {
  const isFallbackLogo = !category?.image;
  const imageSrc = category?.image || '/Muxi Trading Logo.png';

  return (
    <Link href={href} className="group block h-full">
      <Card className="h-full border border-slate-100 hover:border-blue-200 transition-all duration-300 hover:-translate-y-1">
        <div className={compact ? 'h-36 overflow-hidden' : 'h-44 overflow-hidden'}>
          <img
            src={imageSrc}
            alt={category.name}
            className={`w-full h-full transition-transform duration-500 ${
              isFallbackLogo
                ? 'object-contain p-6 bg-white group-hover:scale-105'
                : 'object-cover group-hover:scale-105'
            }`}
          />
        </div>
        <div className="p-5">
          <h3 className="font-semibold text-lg text-slate-900 mb-2">{category.name}</h3>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">{category.description}</p>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 group-hover:text-blue-700">
            View Details
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </Card>
    </Link>
  );
}
