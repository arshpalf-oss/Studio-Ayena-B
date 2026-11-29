"use client";

type Props = {
  category: string;
  setCategory: (v: string) => void;
  sort: string;
  setSort: (v: string) => void;
  search: string;
  setSearch: (v: string) => void;
};

export default function FilterBar({ category, setCategory, sort, setSort, search, setSearch }: Props) {
  const categories = ["All", "Heritage", "Decorative", "Modern", "Grand"];
  const sorts = [
    { label: "Recommended", value: "featured" },
    { label: "Price: Low to High", value: "price_asc" },
    { label: "Price: High to Low", value: "price_desc" },
    { label: "Newest", value: "newest" },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
      <div className="flex gap-2 overflow-auto no-scrollbar py-1">
        {categories.map(c => (
          <button key={c} onClick={() => setCategory(c)}
            className={`px-5 py-2.5 rounded-full text-[11px] tracking-[0.16em] uppercase whitespace-nowrap border transition ${category === c ? "bg-[#0f0e0c] text-white border-[#0f0e0c]" : "bg-white border-black/10 text-black/60 hover:border-black/20"}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        <div className="relative flex-1 lg:w-[280px]">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search Versailles, Noir, brass..."
            className="w-full bg-white border border-black/10 rounded-full px-5 py-2.5 text-sm placeholder:text-black/30 focus:outline-none focus:border-[#c9a96e]/40" />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-black/30">⌕</span>
        </div>
        <select value={sort} onChange={e => setSort(e.target.value)} className="bg-white border border-black/10 rounded-full px-5 py-2.5 text-sm focus:outline-none">
          {sorts.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>
    </div>
  );
}
