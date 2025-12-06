import { DollarSign, ShoppingBag, Users, TrendingUp } from 'lucide-react';

const stats = [
    { name: 'Total Revenue', value: 'Rp 12.500.000', icon: DollarSign, trend: '+12%', color: 'bg-primary' },
    { name: 'Total Orders', value: '156', icon: ShoppingBag, trend: '+8%', color: 'bg-accent' },
    { name: 'Active Tables', value: '12/20', icon: Users, trend: '60%', color: 'bg-blue-500' },
    { name: 'Avg. Order Value', value: 'Rp 85.000', icon: TrendingUp, trend: '+5%', color: 'bg-purple-500' },
];

export function Dashboard() {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <div key={stat.name} className="relative overflow-hidden rounded-xl bg-white p-5 shadow-sm border border-gray-100">
                        <dt>
                            <div className={`absolute rounded-md p-3 opacity-10`}>
                                {/* Background pattern or color could go here */}
                            </div>
                            <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color} text-white`}>
                                <stat.icon className="h-6 w-6" aria-hidden="true" />
                            </div>
                            <p className="mt-4 text-sm font-medium text-gray-500 truncate">{stat.name}</p>
                        </dt>
                        <dd className="flex items-baseline pb-1 sm:pb-2">
                            <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                            <p className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                                {stat.trend}
                            </p>
                        </dd>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {/* Recent Orders / Best Sellers Placeholder */}
                <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Best Selling Menu</h3>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sold</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <tr key={i}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Kopi Gula Aren</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Coffee</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">120</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Rp 3.000.000</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Traffic/Chart Placeholder */}
                <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Traffic Overview</h3>
                    <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                        <span className="text-gray-400">Chart Visualization Goes Here</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
