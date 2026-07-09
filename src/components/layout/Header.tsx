const Header = () => {
  return (
    <header className="h-16 bg-white shadow-sm border-b px-8 flex justify-between items-center">

      <div>

        <h2 className="text-2xl font-semibold">
          Dashboard
        </h2>

        <p className="text-sm text-gray-500">
          Welcome back 👋
        </p>

      </div>

      <div className="flex items-center gap-5">

        <button className="text-xl">
          🔔
        </button>

        <img
          src="https://i.pravatar.cc/45"
          className="rounded-full border-2 border-blue-500"
        />

      </div>

    </header>
  );
};

export default Header;