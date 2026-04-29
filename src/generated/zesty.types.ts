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

export type AuthResponse = {
  __typename?: 'AuthResponse';
  accessToken: Scalars['String']['output'];
  role: UserRole;
  userId: Scalars['String']['output'];
};

export type CreateDishIngredientInput = {
  dish: Scalars['String']['input'];
  ingredient: Scalars['String']['input'];
  quantity: Scalars['Float']['input'];
};

export type CreateDishInput = {
  description: Scalars['String']['input'];
  menu: Scalars['String']['input'];
  photo: Scalars['String']['input'];
  price: Scalars['Float']['input'];
  status: DishStatus;
  title: Scalars['String']['input'];
};

export type CreateIngredientInput = {
  created?: InputMaybe<Scalars['DateTime']['input']>;
  isAllergic: Scalars['Boolean']['input'];
  photo?: InputMaybe<Scalars['String']['input']>;
  stock: Scalars['Float']['input'];
  minStockLevel?: InputMaybe<Scalars['Float']['input']>;
  costPerUnit?: InputMaybe<Scalars['Float']['input']>;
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

export type CreateStaffInput = {
  address: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  gender: Gender;
  lastName: Scalars['String']['input'];
  phoneNumber: Scalars['String']['input'];
  photo?: InputMaybe<Scalars['String']['input']>;
  position: StaffPosition;
  status: StaffStatus;
  baseSalary?: InputMaybe<Scalars['Float']['input']>;
  salaryType?: InputMaybe<SalaryType>;
  bankAccount?: InputMaybe<Scalars['String']['input']>;
  bankName?: InputMaybe<Scalars['String']['input']>;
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

export type Dish = {
  __typename?: 'Dish';
  _id: Scalars['String']['output'];
  created: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  menu: Menu;
  photo: Scalars['String']['output'];
  price: Scalars['Float']['output'];
  status: DishStatus;
  title: Scalars['String']['output'];
  updated: Scalars['DateTime']['output'];
};

export type DishIngredient = {
  __typename?: 'DishIngredient';
  _id: Scalars['String']['output'];
  created: Scalars['DateTime']['output'];
  dish: Dish;
  ingredient?: Maybe<Ingredient>;
  semiFinishedProduct?: Maybe<SemiFinishedProduct>;
  quantity: Scalars['Float']['output'];
  updated: Scalars['DateTime']['output'];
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

export enum Gender {
  FEMALE = 'FEMALE',
  MALE = 'MALE'
}

export type Ingredient = {
  __typename?: 'Ingredient';
  _id: Scalars['String']['output'];
  created: Scalars['DateTime']['output'];
  isAllergic: Scalars['Boolean']['output'];
  photo?: Maybe<Scalars['String']['output']>;
  stock: Scalars['Float']['output'];
  minStockLevel: Scalars['Float']['output'];
  costPerUnit: Scalars['Float']['output'];
  title: Scalars['String']['output'];
  unit: IngredientUnit;
  updated: Scalars['DateTime']['output'];
};

export type MissingItem = {
  __typename?: 'MissingItem';
  itemId: Scalars['String']['output'];
  itemTitle: Scalars['String']['output'];
  itemType: 'ingredient' | 'semiFinishedProduct';
  required: Scalars['Float']['output'];
  available: Scalars['Float']['output'];
  unit: Scalars['String']['output'];
};

export type DishAvailability = {
  __typename?: 'DishAvailability';
  dishId: Scalars['String']['output'];
  isAvailable: Scalars['Boolean']['output'];
  missingItems: MissingItem[];
};

export type DishIngredientItemInput = {
  ingredient?: InputMaybe<Scalars['String']['input']>;
  semiFinishedProduct?: InputMaybe<Scalars['String']['input']>;
  quantity: Scalars['Float']['input'];
};

export type SetDishIngredientsInput = {
  dishId: Scalars['String']['input'];
  ingredients: DishIngredientItemInput[];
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
  type: Scalars['String']['output'];
  updated: Scalars['DateTime']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createDish: Dish;
  createDishIngredient: DishIngredient;
  createIngredient: Ingredient;
  createMenu: Menu;
  createOrder: Order;
  createOrderDish: OrderDish;
  createReceipt: Receipt;
  createStaff: Staff;
  createTable: Table;
  createUser: User;
  refresh: RefreshResponse;
  removeDish: Dish;
  removeDishIngredient: DishIngredient;
  removeIngredient: Ingredient;
  removeMenu: Menu;
  removeOrder: Order;
  removeOrderDish: OrderDish;
  removeReceipt: Receipt;
  removeStaff: Staff;
  removeTable: Table;
  removeUser: User;
  signIn: AuthResponse;
  signUp: User;
  updateDish: Dish;
  updateDishIngredient: DishIngredient;
  updateOrderDishStatus: OrderDish;
  bulkUpdateOrderDishesStatus: Array<OrderDish>;
  updateIngredient: Ingredient;
  updateMenu: Menu;
  updateOrder: Order;
  updateOrderDish: OrderDish;
  updateReceipt: Receipt;
  updateStaff: Staff;
  updateTable: Table;
  updateUser: User;
};


export type MutationCreateDishArgs = {
  createDishInput: CreateDishInput;
};


export type MutationCreateDishIngredientArgs = {
  createDishIngredientInput: CreateDishIngredientInput;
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


export type MutationCreateStaffArgs = {
  createStaffInput: CreateStaffInput;
};


export type MutationCreateTableArgs = {
  createTableInput: CreateTableInput;
};


export type MutationCreateUserArgs = {
  createUserInput: CreateUserInput;
};


export type MutationRemoveDishArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveDishIngredientArgs = {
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


export type MutationRemoveStaffArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveTableArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveUserArgs = {
  id: Scalars['String']['input'];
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


export type MutationUpdateIngredientArgs = {
  id: Scalars['String']['input'];
  updateIngredientInput: UpdateIngredientInput;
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


export type MutationUpdateReceiptArgs = {
  id: Scalars['String']['input'];
  updateReceiptInput: UpdateReceiptInput;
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
  paymentMethod: OrderPaymentMethod;
  prepared?: Maybe<Scalars['DateTime']['output']>;
  price: Scalars['Float']['output'];
  quantity: Scalars['Float']['output'];
  staff: Staff;
  status: OrderDishStatus;
  updated: Scalars['DateTime']['output'];
};

export enum OrderDishStatus {
  CANCELLED = 'CANCELLED',
  COOKING = 'COOKING',
  PENDING = 'PENDING',
  READY = 'READY',
  SERVED = 'SERVED'
}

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

export type Query = {
  __typename?: 'Query';
  findAllDishIngredients: Array<DishIngredient>;
  findAllDishes: Array<Dish>;
  findAllIngredients: Array<Ingredient>;
  findAllMenus: Array<Menu>;
  findAllOrderDishes: Array<OrderDish>;
  findAllOrders: Array<Order>;
  findAllReceipts: Array<Receipt>;
  findAllStaff: Array<Staff>;
  findAllTables: Array<Table>;
  findAllUsers: Array<User>;
  kitchenOrderDishes: Array<OrderDish>;
  findOneDish: Dish;
  findOneDishIngredient: DishIngredient;
  findOneIngredient: Ingredient;
  findOneMenu: Menu;
  findOneOrder: Order;
  findOneOrderDish: OrderDish;
  findOneReceipt: Receipt;
  findOneStaff: Staff;
  findOneTable: Table;
  findOneUser: User;
  findUserByEmail: User;
  findUserByLogin: User;
  findUserByLoginOrEmail: User;
};


export type QueryFindOneDishArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneDishIngredientArgs = {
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


export type QueryFindOneStaffArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneTableArgs = {
  id: Scalars['String']['input'];
};


export type QueryFindOneUserArgs = {
  id: Scalars['String']['input'];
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

export type RefreshResponse = {
  __typename?: 'RefreshResponse';
  accessToken: Scalars['String']['output'];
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
  created: Scalars['DateTime']['output'];
  firstName: Scalars['String']['output'];
  gender: Gender;
  hired: Scalars['DateTime']['output'];
  lastName: Scalars['String']['output'];
  phoneNumber: Scalars['String']['output'];
  photo?: Maybe<Scalars['String']['output']>;
  position: StaffPosition;
  status: StaffStatus;
  terminated?: Maybe<Scalars['DateTime']['output']>;
  updated: Scalars['DateTime']['output'];
  baseSalary?: Maybe<Scalars['Float']['output']>;
  salaryType?: Maybe<SalaryType>;
  bankAccount?: Maybe<Scalars['String']['output']>;
  bankName?: Maybe<Scalars['String']['output']>;
};

export enum StaffPosition {
  ADMIN = 'ADMIN',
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
  assignedWaiterId: Scalars['String']['output'];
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
};

export type UpdateDishInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  menu?: InputMaybe<Scalars['String']['input']>;
  photo?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  status?: InputMaybe<DishStatus>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateIngredientInput = {
  created?: InputMaybe<Scalars['DateTime']['input']>;
  isAllergic?: InputMaybe<Scalars['Boolean']['input']>;
  photo?: InputMaybe<Scalars['String']['input']>;
  stock?: InputMaybe<Scalars['Float']['input']>;
  minStockLevel?: InputMaybe<Scalars['Float']['input']>;
  costPerUnit?: InputMaybe<Scalars['Float']['input']>;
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

export type UpdateStaffInput = {
  address?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Gender>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  photo?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<StaffPosition>;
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
  COOK = 'COOK',
  GUEST = 'GUEST',
  SERVICE = 'SERVICE'
}

// ============ Accounting Types ============

export enum SalaryType {
  HOURLY = 'HOURLY',
  MONTHLY = 'MONTHLY',
  SHIFT_BASED = 'SHIFT_BASED'
}

export enum ExpenseCategory {
  RENT = 'RENT',
  UTILITIES = 'UTILITIES',
  INGREDIENTS = 'INGREDIENTS',
  MARKETING = 'MARKETING',
  EQUIPMENT_MAINTENANCE = 'EQUIPMENT_MAINTENANCE',
  SALARIES = 'SALARIES',
  OTHER = 'OTHER'
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  CANCELLED = 'CANCELLED'
}

export type Expense = {
  __typename?: 'Expense';
  _id: Scalars['String']['output'];
  category: ExpenseCategory;
  amount: Scalars['Float']['output'];
  description: Scalars['String']['output'];
  date: Scalars['DateTime']['output'];
  supplier?: Maybe<Scalars['String']['output']>;
  invoiceNumber?: Maybe<Scalars['String']['output']>;
  attachmentUrl?: Maybe<Scalars['String']['output']>;
  created: Scalars['DateTime']['output'];
  updated: Scalars['DateTime']['output'];
};

export type CreateExpenseInput = {
  category: ExpenseCategory;
  amount: Scalars['Float']['input'];
  description: Scalars['String']['input'];
  date: Scalars['DateTime']['input'];
  supplier?: InputMaybe<Scalars['String']['input']>;
  invoiceNumber?: InputMaybe<Scalars['String']['input']>;
  attachmentUrl?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateExpenseInput = {
  category?: InputMaybe<ExpenseCategory>;
  amount?: InputMaybe<Scalars['Float']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['DateTime']['input']>;
  supplier?: InputMaybe<Scalars['String']['input']>;
  invoiceNumber?: InputMaybe<Scalars['String']['input']>;
  attachmentUrl?: InputMaybe<Scalars['String']['input']>;
};

export type ExpenseFilterInput = {
  category?: InputMaybe<ExpenseCategory>;
  dateFrom?: InputMaybe<Scalars['DateTime']['input']>;
  dateTo?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SalaryPayment = {
  __typename?: 'SalaryPayment';
  _id: Scalars['String']['output'];
  staff: Staff;
  baseAmount: Scalars['Float']['output'];
  bonuses: Scalars['Float']['output'];
  deductions: Scalars['Float']['output'];
  totalAmount: Scalars['Float']['output'];
  periodStart: Scalars['DateTime']['output'];
  periodEnd: Scalars['DateTime']['output'];
  hoursWorked?: Maybe<Scalars['Float']['output']>;
  shiftsWorked?: Maybe<Scalars['Float']['output']>;
  status: PaymentStatus;
  notes?: Maybe<Scalars['String']['output']>;
  paidAt?: Maybe<Scalars['DateTime']['output']>;
  created: Scalars['DateTime']['output'];
  updated: Scalars['DateTime']['output'];
};

export type CreateSalaryPaymentInput = {
  staff: Scalars['String']['input'];
  baseAmount: Scalars['Float']['input'];
  bonuses?: InputMaybe<Scalars['Float']['input']>;
  deductions?: InputMaybe<Scalars['Float']['input']>;
  periodStart: Scalars['DateTime']['input'];
  periodEnd: Scalars['DateTime']['input'];
  hoursWorked?: InputMaybe<Scalars['Float']['input']>;
  shiftsWorked?: InputMaybe<Scalars['Float']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateSalaryPaymentInput = {
  staff?: InputMaybe<Scalars['String']['input']>;
  baseAmount?: InputMaybe<Scalars['Float']['input']>;
  bonuses?: InputMaybe<Scalars['Float']['input']>;
  deductions?: InputMaybe<Scalars['Float']['input']>;
  periodStart?: InputMaybe<Scalars['DateTime']['input']>;
  periodEnd?: InputMaybe<Scalars['DateTime']['input']>;
  hoursWorked?: InputMaybe<Scalars['Float']['input']>;
  shiftsWorked?: InputMaybe<Scalars['Float']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<PaymentStatus>;
};

export type SalaryPaymentFilterInput = {
  staffId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<PaymentStatus>;
  periodFrom?: InputMaybe<Scalars['DateTime']['input']>;
  periodTo?: InputMaybe<Scalars['DateTime']['input']>;
};

// Financial Report Types
export type ExpenseByCategory = {
  __typename?: 'ExpenseByCategory';
  category: ExpenseCategory;
  total: Scalars['Float']['output'];
  percentage: Scalars['Float']['output'];
};

export type ProfitLossReport = {
  __typename?: 'ProfitLossReport';
  totalRevenue: Scalars['Float']['output'];
  totalExpenses: Scalars['Float']['output'];
  totalSalaries: Scalars['Float']['output'];
  grossProfit: Scalars['Float']['output'];
  netProfit: Scalars['Float']['output'];
  expensesByCategory: Array<ExpenseByCategory>;
  periodStart: Scalars['DateTime']['output'];
  periodEnd: Scalars['DateTime']['output'];
};

export type MonthlyFinancialSummary = {
  __typename?: 'MonthlyFinancialSummary';
  year: Scalars['Int']['output'];
  month: Scalars['Int']['output'];
  monthName: Scalars['String']['output'];
  totalRevenue: Scalars['Float']['output'];
  totalExpenses: Scalars['Float']['output'];
  totalSalaries: Scalars['Float']['output'];
  netProfit: Scalars['Float']['output'];
  profitMargin: Scalars['Float']['output'];
};

export type FinancialDashboard = {
  __typename?: 'FinancialDashboard';
  totalRevenue: Scalars['Float']['output'];
  totalExpenses: Scalars['Float']['output'];
  totalSalaries: Scalars['Float']['output'];
  netProfit: Scalars['Float']['output'];
  totalOrders: Scalars['Int']['output'];
  averageOrderValue: Scalars['Float']['output'];
  pendingPayments: Scalars['Int']['output'];
  pendingPaymentsAmount: Scalars['Float']['output'];
};

export type DailyRevenueItem = {
  __typename?: 'DailyRevenueItem';
  date: Scalars['String']['output'];
  revenue: Scalars['Float']['output'];
  expenses: Scalars['Float']['output'];
  ordersCount: Scalars['Int']['output'];
};

// Pagination Types
export type PaginationInput = {
  page?: InputMaybe<Scalars['Int']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type PaginationMeta = {
  __typename?: 'PaginationMeta';
  total: Scalars['Int']['output'];
  page: Scalars['Int']['output'];
  limit: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
  hasNextPage: Scalars['Boolean']['output'];
  hasPrevPage: Scalars['Boolean']['output'];
};

export type PaginatedStaffResponse = {
  __typename?: 'PaginatedStaffResponse';
  items: Staff[];
  meta: PaginationMeta;
};

export type PaginatedExpenseResponse = {
  __typename?: 'PaginatedExpenseResponse';
  items: Expense[];
  meta: PaginationMeta;
};

export type PaginatedSalaryPaymentResponse = {
  __typename?: 'PaginatedSalaryPaymentResponse';
  items: SalaryPayment[];
  meta: PaginationMeta;
};

export type PaginatedOrderResponse = {
  __typename?: 'PaginatedOrderResponse';
  items: Order[];
  meta: PaginationMeta;
};

export type OrderFilterInput = {
  statuses?: InputMaybe<OrderStatus[]>;
  excludeStatuses?: InputMaybe<OrderStatus[]>;
};

// AI Analytics Types
export type DishProfitability = {
  __typename?: 'DishProfitability';
  dishId: Scalars['String']['output'];
  dishTitle: Scalars['String']['output'];
  menuTitle: Scalars['String']['output'];
  price: Scalars['Float']['output'];
  cost: Scalars['Float']['output'];
  margin: Scalars['Float']['output'];
  marginPercent: Scalars['Float']['output'];
  salesCount: Scalars['Int']['output'];
  totalRevenue: Scalars['Float']['output'];
  totalProfit: Scalars['Float']['output'];
};

export type ProfitabilityStats = {
  __typename?: 'ProfitabilityStats';
  averageMarginPercent: Scalars['Float']['output'];
  totalRevenue: Scalars['Float']['output'];
  totalCost: Scalars['Float']['output'];
  totalProfit: Scalars['Float']['output'];
  totalDishes: Scalars['Int']['output'];
  lowMarginDishesCount: Scalars['Int']['output'];
  highMarginDishesCount: Scalars['Int']['output'];
};

export type AIRecommendation = {
  __typename?: 'AIRecommendation';
  type: Scalars['String']['output'];
  title: Scalars['String']['output'];
  description: Scalars['String']['output'];
  dishId?: Maybe<Scalars['String']['output']>;
  suggestedAction?: Maybe<Scalars['String']['output']>;
};

export type AIAnalysisResult = {
  __typename?: 'AIAnalysisResult';
  dishes: DishProfitability[];
  stats: ProfitabilityStats;
  recommendations: AIRecommendation[];
  summary: Scalars['String']['output'];
};

export type AIChatResponse = {
  __typename?: 'AIChatResponse';
  response: Scalars['String']['output'];
  timestamp: Scalars['String']['output'];
};

// ============ Semi-Finished Products Types ============

export type RecipeItem = {
  __typename?: 'RecipeItem';
  ingredient: Scalars['String']['output'];
  quantity: Scalars['Float']['output'];
};

export type RecipeItemInput = {
  ingredient: Scalars['String']['input'];
  quantity: Scalars['Float']['input'];
};

export type SemiFinishedProduct = {
  __typename?: 'SemiFinishedProduct';
  _id: Scalars['String']['output'];
  title: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  unit: IngredientUnit;
  stock: Scalars['Float']['output'];
  productionDate?: Maybe<Scalars['DateTime']['output']>;
  expiryDate?: Maybe<Scalars['DateTime']['output']>;
  storageConditions?: Maybe<Scalars['String']['output']>;
  recipe?: Maybe<RecipeItem[]>;
  outputQuantity: Scalars['Float']['output'];
  photo?: Maybe<Scalars['String']['output']>;
  created: Scalars['DateTime']['output'];
  updated: Scalars['DateTime']['output'];
};

export type CreateSemiFinishedProductInput = {
  title: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  unit: IngredientUnit;
  stock?: InputMaybe<Scalars['Float']['input']>;
  expiryDate?: InputMaybe<Scalars['DateTime']['input']>;
  storageConditions?: InputMaybe<Scalars['String']['input']>;
  recipe?: InputMaybe<RecipeItemInput[]>;
  outputQuantity?: InputMaybe<Scalars['Float']['input']>;
  photo?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateSemiFinishedProductInput = {
  title?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  unit?: InputMaybe<IngredientUnit>;
  stock?: InputMaybe<Scalars['Float']['input']>;
  expiryDate?: InputMaybe<Scalars['DateTime']['input']>;
  storageConditions?: InputMaybe<Scalars['String']['input']>;
  recipe?: InputMaybe<RecipeItemInput[]>;
  outputQuantity?: InputMaybe<Scalars['Float']['input']>;
  photo?: InputMaybe<Scalars['String']['input']>;
};

export type ProduceSemiFinishedProductInput = {
  semiFinishedProductId: Scalars['String']['input'];
  batches?: InputMaybe<Scalars['Int']['input']>;
};
