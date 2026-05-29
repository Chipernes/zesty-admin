export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
};

export type AiAnalysisResult = {
  __typename?: 'AIAnalysisResult';
  dishes: Array<DishProfitability>;
  recommendations: Array<AiRecommendation>;
  stats: ProfitabilityStats;
  summary: Scalars['String']['output'];
};

export type AiChatResponse = {
  __typename?: 'AIChatResponse';
  response: Scalars['String']['output'];
  timestamp: Scalars['String']['output'];
};

export type AiRecommendation = {
  __typename?: 'AIRecommendation';
  description: Scalars['String']['output'];
  dishId?: Maybe<Scalars['String']['output']>;
  suggestedAction?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  type: Scalars['String']['output'];
};

export type AuthResponse = {
  __typename?: 'AuthResponse';
  accessToken: Scalars['String']['output'];
  role: UserRole;
  userId: Scalars['String']['output'];
};

export type CreateDishIngredientInput = {
  dish: Scalars['String']['input'];
  ingredient?: InputMaybe<Scalars['String']['input']>;
  quantity: Scalars['Float']['input'];
  semiFinishedProduct?: InputMaybe<Scalars['String']['input']>;
};

export type CreateDishInput = {
  allergens?: InputMaybe<Array<Scalars['String']['input']>>;
  calories?: InputMaybe<Scalars['Int']['input']>;
  description: Scalars['String']['input'];
  menu: Scalars['String']['input'];
  photo: Scalars['String']['input'];
  preparationTime?: InputMaybe<Scalars['Int']['input']>;
  price: Scalars['Float']['input'];
  status: DishStatus;
  title: Scalars['String']['input'];
  weight?: InputMaybe<Scalars['Int']['input']>;
};

export type CreateExpenseInput = {
  amount: Scalars['Float']['input'];
  attachmentUrl?: InputMaybe<Scalars['String']['input']>;
  category: ExpenseCategory;
  date: Scalars['DateTime']['input'];
  description: Scalars['String']['input'];
  invoiceNumber?: InputMaybe<Scalars['String']['input']>;
  supplier?: InputMaybe<Scalars['String']['input']>;
};

export type CreateIncomeInput = {
  amount: Scalars['Float']['input'];
  category: IncomeCategory;
  date: Scalars['DateTime']['input'];
  description: Scalars['String']['input'];
  referenceNumber?: InputMaybe<Scalars['String']['input']>;
  source?: InputMaybe<Scalars['String']['input']>;
};

