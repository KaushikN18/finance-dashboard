import { useTheme } from "../context/ThemeContext";

function NotificationDropdown() {
  const { darkMode } = useTheme();

  const notifications = [
    {
      id: 1,
      title: "Expense Added",
      message: "Grocery - ₹2,450",
      color: "bg-green-500",
    },
    {
      id: 2,
      title: "Budget Alert",
      message: "80% of your budget used",
      color: "bg-orange-500",
    },
    {
      id: 3,
      title: "Monthly Goal",
      message: "Keep saving! You're doing great.",
      color: "bg-indigo-500",
    },
  ];

  return (
    <div
      className={`
        absolute
        right-0
        top-16
        w-80
        rounded-3xl
        shadow-2xl
        border
        p-5
        z-50
        transition-all
        duration-300
        ${
          darkMode
            ? "bg-slate-800 border-slate-700"
            : "bg-white border-gray-100"
        }
      `}
    >
      <div className="flex items-center justify-between mb-5">

        <h3
          className={`text-lg font-bold ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Notifications
        </h3>

        <span
          className="
            bg-red-500
            text-white
            text-xs
            px-2
            py-1
            rounded-full
          "
        >
          {notifications.length}
        </span>

      </div>

      <div className="space-y-4">

        {notifications.map((item) => (

          <div
            key={item.id}
            className={`
              flex
              gap-4
              items-start
              p-3
              rounded-2xl
              transition
              ${
                darkMode
                  ? "hover:bg-slate-700"
                  : "hover:bg-gray-100"
              }
            `}
          >

            <div
              className={`${item.color} h-3 w-3 rounded-full mt-2`}
            />

            <div>

              <h4
                className={`font-semibold ${
                  darkMode
                    ? "text-white"
                    : "text-gray-900"
                }`}
              >
                {item.title}
              </h4>

              <p
                className={`text-sm ${
                  darkMode
                    ? "text-gray-400"
                    : "text-gray-500"
                }`}
              >
                {item.message}
              </p>

            </div>

          </div>

        ))}

      </div>

      <button
        className="
          mt-6
          w-full
          rounded-xl
          bg-indigo-600
          text-white
          py-3
          hover:bg-indigo-700
          transition
        "
      >
        View All
      </button>

    </div>
  );
}

export default NotificationDropdown;