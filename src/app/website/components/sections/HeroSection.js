'use client';

import Link from 'next/link';
import { ArrowRight, Download, Truck, Shield, Clock, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import Container from '../layout/Container';

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      
      <Container className="relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 rounded-full px-4 py-2 mb-6 hover-scale">
              <Sparkles className="h-4 w-4 text-blue-400 animate-pulse-glow" />
              <span className="text-sm text-blue-300 font-medium">Multi-category Wholesale Partner</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Your Trusted{' '}
                Wholesale
              {' '} 
              Supplier
            </h1>
            
            <p className="text-lg text-slate-300 mb-8 max-w-xl leading-relaxed animate-fade-in-up stagger-1">
              MUXI Trading supplies high-demand wholesale products across grocery, automotive, pharmaceutical, 
              home, electrical, and utility categories with reliable stock and pan-India delivery support.
            </p>
            
            <div className="flex flex-wrap gap-4 animate-fade-in-up stagger-2">
              <Link href="/website/categories">
                <Button size="lg" className="bg-blue-500 hover:bg-blue-600 border-0 hover-lift">
                  Explore Categories
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
            
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-2 hover-lift animate-fade-in-up stagger-2">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-blue-500/25">
                <Truck className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-semibold text-white mb-1">Fast Delivery</h3>
              <p className="text-sm text-slate-400">Pan-India dispatch support</p>
            </div>
            
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-green-500/30 transition-all duration-300 hover:-translate-y-2 hover-lift animate-fade-in-up stagger-3">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-green-500/25">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-semibold text-white mb-1">Bulk Availability</h3>
              <p className="text-sm text-slate-400">Steady wholesale stock</p>
            </div>
            
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-orange-500/30 transition-all duration-300 hover:-translate-y-2 hover-lift animate-fade-in-up stagger-4">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-orange-500/25">
                <Clock className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-semibold text-white mb-1">Quick Support</h3>
              <p className="text-sm text-slate-400">Prompt B2B assistance</p>
            </div>
            
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-2 hover-lift animate-fade-in-up stagger-5">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-purple-500/25">
                <Sparkles className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-semibold text-white mb-1">Trusted Quality</h3>
              <p className="text-sm text-slate-400">Verified product sourcing</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}