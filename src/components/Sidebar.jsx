import {
  FiGrid,
  FiCreditCard,
  FiDollarSign,
  FiPieChart,
  FiTarget,
  FiSettings,
  FiLogOut,
  FiTrendingUp,
} from "react-icons/fi";

import { NavLink } from "react-router-dom";

const menuItems = [
  {
    title: "Dashboard",
    icon: FiGrid,
    path: "/",
  },
  {
    title: "Transactions",
    icon: FiCreditCard,
    path: "/transactions",
  },
  {
    title: "Expenses",
    icon: FiDollarSign,
    path: "/expenses",
  },
  {
    title: "Analytics",
    icon: FiPieChart,
    path: "/analytics",
  },
  {
    title: "Budget",
    icon: FiTarget,
    path: "/budget",
  },
  {
    title: "Settings",
    icon: FiSettings,
    path: "/settings",
  },
];

function Sidebar() {
  return (
    <aside
      className="
        w-72
        min-w-[288px]
        h-screen
        bg-gradient-to-b
        from-slate-900
        via-gray-900
        to-slate-950
        text-white
        shadow-2xl
        flex
        flex-col
        flex-shrink-0
      "
    >
      {/* Top Section */}

      <div>

        {/* Logo */}

        <div className="px-8 py-8 border-b border-gray-800">

          <div className="flex items-center gap-4">

            <div
              className="
                h-14
                w-14
                rounded-2xl
                bg-gradient-to-r
                from-indigo-500
                to-violet-500
                flex
                items-center
                justify-center
                text-2xl
              "
            >
              💰
            </div>

            <div>

              <h1 className="text-3xl font-bold">
                FinTrack
              </h1>

              <p className="text-gray-400 text-sm">
                Personal Finance
              </p>

            </div>

          </div>

        </div>

        {/* Menu */}

        <nav className="mt-8 px-5">

          {menuItems.map((item) => {

            const Icon = item.icon;

            return (

              <NavLink
                key={item.title}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `
                  flex
                  items-center
                  gap-4
                  px-5
                  py-4
                  rounded-2xl
                  mb-3
                  transition-all
                  duration-300
                  ${
                    isActive
                      ? "bg-indigo-600 shadow-lg"
                      : "hover:bg-gray-800 hover:translate-x-2"
                  }
                  `
                }
              >

                <Icon className="text-xl" />

                <span className="font-medium">
                  {item.title}
                </span>

              </NavLink>

            );

          })}

        </nav>

        {/* Monthly Goal */}

        <div className="mx-5 mt-8 rounded-3xl bg-indigo-600 p-5">

          <div className="flex items-center gap-3">

            <FiTrendingUp className="text-2xl" />

            <h3 className="font-semibold text-lg">
              Monthly Goal
            </h3>

          </div>

          <p className="text-sm text-indigo-100 mt-3">
            Save ₹20,000 this month
          </p>

          <div className="mt-4 h-3 rounded-full bg-indigo-300 overflow-hidden">

            <div className="h-full w-[82%] rounded-full bg-white" />

          </div>

          <div className="flex justify-between mt-3 text-sm">

            <span>82%</span>

            <span>₹16,400</span>

          </div>

        </div>

      </div>

      {/* Bottom Section */}

      <div className="mt-auto border-t border-gray-800 p-6">

        <div className="flex items-center gap-4">

          <div
            className="
              h-14
              w-14
              rounded-full
              bg-gradient-to-r
              from-indigo-500
              to-violet-500
              flex
              items-center
              justify-center
              font-bold
              text-xl
            "
          >
            K
          </div>

          <div>

            <h3 className="font-semibold text-lg">
              Kaushik
            </h3>

            <p className="text-gray-400 text-sm">
              Frontend Developer
            </p>

          </div>

        </div>

        <button
          className="
            mt-6
            w-full
            flex
            items-center
            justify-center
            gap-3
            rounded-2xl
            bg-red-500/10
            py-3
            text-red-400
            hover:bg-red-500
            hover:text-white
            transition-all
            duration-300
          "
        >
          <FiLogOut />

          Logout

        </button>

      </div>

    </aside>
  );
}

export default Sidebar;