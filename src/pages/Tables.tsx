import { useState, useRef } from 'react';
import { QrCode, Printer, X, Plus, Trash2 } from 'lucide-react';
import QRCode from "react-qr-code";
import { cn } from '../lib/utils';
// ... existing imports ...

// Types
type TableStatus = 'Available' | 'Occupied';
interface Table {
    id: number;
    name: string;
    status: TableStatus;
}

// Initial Data
const initialTables: Table[] = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: `Table ${i + 1}`,
    status: i % 3 === 0 ? 'Occupied' : 'Available',
}));

export function Tables() {
    const [tables, setTables] = useState<Table[]>(initialTables);
    const [selectedTables, setSelectedTables] = useState<Table[]>([]); // For measuring QR generation
    const [isQrModalOpen, setIsQrModalOpen] = useState(false);
    const printRef = useRef(null);

    // Toggle Table Status
    const toggleStatus = (id: number) => {
        setTables(tables.map(t =>
            t.id === id
                ? { ...t, status: t.status === 'Available' ? 'Occupied' : 'Available' }
                : t
        ));
    };

    // Delete Table
    const deleteTable = (e: React.MouseEvent, id: number) => {
        e.stopPropagation(); // Prevent status toggle
        if (confirm('Are you sure you want to delete this table?')) {
            setTables(tables.filter(t => t.id !== id));
        }
    };

    // Open QR Modal for All
    const handleGenerateAll = () => {
        setSelectedTables(tables);
        setIsQrModalOpen(true);
    };

    // Open QR Modal for Single
    const handleGenerateSingle = (e: React.MouseEvent, table: Table) => {
        e.stopPropagation(); // Prevent status toggle
        setSelectedTables([table]);
        setIsQrModalOpen(true);
    };

    // Add New Table
    const addNewTable = () => {
        const newId = tables.length > 0 ? Math.max(...tables.map(t => t.id)) + 1 : 1;
        setTables([...tables, { id: newId, name: `Table ${newId}`, status: 'Available' }]);
    };

    // Print Functionality
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Table Management</h2>
                    <p className="text-sm text-gray-500 mt-1">Click a table to toggle status. Use print icon for QR.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={addNewTable}
                        className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                    >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Table
                    </button>
                    <button
                        onClick={handleGenerateAll}
                        className="inline-flex items-center justify-center rounded-lg bg-secondary px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-secondary/90"
                    >
                        <QrCode className="mr-2 h-4 w-4" />
                        Generate All QR
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                {tables.map((table) => (
                    <div
                        key={table.id}
                        onClick={() => toggleStatus(table.id)}
                        className={cn(
                            "group relative flex flex-col items-center justify-center rounded-2xl p-6 shadow-sm border transition-all cursor-pointer select-none",
                            table.status === 'Occupied'
                                ? "bg-red-50 border-red-100 hover:border-red-300"
                                : "bg-white border-gray-200 hover:border-secondary/50 hover:shadow-md"
                        )}
                    >
                        <div className={cn(
                            "h-16 w-16 mb-4 rounded-full flex items-center justify-center transition-colors",
                            table.status === 'Occupied' ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                        )}>
                            <span className="text-2xl font-bold">{table.id}</span>
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">{table.name}</h3>
                        <p className={cn(
                            "text-sm font-medium",
                            table.status === 'Occupied' ? "text-red-600" : "text-green-600"
                        )}>
                            {table.status}
                        </p>

                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                            <button
                                onClick={(e) => handleGenerateSingle(e, table)}
                                className="p-2 text-gray-400 hover:text-secondary rounded-full hover:bg-white/50"
                                title="Print QR Code"
                            >
                                <Printer className="w-4 h-4" />
                            </button>
                            <button
                                onClick={(e) => deleteTable(e, table.id)}
                                className="p-2 text-gray-400 hover:text-red-600 rounded-full hover:bg-white/50"
                                title="Delete Table"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* QR Code Print Modal / Overlay */}
            {isQrModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 print:p-0 print:bg-white print:static">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col print:shadow-none print:w-full print:max-w-none print:max-h-none">

                        {/* Modal Header */}
                        <div className="p-6 border-b border-gray-200 flex items-center justify-between print:hidden">
                            <h3 className="text-xl font-bold text-gray-900">Print QR Codes</h3>
                            <div className="flex gap-2">
                                <button
                                    onClick={handlePrint}
                                    className="inline-flex items-center justify-center rounded-lg bg-secondary px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-secondary/90"
                                >
                                    <Printer className="mr-2 h-4 w-4" />
                                    Print Now
                                </button>
                                <button
                                    onClick={() => setIsQrModalOpen(false)}
                                    className="p-2 text-gray-400 hover:text-gray-500 rounded-lg hover:bg-gray-100"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Modal Content / Print Area */}
                        <div className="p-8 overflow-y-auto print:p-0 print:overflow-visible">
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 print:grid-cols-3 print:gap-8" ref={printRef}>
                                {selectedTables.map((table) => (
                                    <div key={table.id} className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl print:border-gray-800 print:break-inside-avoid">
                                        <div className="mb-4 text-center">
                                            <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Scan to Order</p>
                                            <h4 className="text-xl font-bold text-gray-900 mt-1">{table.name}</h4>
                                        </div>
                                        <div className="bg-white p-2 rounded-lg">
                                            <QRCode
                                                value={`https://servvo.app/order?table=${table.id}`}
                                                size={160}
                                                viewBox={`0 0 256 256`}
                                                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                            />
                                        </div>
                                        <div className="mt-4 flex items-center gap-2 text-secondary">
                                            <span className="w-2 h-2 rounded-full bg-secondary"></span>
                                            <span className="text-sm font-semibold">Servvo App</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-200 bg-gray-50 print:hidden text-center text-sm text-gray-500">
                            Use system print dialog to save as PDF or print to thermal printer.
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
