import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";

type Props = {
  children: React.ReactNode;
};

const MainLayout = ({ children }: Props) => {
  return (
    <div>

      <Sidebar />

      <div className="ml-64">

        <Header />

        <main className="min-h-screen bg-slate-100 p-8">

          {children}

        </main>

      </div>

    </div>
  );
};

export default MainLayout;