export type CreateIngredientInput = {
  batchNote?: InputMaybe<Scalars['String']['input']>;
  costPerUnit?: InputMaybe<Scalars['Float']['input']>;
  created?: InputMaybe<Scalars['DateTime']['input']>;
  expiryDate?: InputMaybe<Scalars['DateTime']['input']>;
  isAllergic: Scalars['Boolean']['input'];
  minStockLevel?: InputMaybe<Scalars['Float']['input']>;
  photo?: InputMaybe<Scalars['String']['input']>;
  receivedDate?: InputMaybe<Scalars['DateTime']['input']>;
  stock: Scalars['Float']['input'];
  storageConditions?: InputMaybe<Scalars['String']['input']>;
  supplier?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  unit: IngredientUnit;
  updated?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CreateMenuInput = {
  title: Scalars['String']['input'];
  type: Scalars['String']['input'];
};

export type CreateOrderDishInput = {
  dish: Scalars['String']['input'];
  order: Scalars['String']['input'];
  paymentMethod?: OrderPaymentMethod;
  price?: InputMaybe<Scalars['Float']['input']>;
  quantity?: Scalars['Float']['input'];
  source?: InputMaybe<OrderDishSource>;
  staff: Scalars['String']['input'];
  status?: OrderDishStatus;
};

export type CreateOrderInput = {
  paymentMethod?: OrderPaymentMethod;
  staff: Scalars['String']['input'];
  status?: OrderStatus;
  table: Scalars['String']['input'];
  totalPrice?: Scalars['Float']['input'];
};

export type CreateReceiptInput = {
  issued: Scalars['DateTime']['input'];
  orderId: Scalars['String']['input'];
  paid: Scalars['DateTime']['input'];
  paymentMethod: ReceiptPaymentMethod;
  staff: Scalars['String']['input'];
  status: ReceiptStatus;
  table: Scalars['String']['input'];
  total: Scalars['Float']['input'];
};

export type CreateSalaryPaymentInput = {
  baseAmount: Scalars['Float']['input'];
  bonuses?: InputMaybe<Scalars['Float']['input']>;
  deductions?: InputMaybe<Scalars['Float']['input']>;
  hoursWorked?: InputMaybe<Scalars['Float']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  periodEnd: Scalars['DateTime']['input'];
  periodStart: Scalars['DateTime']['input'];
  shiftsWorked?: InputMaybe<Scalars['Float']['input']>;
  staff: Scalars['String']['input'];
};

export type CreateSemiFinishedProductInput = {
  costPerUnit?: InputMaybe<Scalars['Float']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  expiryDate?: InputMaybe<Scalars['DateTime']['input']>;
  outputQuantity?: InputMaybe<Scalars['Float']['input']>;
  photo?: InputMaybe<Scalars['String']['input']>;
  productionDate?: InputMaybe<Scalars['DateTime']['input']>;
  recipe?: InputMaybe<Array<RecipeItemInput>>;
  shelfLifeHours?: InputMaybe<Scalars['Float']['input']>;
  stock: Scalars['Float']['input'];
  storageConditions?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  unit: IngredientUnit;
};

export type CreateStaffInput = {
  address: Scalars['String']['input'];
  bankAccount?: InputMaybe<Scalars['String']['input']>;
  bankName?: InputMaybe<Scalars['String']['input']>;
  baseSalary?: InputMaybe<Scalars['Float']['input']>;
  firstName: Scalars['String']['input'];
  gender: Gender;
  lastName: Scalars['String']['input'];
  phoneNumber: Scalars['String']['input'];
  photo?: InputMaybe<Scalars['String']['input']>;
  position: StaffPosition;
  salaryType?: InputMaybe<SalaryType>;
  status: StaffStatus;
};

export type CreateTableInput = {
  assignedWaiterId?: InputMaybe<Scalars['String']['input']>;
  capacity: Scalars['Int']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  number: Scalars['Int']['input'];
  section: TableSection;
  status: TableStatus;
};

export type CreateUserInput = {
  email: Scalars['String']['input'];
  login: Scalars['String']['input'];
  password: Scalars['String']['input'];
  role: UserRole;
};

export type DailyRevenueItem = {
  __typename?: 'DailyRevenueItem';
  date: Scalars['String']['output'];
  expenses: Scalars['Float']['output'];
  ordersCount: Scalars['Int']['output'];
  revenue: Scalars['Float']['output'];
};

export type Dish = {
  __typename?: 'Dish';
  _id: Scalars['String']['output'];
  allergens: Array<Scalars['String']['output']>;
  calories?: Maybe<Scalars['Int']['output']>;
  created: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  likes: Scalars['Int']['output'];
  menu: Menu;
  photo: Scalars['String']['output'];
  preparationTime?: Maybe<Scalars['Int']['output']>;
  price: Scalars['Float']['output'];
  status: DishStatus;
  title: Scalars['String']['output'];
  updated: Scalars['DateTime']['output'];
  weight?: Maybe<Scalars['Int']['output']>;
};

export type DishAvailability = {
  __typename?: 'DishAvailability';
  dishId: Scalars['String']['output'];
  isAvailable: Scalars['Boolean']['output'];
  missingItems: Array<MissingItem>;
};

export type DishIngredient = {
  __typename?: 'DishIngredient';
  _id: Scalars['String']['output'];
  created: Scalars['DateTime']['output'];
  dish: Dish;
  ingredient?: Maybe<Ingredient>;
  quantity: Scalars['Float']['output'];
  semiFinishedProduct?: Maybe<SemiFinishedProduct>;
  updated: Scalars['DateTime']['output'];
};

export type DishIngredientItemInput = {
  ingredient?: InputMaybe<Scalars['String']['input']>;
  quantity: Scalars['Float']['input'];
  semiFinishedProduct?: InputMaybe<Scalars['String']['input']>;
};

export type DishProfitability = {
  __typename?: 'DishProfitability';
  cost: Scalars['Float']['output'];
  dishId: Scalars['String']['output'];
  dishTitle: Scalars['String']['output'];
  margin: Scalars['Float']['output'];
  marginPercent: Scalars['Float']['output'];
  menuTitle: Scalars['String']['output'];
  price: Scalars['Float']['output'];
  salesCount: Scalars['Int']['output'];
  totalProfit: Scalars['Float']['output'];
  totalRevenue: Scalars['Float']['output'];
};

export enum DishStatus {
  ARCHIVED = 'ARCHIVED',
  AVAILABLE = 'AVAILABLE',
  COMING_SOON = 'COMING_SOON',
  HIDDEN = 'HIDDEN',
  OUT_OF_STOCK = 'OUT_OF_STOCK',
  SEASONAL = 'SEASONAL',
  SPECIAL = 'SPECIAL'
}

export type Expense = {
  __typename?: 'Expense';
  _id: Scalars['String']['output'];
  amount: Scalars['Float']['output'];
  attachmentUrl?: Maybe<Scalars['String']['output']>;
  category: ExpenseCategory;
  created: Scalars['DateTime']['output'];
  date: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  invoiceNumber?: Maybe<Scalars['String']['output']>;
  supplier?: Maybe<Scalars['String']['output']>;
  updated: Scalars['DateTime']['output'];
};

export type ExpenseByCategory = {
  __typename?: 'ExpenseByCategory';
  category: ExpenseCategory;
  percentage: Scalars['Float']['output'];
  total: Scalars['Float']['output'];
};

export enum ExpenseCategory {
  EQUIPMENT_MAINTENANCE = 'EQUIPMENT_MAINTENANCE',
  INGREDIENTS = 'INGREDIENTS',
  MARKETING = 'MARKETING',
  OTHER = 'OTHER',
  RENT = 'RENT',
  SALARIES = 'SALARIES',
  UTILITIES = 'UTILITIES'
}

export type ExpenseFilterInput = {
  category?: InputMaybe<ExpenseCategory>;
  dateFrom?: InputMaybe<Scalars['DateTime']['input']>;
  dateTo?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ExpenseStats = {
  __typename?: 'ExpenseStats';
  thisMonthTotal: Scalars['Float']['output'];
  topCategory: Scalars['String']['output'];
};

export type FinancialDashboard = {
  __typename?: 'FinancialDashboard';
  averageOrderValue: Scalars['Float']['output'];
  netProfit: Scalars['Float']['output'];
  pendingPayments: Scalars['Int']['output'];
  pendingPaymentsAmount: Scalars['Float']['output'];
  totalExpenses: Scalars['Float']['output'];
  totalOrders: Scalars['Int']['output'];
  totalRevenue: Scalars['Float']['output'];
  totalSalaries: Scalars['Float']['output'];
};

export enum Gender {
  FEMALE = 'FEMALE',
  MALE = 'MALE'
}

export type Income = {
  __typename?: 'Income';
  _id: Scalars['String']['output'];
  amount: Scalars['Float']['output'];
  category: IncomeCategory;
  created: Scalars['DateTime']['output'];
  date: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  referenceNumber?: Maybe<Scalars['String']['output']>;
  source?: Maybe<Scalars['String']['output']>;
  updated: Scalars['DateTime']['output'];
};

export enum IncomeCategory {
  CATERING = 'CATERING',
  EVENTS = 'EVENTS',
  OTHER = 'OTHER',
  SALES = 'SALES'
}

export type IncomeFilterInput = {
  category?: InputMaybe<IncomeCategory>;
  dateFrom?: InputMaybe<Scalars['DateTime']['input']>;
  dateTo?: InputMaybe<Scalars['DateTime']['input']>;
};

export type IncomeStats = {
  __typename?: 'IncomeStats';
  thisMonthTotal: Scalars['Float']['output'];
  topCategory: Scalars['String']['output'];
};

export type Ingredient = {
  __typename?: 'Ingredient';
  _id: Scalars['String']['output'];
  batchNote?: Maybe<Scalars['String']['output']>;
  costPerUnit: Scalars['Float']['output'];
  created: Scalars['DateTime']['output'];
  expiryDate?: Maybe<Scalars['DateTime']['output']>;
  isAllergic: Scalars['Boolean']['output'];
  minStockLevel: Scalars['Float']['output'];
  photo?: Maybe<Scalars['String']['output']>;
  receivedDate?: Maybe<Scalars['DateTime']['output']>;
  stock: Scalars['Float']['output'];
  storageConditions?: Maybe<Scalars['String']['output']>;
  supplier?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  unit: IngredientUnit;
  updated: Scalars['DateTime']['output'];
};

export enum IngredientUnit {
  GRAM = 'GRAM',
  KILOGRAM = 'KILOGRAM',
  LITER = 'LITER',
  MILLILITER = 'MILLILITER',
  PIECE = 'PIECE'
}

export type Menu = {
  __typename?: 'Menu';
  _id: Scalars['String']['output'];
  created: Scalars['DateTime']['output'];
  title: Scalars['String']['output'];
  type?: Maybe<Scalars['String']['output']>;
  updated: Scalars['DateTime']['output'];
};

export type MissingItem = {
  __typename?: 'MissingItem';
  available: Scalars['Float']['output'];
  itemId: Scalars['String']['output'];
  itemTitle: Scalars['String']['output'];
  itemType: Scalars['String']['output'];
  required: Scalars['Float']['output'];
  unit: Scalars['String']['output'];
};

export type MonthlyFinancialSummary = {
  __typename?: 'MonthlyFinancialSummary';
  month: Scalars['Int']['output'];
  monthName: Scalars['String']['output'];
  netProfit: Scalars['Float']['output'];
  profitMargin: Scalars['Float']['output'];
  totalExpenses: Scalars['Float']['output'];
  totalRevenue: Scalars['Float']['output'];
  totalSalaries: Scalars['Float']['output'];
  year: Scalars['Int']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  bulkUpdateOrderDishesStatus: Array<OrderDish>;
  createDish: Dish;
  createDishIngredient: DishIngredient;
  createExpense: Expense;
  createIncome: Income;
  createIngredient: Ingredient;
  createMenu: Menu;
  createOrder: Order;
  createOrderDish: OrderDish;
  createReceipt: Receipt;
  createSalaryPayment: SalaryPayment;
  createSemiFinishedProduct: SemiFinishedProduct;
  createStaff: Staff;
  createTable: Table;
  createUser: User;
  deductItemsForDish: Scalars['Boolean']['output'];
  likeDish: Dish;
  markSalaryPaymentAsPaid: SalaryPayment;
  produceSemiFinishedProduct: SemiFinishedProduct;
  refresh: RefreshResponse;
  removeDish: Dish;
  removeDishIngredient: DishIngredient;
  removeExpense: Expense;
  removeIncome: Income;
  removeIngredient: Ingredient;
  removeMenu: Menu;
  removeOrder: Order;
  removeOrderDish: OrderDish;
  removeReceipt: Receipt;
  removeSalaryPayment: SalaryPayment;
  removeSemiFinishedProduct: SemiFinishedProduct;
  removeStaff: Staff;
  removeTable: Table;
  removeUser: User;
  setDishIngredients: Array<DishIngredient>;
  signIn: AuthResponse;
  signUp: User;
  updateDish: Dish;
  updateDishIngredient: DishIngredient;
  updateExpense: Expense;
  updateIncome: Income;
  updateIngredient: Ingredient;
  updateIngredientStock: Ingredient;
  updateMenu: Menu;
  updateOrder: Order;
  updateOrderDish: OrderDish;
  updateOrderDishStatus: OrderDish;
  updateReceipt: Receipt;
  updateSalaryPayment: SalaryPayment;
  updateSemiFinishedProduct: SemiFinishedProduct;
  updateSemiFinishedProductStock: SemiFinishedProduct;
  updateStaff: Staff;
  updateTable: Table;
  updateUser: User;
};


export type MutationBulkUpdateOrderDishesStatusArgs = {
  ids: Array<Scalars['String']['input']>;
  status: OrderDishStatus;
};


export type MutationCreateDishArgs = {
  createDishInput: CreateDishInput;
};


export type MutationCreateDishIngredientArgs = {
  createDishIngredientInput: CreateDishIngredientInput;
};


export type MutationCreateExpenseArgs = {
  createExpenseInput: CreateExpenseInput;
};


export type MutationCreateIncomeArgs = {
  createIncomeInput: CreateIncomeInput;
};


export type MutationCreateIngredientArgs = {
  createIngredientInput: CreateIngredientInput;
};


export type MutationCreateMenuArgs = {
  createMenuInput: CreateMenuInput;
};


export type MutationCreateOrderArgs = {
  createOrderInput: CreateOrderInput;
};


export type MutationCreateOrderDishArgs = {
  createOrderDishInput: CreateOrderDishInput;
};


export type MutationCreateReceiptArgs = {
  createReceiptInput: CreateReceiptInput;
};


export type MutationCreateSalaryPaymentArgs = {
  createSalaryPaymentInput: CreateSalaryPaymentInput;
};


export type MutationCreateSemiFinishedProductArgs = {
  input: CreateSemiFinishedProductInput;
};


export type MutationCreateStaffArgs = {
  createStaffInput: CreateStaffInput;
};


export type MutationCreateTableArgs = {
  createTableInput: CreateTableInput;
};


export type MutationCreateUserArgs = {
  createUserInput: CreateUserInput;
};


export type MutationDeductItemsForDishArgs = {
  dishId: Scalars['String']['input'];
  quantity?: InputMaybe<Scalars['Float']['input']>;
};


export type MutationLikeDishArgs = {
  id: Scalars['String']['input'];
};


export type MutationMarkSalaryPaymentAsPaidArgs = {
  id: Scalars['String']['input'];
};


export type MutationProduceSemiFinishedProductArgs = {
  input: ProduceSemiFinishedProductInput;
};


export type MutationRemoveDishArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveDishIngredientArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveExpenseArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveIncomeArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveIngredientArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveMenuArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveOrderArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveOrderDishArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveReceiptArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveSalaryPaymentArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveSemiFinishedProductArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveStaffArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveTableArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveUserArgs = {
  id: Scalars['String']['input'];
};


export type MutationSetDishIngredientsArgs = {
  input: SetDishIngredientsInput;
};


export type MutationSignInArgs = {
  signInInput: SignInInput;
};


export type MutationSignUpArgs = {
  createUserInput: CreateUserInput;
};


export type MutationUpdateDishArgs = {
  id: Scalars['String']['input'];
  updateDishInput: UpdateDishInput;
};


export type MutationUpdateDishIngredientArgs = {
  id: Scalars['String']['input'];
  updateDishIngredientInput: UpdateDishIngredientInput;
};


export type MutationUpdateExpenseArgs = {
  id: Scalars['String']['input'];
  updateExpenseInput: UpdateExpenseInput;
};


export type MutationUpdateIncomeArgs = {
  id: Scalars['String']['input'];
  updateIncomeInput: UpdateIncomeInput;
};


export type MutationUpdateIngredientArgs = {
  id: Scalars['String']['input'];
  updateIngredientInput: UpdateIngredientInput;
};


export type MutationUpdateIngredientStockArgs = {
  id: Scalars['String']['input'];
  quantity: Scalars['Float']['input'];
};


export type MutationUpdateMenuArgs = {
  id: Scalars['String']['input'];
  updateMenuInput: UpdateMenuInput;
};


export type MutationUpdateOrderArgs = {
  id: Scalars['String']['input'];
  updateOrderInput: UpdateOrderInput;
};


export type MutationUpdateOrderDishArgs = {
  id: Scalars['String']['input'];
  updateOrderDishInput: UpdateOrderDishInput;
};


export type MutationUpdateOrderDishStatusArgs = {
  id: Scalars['String']['input'];
  status: OrderDishStatus;
};


export type MutationUpdateReceiptArgs = {
  id: Scalars['String']['input'];
  updateReceiptInput: UpdateReceiptInput;
};


export type MutationUpdateSalaryPaymentArgs = {
  id: Scalars['String']['input'];
  updateSalaryPaymentInput: UpdateSalaryPaymentInput;
};


export type MutationUpdateSemiFinishedProductArgs = {
  id: Scalars['String']['input'];
  input: UpdateSemiFinishedProductInput;
};


export type MutationUpdateSemiFinishedProductStockArgs = {
  id: Scalars['String']['input'];
  quantity: Scalars['Float']['input'];
};


export type MutationUpdateStaffArgs = {
  id: Scalars['String']['input'];
  updateStaffInput: UpdateStaffInput;
};


export type MutationUpdateTableArgs = {
  id: Scalars['String']['input'];
  updateTableInput: UpdateTableInput;
};


export type MutationUpdateUserArgs = {
  updateUserInput: UpdateUserInput;
};

export type Order = {
  __typename?: 'Order';
  _id: Scalars['String']['output'];
  completed: Scalars['DateTime']['output'];
  created: Scalars['DateTime']['output'];
  paymentMethod: OrderPaymentMethod;
  staff: Staff;
  status: OrderStatus;
  table: Table;
  totalPrice: Scalars['Float']['output'];
  updated: Scalars['DateTime']['output'];
};

export type OrderDish = {
  __typename?: 'OrderDish';
  _id: Scalars['String']['output'];
  created: Scalars['DateTime']['output'];
  dish: Dish;
  order: Order;
  paymentMethod?: Maybe<OrderPaymentMethod>;
  prepared?: Maybe<Scalars['DateTime']['output']>;
  price: Scalars['Float']['output'];
  quantity: Scalars['Float']['output'];
  source?: Maybe<OrderDishSource>;
  staff: Staff;
  status: OrderDishStatus;
  updated: Scalars['DateTime']['output'];
};

export enum OrderDishSource {
  BAR = 'BAR',
  WAITER = 'WAITER'
}

export enum OrderDishStatus {
  CANCELLED = 'CANCELLED',
  COOKING = 'COOKING',
  PENDING = 'PENDING',
  READY = 'READY',
  SERVED = 'SERVED'
}

export type OrderFilterInput = {
  excludeStatuses?: InputMaybe<Array<OrderStatus>>;
  statuses?: InputMaybe<Array<OrderStatus>>;
};

export enum OrderPaymentMethod {
  CARD = 'CARD',
  CASH = 'CASH',
  MIXED = 'MIXED'
}

export enum OrderStatus {
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
  IN_PROGRESS = 'IN_PROGRESS',
  OPEN = 'OPEN'
}

export type PaginatedExpenseResponse = {
  __typename?: 'PaginatedExpenseResponse';
  items: Array<Expense>;
  meta: PaginationMeta;
  stats: ExpenseStats;
};

export type PaginatedIncomeResponse = {
  __typename?: 'PaginatedIncomeResponse';
  items: Array<Income>;
  meta: PaginationMeta;
  stats: IncomeStats;
};

export type PaginatedOrderResponse = {
  __typename?: 'PaginatedOrderResponse';
  items: Array<Order>;
  meta: PaginationMeta;
};

export type PaginatedSalaryPaymentResponse = {
  __typename?: 'PaginatedSalaryPaymentResponse';
  items: Array<SalaryPayment>;
  meta: PaginationMeta;
};

export type PaginatedStaffResponse = {
  __typename?: 'PaginatedStaffResponse';
  items: Array<Staff>;
  meta: PaginationMeta;
};

export type PaginationInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
};

export type PaginationMeta = {
  __typename?: 'PaginationMeta';
  hasNextPage: Scalars['Boolean']['output'];
  hasPrevPage: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  page: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export enum PaymentStatus {
  CANCELLED = 'CANCELLED',
  PAID = 'PAID',
  PENDING = 'PENDING'
}

export type ProduceSemiFinishedProductInput = {
  batches?: InputMaybe<Scalars['Int']['input']>;
  semiFinishedProductId: Scalars['String']['input'];
  shelfLifeHours?: InputMaybe<Scalars['Float']['input']>;
};

export type ProfitLossReport = {
  __typename?: 'ProfitLossReport';
  expensesByCategory: Array<ExpenseByCategory>;
  grossProfit: Scalars['Float']['output'];
  netProfit: Scalars['Float']['output'];
  periodEnd: Scalars['DateTime']['output'];
  periodStart: Scalars['DateTime']['output'];
  totalExpenses: Scalars['Float']['output'];
  totalRevenue: Scalars['Float']['output'];
  totalSalaries: Scalars['Float']['output'];
};

export type ProfitabilityStats = {
  __typename?: 'ProfitabilityStats';
  averageMarginPercent: Scalars['Float']['output'];
  highMarginDishesCount: Scalars['Int']['output'];
  lowMarginDishesCount: Scalars['Int']['output'];
  totalCost: Scalars['Float']['output'];
  totalDishes: Scalars['Int']['output'];
  totalProfit: Scalars['Float']['output'];
  totalRevenue: Scalars['Float']['output'];
};

export type Query = {
  __typename?: 'Query';
  askAI: AiChatResponse;
  barOrderDishes: Array<OrderDish>;
  checkDishAvailability: DishAvailability;
  checkMultipleDishesAvailability: Array<DishAvailability>;
  expiringSoonSemiFinishedProducts: Array<SemiFinishedProduct>;
  findAllDishIngredients: Array<DishIngredient>;
  findAllDishes: Array<Dish>;
  findAllExpenses: Array<Expense>;
  findAllExpensesPaginated: PaginatedExpenseResponse;
  findAllIncomes: Array<Income>;
  findAllIncomesPaginated: PaginatedIncomeResponse;
  findAllIngredients: Array<Ingredient>;
  findAllMenus: Array<Menu>;
  findAllOrderDishes: Array<OrderDish>;
  findAllOrders: Array<Order>;
  findAllOrdersPaginated: PaginatedOrderResponse;
  findAllReceipts: Array<Receipt>;
  findAllSalaryPayments: Array<SalaryPayment>;
  findAllSalaryPaymentsPaginated: PaginatedSalaryPaymentResponse;
  findAllStaff: Array<Staff>;
  findAllStaffPaginated: PaginatedStaffResponse;
  findAllTables: Array<Table>;
  findAllUsers: Array<User>;
  findDishIngredientsByDishId: Array<DishIngredient>;
  findLowStockIngredients: Array<Ingredient>;
  findOneDish: Dish;
  findOneDishIngredient: DishIngredient;
  findOneExpense: Expense;
  findOneIncome: Income;
  findOneIngredient: Ingredient;
  findOneMenu: Menu;
  findOneOrder: Order;
  findOneOrderDish: OrderDish;
  findOneReceipt: Receipt;
  findOneSalaryPayment: SalaryPayment;
  findOneStaff: Staff;
  findOneTable: Table;
  findOneUser: User;
  findOrderDishesByOrderIds: Array<OrderDish>;
  findSalaryPaymentsByStaff: Array<SalaryPayment>;
  findUserByEmail: User;
  findUserByLogin: User;
  findUserByLoginOrEmail: User;
  getAIAnalysis: AiAnalysisResult;
  getDailyRevenue: Array<DailyRevenueItem>;
  getDishesWithProfitability: Array<DishProfitability>;
  getExpensesByCategory: Array<ExpenseByCategory>;
  getFinancialDashboard: FinancialDashboard;
  getMonthlyFinancialSummary: Array<MonthlyFinancialSummary>;
  getProfitLossReport: ProfitLossReport;
  getSalaryReport: Array<SalaryReportItem>;
  kitchenOrderDishes: Array<OrderDish>;
  lowStockSemiFinishedProducts: Array<SemiFinishedProduct>;
  semiFinishedProduct: SemiFinishedProduct;
  semiFinishedProducts: Array<SemiFinishedProduct>;
};


export type QueryAskAiArgs = {
  question: Scalars['String']['input'];
};


export type QueryBarOrderDishesArgs = {
  section?: InputMaybe<TableSection>;
  statuses?: InputMaybe<Array<OrderDishStatus>>;
};


export type QueryCheckDishAvailabilityArgs = {
  dishId: Scalars['String']['input'];
};


export type QueryCheckMultipleDishesAvailabilityArgs = {
  dishIds: Array<Scalars['String']['input']>;
};


export type QueryExpiringSoonSemiFinishedProductsArgs = {
  days?: InputMaybe<Scalars['Float']['input']>;
};


export type QueryFindAllExpensesArgs = {
  filter?: InputMaybe<ExpenseFilterInput>;
};


export type QueryFindAllExpensesPaginatedArgs = {
  filter?: InputMaybe<ExpenseFilterInput>;
  pagination?: InputMaybe<PaginationInput>;
};


export type QueryFindAllIncomesArgs = {
  filter?: InputMaybe<IncomeFilterInput>;
};


export type QueryFindAllIncomesPaginatedArgs = {
  filter?: InputMaybe<IncomeFilterInput>;
  pagination?: InputMaybe<PaginationInput>;
};


export type QueryFindAllOrdersPaginatedArgs = {
  filter?: InputMaybe<OrderFilterInput>;
  pagination?: InputMaybe<PaginationInput>;
};


export type QueryFindAllSalaryPaymentsArgs = {
  filter?: InputMaybe<SalaryPaymentFilterInput>;
};


export type QueryFindAllSalaryPaymentsPaginatedArgs = {
  filter?: InputMaybe<SalaryPaymentFilterInput>;
  pagination?: InputMaybe<PaginationInput>;
};


export type QueryFindAllStaffPaginatedArgs = {
  pagination?: InputMaybe<PaginationInput>;
};


export type QueryFindDishIngredientsByDishIdArgs = {
  dishId: Scalars['String']['input'];
};


export type QueryFindOneDishArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneDishIngredientArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneExpenseArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneIncomeArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneIngredientArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneMenuArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneOrderArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneOrderDishArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneReceiptArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneSalaryPaymentArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneStaffArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneTableArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneUserArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOrderDishesByOrderIdsArgs = {
  orderIds: Array<Scalars['String']['input']>;
};


export type QueryFindSalaryPaymentsByStaffArgs = {
  staffId: Scalars['String']['input'];
};


export type QueryFindUserByEmailArgs = {
  email: Scalars['String']['input'];
};


export type QueryFindUserByLoginArgs = {
  login: Scalars['String']['input'];
};


export type QueryFindUserByLoginOrEmailArgs = {
  identifier: Scalars['String']['input'];
};


export type QueryGetDailyRevenueArgs = {
  periodEnd: Scalars['DateTime']['input'];
  periodStart: Scalars['DateTime']['input'];
};


export type QueryGetExpensesByCategoryArgs = {
  periodEnd: Scalars['DateTime']['input'];
  periodStart: Scalars['DateTime']['input'];
};


export type QueryGetFinancialDashboardArgs = {
  periodEnd: Scalars['DateTime']['input'];
  periodStart: Scalars['DateTime']['input'];
};


export type QueryGetMonthlyFinancialSummaryArgs = {
  year: Scalars['Int']['input'];
};


export type QueryGetProfitLossReportArgs = {
  periodEnd: Scalars['DateTime']['input'];
  periodStart: Scalars['DateTime']['input'];
};


export type QueryGetSalaryReportArgs = {
  periodEnd: Scalars['DateTime']['input'];
  periodStart: Scalars['DateTime']['input'];
};


export type QueryKitchenOrderDishesArgs = {
  section?: InputMaybe<TableSection>;
  statuses?: InputMaybe<Array<OrderDishStatus>>;
};


export type QuerySemiFinishedProductArgs = {
  id: Scalars['String']['input'];
};

export type Receipt = {
  __typename?: 'Receipt';
  _id: Scalars['String']['output'];
  created: Scalars['DateTime']['output'];
  issued: Scalars['DateTime']['output'];
  orderId: Scalars['String']['output'];
  paid: Scalars['DateTime']['output'];
  paymentMethod: ReceiptPaymentMethod;
  staff: Staff;
  status: ReceiptStatus;
  table: Table;
  total: Scalars['Float']['output'];
  updated: Scalars['DateTime']['output'];
};

export enum ReceiptPaymentMethod {
  CARD = 'CARD',
  CASH = 'CASH',
  ONLINE = 'ONLINE'
}

export enum ReceiptStatus {
  CANCELLED = 'CANCELLED',
  PAID = 'PAID',
  REFUNDED = 'REFUNDED',
  UNPAID = 'UNPAID'
}

export type RecipeItem = {
  __typename?: 'RecipeItem';
  ingredient: Scalars['String']['output'];
  quantity: Scalars['Float']['output'];
};

export type RecipeItemInput = {
  ingredient: Scalars['String']['input'];
  quantity: Scalars['Float']['input'];
};

export type RefreshResponse = {
  __typename?: 'RefreshResponse';
  accessToken: Scalars['String']['output'];
};

export type SalaryPayment = {
  __typename?: 'SalaryPayment';
  _id: Scalars['String']['output'];
  baseAmount: Scalars['Float']['output'];
  bonuses: Scalars['Float']['output'];
  created: Scalars['DateTime']['output'];
  deductions: Scalars['Float']['output'];
  hoursWorked?: Maybe<Scalars['Float']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  paidAt?: Maybe<Scalars['DateTime']['output']>;
  periodEnd: Scalars['DateTime']['output'];
  periodStart: Scalars['DateTime']['output'];
  shiftsWorked?: Maybe<Scalars['Float']['output']>;
  staff: Staff;
  status: PaymentStatus;
  totalAmount: Scalars['Float']['output'];
  updated: Scalars['DateTime']['output'];
};

export type SalaryPaymentFilterInput = {
  periodFrom?: InputMaybe<Scalars['DateTime']['input']>;
  periodTo?: InputMaybe<Scalars['DateTime']['input']>;
  staffId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<PaymentStatus>;
};

export type SalaryReportItem = {
  __typename?: 'SalaryReportItem';
  paymentsCount: Scalars['Int']['output'];
  staff: Staff;
  totalBonuses: Scalars['Float']['output'];
  totalDeductions: Scalars['Float']['output'];
  totalPaid: Scalars['Float']['output'];
};

export enum SalaryType {
  HOURLY = 'HOURLY',
  MONTHLY = 'MONTHLY',
  SHIFT_BASED = 'SHIFT_BASED'
}

export type SemiFinishedProduct = {
  __typename?: 'SemiFinishedProduct';
  _id: Scalars['String']['output'];
  costPerUnit: Scalars['Float']['output'];
  created: Scalars['DateTime']['output'];
  description?: Maybe<Scalars['String']['output']>;
  expiryDate?: Maybe<Scalars['DateTime']['output']>;
  outputQuantity: Scalars['Float']['output'];
  photo?: Maybe<Scalars['String']['output']>;
  productionDate?: Maybe<Scalars['DateTime']['output']>;
  recipe?: Maybe<Array<RecipeItem>>;
  shelfLifeHours?: Maybe<Scalars['Float']['output']>;
  stock: Scalars['Float']['output'];
  storageConditions?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  unit: IngredientUnit;
  updated: Scalars['DateTime']['output'];
};

export type SetDishIngredientsInput = {
  dishId: Scalars['String']['input'];
  ingredients: Array<DishIngredientItemInput>;
};

export type SignInInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  login?: InputMaybe<Scalars['String']['input']>;
  password: Scalars['String']['input'];
};

export type Staff = {
  __typename?: 'Staff';
  _id: Scalars['String']['output'];
  address: Scalars['String']['output'];
  bankAccount?: Maybe<Scalars['String']['output']>;
  bankName?: Maybe<Scalars['String']['output']>;
  baseSalary?: Maybe<Scalars['Float']['output']>;
  created: Scalars['DateTime']['output'];
  firstName: Scalars['String']['output'];
  gender: Gender;
  hired: Scalars['DateTime']['output'];
  lastName: Scalars['String']['output'];
  phoneNumber: Scalars['String']['output'];
  photo?: Maybe<Scalars['String']['output']>;
  position: StaffPosition;
  salaryType?: Maybe<SalaryType>;
  status: StaffStatus;
  terminated?: Maybe<Scalars['DateTime']['output']>;
  updated: Scalars['DateTime']['output'];
};

export enum StaffPosition {
  ADMIN = 'ADMIN',
  BARTENDER = 'BARTENDER',
  COOK = 'COOK',
  WAITER = 'WAITER'
}

export enum StaffStatus {
  ACTIVE = 'ACTIVE',
  OUT_OF_OFFICE = 'OUT_OF_OFFICE',
  SUSPENDED = 'SUSPENDED',
  TERMINATED = 'TERMINATED'
}

export type Table = {
  __typename?: 'Table';
  _id: Scalars['String']['output'];
  assignedWaiterId?: Maybe<Scalars['String']['output']>;
  capacity: Scalars['Float']['output'];
  created: Scalars['DateTime']['output'];
  name: Scalars['String']['output'];
  number: Scalars['Float']['output'];
  section: TableSection;
  status: TableStatus;
  updated: Scalars['DateTime']['output'];
};

export enum TableSection {
  BAR = 'BAR',
  MAIN_HALL = 'MAIN_HALL',
  TERRACE = 'TERRACE',
  VIP = 'VIP'
}

export enum TableStatus {
  AVAILABLE = 'AVAILABLE',
  OCCUPIED = 'OCCUPIED',
  OUT_OF_SERVICE = 'OUT_OF_SERVICE',
  RESERVED = 'RESERVED'
}

export type UpdateDishIngredientInput = {
  dish?: InputMaybe<Scalars['String']['input']>;
  ingredient?: InputMaybe<Scalars['String']['input']>;
  quantity?: InputMaybe<Scalars['Float']['input']>;
  semiFinishedProduct?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateDishInput = {
  allergens?: InputMaybe<Array<Scalars['String']['input']>>;
  calories?: InputMaybe<Scalars['Int']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  menu?: InputMaybe<Scalars['String']['input']>;
  photo?: InputMaybe<Scalars['String']['input']>;
  preparationTime?: InputMaybe<Scalars['Int']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  status?: InputMaybe<DishStatus>;
  title?: InputMaybe<Scalars['String']['input']>;
  weight?: InputMaybe<Scalars['Int']['input']>;
};

export type UpdateExpenseInput = {
  amount?: InputMaybe<Scalars['Float']['input']>;
  attachmentUrl?: InputMaybe<Scalars['String']['input']>;
  category?: InputMaybe<ExpenseCategory>;
  date?: InputMaybe<Scalars['DateTime']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  invoiceNumber?: InputMaybe<Scalars['String']['input']>;
  supplier?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateIncomeInput = {
  amount?: InputMaybe<Scalars['Float']['input']>;
  category?: InputMaybe<IncomeCategory>;
  date?: InputMaybe<Scalars['DateTime']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  referenceNumber?: InputMaybe<Scalars['String']['input']>;
  source?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateIngredientInput = {
  batchNote?: InputMaybe<Scalars['String']['input']>;
  costPerUnit?: InputMaybe<Scalars['Float']['input']>;
  created?: InputMaybe<Scalars['DateTime']['input']>;
  expiryDate?: InputMaybe<Scalars['DateTime']['input']>;
  isAllergic?: InputMaybe<Scalars['Boolean']['input']>;
  minStockLevel?: InputMaybe<Scalars['Float']['input']>;
  photo?: InputMaybe<Scalars['String']['input']>;
  receivedDate?: InputMaybe<Scalars['DateTime']['input']>;
  stock?: InputMaybe<Scalars['Float']['input']>;
  storageConditions?: InputMaybe<Scalars['String']['input']>;
  supplier?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  unit?: InputMaybe<IngredientUnit>;
  updated?: InputMaybe<Scalars['DateTime']['input']>;
};

export type UpdateMenuInput = {
  title?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateOrderDishInput = {
  dish?: InputMaybe<Scalars['String']['input']>;
  order?: InputMaybe<Scalars['String']['input']>;
  paymentMethod?: InputMaybe<OrderPaymentMethod>;
  price?: InputMaybe<Scalars['Float']['input']>;
  quantity?: InputMaybe<Scalars['Float']['input']>;
  source?: InputMaybe<OrderDishSource>;
  staff?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<OrderDishStatus>;
};

export type UpdateOrderInput = {
  paymentMethod?: InputMaybe<OrderPaymentMethod>;
  staff?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<OrderStatus>;
  table?: InputMaybe<Scalars['String']['input']>;
  totalPrice?: InputMaybe<Scalars['Float']['input']>;
};

export type UpdateReceiptInput = {
  issued?: InputMaybe<Scalars['DateTime']['input']>;
  orderId?: InputMaybe<Scalars['String']['input']>;
  paid?: InputMaybe<Scalars['DateTime']['input']>;
  paymentMethod?: InputMaybe<ReceiptPaymentMethod>;
  staff?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<ReceiptStatus>;
  table?: InputMaybe<Scalars['String']['input']>;
  total?: InputMaybe<Scalars['Float']['input']>;
};

export type UpdateSalaryPaymentInput = {
  baseAmount?: InputMaybe<Scalars['Float']['input']>;
  bonuses?: InputMaybe<Scalars['Float']['input']>;
  deductions?: InputMaybe<Scalars['Float']['input']>;
  hoursWorked?: InputMaybe<Scalars['Float']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  periodEnd?: InputMaybe<Scalars['DateTime']['input']>;
  periodStart?: InputMaybe<Scalars['DateTime']['input']>;
  shiftsWorked?: InputMaybe<Scalars['Float']['input']>;
  staff?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<PaymentStatus>;
};

export type UpdateSemiFinishedProductInput = {
  costPerUnit?: InputMaybe<Scalars['Float']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  expiryDate?: InputMaybe<Scalars['DateTime']['input']>;
  outputQuantity?: InputMaybe<Scalars['Float']['input']>;
  photo?: InputMaybe<Scalars['String']['input']>;
  productionDate?: InputMaybe<Scalars['DateTime']['input']>;
  recipe?: InputMaybe<Array<RecipeItemInput>>;
  shelfLifeHours?: InputMaybe<Scalars['Float']['input']>;
  stock?: InputMaybe<Scalars['Float']['input']>;
  storageConditions?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  unit?: InputMaybe<IngredientUnit>;
};

export type UpdateStaffInput = {
  address?: InputMaybe<Scalars['String']['input']>;
  bankAccount?: InputMaybe<Scalars['String']['input']>;
  bankName?: InputMaybe<Scalars['String']['input']>;
  baseSalary?: InputMaybe<Scalars['Float']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Gender>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  photo?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<StaffPosition>;
  salaryType?: InputMaybe<SalaryType>;
  status?: InputMaybe<StaffStatus>;
};

export type UpdateTableInput = {
  assignedWaiterId?: InputMaybe<Scalars['String']['input']>;
  capacity?: InputMaybe<Scalars['Int']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  number?: InputMaybe<Scalars['Int']['input']>;
  section?: InputMaybe<TableSection>;
  status?: InputMaybe<TableStatus>;
};

export type UpdateUserInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  login?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<UserRole>;
};

export type User = {
  __typename?: 'User';
  _id: Scalars['String']['output'];
  created: Scalars['DateTime']['output'];
  email: Scalars['String']['output'];
  login: Scalars['String']['output'];
  role: UserRole;
  updated: Scalars['DateTime']['output'];
};

export enum UserRole {
  ADMIN = 'ADMIN',
  ADMINISTRATION = 'ADMINISTRATION',
  BAR = 'BAR',
  COOK = 'COOK',
  GUEST = 'GUEST',
  SERVICE = 'SERVICE'
}
