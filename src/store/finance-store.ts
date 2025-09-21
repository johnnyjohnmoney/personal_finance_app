import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Transaction, Category, Account, Budget, Goal } from "@/types";
import { generateId } from "@/lib/utils-finance";
import { DEFAULT_CATEGORIES } from "@/data/constants";

interface FinanceStore {
  // State
  transactions: Transaction[];
  categories: Category[];
  accounts: Account[];
  budgets: Budget[];
  goals: Goal[];

  // Transaction actions
  addTransaction: (
    transaction: Omit<Transaction, "id" | "createdAt" | "updatedAt">
  ) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;

  // Category actions
  addCategory: (category: Omit<Category, "id" | "createdAt">) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;

  // Account actions
  addAccount: (account: Omit<Account, "id" | "createdAt">) => void;
  updateAccount: (id: string, account: Partial<Account>) => void;
  deleteAccount: (id: string) => void;

  // Budget actions
  addBudget: (budget: Omit<Budget, "id" | "spent" | "createdAt">) => void;
  updateBudget: (id: string, budget: Partial<Budget>) => void;
  deleteBudget: (id: string) => void;

  // Goal actions
  addGoal: (
    goal: Omit<Goal, "id" | "currentAmount" | "isCompleted" | "createdAt">
  ) => void;
  updateGoal: (id: string, goal: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;

  // Utility actions
  initializeDefaultData: () => void;
}

export const useFinanceStore = create<FinanceStore>()(
  persist(
    (set, get) => ({
      // Initial state
      transactions: [],
      categories: [],
      accounts: [],
      budgets: [],
      goals: [],

      // Transaction actions
      addTransaction: (transactionData) => {
        const transaction: Transaction = {
          ...transactionData,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({
          transactions: [...state.transactions, transaction],
        }));
      },

      updateTransaction: (id, updates) => {
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates, updatedAt: new Date() } : t
          ),
        }));
      },

      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        }));
      },

      // Category actions
      addCategory: (categoryData) => {
        const category: Category = {
          ...categoryData,
          id: generateId(),
          createdAt: new Date(),
        };
        set((state) => ({
          categories: [...state.categories, category],
        }));
      },

      updateCategory: (id, updates) => {
        set((state) => ({
          categories: state.categories.map((c) =>
            c.id === id ? { ...c, ...updates } : c
          ),
        }));
      },

      deleteCategory: (id) => {
        set((state) => ({
          categories: state.categories.filter((c) => c.id !== id),
        }));
      },

      // Account actions
      addAccount: (accountData) => {
        const account: Account = {
          ...accountData,
          id: generateId(),
          createdAt: new Date(),
        };
        set((state) => ({
          accounts: [...state.accounts, account],
        }));
      },

      updateAccount: (id, updates) => {
        set((state) => ({
          accounts: state.accounts.map((a) =>
            a.id === id ? { ...a, ...updates } : a
          ),
        }));
      },

      deleteAccount: (id) => {
        set((state) => ({
          accounts: state.accounts.filter((a) => a.id !== id),
        }));
      },

      // Budget actions
      addBudget: (budgetData) => {
        const budget: Budget = {
          ...budgetData,
          id: generateId(),
          spent: 0,
          createdAt: new Date(),
        };
        set((state) => ({
          budgets: [...state.budgets, budget],
        }));
      },

      updateBudget: (id, updates) => {
        set((state) => ({
          budgets: state.budgets.map((b) =>
            b.id === id ? { ...b, ...updates } : b
          ),
        }));
      },

      deleteBudget: (id) => {
        set((state) => ({
          budgets: state.budgets.filter((b) => b.id !== id),
        }));
      },

      // Goal actions
      addGoal: (goalData) => {
        const goal: Goal = {
          ...goalData,
          id: generateId(),
          currentAmount: 0,
          isCompleted: false,
          createdAt: new Date(),
        };
        set((state) => ({
          goals: [...state.goals, goal],
        }));
      },

      updateGoal: (id, updates) => {
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === id ? { ...g, ...updates } : g
          ),
        }));
      },

      deleteGoal: (id) => {
        set((state) => ({
          goals: state.goals.filter((g) => g.id !== id),
        }));
      },

      // Utility actions
      initializeDefaultData: () => {
        const { categories } = get();
        if (categories.length === 0) {
          const defaultCategories: Category[] = [
            ...DEFAULT_CATEGORIES.INCOME.map((cat) => ({
              id: generateId(),
              name: cat.name,
              color: cat.color,
              icon: cat.icon,
              type: "income" as const,
              createdAt: new Date(),
            })),
            ...DEFAULT_CATEGORIES.EXPENSE.map((cat) => ({
              id: generateId(),
              name: cat.name,
              color: cat.color,
              icon: cat.icon,
              type: "expense" as const,
              createdAt: new Date(),
            })),
          ];
          set({ categories: defaultCategories });
        }
      },
    }),
    {
      name: "finance-store",
    }
  )
);
