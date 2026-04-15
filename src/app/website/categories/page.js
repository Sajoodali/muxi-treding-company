"use client";

import { useEffect, useMemo, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import WebsiteLayout from '../components/layout/WebsiteLayout';
import Container from '../components/layout/Container';
import SectionTitle from '../components/ui/SectionTitle';
import CategoryCard from '../components/ui/CategoryCard';
import Loader from '@/components/common/Loader';

function CategoriesContent() {
  const searchParams = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = searchParams.get('search') || '';
    const timer = setTimeout(() => {
      setSearch(q);
    }, 0);

    return () => clearTimeout(timer);
  }, [searchParams]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/categories', { cache: 'no-store' });
        const result = await response.json();
        if (response.ok && result.success) {
          setCategories(result.data);
        }
      } catch (error) {
        console.error('Website categories fetch error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const filteredCategories = useMemo(() => {
    return categories.filter((category) =>
      category.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [categories, search]);

  if (loading) {
    return (
      <WebsiteLayout>
        <section className="pt-32 pb-20 min-h-screen">
          <Container>
            <Loader />
          </Container>
        </section>
      </WebsiteLayout>
    );
  }

  return (
    <WebsiteLayout>
      <section className="pt-32 pb-20 bg-slate-50 min-h-screen">
        <Container>
          <SectionTitle
            title="Product Categories"
            subtitle="Find category-wise products and move to detailed listings with pack and code information"
          />

          <div className="mb-6">
            <input
              type="text"
              placeholder="Search categories"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((category) => (
              <CategoryCard
                key={category.slug}
                category={category}
                href={`/website/categories/${category.slug}`}
              />
            ))}
          </div>

          {filteredCategories.length === 0 && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-500">
              No categories found.
            </div>
          )}
        </Container>
      </section>
    </WebsiteLayout>
  );
}

export default function CategoriesPage() {
  return (
    <Suspense fallback={<Loader />}>
      <CategoriesContent />
    </Suspense>
  );
}
