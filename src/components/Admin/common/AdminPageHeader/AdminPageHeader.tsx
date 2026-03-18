import AddIcon from '@mui/icons-material/Add';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

type AdminPageHeaderProps = {
  title: string;
  subtitle?: string;
  onAdd?: () => void;
  addLabel?: string;
};

const AdminPageHeader = ({
  title,
  subtitle,
  onAdd,
  addLabel = 'Додати',
}: AdminPageHeaderProps) => {
  return (
    <Box
      sx={
        {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          mb: 4,
        }
      }
    >
      <Box>
        <Typography
          variant="h4"
          sx={
            {
              fontWeight: 700,
              color: '#1e293b',
              letterSpacing: '-0.02em',
            }
          }
        >
          { title }
        </Typography>
        {
          subtitle && (
            <Typography
              variant="body2"
              sx={ { color: '#64748b', mt: 0.5 } }
            >
              { subtitle }
            </Typography>
          )
        }
      </Box>
      {
        onAdd && (
          <Button
            variant="contained"
            startIcon={ <AddIcon /> }
            onClick={ onAdd }
            sx={
              {
                background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                boxShadow: '0 4px 14px 0 rgb(22 163 74 / 0.3)',
                px: 3,
                py: 1,
                '&:hover': {
                  background: 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
                  boxShadow: '0 6px 20px 0 rgb(22 163 74 / 0.4)',
                },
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
