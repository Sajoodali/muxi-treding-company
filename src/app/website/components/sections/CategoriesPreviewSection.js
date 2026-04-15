'use client';

import Link from 'next/link';
import { ArrowRight, Package, Car, Pill, Home, Lightbulb, Wrench } from 'lucide-react';
import Container from '../layout/Container';
import Button from '../ui/Button';

const iconMap = {
  'grocery-beverages': Package,
  'automotive-products': Car,
  'pharmaceutical-products': Pill,
  'home-kitchen': Home,
  'electrical-hardware': Lightbulb,
  'cleaning-utility-items': Wrench,
};

export default function CategoriesPreviewSection({ categories = [] }) {
  const visibleCategories = categories.length > 0 ? categories : [];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent" />
      
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 animate-fade-in-up">
            Explore Our Categories
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto animate-fade-in-up stagger-1">
            Category-focused wholesale sourcing for distributors, retailers, and institutional buyers
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, index) => {
            const Icon = iconMap[category.slug] || Package;
            
            return (
              <Link 
                key={category.slug} 
                href={`/website/categories/${category.slug}`}
                className={`group relative bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-2 animate-fade-in-up stagger-${(index % 6) + 1}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                
                <div className="relative flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-slate-500 line-clamp-2">
                      {category.description}
                    </p>
                    
                    <div className="flex items-center mt-3 text-blue-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>View Products</span>
                      <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link href="/website/categories">
            <Button variant="outline" size="lg" className="border-slate-300 hover:border-blue-500 hover:bg-blue-50 hover-lift animate-fade-in-up stagger-7">
              Browse All Categories
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}