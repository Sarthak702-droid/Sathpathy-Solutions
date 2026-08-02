import React, { useState } from 'react';
import { Code2 } from 'lucide-react';
import { PROJECTS } from '../content/siteContent';
import ProductFeatureCard from '../components/animata/hero/product-features';

interface ProjectsPageProps {
  onOpenLetsTalk: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onOpenLetsTalk }) => {
  const [filter, setFilter] = useState<'All' | 'Shipped' | 'In Progress'>('All');

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'All') return true;
    return p.status === filter;
  });

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8C364]/10 border border-[#E8C364]/30 text-[#E8C364] text-xs font-semibold">
          <Code2 className="w-3.5 h-3.5" />
          <span>Product Portfolio</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black font-heading text-white">
          Shipped Systems & <span className="text-gold-gradient">Active Work</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-300">
          Explore production-grade cloud automations, executive dashboards, and enterprise tools engineered for Indian MSMEs.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-[#2A2F3D] pb-4">
        {(['All', 'Shipped', 'In Progress'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-heading transition-all ${
              filter === f
                ? 'bg-[#E8C364] text-black shadow-md'
                : 'bg-[#14161F] text-slate-400 border border-[#2A2F3D] hover:text-white'
            }`}
          >
            {f} Work ({PROJECTS.filter((p) => f === 'All' || p.status === f).length})
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((proj) => (
          <ProductFeatureCard
            key={proj.slug}
            project={proj}
            onOpenLetsTalk={onOpenLetsTalk}
          />
        ))}
      </div>

    </div>
  );
};
