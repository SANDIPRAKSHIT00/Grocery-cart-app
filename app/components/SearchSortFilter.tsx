type Props = {
  setSearch: (value: string) => void;
  setSort: (value: string) => void;
  setCategory: (value: string) => void;
};

export default function SearchSortFilter({
  setSearch,
  setSort,
  setCategory,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 md:p-6 border border-gray-600">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Search */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search grocery items..."
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl
                       border border-gray-600
                       bg-white text-sm
                       text-gray-900 placeholder-gray-500
                       shadow-sm
                       hover:border-green-500
                       focus:outline-none focus:border-green-700
                       focus:ring-2 focus:ring-green-300"
          />
        </div>

        {/* Sort */}
        <select
          onChange={(e) => setSort(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl
                     border border-gray-600
                     bg-white text-sm
                     text-gray-900
                     shadow-sm
                     hover:border-green-500
                     focus:outline-none focus:border-green-700
                     focus:ring-2 focus:ring-green-300"
        >
          <option value="" className="text-gray-600">
            ↕ Sort by price
          </option>
          <option value="low" className="text-gray-900">
            Low → High
          </option>
          <option value="high" className="text-gray-900">
            High → Low
          </option>
        </select>

        {/* Category */}
        <select
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl
                     border border-gray-600
                     bg-white text-sm
                     text-gray-900
                     shadow-sm
                     hover:border-green-500
                     focus:outline-none focus:border-green-700
                     focus:ring-2 focus:ring-green-300"
        >
          <option value="" className="text-gray-600">
            📦 All categories
          </option>
          <option value="Grain" className="text-gray-900">
            🌾 Grain
          </option>
          <option value="Dairy" className="text-gray-900">
            🥛 Dairy
          </option>
          <option value="Fruit" className="text-gray-900">
            🍎 Fruit
          </option>
        </select>

      </div>
    </div>
  );
}
