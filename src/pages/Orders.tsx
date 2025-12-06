import { useState } from 'react';
import { Clock, CheckCircle2, RotateCcw, AlertCircle } from 'lucide-react';


type OrderStatus = 'NEW' | 'PREPARATION' | 'READY' | 'COMPLETED';

interface Order {
    id: string;
    table: string;
    items: string[];
    total: number;
    status: OrderStatus;
    time: string;
}

const mockOrders: Order[] = [
    { id: '#ORD-001', table: 'T-04', items: ['2x Kopi Gula Aren', '1x Croissant'], total: 75000, status: 'NEW', time: '5m ago' },
    { id: '#ORD-002', table: 'T-02', items: ['1x Americano Hot'], total: 25000, status: 'NEW', time: '10m ago' },
    { id: '#ORD-003', table: 'T-08', items: ['3x Ice Latte', '1x French Fries'], total: 110000, status: 'PREPARATION', time: '15m ago' },
    { id: '#ORD-004', table: 'T-01', items: ['2x Matcha Latte'], total: 50000, status: 'READY', time: '20m ago' },
    { id: '#ORD-005', table: 'T-05', items: ['1x Espresso'], total: 18000, status: 'COMPLETED', time: '35m ago' },
];

const columns: { id: OrderStatus; title: string; color: string; icon: any }[] = [
    { id: 'NEW', title: 'New Orders', color: 'bg-blue-50 border-blue-200', icon: AlertCircle },
    { id: 'PREPARATION', title: 'In Kitchen', color: 'bg-orange-50 border-orange-200', icon: Clock },
    { id: 'READY', title: 'Ready to Serve', color: 'bg-green-50 border-green-200', icon: CheckCircle2 },
    { id: 'COMPLETED', title: 'Completed', color: 'bg-gray-50 border-gray-200', icon: RotateCcw },
];

export function Orders() {
    const [orders, setOrders] = useState<Order[]>(mockOrders);

    const moveOrder = (orderId: string, newStatus: OrderStatus) => {
        setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Order Management</h2>
                <div className="flex gap-2">
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        Live Updates
                    </span>
                </div>
            </div>

            <div className="flex-1 overflow-x-auto overflow-y-hidden">
                <div className="flex h-full gap-6 min-w-max pb-4">
                    {columns.map((column) => (
                        <div key={column.id} className="w-80 flex flex-col rounded-xl bg-gray-100/50 border border-gray-200 h-full">
                            <div className={`p-4 border-b ${column.color} rounded-t-xl flex items-center gap-2`}>
                                <column.icon className="h-5 w-5 text-gray-700" />
                                <h3 className="font-semibold text-gray-900">{column.title}</h3>
                                <span className="ml-auto bg-white/50 px-2 py-0.5 rounded-full text-xs font-bold text-gray-700">
                                    {orders.filter(o => o.status === column.id).length}
                                </span>
                            </div>
                            <div className="p-4 flex-1 overflow-y-auto space-y-4">
                                {orders.filter(o => o.status === column.id).map((order) => (
                                    <div key={order.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="font-bold text-lg text-primary">{order.table}</span>
                                            <span className="text-xs text-gray-500">{order.time}</span>
                                        </div>
                                        <div className="text-sm font-medium text-gray-900 mb-1">{order.id}</div>
                                        <ul className="space-y-1 mb-3">
                                            {order.items.map((item, idx) => (
                                                <li key={idx} className="text-sm text-gray-600 flex items-center gap-1">
                                                    <span className="w-1 h-1 rounded-full bg-gray-400"></span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                                            <span className="font-bold text-gray-900">Rp {order.total.toLocaleString()}</span>
                                        </div>

                                        {/* Actions based on status */}
                                        <div className="mt-3 grid grid-cols-2 gap-2">
                                            {order.status === 'NEW' && (
                                                <>
                                                    <button onClick={() => moveOrder(order.id, 'PREPARATION')} className="col-span-1 px-3 py-1.5 bg-primary text-white text-xs font-medium rounded hover:bg-primary/90">
                                                        Accept
                                                    </button>
                                                    <button className="col-span-1 px-3 py-1.5 bg-red-100 text-red-600 text-xs font-medium rounded hover:bg-red-200">
                                                        Reject
                                                    </button>
                                                </>
                                            )}
                                            {order.status === 'PREPARATION' && (
                                                <button onClick={() => moveOrder(order.id, 'READY')} className="col-span-2 px-3 py-1.5 bg-accent text-white text-xs font-medium rounded hover:bg-accent/90">
                                                    Mark as Ready
                                                </button>
                                            )}
                                            {order.status === 'READY' && (
                                                <button onClick={() => moveOrder(order.id, 'COMPLETED')} className="col-span-2 px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700">
                                                    Complete Order
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
