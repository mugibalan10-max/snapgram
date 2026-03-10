import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-400 transition-colors duration-300">
      <Navbar />
      <main className="pt-20 pb-8 px-4">
        <div className="max-w-lg mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
