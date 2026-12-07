import { useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from '@tanstack/react-table';
import { products } from '../data.js';

// Q1: column definitions
const columns = [
  { accessorKey: 'id', header: 'ID', enableGlobalFilter: false },
  { accessorKey: 'name', header: 'Product Name' },
  { accessorKey: 'category', header: 'Category' },
  {
    accessorKey: 'price',
    header: 'Price',
    enableGlobalFilter: false,
    cell: (info) => `$${info.getValue().toFixed(2)}`,
  },
  {
    accessorKey: 'stock',
    header: 'Stock Status',
    enableGlobalFilter: false,
    cell: (info) => {
      const value = info.getValue();
      const cls = value === 'In Stock' ? 'in' : value === 'Low Stock' ? 'low' : 'out';
      return <span className={`badge ${cls}`}>{value}</span>;
    },
  },
];

export default function ProductTable() {
  const [data] = useState(products);
  const [sorting, setSorting] = useState([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });

  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter, pagination },
    onSortingChange: setSorting,           // Q2: sorting
    onGlobalFilterChange: setGlobalFilter, // Q2: filtering
    onPaginationChange: setPagination,     // Q3: pagination
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const pageCount = table.getPageCount();
  const rows = table.getRowModel().rows;

  return (
    <div>
      {/* Q2: search box (filters by name or category) */}
      <input
        className="search"
        type="text"
        placeholder="Search by name or category..."
        value={globalFilter}
        onChange={(e) => setGlobalFilter(e.target.value)}
      />

      <table>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const sorted = header.column.getIsSorted(); // 'asc' | 'desc' | false
                return (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="sortable"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    <span className="arrow">
                      {sorted === 'asc' ? ' ▲' : sorted === 'desc' ? ' ▼' : ' ↕'}
                    </span>
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="empty">
                No products match your search.
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Q3: pagination controls */}
      <div className="pagination">
        <button onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
          «  First
        </button>
        <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
          ‹ Previous
        </button>
        <span className="page-info">
          Page {pageCount === 0 ? 0 : table.getState().pagination.pageIndex + 1} of {pageCount}
        </span>
        <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
          Next ›
        </button>
        <button
          onClick={() => table.setPageIndex(pageCount - 1)}
          disabled={!table.getCanNextPage()}
        >
          Last »
        </button>

        <select
          value={table.getState().pagination.pageSize}
          onChange={(e) => table.setPageSize(Number(e.target.value))}
        >
          {[5, 10, 20].map((size) => (
            <option key={size} value={size}>
              Show {size}
            </option>
          ))}
        </select>
      </div>

      <p className="hint">
        {table.getFilteredRowModel().rows.length} of {data.length} products
      </p>
    </div>
  );
}
