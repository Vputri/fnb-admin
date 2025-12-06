import { Bell, User } from 'lucide-react';

export function Header() {
    return (
        <header className="flex h-16 items-center justify-between border-b bg-white px-6 shadow-sm">
            <div className="flex items-center">
                {/* Breadcrumbs or Title could go here */}
                <h1 className="text-lg font-semibold text-secondary">Admin Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
                <button className="relative rounded-full p-2 text-gray-500 hover:bg-gray-100">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                </button>
                <div className="flex items-center gap-3 pl-4 border-l">
                    <div className="flex flex-col items-end">
                        <span className="text-sm font-medium text-gray-900">Admin User</span>
                        <span className="text-xs text-gray-500">Manager</span>
                    </div>
                    <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                        <User className="h-5 w-5 text-gray-500" />
                    </div>
                </div>
            </div>
        </header>
    );
}
