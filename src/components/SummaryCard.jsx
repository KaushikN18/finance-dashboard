function SummaryCard({
  title,
  amount,
  change,
  icon,
  iconBg,
  positive = true,
}) {
  return (
    <div
      className="
      relative
      overflow-hidden
      rounded-3xl
      bg-white
      border
      border-gray-100
      p-6
      shadow-sm
      hover:shadow-2xl
      hover:-translate-y-1
      transition-all
      duration-300
      "
    >
      {/* Decorative Circle */}

      <div
        className="
        absolute
        -right-10
        -top-10
        h-32
        w-32
        rounded-full
        bg-gray-100/40
        "
      />

      <div className="relative flex justify-between items-start">

        <div>

          <p className="text-gray-500 text-sm font-medium">
            {title}
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-gray-900">
            {amount}
          </h2>

          <div className="mt-5 flex items-center gap-2">

            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                positive
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {change}
            </span>

            <span className="text-gray-400 text-sm">
              This Month
            </span>

          </div>

        </div>

        {/* Icon */}

        <div
          className={`
          ${iconBg}
          h-16
          w-16
          rounded-2xl
          flex
          items-center
          justify-center
          text-white
          text-3xl
          shadow-lg
          `}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}

export default SummaryCard;