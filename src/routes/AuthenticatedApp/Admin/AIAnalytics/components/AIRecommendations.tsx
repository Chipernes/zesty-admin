import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import InfoIcon from '@mui/icons-material/Info';
import WarningIcon from '@mui/icons-material/Warning';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Alert,
  AlertTitle,
  Chip,
  Stack,
} from '@mui/material';
import type { AiRecommendation } from '../../../../../generated/zesty.types';

type AIRecommendationsProps = {
  recommendations: AiRecommendation[];
  summary: string;
};

const getAlertSeverity = (type: string): 'warning' | 'success' | 'info' => {
  switch (type) {
    case 'warning':
      return 'warning';
    case 'success':
      return 'success';
    default:
      return 'info';
  }
};

const getIcon = (type: string) => {
  switch (type) {
    case 'warning':
      return <WarningIcon />;
    case 'success':
      return <CheckCircleIcon />;
    default:
      return <InfoIcon />;
  }
};

export const AIRecommendations = ({ recommendations, summary }: AIRecommendationsProps) => {
  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        AI Рекомендації
      </Typography>

      <Card sx={ { mb: 3, bgcolor: 'primary.main' } }>
        <CardContent>
          <Typography variant="subtitle2" gutterBottom sx={ { color: 'white' } }>
            Загальний аналіз
          </Typography>
          <Typography variant="body2" sx={ { color: 'white' } }>{ summary }</Typography>
        </CardContent>
      </Card>

      <Stack spacing={ 2 }>
        {
          recommendations.map((rec, index) => (
            <Alert
              key={ index }
              severity={ getAlertSeverity(rec.type) }
              icon={ getIcon(rec.type) }
              sx={ { alignItems: 'flex-start' } }
            >
              <AlertTitle sx={ { display: 'flex', alignItems: 'center', gap: 1 } }>
                { rec.title }
                {
                  rec.dishId && (
                    <Chip label="Страва" size="small" variant="outlined" />
                  )
                }
              </AlertTitle>
              <Typography variant="body2" sx={ { mb: 1 } }>
                { rec.description }
              </Typography>
              {
                rec.suggestedAction && (
                  <Typography
                    variant="body2"
                    sx={ { fontStyle: 'italic', color: 'text.secondary' } }
                  >
                💡 { rec.suggestedAction }
                  </Typography>
                )
              }
            </Alert>
          ))
        }
      </Stack>

      {
        recommendations.length === 0 && (
          <Alert severity="success">
            <AlertTitle>Чудово!</AlertTitle>
          Немає критичних рекомендацій. Ваше меню оптимізовано.
          </Alert>
        )
      }
    </Box>
  );
};
