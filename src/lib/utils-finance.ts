import { Transaction, Summary, ChartData, MonthlyData } from "@/types";
import { format, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";

export function formatCurrency(
  amount: number,
  currency: string = "USD"
): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

export function formatDate(date: Date): string {
  return format(date, "MMM dd, yyyy");
}

export function calculateSummary(transactions: Transaction[]): Summary {
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    totalIncome,
    totalExpenses,
    netIncome: totalIncome - totalExpenses,
    accountsTotal: 0, // This would be calculated from accounts data
    period: "This Month",
  };
}

export function getTransactionsByMonth(
  transactions: Transaction[]
): MonthlyData[] {
  const monthlyData: { [key: string]: MonthlyData } = {};

  transactions.forEach((transaction) => {
    const monthKey = format(transaction.date, "MMM yyyy");

    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = {
        month: monthKey,
        income: 0,
        expenses: 0,
        net: 0,
      };
    }

    if (transaction.type === "income") {
      monthlyData[monthKey].income += transaction.amount;
    } else {
      monthlyData[monthKey].expenses += transaction.amount;
    }

    monthlyData[monthKey].net =
      monthlyData[monthKey].income - monthlyData[monthKey].expenses;
  });

  return Object.values(monthlyData).sort(
    (a, b) => new Date(a.month).getTime() - new Date(b.month).getTime()
  );
}

export function getCategorySpending(transactions: Transaction[]): ChartData[] {
  const categoryData: { [key: string]: number } = {};

  transactions
    .filter((t) => t.type === "expense")
    .forEach((transaction) => {
      categoryData[transaction.category] =
        (categoryData[transaction.category] || 0) + transaction.amount;
    });

  return Object.entries(categoryData).map(([name, value]) => ({
    name,
    value,
  }));
}

export function getTransactionsForMonth(
  transactions: Transaction[],
  date: Date
): Transaction[] {
  const start = startOfMonth(date);
  const end = endOfMonth(date);

  return transactions.filter((transaction) =>
    isWithinInterval(transaction.date, { start, end })
  );
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function sortTransactionsByDate(
  transactions: Transaction[]
): Transaction[] {
  return [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function filterTransactionsByCategory(
  transactions: Transaction[],
  category: string
): Transaction[] {
  return transactions.filter((t) => t.category === category);
}

export function filterTransactionsByType(
  transactions: Transaction[],
  type: "income" | "expense"
): Transaction[] {
  return transactions.filter((t) => t.type === type);
}
