import { Warning as WarningIcon } from '@mui/icons-material';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Alert,
  Snackbar,
} from '@mui/material';
import useDeleteConfirmDialog from './DeleteConfirmDialog.hook.ts';
import { DeleteConfirmDialogProps } from './DeleteConfirmDialog.types.ts';

const DeleteConfirmDialog = ({ open, onClose, order, onSuccess }: DeleteConfirmDialogProps) => {
  const {
    handleDelete,
    deleteOrderLoading,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    error,
    setError,
  } = useDeleteConfirmDialog(order._id, onSuccess, onClose);

  return (
    <>
      <Dialog open={ open } onClose={ onClose } maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box className="flex items-center gap-2">
            <WarningIcon color="error" />
            <Typography variant="h6">Confirm Delete</Typography>
          </Box>
        </DialogTitle>

        <DialogContent>
          {
            error && (
              <Alert severity="error" className="mb-4" onClose={ () => setError('') }>
                { error }
              </Alert>
            )
          }

          <Typography variant="body1" className="mb-4">
            Are you sure you want to delete this order? This action cannot be undone.
          </Typography>

          <Box className="bg-gray-100 p-4 rounded">
            <Typography variant="body2" color="text.secondary">
              Order ID
            </Typography>
            <Typography variant="body1" className="font-semibold mb-2">
              #{ order._id.slice(-6) }
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Table
            </Typography>
            <Typography variant="body1" className="font-semibold mb-2">
              { order.table.name } (Table { order.table.number })
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Total Price
            </Typography>
            <Typography variant="body1" className="font-semibold">
              ${ order.totalPrice.toFixed(2) }
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions className="px-6 py-4">
          <Button onClick={ onClose } variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={ handleDelete }
            variant="contained"
            color="error"
            disabled={ deleteOrderLoading }
          >
            { deleteOrderLoading ? 'Deleting...' : 'Delete Order' }
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={ snackbarOpen }
        autoHideDuration={ 3000 }
        onClose={ () => setSnackbarOpen(false) }
        message={ snackbarMessage }
      />
    </>
  );
};

export default DeleteConfirmDialog;
