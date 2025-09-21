"use client";

import { useState } from "react";
import { MoreHorizontal, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useFinanceStore } from "@/store/finance-store";
import {
  formatCurrency,
  formatDate,
  sortTransactionsByDate,
} from "@/lib/utils-finance";
import { Transaction } from "@/types";

interface TransactionListProps {
  limit?: number;
  showActions?: boolean;
  filter?: "all" | "income" | "expense";
}

export function TransactionList({
  limit,
  showActions = true,
  filter = "all",
}: TransactionListProps) {
  const { transactions, deleteTransaction, categories } = useFinanceStore();
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);

  let filteredTransactions = transactions;

  if (filter !== "all") {
    filteredTransactions = transactions.filter((t) => t.type === filter);
  }

  const sortedTransactions = sortTransactionsByDate(filteredTransactions);
  const displayTransactions = limit
    ? sortedTransactions.slice(0, limit)
    : sortedTransactions;

  const getCategoryIcon = (categoryName: string) => {
    const category = categories.find((c) => c.name === categoryName);
    return category?.icon || "📋";
  };

  const getCategoryColor = (categoryName: string) => {
    const category = categories.find((c) => c.name === categoryName);
    return category?.color || "#6b7280";
  };

  const handleDelete = (id: string) => {
    deleteTransaction(id);
  };

  if (displayTransactions.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center text-muted-foreground">
            <p>No transactions found</p>
            <p className="text-sm">Add your first transaction to get started</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {displayTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
            >
              <div className="flex items-center space-x-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium"
                  style={{
                    backgroundColor: getCategoryColor(transaction.category),
                  }}
                >
                  {getCategoryIcon(transaction.category)}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{transaction.description}</p>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <span>{transaction.category}</span>
                    <span>•</span>
                    <span>{formatDate(transaction.date)}</span>
                    {transaction.account && (
                      <>
                        <span>•</span>
                        <span>{transaction.account}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Badge
                  variant={
                    transaction.type === "income" ? "default" : "destructive"
                  }
                >
                  {transaction.type === "income" ? "+" : "-"}
                  {formatCurrency(transaction.amount)}
                </Badge>

                {showActions && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem
                        onClick={() => setSelectedTransaction(transaction)}
                      >
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleDelete(transaction.id)}
                        className="text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>
          ))}
        </div>

        {limit && transactions.length > limit && (
          <div className="text-center mt-4">
            <Button variant="outline" size="sm">
              View All Transactions
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
