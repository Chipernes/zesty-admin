import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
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
      <Box sx={ { display: 'flex', justifyContent: 'center', py: 4 } }>
        <CircularProgress />
      </Box>
    );
  }

  if (data.length === 0) {
    return (
      <Paper sx={ { p: 4, textAlign: 'center' } }>
        <Typography color="text.secondary">{ emptyMessage }</Typography>
      </Paper>
    );
  }

  return (
    <Paper>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={ { backgroundColor: '#f9fafb' } }>
              {
                columns.map((column) => (
                  <TableCell
                    key={ String(column.id) }
                    align={ column.align || 'left' }
                    sx={
                      {
                        minWidth: column.minWidth,
                        fontWeight: 600,
                        color: '#374151',
                      }
                    }
                  >
                    { column.label }
                  </TableCell>
                ))
              }
              {
                actions && (onEdit || onDelete) && (
                  <TableCell align="right" sx={ { fontWeight: 600, color: '#374151' } }>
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
                      '&:hover': { backgroundColor: '#f3f4f6' },
                    }
                  }
                >
                  {
                    columns.map((column) => (
                      <TableCell key={ String(column.id) } align={ column.align || 'left' }>
                        { getCellValue(row, column) }
                      </TableCell>
                    ))
                  }
                  {
                    actions && (onEdit || onDelete) && (
                      <TableCell align="right">
                        <Box sx={ { display: 'flex', justifyContent: 'flex-end', gap: 1 } }>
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
                                  sx={ { color: '#2563eb' } }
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
                                  sx={ { color: '#dc2626' } }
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
          <Box sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 } }>
            <Typography variant="body2" color="text.secondary">
              Показано { data.length } з { pagination.meta.total } записів
            </Typography>
            <Pagination
              count={ pagination.meta.totalPages }
              page={ pagination.meta.page }
              onChange={ (_, page) => pagination.onPageChange(page) }
              color="primary"
              shape="rounded"
            />
          </Box>
        )
      }
    </Paper>
  );
};

export default AdminDataTable;
