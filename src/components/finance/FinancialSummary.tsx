"use client";

import { TrendingUp, TrendingDown, DollarSign, CreditCard } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFinanceStore } from "@/store/finance-store";
import { calculateSummary, formatCurrency } from "@/lib/utils-finance";

interface FinancialSummaryProps {
  period?: string;
}

export function FinancialSummary({
  period = "This Month",
}: FinancialSummaryProps) {
  const { transactions, accounts } = useFinanceStore();
  const summary = calculateSummary(transactions);

  const totalAccountBalance = accounts.reduce(
    (sum, account) => sum + account.balance,
    0
  );

  const summaryCards = [
    {
      title: "Total Income",
      value: summary.totalIncome,
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Total Expenses",
      value: summary.totalExpenses,
      icon: TrendingDown,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      title: "Net Income",
      value: summary.netIncome,
      icon: DollarSign,
      color: summary.netIncome >= 0 ? "text-green-600" : "text-red-600",
      bgColor: summary.netIncome >= 0 ? "bg-green-50" : "bg-red-50",
    },
    {
      title: "Account Balance",
      value: totalAccountBalance,
      icon: CreditCard,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Financial Overview</h2>
        <span className="text-sm text-muted-foreground">{period}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {card.title}
              </CardTitle>
              <div className={`p-2 rounded-md ${card.bgColor}`}>
                <card.icon className={`h-4 w-4 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${card.color}`}>
                {card.title === "Net Income" && card.value >= 0 ? "+" : ""}
                {formatCurrency(Math.abs(card.value))}
              </div>
              <p className="text-xs text-muted-foreground">
                {card.title === "Account Balance"
                  ? "Across all accounts"
                  : period.toLowerCase()}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
