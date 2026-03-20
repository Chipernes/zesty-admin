import RefreshIcon from '@mui/icons-material/Refresh';
import { Box, Grid, Typography, CircularProgress, Alert, Button } from '@mui/material';
import { useAIAnalytics, useAIChat, useDishSorting } from './AIAnalytics.hooks';
import { AIChat } from './components/AIChat';
import { AIRecommendations } from './components/AIRecommendations';
import { DataExplanation } from './components/DataExplanation';
import { ProfitabilityTable } from './components/ProfitabilityTable';
import { StatsCards } from './components/StatsCards';

export const AIAnalytics = () => {
  const { analysis, loading, error, refetch } = useAIAnalytics();
  const {
    messages,
    sendMessage,
    clearMessages,
    loading: chatLoading,
    aiStatus,
    rateLimitReset,
  } = useAIChat();
  const {
    sortedDishes,
    sortField,
    sortOrder,
    filterMenu,
    menuOptions,
    handleSort,
    setFilterMenu,
  } = useDishSorting(analysis?.dishes);

  if (loading && !analysis) {
    return (
      <Box sx={ { display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 } }>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={ { m: 2 } }>
        Помилка завантаження даних: { error.message }
      </Alert>
    );
  }

  if (!analysis) {
    return (
      <Alert severity="info" sx={ { m: 2 } }>
        Немає даних для аналізу
      </Alert>
    );
  }

  return (
    <Box sx={ { p: 3 } }>
      <Box sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 } }>
        <Typography variant="h4" fontWeight="bold">
          AI Аналітика
        </Typography>
        <Button
          variant="outlined"
          startIcon={ <RefreshIcon /> }
          onClick={ () => refetch() }
          disabled={ loading }
        >
          Оновити
        </Button>
      </Box>

      <DataExplanation />

      <Box sx={ { mb: 4 } }>
        <StatsCards stats={ analysis.stats } />
      </Box>

      <Grid container spacing={ 3 }>
        <Grid size={ { xs: 12, lg: 8 } }>
          <Box sx={ { mb: 3 } }>
            <ProfitabilityTable
              dishes={ sortedDishes }
              sortField={ sortField }
              sortOrder={ sortOrder }
              filterMenu={ filterMenu }
              menuOptions={ menuOptions }
              onSort={ handleSort }
              onFilterChange={ setFilterMenu }
            />
          </Box>
          <AIRecommendations
            recommendations={ analysis.recommendations }
            summary={ analysis.summary }
          />
        </Grid>
        <Grid size={ { xs: 12, lg: 4 } }>
          <AIChat
            messages={ messages }
            onSendMessage={ sendMessage }
            onClearMessages={ clearMessages }
            loading={ chatLoading }
            aiStatus={ aiStatus }
            rateLimitReset={ rateLimitReset }
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default AIAnalytics;
