const menuItems = [
  "Dashboard",
  "Employees",
  "Departments",
  "Attendance",
  "Leave",
  "Payroll",
  "Policies",
  "Settings",
];

const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 text-white shadow-xl">

      <div className="border-b border-slate-700 p-6">

        <h1 className="text-3xl font-bold tracking-wide text-blue-400">
          HRMS
        </h1>

        <p className="text-xs text-slate-400 mt-1">
          Human Resource Management
        </p>

      </div>

      <nav className="mt-6 px-3">

        {menuItems.map((item) => (

          <div
            key={item}
            className="mb-2 rounded-lg px-4 py-3 cursor-pointer transition-all duration-200 hover:bg-slate-800 hover:text-blue-400"
          >
            {item}
          </div>

        ))}

      </nav>

    </aside>
  );
};

export default Sidebar;