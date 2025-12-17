'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Filter, Search, Grid, List } from 'lucide-react'

interface ProductFiltersProps {
  categories: string[]
  selectedCategory: string
  onCategoryChange: (category: string) => void
  sortBy: string
  onSortChange: (sort: string) => void
  searchTerm: string
  onSearchChange: (search: string) => void
  viewMode: 'grid' | 'list'
  onViewModeChange: (mode: 'grid' | 'list') => void
}

export default function ProductFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  searchTerm,
  onSearchChange,
  viewMode,
  onViewModeChange
}: ProductFiltersProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const sortOptions = [
    { value: 'name', label: 'الاسم' },
    { value: 'price-low', label: 'السعر: من الأقل للأعلى' },
    { value: 'price-high', label: 'السعر: من الأعلى للأقل' },
    { value: 'rating', label: 'التقييم' },
    { value: 'popular', label: 'الأكثر شعبية' },
    { value: 'newest', label: 'الأحدث' }
  ]

  return (
    <div className="glass-card p-6 mb-8">
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-cyber-pink" size={18} />
          <input
            type="text"
            placeholder="البحث في المنتجات..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pr-12 pl-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-pink/40 transition-colors arabic-text"
          />
        </div>

        {/* Filter Toggle (Mobile) */}
        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="lg:hidden flex items-center gap-2 bg-cyber-pink/10 text-cyber-pink px-4 py-2 rounded-xl border border-cyber-pink/30 hover:bg-cyber-pink/20 transition-colors arabic-text"
        >
          <Filter size={18} />
          المرشحات
        </button>

        {/* Desktop Filters */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-cyber-pink/40 transition-colors arabic-text appearance-none cursor-pointer"
          >
            <option value="" className="bg-ocean-deep">جميع الفئات</option>
            {categories.map((category) => (
              <option key={category} value={category} className="bg-ocean-deep">
                {category}
              </option>
            ))}
          </select>

          {/* Sort Options */}
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-social-warm/40 transition-colors arabic-text appearance-none cursor-pointer"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value} className="bg-ocean-deep">
                {option.label}
              </option>
            ))}
          </select>

          {/* View Mode Toggle */}
          <div className="flex bg-white/5 rounded-xl p-1 border border-white/10">
            <button
              onClick={() => onViewModeChange('grid')}
              className={`p-2 rounded-lg transition-all duration-300 ${
                viewMode === 'grid'
                  ? 'bg-cyber-pink/20 text-cyber-pink'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Grid size={18} />
            </button>
            <button
              onClick={() => onViewModeChange('list')}
              className={`p-2 rounded-lg transition-all duration-300 ${
                viewMode === 'list'
                  ? 'bg-cyber-pink/20 text-cyber-pink'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Filters */}
      {isFilterOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="lg:hidden mt-4 pt-4 border-t border-white/5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-cyber-pink/40 arabic-text"
            >
              <option value="" className="bg-ocean-deep">جميع الفئات</option>
              {categories.map((category) => (
                <option key={category} value={category} className="bg-ocean-deep">
                  {category}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-social-warm/40 arabic-text"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value} className="bg-ocean-deep">
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-center mt-4">
            <div className="flex bg-white/5 rounded-xl p-1 border border-white/10">
              <button
                onClick={() => onViewModeChange('grid')}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  viewMode === 'grid'
                    ? 'bg-cyber-pink/20 text-cyber-pink'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => onViewModeChange('list')}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  viewMode === 'list'
                    ? 'bg-cyber-pink/20 text-cyber-pink'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
