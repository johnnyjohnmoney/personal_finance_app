export interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: string;
  type: "income" | "expense";
  date: Date;
  account?: string;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon?: string;
  type: "income" | "expense" | "both";
  description?: string;
  createdAt: Date;
}

export interface Account {
  id: string;
  name: string;
  type: "checking" | "savings" | "credit" | "investment" | "cash";
  balance: number;
  currency: string;
  color?: string;
  isActive: boolean;
  createdAt: Date;
}

export interface Budget {
  id: string;
  name: string;
  amount: number;
  spent: number;
  categories: string[];
  period: "weekly" | "monthly" | "yearly";
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  createdAt: Date;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: Date;
  category?: string;
  description?: string;
  isCompleted: boolean;
  createdAt: Date;
}

export interface Summary {
  totalIncome: number;
  totalExpenses: number;
  netIncome: number;
  accountsTotal: number;
  period: string;
}

export interface ChartData {
  name: string;
  value: number;
  color?: string;
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  net: number;
}

export type TransactionFormData = Omit<
  Transaction,
  "id" | "createdAt" | "updatedAt"
>;
export type CategoryFormData = Omit<Category, "id" | "createdAt">;
export type BudgetFormData = Omit<Budget, "id" | "spent" | "createdAt">;
export type GoalFormData = Omit<
  Goal,
  "id" | "currentAmount" | "isCompleted" | "createdAt"
>;
