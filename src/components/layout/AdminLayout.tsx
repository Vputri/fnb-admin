import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function AdminLayout() {
    return (
        <div className="flex h-screen overflow-hidden bg-gray-50">
            <div className="print:hidden h-full">
                <Sidebar />
            </div>
            <div className="flex flex-1 flex-col overflow-hidden">
                <div className="print:hidden">
                    <Header />
                </div>
                <main className="flex-1 overflow-y-auto p-6 print:p-0 print:overflow-visible">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
