import React from 'react';
import {
  ShoppingCart,
  Apple,
  Croissant,
  Coffee,
  BookOpen,
  Wrench,
  Home,
  Laptop,
  Sparkles,
  Shirt,
  PlusCircle,
  Grid,
  Check
} from 'lucide-react';
import { Category } from '../types';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string | null;
  onSelectCategory: (categoryName: string | null) => void;
}

const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'ShoppingCart': return <ShoppingCart size={18} />;
    case 'Apple': return <Apple size={18} />;
    case 'Croissant': return <Croissant size={18} />;
    case 'Coffee': return <Coffee size={18} />;
    case 'BookOpen': return <BookOpen size={18} />;
    case 'Wrench': return <Wrench size={18} />;
    case 'Home': return <Home size={18} />;
    case 'Laptop': return <Laptop size={18} />;
    case 'Sparkles': return <Sparkles size={18} />;
    case 'Shirt': return <Shirt size={18} />;
    case 'PlusCircle': return <PlusCircle size={18} />;
    default: return <Grid size={18} />;
  }
};

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onSelectCategory
}) => {
  return (
    <div className="w-full">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {/* All / Reset Filter */}
        <button
          onClick={() => onSelectCategory(null)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition shrink-0 border ${
            selectedCategory === null
              ? 'bg-nearnest-primary text-white border-nearnest-primary shadow-sm'
              : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
          }`}
        >
          <Grid size={16} />
          <span>All Categories</span>
        </button>

        {/* Categories from mock / firestore */}
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.name;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(isSelected ? null : cat.name)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition shrink-0 border ${
                isSelected
                  ? 'bg-nearnest-primary text-white border-nearnest-primary shadow-sm'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-nearnest-primary/40 hover:bg-emerald-50/30'
              }`}
            >
              <span className={isSelected ? 'text-white' : 'text-nearnest-primary'}>
                {getCategoryIcon(cat.icon)}
              </span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
