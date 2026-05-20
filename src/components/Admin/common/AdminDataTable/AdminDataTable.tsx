import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { AdminDataTableProps, Column } from './AdminDataTable.types';

const AdminDataTable = <T extends object>({
  columns,
  data,
  loading = false,
  onView,
  onEdit,
  onDelete,
  onRowClick,
  actions = true,
  getRowId = (row: T) => (row as { _id?: string })._id || '',
  emptyMessage = 'Немає даних для відображення',
  pagination,
}: AdminDataTableProps<T>) => {
  const getCellValue = (row: T, column: Column<T>) => {
    const keys = (column.id as string).split('.');
    const value = keys.reduce<unknown>(
      (acc, key) => (acc as Record<string, unknown>)?.[key],
      row,
    );

    if (column.format) {
      return column.format(value, row);
    }

    if (value === null || value === undefined) {
      return '-';
    }

    return String(value);
  };

  if (loading) {
    return (
      <Box sx={ { display: 'flex', justifyContent: 'center', py: 6 } }>
        <CircularProgress sx={ { color: '#16a34a' } } />
      </Box>
    );
  }

  if (data.length === 0) {
    return (
      <Paper
        sx={
          {
            p: 6,
            textAlign: 'center',
            borderRadius: 3,
            border: '1px solid #e2e8f0',
            boxShadow: 'none',
          }
        }
      >
        <Typography color="text.secondary" sx={ { fontSize: '1rem' } }>
          { emptyMessage }
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper
      sx={
        {
          borderRadius: 3,
          border: '1px solid #e2e8f0',
          boxShadow: 'none',
          overflow: 'hidden',
        }
      }
    >
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {
                columns.map((column) => (
                  <TableCell
                    key={ String(column.id) }
                    align={ column.align || 'left' }
                    sx={
                      {
                        minWidth: column.minWidth,
                        fontWeight: 600,
                        color: '#475569',
                        backgroundColor: '#f8fafc',
                        borderBottom: '1px solid #e2e8f0',
                        fontSize: '0.8rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        py: 2,
                      }
                    }
                  >
                    { column.label }
                  </TableCell>
                ))
              }
              {
                actions && (onView || onEdit || onDelete) && (
                  <TableCell
                    align="right"
                    sx={
                      {
                        fontWeight: 600,
                        color: '#475569',
                        backgroundColor: '#f8fafc',
                        borderBottom: '1px solid #e2e8f0',
                        fontSize: '0.8rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        py: 2,
                      }
                    }
                  >
                    Дії
                  </TableCell>
                )
              }
            </TableRow>
          </TableHead>
          <TableBody>
            {
              data.map((row) => (
                <TableRow
                  key={ getRowId(row) }
                  hover
                  onClick={ () => onRowClick?.(row) }
                  sx={
                    {
                      cursor: onRowClick ? 'pointer' : 'default',
                      '&:hover': { backgroundColor: '#f8fafc' },
                      '&:last-child td': { borderBottom: 0 },
                    }
                  }
                >
                  {
                    columns.map((column) => (
                      <TableCell
                        key={ String(column.id) }
                        align={ column.align || 'left' }
                        sx={
                          {
                            py: 2,
                            color: '#334155',
                            borderBottom: '1px solid #f1f5f9',
                          }
                        }
                      >
                        { getCellValue(row, column) }
                      </TableCell>
                    ))
                  }
                  {
                    actions && (onView || onEdit || onDelete) && (
                      <TableCell
                        align="right"
                        sx={
                          {
                            py: 2,
                            borderBottom: '1px solid #f1f5f9',
                          }
                        }
                      >
                        <Box sx={ { display: 'flex', justifyContent: 'flex-end', gap: 0.5 } }>
                          {
                            onView && (
                              <Tooltip title="Переглянути">
                                <IconButton
                                  size="small"
                                  onClick={
                                    (e) => {
                                      e.stopPropagation();
                                      onView(row);
                                    }
                                  }
                                  sx={
                                    {
                                      color: '#64748b',
                                      '&:hover': {
                                        color: '#3b82f6',
                                        backgroundColor: '#eff6ff',
                                      },
                                    }
                                  }
                                >
                                  <VisibilityIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )
                          }
                          {
                            onEdit && (
                              <Tooltip title="Редагувати">
                                <IconButton
                                  size="small"
                                  onClick={
                                    (e) => {
                                      e.stopPropagation();
                                      onEdit(row);
                                    }
                                  }
                                  sx={
                                    {
                                      color: '#64748b',
                                      '&:hover': {
                                        color: '#16a34a',
                                        backgroundColor: '#f0fdf4',
                                      },
                                    }
                                  }
                                >
                                  <EditIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )
                          }
                          {
                            onDelete && (
                              <Tooltip title="Видалити">
                                <IconButton
                                  size="small"
                                  onClick={
                                    (e) => {
                                      e.stopPropagation();
                                      onDelete(row);
                                    }
                                  }
                                  sx={
                                    {
                                      color: '#64748b',
                                      '&:hover': {
                                        color: '#ef4444',
                                        backgroundColor: '#fef2f2',
                                      },
                                    }
                                  }
                                >
                                  <DeleteIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )
                          }
                        </Box>
                      </TableCell>
                    )
                  }
                </TableRow>
              ))
            }
          </TableBody>
        </Table>
      </TableContainer>
      {
        pagination && pagination.meta.totalPages > 1 && (
          <Box
            sx={
              {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 2.5,
                borderTop: '1px solid #f1f5f9',
                backgroundColor: '#fafafa',
              }
            }
          >
            <Typography variant="body2" sx={ { color: '#64748b' } }>
              Показано { data.length } з { pagination.meta.total } записів
            </Typography>
            <Pagination
              count={ pagination.meta.totalPages }
              page={ pagination.meta.page }
              onChange={ (_, page) => pagination.onPageChange(page) }
              color="primary"
              shape="rounded"
              sx={
                {
                  '& .MuiPaginationItem-root': {
                    fontWeight: 500,
                  },
                  '& .Mui-selected': {
                    backgroundColor: '#16a34a !important',
                  },
                }
              }
            />
          </Box>
        )
      }
    </Paper>
  );
};

export default AdminDataTable;
