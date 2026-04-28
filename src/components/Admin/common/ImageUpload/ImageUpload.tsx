import { upload } from '@imagekit/react';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { useCallback, useState } from 'react';

type AuthParams = {
  token: string;
  expire: number;
  signature: string;
  publicKey: string;
  urlEndpoint: string;
};

type ImageUploadProps = {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  error?: string;
  folder?: string;
};

const ImageUpload = ({
  value,
  onChange,
  label = 'Фото',
  error,
  folder = 'dishes',
}: ImageUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const getAuthParams = async (): Promise<AuthParams> => {
    const response = await fetch(import.meta.env.VITE_UPLOAD_AUTH_ENDPOINT);
    if (!response.ok) {
      throw new Error('Failed to get upload authentication');
    }
    return response.json();
  };

  const handleFileSelect = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setUploadError('Виберіть файл зображення');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Розмір файлу не повинен перевищувати 5MB');
      return;
    }

    setUploading(true);
    setProgress(0);
    setUploadError(null);

    try {
      const authParams = await getAuthParams();

      const result = await upload({
        file,
        fileName: file.name,
        folder: `/${folder}`,
        publicKey: authParams.publicKey,
        token: authParams.token,
        signature: authParams.signature,
        expire: authParams.expire,
        onProgress: (event) => {
          if (event.lengthComputable) {
            setProgress(Math.round((event.loaded / event.total) * 100));
          }
        },
      });

      if (result.url) {
        onChange(result.url);
      }
    } catch {
      setUploadError('Помилка завантаження зображення');
    } finally {
      setUploading(false);
      setProgress(0);
      // Reset file input
      e.target.value = '';
    }
  }, [folder, onChange]);

  const handleRemove = () => {
    onChange('');
    setUploadError(null);
  };

  return (
    <Box>
      <Typography
        sx={ { mb: 1, color: '#64748b', fontSize: '0.875rem', fontWeight: 500 } }
      >
        { label }
      </Typography>

      {
        value ? (
          <Box sx={ { position: 'relative', display: 'inline-block' } }>
            <Box
              component="img"
              src={ value }
              alt="Uploaded"
              sx={
                {
                  width: 200,
                  height: 150,
                  objectFit: 'cover',
                  borderRadius: 2,
                  border: '1px solid #e2e8f0',
                }
              }
            />
            <IconButton
              onClick={ handleRemove }
              sx={
                {
                  position: 'absolute',
                  top: -8,
                  right: -8,
                  backgroundColor: '#ef4444',
                  color: '#fff',
                  '&:hover': { backgroundColor: '#dc2626' },
                  width: 28,
                  height: 28,
                }
              }
            >
              <DeleteIcon sx={ { fontSize: 16 } } />
            </IconButton>
          </Box>
        ) : (
          <Box
            component="label"
            sx={
              {
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                width: 200,
                height: 150,
                border: '2px dashed',
                borderColor: error || uploadError ? '#ef4444' : '#e2e8f0',
                borderRadius: 2,
                cursor: uploading ? 'default' : 'pointer',
                transition: 'all 0.2s',
                backgroundColor: '#f8fafc',
                '&:hover': !uploading ? {
                  borderColor: '#94a3b8',
                  backgroundColor: '#f1f5f9',
                } : {},
              }
            }
          >
            <input
              type="file"
              accept="image/*"
              onChange={ handleFileSelect }
              disabled={ uploading }
              style={ { display: 'none' } }
            />
            {
              uploading ? (
                <>
                  <CircularProgress size={ 32 } sx={ { color: '#16a34a', mb: 1 } } />
                  <Typography sx={ { color: '#64748b', fontSize: '0.875rem' } }>
                    { progress }%
                  </Typography>
                </>
              ) : (
                <>
                  <CloudUploadIcon sx={ { fontSize: 32, color: '#94a3b8', mb: 1 } } />
                  <Typography sx={ { color: '#64748b', fontSize: '0.875rem', textAlign: 'center', px: 2 } }>
                    Натисніть для завантаження
                  </Typography>
                </>
              )
            }
          </Box>
        )
      }

      {
        (error || uploadError) && (
          <Typography sx={ { color: '#ef4444', fontSize: '0.75rem', mt: 0.5 } }>
            { error || uploadError }
          </Typography>
        )
      }
    </Box>
  );
};

export default ImageUpload;
