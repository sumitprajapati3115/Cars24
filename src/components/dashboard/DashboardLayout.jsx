import Sidebar from './Sidebar';
import Topbar from './Topbar';

const DashboardLayout = ({ children }) => {
  return (
    <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:gap-8 lg:px-8">
      <Sidebar />
      <div className="flex-1 space-y-4">
        <Topbar />
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;
