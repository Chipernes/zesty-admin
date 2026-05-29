import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Alert,
} from '@mui/material';

export const DataExplanation = () => {
  const formulas = [
    {
      term: 'Собівартість',
      formula: 'Σ (кількість інгредієнта × ціна за одиницю)',
      example: 'Карбонара: спагетті 6.75 + бекон 28 + яйця 9 + ... = 84.6 грн',
    },
    {
      term: 'Маржа',
      formula: 'Ціна продажу − Собівартість',
      example: '195 − 84.6 = 110.4 грн',
    },
    {
      term: 'Маржа %',
      formula: '(Маржа ÷ Ціна) × 100',
      example: '(110.4 ÷ 195) × 100 = 56.6%',
    },
    {
      term: 'Продажів',
      formula: 'Кількість поданих порцій за останні 30 днів',
      example: 'Тільки страви зі статусом "Подано"',
    },
    {
      term: 'Загальний дохід',
      formula: 'Ціна × Кількість продажів',
      example: '195 × 245 = 47,775 грн',
    },
    {
      term: 'Загальний прибуток',
      formula: 'Маржа × Кількість продажів',
      example: '110.4 × 245 = 27,048 грн',
    },
  ];

  return (
    <Accordion sx={ { mb: 2, bgcolor: 'grey.50' } }>
      <AccordionSummary expandIcon={ <ExpandMoreIcon /> }>
        <Box sx={ { display: 'flex', alignItems: 'center', gap: 1 } }>
          <HelpOutlineIcon color="info" fontSize="small" />
          <Typography variant="body2" color="text.secondary">
            Як розраховуються показники?
          </Typography>
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        <Alert
          severity="info"
          icon={ <InfoOutlinedIcon /> }
          sx={ { mb: 2 } }
        >
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            Чому AI аналітика відрізняється від фінансових звітів?
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <strong>AI аналітика</strong> показує маржинальність страв на основі собівартості інгредієнтів
            за останні 30 днів (тільки подані страви).
            <br />
            <strong>Фінансові звіти</strong> показують реальний грошовий потік: всі доходи
            (включаючи кейтеринг, оренду залу тощо) та всі витрати (оренда, комунальні, зарплати тощо).
          </Typography>
        </Alert>
        <Table size="small">
          <TableBody>
            {
              formulas.map((item) => (
                <TableRow key={ item.term }>
                  <TableCell sx={ { fontWeight: 'bold', width: 150 } }>
                    { item.term }
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" component="code" sx={ { bgcolor: 'grey.100', px: 1, borderRadius: 1 } }>
                      { item.formula }
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption" color="text.secondary">
                      { item.example }
                    </Typography>
                  </TableCell>
                </TableRow>
              ))
            }
          </TableBody>
        </Table>
      </AccordionDetails>
    </Accordion>
  );
};
