import { Edit, Trash2, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { showDeleteConfirmation, showSuccessAlert } from '@/utils/alerts';
import { CandidateStatus } from '@/types';
import { cn } from '@/lib/utils';

interface Column<T> {
  key: keyof T | string;
  label: string;
  render?: (value: unknown, row: T, index: number) => React.ReactNode;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  onView?: (row: T) => void;
  showActions?: boolean;
  emptyMessage?: string;
  pageSize?: number;
  currentPage?: number;
  totalItems?: number;
  onPageChange?: (page: number) => void;
  loading?: boolean;
}

export function StatusBadge({ status }: { status: CandidateStatus }) {
  const statusClasses = {
    pending: 'badge-pending',
    'in-progress': 'badge-in-progress',
    completed: 'badge-completed',
    rejected: 'badge-rejected',
  };

  const statusLabels = {
    pending: 'Pending',
    'in-progress': 'In Progress',
    completed: 'Completed',
    rejected: 'Rejected',
  };

  return (
    <span className={statusClasses[status]}>
      {statusLabels[status]}
    </span>
  );
}

export function DataTable<T extends { id: string | number }>({
  columns,
  data,
  onEdit,
  onDelete,
  onView,
  showActions = true,
  emptyMessage = 'No records found',
  pageSize = 10,
  currentPage = 1,
  totalItems,
  onPageChange,
  loading = false,
}: DataTableProps<T>) {
  const handleDelete = async (row: T) => {
    const result = await showDeleteConfirmation();
    if (result.isConfirmed && onDelete) {
      await onDelete(row);
      await showSuccessAlert('Deleted!', 'Record has been deleted.');
    }
  };

  const totalPages = totalItems ? Math.ceil(totalItems / pageSize) : 1;

  return (
    <div className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  style={{ width: column.width }}
                  className={cn(
                    "whitespace-nowrap",
                    column.align === 'center' ? "text-center" : column.align === 'right' ? "text-right" : "text-left"
                  )}
                >
                  {column.label}
                </th>
              ))}
              {showActions && (
                <th className="data-table-actions" style={{ width: '140px' }}>
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (showActions ? 1 : 0)}
                  className="text-center py-12 text-muted-foreground"
                >
                  <div className="flex flex-col items-center gap-2">
                    {loading ? (
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-8 h-8 border-2 border-[#0d3c68] border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-sm font-medium text-slate-500">Loading data...</p>
                      </div>
                    ) : (
                      <>
                        <div className="w-12 h-12 bg-muted flex items-center justify-center" style={{ borderRadius: 'var(--radius)' }}>
                          <span className="text-2xl">📭</span>
                        </div>
                        <p className="text-sm">{emptyMessage}</p>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => (
                <tr key={row.id || rowIndex}>
                  {columns.map((column) => {
                    const value = column.key.toString().includes('.')
                      ? column.key.toString().split('.').reduce((obj, key) => (obj as Record<string, unknown>)?.[key], row as unknown)
                      : (row as Record<string, unknown>)[column.key as string];

                    return (
                      <td
                        key={String(column.key)}
                        className={cn(
                          column.align === 'center' ? "text-center" : column.align === 'right' ? "text-right" : "text-left"
                        )}
                      >
                        {column.render ? column.render(value, row, rowIndex) : String(value ?? '')}
                      </td>
                    );
                  })}
                  {showActions && (
                    <td className="data-table-actions">
                      <div className="flex items-center gap-1.5">
                        {onView && (
                          <button
                            onClick={() => onView(row)}
                            className="btn-action-view"
                            title="View"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                        )}
                        {onEdit && (
                          <button
                            onClick={() => onEdit(row)}
                            className="btn-action-edit"
                            title="Edit"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                        )}
                        {onDelete && (
                          <button
                            onClick={() => handleDelete(row)}
                            className="btn-action-delete"
                            title="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {onPageChange && totalItems && totalItems > pageSize && (
        <div className="flex items-center justify-between px-5 py-4 border-t border-border bg-muted/30">
          <div className="text-xs text-muted-foreground">
            Showing <span className="font-medium text-foreground">{(currentPage - 1) * pageSize + 1}</span> to{' '}
            <span className="font-medium text-foreground">{Math.min(currentPage * pageSize, totalItems)}</span> of{' '}
            <span className="font-medium text-foreground">{totalItems}</span> entries
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={cn(
                'btn btn-sm btn-secondary',
                currentPage === 1 && 'opacity-50 cursor-not-allowed'
              )}
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Previous</span>
            </button>

            {/* Page numbers */}
            <div className="hidden sm:flex items-center gap-1 mx-2">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum: number;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => onPageChange(pageNum)}
                    className={cn(
                      'w-8 h-8 text-xs font-medium flex items-center justify-center transition-colors',
                      currentPage === pageNum
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-card border border-border text-foreground hover:bg-muted'
                    )}
                    style={{ borderRadius: 'var(--radius)' }}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={cn(
                'btn btn-sm btn-secondary',
                currentPage === totalPages && 'opacity-50 cursor-not-allowed'
              )}
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
