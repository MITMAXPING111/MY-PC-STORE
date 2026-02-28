import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export interface Column<T> {
  key: keyof T;
  label: string;
  render?: (value: any, row: T) => React.ReactNode;
  width?: string;
  sortable?: boolean;
  hidden?: boolean;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
  selectable?: boolean;
  selectedRows?: (T | string)[];
  onSelectRows?: (rows: (T | string)[]) => void;
  loading?: boolean;
  emptyMessage?: string;
}

export const DataTable = React.forwardRef<HTMLTableElement, DataTableProps<any>>(
  (
    {
      columns,
      data,
      onRowClick,
      selectable = false,
      selectedRows = [],
      onSelectRows,
      loading = false,
      emptyMessage = 'Không có dữ liệu',
    },
    ref
  ) => {
    const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (onSelectRows) {
        if (e.target.checked) {
          onSelectRows(data);
        } else {
          onSelectRows([]);
        }
      }
    };

    const handleSelectRow = (row: any, e: React.ChangeEvent<HTMLInputElement>) => {
      e.stopPropagation();
      if (onSelectRows) {
        const newSelected = e.target.checked
          ? [...selectedRows, row]
          : selectedRows.filter((r) => r !== row);
        onSelectRows(newSelected);
      }
    };

    const isRowSelected = (row: any) => selectedRows.includes(row);

    if (loading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
        </div>
      );
    }

    if (data.length === 0) {
      return (
        <div className="flex items-center justify-center h-64 text-gray-500">
          {emptyMessage}
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table ref={ref} className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {selectable && (
                <th className="w-10 px-5 py-3">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300"
                    onClick={(e) => e.stopPropagation()}
                    onChange={handleSelectAll}
                    checked={data.length > 0 && selectedRows.length === data.length}
                  />
                </th>
              )}
              {columns
                .filter((col) => !col.hidden)
                .map((col) => (
                  <th
                    key={String(col.key)}
                    className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3"
                    style={{ width: col.width }}
                  >
                    <div className="flex items-center gap-2">
                      {col.label}
                      {col.sortable && (
                        <div className="flex flex-col gap-0.5">
                          <ChevronUp className="w-3 h-3" />
                          <ChevronDown className="w-3 h-3" />
                        </div>
                      )}
                    </div>
                  </th>
                ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((row, idx) => (
              <tr
                key={idx}
                className="hover:bg-gray-50 cursor-pointer"
                onClick={() => onRowClick?.(row)}
              >
                {selectable && (
                  <td className="px-5 py-4">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-gray-300"
                      checked={isRowSelected(row)}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => handleSelectRow(row, e)}
                    />
                  </td>
                )}
                {columns
                  .filter((col) => !col.hidden)
                  .map((col) => (
                    <td
                      key={String(col.key)}
                      className="px-5 py-4 text-sm text-gray-900"
                      style={{ width: col.width }}
                    >
                      {col.render
                        ? col.render(row[col.key], row)
                        : String(row[col.key] || '-')}
                    </td>
                  ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
);

DataTable.displayName = 'DataTable';

