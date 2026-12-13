import { Check, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { EquipmentCategory, EquipmentItem } from '../types/labkit';

interface EquipmentCatalogProps {
  equipment: EquipmentItem[];
  onBorrowItem: (itemId: string) => void;
}

const CATEGORIES: ('All' | EquipmentCategory)[] = [
  'All',
  'Microcontrollers',
  'Sensors',
  'Test & Measurement',
  'Actuators & Power',
  'Tools & Prototyping',
];

export function EquipmentCatalog({
  equipment,
  onBorrowItem,
}: EquipmentCatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | EquipmentCategory>('All');
  const [availableOnly, setAvailableOnly] = useState(false);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return equipment.filter((item) => {
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q);
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesAvailability = !availableOnly || item.availableUnits > 0;
      return matchesSearch && matchesCategory && matchesAvailability;
    });
  }, [equipment, searchQuery, selectedCategory, availableOnly]);

  return (
    <section
      id="equipment-catalog"
      className="border-b border-[#3A3A38]/20 dark:border-[#E8EAE6]/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#3A3A38]/20 dark:border-[#E8EAE6]/15">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/75 dark:text-[#9EFFBF]/80">
              01 · Equipment Catalog
            </div>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A3C2B] dark:text-[#F7F7F5]">
              Available Lab Instruments
            </h2>
          </div>

          <div className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#3A3A38]/80 dark:text-[#E8EAE6]/70 tabular-nums">
            Showing {filteredItems.length} of {equipment.length} items
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#3A3A38]/60 dark:text-[#E8EAE6]/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search equipment by name..."
              aria-label="Search equipment by name"
              className="w-full h-10 pl-9 pr-9 bg-white dark:bg-[#0E1310] border border-[#3A3A38]/30 dark:border-[#E8EAE6]/20 rounded-[2px] text-sm text-[#1A3C2B] dark:text-[#F7F7F5] placeholder:text-[#3A3A38]/45 dark:placeholder:text-[#E8EAE6]/40 focus:outline-none focus:border-[#1A3C2B] dark:focus:border-[#9EFFBF]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#3A3A38]/60 hover:text-[#1A3C2B] dark:text-[#E8EAE6]/60 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Available Only Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={availableOnly}
              onClick={() => setAvailableOnly((prev) => !prev)}
              className={`h-10 px-4 border font-mono-tech text-[11px] uppercase tracking-[0.08em] rounded-[2px] inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                availableOnly
                  ? 'bg-[#1A3C2B] border-[#1A3C2B] text-[#F7F7F5] dark:bg-[#9EFFBF] dark:border-[#9EFFBF] dark:text-[#1A3C2B]'
                  : 'bg-white dark:bg-[#0E1310] border-[#3A3A38]/30 dark:border-[#E8EAE6]/20 text-[#1A3C2B] dark:text-[#E8EAE6] hover:border-[#1A3C2B]'
              }`}
            >
              <span
                className={`w-3.5 h-3.5 border flex items-center justify-center ${
                  availableOnly
                    ? 'border-[#F7F7F5] dark:border-[#1A3C2B] bg-transparent'
                    : 'border-[#3A3A38]/40 dark:border-[#E8EAE6]/40'
                }`}
              >
                {availableOnly && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
              </span>
              <span>Available Only</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="pb-6 flex flex-wrap gap-1.5">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`h-8 px-3 border font-mono-tech text-[10px] uppercase tracking-[0.08em] rounded-[2px] cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1A3C2B] border-[#1A3C2B] text-[#F7F7F5] dark:bg-[#9EFFBF] dark:border-[#9EFFBF] dark:text-[#1A3C2B] font-semibold'
                    : 'bg-[#F7F7F5] dark:bg-[#131A16] border-[#3A3A38]/25 dark:border-[#E8EAE6]/20 text-[#3A3A38] dark:text-[#E8EAE6]/80 hover:border-[#1A3C2B] dark:hover:border-[#9EFFBF]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Equipment Bento Grid */}
        {filteredItems.length === 0 ? (
          <div className="border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 bg-[#F7F7F5] dark:bg-[#131A16] p-12 text-center">
            <p className="font-display text-xl font-semibold text-[#1A3C2B] dark:text-[#F7F7F5]">
              No matching equipment found
            </p>
            <p className="mt-2 font-mono-tech text-xs text-[#3A3A38]/75 dark:text-[#E8EAE6]/65">
              Adjust your search query, category filter, or disable the Available Only filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setAvailableOnly(false);
              }}
              className="mt-5 h-9 px-4 border border-[#1A3C2B] dark:border-[#9EFFBF] font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#1A3C2B] dark:text-[#9EFFBF] rounded-[2px] cursor-pointer hover:bg-[#1A3C2B]/5"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#3A3A38]/20 dark:bg-[#E8EAE6]/15 border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15">
            {filteredItems.map((item) => {
              const outOfStock = item.availableUnits <= 0;
              return (
                <article
                  key={item.id}
                  className="bg-[#F7F7F5] dark:bg-[#131A16] p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    {/* Unboxed metadata line */}
                    <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#3A3A38]/75 dark:text-[#E8EAE6]/65">
                      <span>
                        {item.id} · {item.category}
                      </span>
                      <span
                        className={
                          outOfStock
                            ? 'text-[#B84523] dark:text-[#FF8C69] font-semibold'
                            : 'text-[#1A3C2B] dark:text-[#9EFFBF] font-semibold'
                        }
                      >
                        {outOfStock ? 'Out of Stock' : 'In Stock'}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#1A3C2B] dark:text-[#F7F7F5]">
                      {item.name}
                    </h3>

                    <p className="mt-1.5 text-sm text-[#3A3A38]/85 dark:text-[#E8EAE6]/75">
                      {item.specs}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#3A3A38]/15 dark:border-[#E8EAE6]/10 flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-4 font-mono-tech tabular-nums">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-[#3A3A38]/65 dark:text-[#E8EAE6]/55">
                          Available
                        </span>
                        <span
                          className={`text-lg font-bold ${
                            outOfStock
                              ? 'text-[#B84523] dark:text-[#FF8C69]'
                              : 'text-[#1A3C2B] dark:text-[#9EFFBF]'
                          }`}
                        >
                          {item.availableUnits}
                        </span>
                      </div>
                      <div className="text-[#3A3A38]/30 dark:text-[#E8EAE6]/25">/</div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-[#3A3A38]/65 dark:text-[#E8EAE6]/55">
                          Total
                        </span>
                        <span className="text-lg font-semibold text-[#1A3C2B] dark:text-[#F7F7F5]">
                          {item.totalUnits}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={outOfStock}
                      onClick={() => onBorrowItem(item.id)}
                      className={`h-9 px-4 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] rounded-[2px] whitespace-nowrap shrink-0 transition-colors ${
                        outOfStock
                          ? 'bg-[#3A3A38]/10 dark:bg-[#E8EAE6]/10 text-[#3A3A38]/50 dark:text-[#E8EAE6]/40 border border-[#3A3A38]/20 dark:border-[#E8EAE6]/15 cursor-not-allowed'
                          : 'bg-[#1A3C2B] hover:bg-[#142F21] dark:bg-[#9EFFBF] dark:hover:bg-[#82EBAA] text-[#F7F7F5] dark:text-[#1A3C2B] cursor-pointer'
                      }`}
                    >
                      {outOfStock ? 'Out of Stock' : 'Request Item'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
