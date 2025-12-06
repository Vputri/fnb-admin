import { useState } from 'react';
import { Save, Store, UserCog, Printer, Bell, Lock } from 'lucide-react';
import { cn } from '../lib/utils';

export function Settings() {
    const [activeTab, setActiveTab] = useState('general');

    const tabs = [
        { id: 'general', label: 'General', icon: Store },
        { id: 'account', label: 'Account & Roles', icon: UserCog },
        { id: 'devices', label: 'Printers & Devices', icon: Printer },
        { id: 'notifications', label: 'Notifications', icon: Bell },
    ];

    return (
        <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
            {/* Settings Navigation */}
            <div className="w-full lg:w-64 flex-shrink-0">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-4 border-b border-gray-100 bg-gray-50">
                        <h3 className="font-semibold text-gray-900">Settings</h3>
                    </div>
                    <nav className="p-2 space-y-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={cn(
                                    "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                                    activeTab === tab.id
                                        ? "bg-primary/10 text-primary"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                )}
                            >
                                <tab.icon className="w-4 h-4" />
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Settings Content */}
            <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 overflow-y-auto">
                <div className="p-6 max-w-2xl">
                    {activeTab === 'general' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">Store Configuration</h3>
                                <p className="text-sm text-gray-500">Manage your store details and preferences.</p>
                            </div>

                            <div className="grid grid-cols-1 gap-6">
                                <div className="col-span-1">
                                    <label className="block text-sm font-medium text-gray-700">Store Name</label>
                                    <input type="text" defaultValue="Kopi Senja Utama" className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary sm:text-sm" />
                                </div>

                                <div className="col-span-1">
                                    <label className="block text-sm font-medium text-gray-700">Address</label>
                                    <textarea rows={3} defaultValue="Jl. Senipati No. 10, Kebayoran Baru, Jakarta Selatan" className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary sm:text-sm" />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Phone</label>
                                        <input type="tel" defaultValue="+62 812 3456 7890" className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary sm:text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Instagram Handle</label>
                                        <input type="text" defaultValue="@kopisenja" className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary sm:text-sm" />
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-gray-100">
                                    <h4 className="text-sm font-medium text-gray-900 mb-3">Store Operation Status</h4>
                                    <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border border-gray-200">
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Open Store</p>
                                            <p className="text-xs text-gray-500">Accepting new orders from customers.</p>
                                        </div>
                                        <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-green-500">
                                            <span className="translate-x-5 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"></span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-4">
                                <button className="flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-secondary hover:bg-secondary/90 focus:outline-none">
                                    <Save className="w-4 h-4 mr-2" />
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'account' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">Account Management</h3>
                                <p className="text-sm text-gray-500">Manage user roles and security.</p>
                            </div>

                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start">
                                <Lock className="w-5 h-5 text-blue-600 mt-0.5 mr-3" />
                                <div>
                                    <h4 className="text-sm font-medium text-blue-900">Super Admin Access</h4>
                                    <p className="text-sm text-blue-700 mt-1">You are logged in as a Super Admin. You have full control over all settings and users.</p>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 pt-6">
                                <h4 className="text-sm font-medium text-gray-900 mb-4">Staff Members (3)</h4>
                                <ul className="divide-y divide-gray-200 border rounded-lg border-gray-200">
                                    {[1, 2, 3].map((i) => (
                                        <li key={i} className="flex items-center justify-between p-4 bg-white last:rounded-b-lg first:rounded-t-lg">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-medium">S{i}</div>
                                                <div className="ml-3">
                                                    <p className="text-sm font-medium text-gray-900">Staff Member {i}</p>
                                                    <p className="text-xs text-gray-500">Cashier</p>
                                                </div>
                                            </div>
                                            <button className="text-sm text-secondary font-medium hover:underline">Edit</button>
                                        </li>
                                    ))}
                                </ul>
                                <button className="mt-4 text-sm font-medium text-primary hover:text-primary/80">+ Add New Staff</button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'devices' && (
                        <div className="text-center py-12">
                            <Printer className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900">Printer Settings</h3>
                            <p className="text-gray-500">Configure thermal printers for receipts and kitchen tickets.</p>
                            <button className="mt-6 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                                Scan for Devices
                            </button>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="text-center py-12">
                            <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900">Notifications</h3>
                            <p className="text-gray-500">Configure alert sounds and email notifications.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
