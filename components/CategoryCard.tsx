'use client';

import { Category } from '@/lib/types';

interface CategoryCardProps {
  category: Category;
  isActive: boolean;
  onClick: () => void;
}

export default function CategoryCard({
  category,
  isActive,
  onClick,
}: CategoryCardProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-3 p-4 rounded-2xl transition-all duration-200 flex-shrink-0 ${
        isActive
          ? 'bg-primary text-primary-foreground shadow-lg scale-105'
          : 'bg-card hover:bg-secondary text-foreground border border-border hover:border-primary'
      }`}
    >
      <span className="text-4xl">{category.icon}</span>
      <span className="text-sm font-semibold text-center whitespace-nowrap">
        {category.name}
      </span>
    </button>
  );
}
