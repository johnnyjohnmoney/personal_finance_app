export const TRANSACTION_TYPES = {
  INCOME: "income" as const,
  EXPENSE: "expense" as const,
};

export const ACCOUNT_TYPES = {
  CHECKING: "checking" as const,
  SAVINGS: "savings" as const,
  CREDIT: "credit" as const,
  INVESTMENT: "investment" as const,
  CASH: "cash" as const,
};

export const BUDGET_PERIODS = {
  WEEKLY: "weekly" as const,
  MONTHLY: "monthly" as const,
  YEARLY: "yearly" as const,
};

export const DEFAULT_CATEGORIES = {
  INCOME: [
    { name: "Salary", color: "#10b981", icon: "💼" },
    { name: "Freelance", color: "#3b82f6", icon: "💻" },
    { name: "Investment", color: "#8b5cf6", icon: "📈" },
    { name: "Other Income", color: "#06b6d4", icon: "💰" },
  ],
  EXPENSE: [
    { name: "Food & Dining", color: "#f59e0b", icon: "🍽️" },
    { name: "Transportation", color: "#ef4444", icon: "🚗" },
    { name: "Shopping", color: "#ec4899", icon: "🛍️" },
    { name: "Entertainment", color: "#8b5cf6", icon: "🎬" },
    { name: "Bills & Utilities", color: "#6b7280", icon: "📋" },
    { name: "Healthcare", color: "#10b981", icon: "🏥" },
    { name: "Education", color: "#3b82f6", icon: "📚" },
    { name: "Travel", color: "#06b6d4", icon: "✈️" },
    { name: "Other Expenses", color: "#64748b", icon: "📦" },
  ],
};

export const CURRENCIES = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
];

export const DEFAULT_CURRENCY = "USD";
