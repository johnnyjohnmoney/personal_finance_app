"use client";

import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Edit, Trash2, AlertTriangle } from "lucide-react";
import { useFinanceStore } from "@/store/finance-store";
import { formatCurrency } from "@/lib/utils-finance";
import { Budget } from "@/types";

interface BudgetListProps {
  limit?: number;
}

export function BudgetList({ limit }: BudgetListProps) {
  const { budgets, deleteBudget, transactions } = useFinanceStore();

  // Calculate spent amounts for each budget
  const budgetsWithSpent = budgets.map((budget) => {
    const spent = transactions
      .filter(
        (t) =>
          t.type === "expense" &&
          budget.categories.includes(t.category) &&
          t.date >= budget.startDate &&
          t.date <= budget.endDate
      )
      .reduce((sum, t) => sum + t.amount, 0);

    return { ...budget, spent };
  });

  const displayBudgets = limit
    ? budgetsWithSpent.slice(0, limit)
    : budgetsWithSpent;

  const getProgressColor = (spent: number, amount: number) => {
    const percentage = (spent / amount) * 100;
    if (percentage >= 100) return "bg-red-500";
    if (percentage >= 80) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getBudgetStatus = (spent: number, amount: number) => {
    const percentage = (spent / amount) * 100;
    if (percentage >= 100) return "Over Budget";
    if (percentage >= 80) return "Near Limit";
    return "On Track";
  };

  const getBudgetStatusVariant = (
    spent: number,
    amount: number
  ): "default" | "secondary" | "destructive" | "outline" => {
    const percentage = (spent / amount) * 100;
    if (percentage >= 100) return "destructive";
    if (percentage >= 80) return "secondary";
    return "default";
  };

  if (displayBudgets.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center text-muted-foreground">
            <p>No budgets found</p>
            <p className="text-sm">
              Create your first budget to start tracking your spending
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {displayBudgets.map((budget) => {
        const percentage = Math.min((budget.spent / budget.amount) * 100, 100);
        const remaining = Math.max(budget.amount - budget.spent, 0);

        return (
          <Card key={budget.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="flex items-center space-x-2">
                <CardTitle className="text-lg">{budget.name}</CardTitle>
                <Badge
                  variant={getBudgetStatusVariant(budget.spent, budget.amount)}
                >
                  {getBudgetStatus(budget.spent, budget.amount)}
                </Badge>
                {percentage >= 80 && (
                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                )}
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => deleteBudget(budget.id)}
                    className="text-destructive"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Spent: {formatCurrency(budget.spent)}</span>
                  <span>Budget: {formatCurrency(budget.amount)}</span>
                </div>

                <Progress value={percentage} className="h-2" />

                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{percentage.toFixed(1)}% used</span>
                  <span>Remaining: {formatCurrency(remaining)}</span>
                </div>

                <div className="flex flex-wrap gap-1 mt-2">
                  {budget.categories.map((category) => (
                    <Badge key={category} variant="outline" className="text-xs">
                      {category}
                    </Badge>
                  ))}
                </div>

                <div className="text-xs text-muted-foreground">
                  {budget.period.charAt(0).toUpperCase() +
                    budget.period.slice(1)}{" "}
                  budget • {budget.startDate.toLocaleDateString()} -{" "}
                  {budget.endDate.toLocaleDateString()}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
