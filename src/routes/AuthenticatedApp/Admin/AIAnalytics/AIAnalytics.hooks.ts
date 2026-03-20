import { useLazyQuery, useQuery } from '@apollo/client';
import { useState, useCallback } from 'react';
import { ASK_AI } from '../../../../basics/graphql/queries/aiAnalytics/askAI';
import { GET_AI_ANALYSIS } from '../../../../basics/graphql/queries/aiAnalytics/getAIAnalysis';
import type {
  AIAnalysisResult,
  AIChatResponse,
  DishProfitability,
} from '../../../../generated/zesty.types';

export type SortField = 'dishTitle' | 'price' | 'cost' | 'margin' | 'marginPercent' | 'salesCount' | 'totalProfit';
export type SortOrder = 'asc' | 'desc';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
};

export const useAIAnalytics = () => {
  const { data, loading, error, refetch } = useQuery<{ getAIAnalysis: AIAnalysisResult }>(
    GET_AI_ANALYSIS,
    { fetchPolicy: 'cache-and-network' },
  );

  return {
    analysis: data?.getAIAnalysis,
    loading,
    error,
    refetch,
  };
};

export type AIStatus = 'ready' | 'loading' | 'rate_limited' | 'error';

export const useAIChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [aiStatus, setAIStatus] = useState<AIStatus>('ready');
  const [rateLimitReset, setRateLimitReset] = useState<Date | null>(null);
  const [askAI, { loading }] = useLazyQuery<{ askAI: AIChatResponse }>(ASK_AI);

  const sendMessage = useCallback(async (question: string) => {
    const userMessage: ChatMessage = {
      role: 'user',
      content: question,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setAIStatus('loading');

    try {
      const result = await askAI({ variables: { question } });
      if (result.data?.askAI) {
        const { response } = result.data.askAI;

        if (response.includes('помилка') || response.includes('недоступний')) {
          setAIStatus('rate_limited');
          setRateLimitReset(new Date(Date.now() + 60000));
        } else {
          setAIStatus('ready');
          setRateLimitReset(null);
        }

        const aiMessage: ChatMessage = {
          role: 'assistant',
          content: response,
          timestamp: result.data.askAI.timestamp,
        };
        setMessages((prev) => [...prev, aiMessage]);
      }
    } catch (err) {
      setAIStatus('error');
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: 'Вибачте, сталася помилка. Спробуйте через хвилину.',
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  }, [askAI]);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    sendMessage,
    clearMessages,
    loading,
    aiStatus,
    rateLimitReset,
  };
};

export const useDishSorting = (dishes: DishProfitability[] | undefined) => {
  const [sortField, setSortField] = useState<SortField>('totalProfit');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [filterMenu, setFilterMenu] = useState<string>('all');

  const handleSort = useCallback((field: SortField) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  }, [sortField]);

  const sortedDishes = dishes
    ? [...dishes]
      .filter((d) => filterMenu === 'all' || d.menuTitle === filterMenu)
      .sort((a, b) => {
        const aVal = a[sortField];
        const bVal = b[sortField];
        if (typeof aVal === 'string' && typeof bVal === 'string') {
          return sortOrder === 'asc'
            ? aVal.localeCompare(bVal)
            : bVal.localeCompare(aVal);
        }
        return sortOrder === 'asc'
          ? (aVal as number) - (bVal as number)
          : (bVal as number) - (aVal as number);
      })
    : [];

  const menuOptions = dishes
    ? ['all', ...new Set(dishes.map((d) => d.menuTitle))]
    : ['all'];

  return {
    sortedDishes,
    sortField,
    sortOrder,
    filterMenu,
    menuOptions,
    handleSort,
    setFilterMenu,
  };
};
