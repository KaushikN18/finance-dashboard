import {
  FiSearch,
  FiFilter,
  FiChevronsUp,
} from "react-icons/fi";

function SearchFilter({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
}) {
  return (
    <div
      className="
      bg-white
      rounded-3xl
      border
      border-gray-100
      shadow-sm
      p-6
      "
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Search */}

        <div className="relative">

          <FiSearch
            className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-gray-400
            text-lg
            "
          />

          <input
            type="text"
            placeholder="Search expenses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
            w-full
            pl-12
            pr-4
            py-3
            rounded-2xl
            border
            border-gray-200
            bg-gray-50
            outline-none
            transition-all
            duration-300
            focus:border-indigo-500
            focus:bg-white
            focus:ring-4
            focus:ring-indigo-100
            "
          />

        </div>

        {/* Category */}

        <div className="relative">

          <FiFilter
            className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-gray-400
            "
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="
            w-full
            pl-12
            pr-4
            py-3
            rounded-2xl
            border
            border-gray-200
            bg-gray-50
            outline-none
            transition-all
            duration-300
            focus:border-indigo-500
            focus:bg-white
            focus:ring-4
            focus:ring-indigo-100
            "
          >
            <option value="All">All Categories</option>
            <option value="Food">Food</option>
            <option value="Shopping">Shopping</option>
            <option value="Travel">Travel</option>
            <option value="Bills">Bills</option>
            <option value="Entertainment">Entertainment</option>
          </select>

        </div>

        {/* Sort */}

        <div className="relative">

          <FiChevronsUp
            className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-gray-400
            "
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="
            w-full
            pl-12
            pr-4
            py-3
            rounded-2xl
            border
            border-gray-200
            bg-gray-50
            outline-none
            transition-all
            duration-300
            focus:border-indigo-500
            focus:bg-white
            focus:ring-4
            focus:ring-indigo-100
            "
          >
            <option value="latest">Latest</option>
            <option value="highest">Highest Amount</option>
            <option value="lowest">Lowest Amount</option>
          </select>

        </div>

      </div>
    </div>
  );
}

export default SearchFilter;