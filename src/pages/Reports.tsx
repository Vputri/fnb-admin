import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { DollarSign, TrendingUp, Calendar, CreditCard } from 'lucide-react';
import { cn } from '../lib/utils';

const data = [
    { name: 'Mon', revenue: 4000000, orders: 24 },
    { name: 'Tue', revenue: 3000000, orders: 18 },
    { name: 'Wed', revenue: 5500000, orders: 32 },
    { name: 'Thu', revenue: 4800000, orders: 28 },
    { name: 'Fri', revenue: 8000000, orders: 45 },
    { name: 'Sat', revenue: 12000000, orders: 65 },
    { name: 'Sun', revenue: 10500000, orders: 58 },
];

const hourlyTraffic = [
    { time: '10:00', customers: 12 },
    { time: '12:00', customers: 45 },
    { time: '14:00', customers: 20 },
    { time: '16:00', customers: 35 },
    { time: '18:00', customers: 55 },
    { time: '20:00', customers: 40 },
];

const topProducts = [
    { name: 'Kopi Gula Aren', quantity: 145, revenue: 3625000 },
    { name: 'Croissant Butter', quantity: 98, revenue: 1764000 },
    { name: 'Ice Lychee Tea', quantity: 85, revenue: 1530000 },
    { name: 'Spaghetti Carbonara', quantity: 64, revenue: 3200000 },
    { name: 'Matcha Latte', quantity: 52, revenue: 1456000 },
];

const stats = [
    { label: 'Total Revenue (Today)', value: 'Rp 4.250.000', icon: DollarSign, color: 'text-primary' },
    { label: 'Total Orders', value: '38', icon: CreditCard, color: 'text-secondary' },
    { label: 'Avg. Order Value', value: 'Rp 112.000', icon: TrendingUp, color: 'text-accent' },
    { label: 'Week Performance', value: '+12.5%', icon: Calendar, color: 'text-green-600' },
];

export function Reports() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Analytics & Reports</h2>
                <div className="flex gap-2">
                    <select className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-secondary">
                        <option>Last 7 Days</option>
                        <option>This Month</option>
                        <option>Last Month</option>
                    </select>
                    <button className="px-4 py-2 bg-secondary text-white text-sm font-medium rounded-lg hover:bg-secondary/90">
                        Export Data
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <div className="flex items-center justify-between mb-4">
                            <div className={cn("p-2 rounded-lg bg-gray-50", stat.color)}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                        </div>
                        <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Trend */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Revenue Trend</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} tickFormatter={(value) => `Rp${value / 1000}k`} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    formatter={(value: number) => [`Rp ${value.toLocaleString()}`, 'Revenue']}
                                />
                                <Line type="monotone" dataKey="revenue" stroke="#E07A5F" strokeWidth={3} dot={{ r: 4, fill: '#E07A5F', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Top Products */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Top Products</h3>
                    <div className="space-y-6">
                        {topProducts.map((product, idx) => (
                            <div key={idx} className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{product.name}</p>
                                    <p className="text-xs text-gray-500">{product.quantity} sold</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-semibold text-gray-900">Rp {(product.revenue / 1000).toFixed(0)}k</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-100">
                        <button className="w-full py-2 text-sm text-secondary font-medium hover:bg-gray-50 rounded-lg transition-colors">
                            View Full Report
                        </button>
                    </div>
                </div>
            </div>

            {/* Traffic Analysis */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Hourly Traffic (Avg)</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={hourlyTraffic}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
                            <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            <Bar dataKey="customers" fill="#3D405B" radius={[4, 4, 0, 0]} barSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
