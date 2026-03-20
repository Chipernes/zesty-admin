import { gql } from '@apollo/client';

export const GET_AI_ANALYSIS = gql`
  query GetAIAnalysis {
    getAIAnalysis {
      dishes {
        dishId
        dishTitle
        menuTitle
        price
        cost
        margin
        marginPercent
        salesCount
        totalRevenue
        totalProfit
      }
      stats {
        averageMarginPercent
        totalRevenue
        totalCost
        totalProfit
        totalDishes
        lowMarginDishesCount
        highMarginDishesCount
      }
      recommendations {
        type
        title
        description
        dishId
        suggestedAction
      }
      summary
    }
  }
`;
