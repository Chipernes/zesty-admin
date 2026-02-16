import AddIcon from '@mui/icons-material/Add';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

type AdminPageHeaderProps = {
  title: string;
  onAdd?: () => void;
  addLabel?: string;
};

const AdminPageHeader = ({ title, onAdd, addLabel = 'Додати' }: AdminPageHeaderProps) => {
  return (
    <Box
      sx={
        {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
        }
      }
    >
      <Typography variant="h4" sx={ { fontWeight: 700, color: '#111827' } }>
        { title }
      </Typography>
      {
        onAdd && (
          <Button
            variant="contained"
            startIcon={ <AddIcon /> }
            onClick={ onAdd }
            sx={
              {
                backgroundColor: '#2563eb',
                '&:hover': { backgroundColor: '#1d4ed8' },
                textTransform: 'none',
                fontWeight: 600,
              }
            }
          >
            { addLabel }
          </Button>
        )
      }
    </Box>
  );
};

export default AdminPageHeader;
