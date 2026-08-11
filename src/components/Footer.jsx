import {
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";

function Footer() {
  return (
    <footer
      className="
      mt-16
      rounded-3xl
      bg-white
      border
      border-gray-100
      shadow-sm
      px-8
      py-8
      "
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left */}

        <div>

          <h2 className="text-xl font-bold text-gray-900">
            Finance Dashboard
          </h2>

          <p className="text-gray-500 mt-2">
            Built using React.js, Tailwind CSS & Recharts.
          </p>

        </div>

        {/* Center */}

        <div className="flex gap-4">

          <button
            className="
            h-11
            w-11
            rounded-xl
            bg-gray-100
            hover:bg-indigo-500
            hover:text-white
            transition-all
            duration-300
            "
          >
            <FiGithub className="mx-auto text-lg" />
          </button>

          <button
            className="
            h-11
            w-11
            rounded-xl
            bg-gray-100
            hover:bg-blue-600
            hover:text-white
            transition-all
            duration-300
            "
          >
            <FiLinkedin className="mx-auto text-lg" />
          </button>

          <button
            className="
            h-11
            w-11
            rounded-xl
            bg-gray-100
            hover:bg-red-500
            hover:text-white
            transition-all
            duration-300
            "
          >
            <FiMail className="mx-auto text-lg" />
          </button>

        </div>

        {/* Right */}

        <div className="text-center md:text-right">

          <p className="text-gray-600 font-medium">
            © 2026 Finance Dashboard
          </p>

          <p className="text-sm text-gray-400 mt-1">
            All Rights Reserved
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;