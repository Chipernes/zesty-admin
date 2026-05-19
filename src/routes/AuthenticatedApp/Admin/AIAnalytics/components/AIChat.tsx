import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import PersonIcon from '@mui/icons-material/Person';
import SendIcon from '@mui/icons-material/Send';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import {
  Box,
  Card,
  CardContent,
  TextField,
  IconButton,
  Typography,
  CircularProgress,
  Paper,
  Chip,
  Stack,
  Alert,
} from '@mui/material';
import { useState, useEffect } from 'react';
import type { AIStatus } from '../AIAnalytics.hooks';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
};

type AIChatProps = {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  onClearMessages: () => void;
  loading: boolean;
  aiStatus: AIStatus;
  rateLimitReset: Date | null;
};

const suggestedQuestions = [
  'Які страви найприбутковіші?',
  'Що робити зі стравами з низькою маржею?',
  'Які категорії найпопулярніші?',
  'Порекомендуй зміни в меню',
];

const getStatusColor = (status: AIStatus) => {
  switch (status) {
    case 'ready':
      return 'success';
    case 'loading':
      return 'info';
    case 'rate_limited':
      return 'warning';
    case 'error':
      return 'error';
    default:
      return 'default';
  }
};

const getStatusText = (status: AIStatus) => {
  switch (status) {
    case 'ready':
      return 'Готовий';
    case 'loading':
      return 'Обробка...';
    case 'rate_limited':
      return 'Ліміт запитів';
    case 'error':
      return 'Помилка';
    default:
      return 'Невідомо';
  }
};

export const AIChat = ({
  messages,
  onSendMessage,
  onClearMessages,
  loading,
  aiStatus,
  rateLimitReset,
}: AIChatProps) => {
  const [input, setInput] = useState('');
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    if (rateLimitReset) {
      const interval = setInterval(() => {
        const remaining = Math.max(0, Math.ceil((rateLimitReset.getTime() - Date.now()) / 1000));
        setCountdown(remaining);
        if (remaining === 0) {
          clearInterval(interval);
          setCountdown(null);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
    setCountdown(null);
    return undefined;
  }, [rateLimitReset]);

  const handleSend = () => {
    if (input.trim() && !loading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestedQuestion = (question: string) => {
    if (!loading) {
      onSendMessage(question);
    }
  };

  return (
    <Card sx={ { height: '100%', maxHeight: 600, display: 'flex', flexDirection: 'column' } }>
      <CardContent sx={ { pb: 1 } }>
        <Box sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }>
          <Typography variant="h6" sx={ { display: 'flex', alignItems: 'center', gap: 1 } }>
            <SmartToyIcon color="primary" />
            AI Асистент
          </Typography>
          <Box sx={ { display: 'flex', alignItems: 'center', gap: 1 } }>
            <Chip
              label={ getStatusText(aiStatus) }
              color={ getStatusColor(aiStatus) }
              size="small"
              variant="outlined"
            />
            {
              messages.length > 0 && (
                <IconButton size="small" onClick={ onClearMessages } title="Очистити чат">
                  <DeleteOutlineIcon />
                </IconButton>
              )
            }
          </Box>
        </Box>

        {
          aiStatus === 'rate_limited' && countdown !== null && countdown > 0 && (
            <Alert severity="warning" sx={ { mt: 1, py: 0 } }>
              <Typography variant="caption">
              Ліміт запитів. Спробуйте через { countdown } сек.
              </Typography>
            </Alert>
          )
        }

        <Typography variant="caption" color="text.secondary" sx={ { display: 'block', mt: 1 } }>
          Powered by Groq (Llama 3.1)
        </Typography>
      </CardContent>

      <Box
        sx={
          {
            flex: 1,
            minHeight: 200,
            maxHeight: 400,
            overflow: 'auto',
            px: 2,
            py: 1,
            bgcolor: 'grey.50',
          }
        }
      >
        {
          messages.length === 0 ? (
            <Box sx={ { textAlign: 'center', py: 3 } }>
              <SmartToyIcon sx={ { fontSize: 40, color: 'grey.400', mb: 1 } } />
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Задайте питання про ваш ресторан
              </Typography>
              <Stack
                direction="row"
                spacing={ 1 }
                flexWrap="wrap"
                justifyContent="center"
                sx={ { mt: 2, gap: 1 } }
              >
                {
                  suggestedQuestions.map((q, i) => (
                    <Chip
                      key={ i }
                      label={ q }
                      variant="outlined"
                      size="small"
                      onClick={ () => handleSuggestedQuestion(q) }
                      sx={ { cursor: 'pointer' } }
                      disabled={ loading }
                    />
                  ))
                }
              </Stack>
            </Box>
          ) : (
            <Stack spacing={ 2 }>
              {
                messages.map((msg, index) => (
                  <Box
                    key={ index }
                    sx={
                      {
                        display: 'flex',
                        justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                      }
                    }
                  >
                    <Paper
                      elevation={ 1 }
                      sx={
                        {
                          p: 1.5,
                          maxWidth: '85%',
                          bgcolor: msg.role === 'user' ? 'primary.main' : 'white',
                          color: msg.role === 'user' ? 'white' : 'text.primary',
                          borderRadius: 2,
                        }
                      }
                    >
                      <Box sx={ { display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 } }>
                        {
                          msg.role === 'user' ? (
                            <PersonIcon fontSize="small" />
                          ) : (
                            <SmartToyIcon fontSize="small" color="primary" />
                          )
                        }
                        <Typography variant="caption">
                          { msg.role === 'user' ? 'Ви' : 'AI Асистент' }
                        </Typography>
                      </Box>
                      <Typography
                        variant="body2"
                        sx={ { whiteSpace: 'pre-wrap', wordBreak: 'break-word' } }
                      >
                        { msg.content }
                      </Typography>
                    </Paper>
                  </Box>
                ))
              }
              {
                loading && (
                  <Box sx={ { display: 'flex', justifyContent: 'flex-start' } }>
                    <Paper elevation={ 1 } sx={ { p: 1.5, bgcolor: 'white', borderRadius: 2 } }>
                      <Box sx={ { display: 'flex', alignItems: 'center', gap: 1 } }>
                        <CircularProgress size={ 16 } />
                        <Typography variant="body2" color="text.secondary">
                          AI думає...
                        </Typography>
                      </Box>
                    </Paper>
                  </Box>
                )
              }
            </Stack>
          )
        }
      </Box>

      <CardContent sx={ { pt: 1 } }>
        <Box sx={ { display: 'flex', gap: 1 } }>
          <TextField
            fullWidth
            size="small"
            placeholder="Задайте питання..."
            value={ input }
            onChange={ (e) => setInput(e.target.value) }
            onKeyPress={ handleKeyPress }
            disabled={ loading }
            multiline
            maxRows={ 3 }
          />
          <IconButton
            color="primary"
            onClick={ handleSend }
            disabled={ !input.trim() || loading }
          >
            <SendIcon />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};
