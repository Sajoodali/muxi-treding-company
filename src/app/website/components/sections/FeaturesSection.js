'use client';

import { Wallet, Boxes, Layers3, Truck, TrendingUp, Award } from 'lucide-react';
import Container from '../layout/Container';

const features = [
  {
    icon: Wallet,
    title: 'Wholesale Pricing',
    description: 'Competitive category-wise rates optimized for margin-focused bulk buyers.',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Boxes,
    title: 'Bulk Availability',
    description: 'Reliable stock movement planning for recurring distributor and retailer demand.',
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600',
  },
  {
    icon: Layers3,
    title: 'Multi-category Supplier',
    description: 'One partner for grocery, auto, pharma, household, electrical, and utility products.',
    color: 'from-cyan-500 to-cyan-700',
    bgColor: 'bg-cyan-50',
    iconColor: 'text-cyan-700',
  },
  {
    icon: Truck,
    title: 'Fast Delivery Support',
    description: 'Agile dispatch and order follow-up designed for time-sensitive wholesale needs.',
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600',
  },
  {
    icon: TrendingUp,
    title: 'Volume Discounts',
    description: 'Tiered pricing structure for large quantity orders and long-term partnerships.',
    color: 'from-purple-500 to-violet-600',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
  },
  {
    icon: Award,
    title: 'Quality Assured',
    description: 'Verified sourcing from trusted manufacturers with quality certifications.',
    color: 'from-rose-500 to-pink-600',
    bgColor: 'bg-rose-50',
    iconColor: 'text-rose-600',
  },
];

export default function FeaturesSection() {
  return (
    <section id="about-us" className="py-24 bg-white relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 animate-fade-in-up">
            Why Choose Us
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto animate-fade-in-up stagger-1">
            Built for high-volume wholesale workflows with dependable service quality
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            
            return (
              <div 
                key={index}
                className={`group relative bg-white rounded-2xl p-8 border border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up stagger-${(index % 6) + 1}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-slate-50/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                
                <div className="relative">
                  <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <Icon className={`h-8 w-8 ${feature.iconColor}`} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}