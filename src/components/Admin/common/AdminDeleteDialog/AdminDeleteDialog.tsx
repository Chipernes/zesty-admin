import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

type AdminDeleteDialogProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  loading?: boolean;
};

const AdminDeleteDialog = ({
  open,
  onClose,
  onConfirm,
  title = 'Підтвердження видалення',
  message = 'Ви впевнені, що хочете видалити цей елемент? Цю дію неможливо скасувати.',
  loading = false,
}: AdminDeleteDialogProps) => {
  return (
    <Dialog open={ open } onClose={ onClose } maxWidth="xs" fullWidth>
      <DialogTitle sx={ { fontWeight: 600 } }>{ title }</DialogTitle>
      <DialogContent>
        <DialogContentText>{ message }</DialogContentText>
      </DialogContent>
      <DialogActions sx={ { p: 2, pt: 0 } }>
        <Button onClick={ onClose } disabled={ loading } sx={ { textTransform: 'none' } }>
          Скасувати
        </Button>
        <Button
          onClick={ onConfirm }
          variant="contained"
          color="error"
          disabled={ loading }
          sx={ { textTransform: 'none' } }
        >
          { loading ? 'Видалення...' : 'Видалити' }
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AdminDeleteDialog;
