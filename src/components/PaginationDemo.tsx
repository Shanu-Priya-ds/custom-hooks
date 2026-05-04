import { useState } from "react";
import { items } from "../data/items";
import usePagination from "../hooks/usePagination";
import type { Pagination } from "../types/pagination";

function PaginationDemo() {
    const totalItems = items.length;
    const [itemsPerPage, setItemsPerPage] = useState<number>(5);
    const initialPage: number = 1;

    const pagination: Pagination = usePagination({ totalItems, itemsPerPage, initialPage });

    const updateItemsPerPage = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setItemsPerPage(Number(e.target.value));
    };

    function getPageItems() {
        const pageItems = [];
        for (let i = pagination.startIndex; i < pagination.endIndex; i++) {
            pageItems.push(
                <li key={i} className="px-4 py-2 border-b border-gray-100 last:border-0 text-gray-700">
                    {items[i]}
                </li>
            );
        }
        return <ol className="divide-y divide-gray-100">{pageItems}</ol>;
    }

    const handleNextPage = () => {
        if (pagination.canNextPage) pagination.nextPage();
    };
    const handlePrevPage = () => {
        if (pagination.canPrevPage) pagination.prevPage();
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Pagination Demo</h2>

            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <label className="text-sm text-gray-600">Items per page:</label>
                    <select
                        value={itemsPerPage}
                        onChange={updateItemsPerPage}
                        className="border border-gray-300 rounded-lg px-2 py-1 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    >
                        <option>5</option>
                        <option>10</option>
                        <option>15</option>
                        <option>20</option>
                    </select>
                </div>
                <span className="text-sm text-gray-500">Total: {totalItems} items</span>
            </div>

            <div className="border border-gray-100 rounded-lg overflow-hidden mb-4">
                {getPageItems()}
            </div>

            <div className="flex items-center justify-between mb-3">
                <button
                    type="button"
                    onClick={handlePrevPage}
                    disabled={!pagination.canPrevPage}
                    className="px-4 py-1.5 rounded-lg text-sm font-medium bg-indigo-600 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-700 transition-colors"
                >
                    Previous
                </button>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <label>Page:</label>
                    <select
                        value={pagination.currentPage}
                        onChange={(e) => pagination.setPage(Number(e.target.value))}
                        className="border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    >
                        {Array.from({ length: pagination.totalPages }, (_, i) => (
                            <option key={i} value={i + 1}>{i + 1}</option>
                        ))}
                    </select>
                    <span>of {pagination.totalPages}</span>
                </div>

                <button
                    type="button"
                    onClick={handleNextPage}
                    disabled={!pagination.canNextPage}
                    className="px-4 py-1.5 rounded-lg text-sm font-medium bg-indigo-600 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-700 transition-colors"
                >
                    Next
                </button>
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
                {Array.from({ length: pagination.totalPages }, (_, i) => (
                    <button
                        key={i}
                        value={i + 1}
                        onClick={() => pagination.setPage(i + 1)}
                        className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                            pagination.currentPage === i + 1
                                ? "bg-indigo-600 text-white"
                                : "bg-gray-100 text-gray-600 hover:bg-indigo-100"
                        }`}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default PaginationDemo;
