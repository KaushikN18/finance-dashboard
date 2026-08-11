function ChartCard({ title, children }) {
  return (
    <div
      className="
      bg-white
      rounded-3xl
      border
      border-gray-100
      shadow-sm
      p-6
      hover:shadow-xl
      hover:-translate-y-1
      transition-all
      duration-300
      "
    >
      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold text-gray-900">
            {title}
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Updated automatically
          </p>

        </div>

        <div
          className="
          h-11
          w-11
          rounded-xl
          bg-indigo-100
          flex
          items-center
          justify-center
          "
        >
          📊
        </div>

      </div>

      {children}

    </div>
  );
}

export default ChartCard;