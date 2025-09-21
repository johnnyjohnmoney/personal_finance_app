"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useFinanceStore } from "@/store/finance-store";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { FinancialSummary } from "@/components/finance/FinancialSummary";
import { TransactionList } from "@/components/finance/TransactionList";
import { TransactionForm } from "@/components/finance/TransactionForm";
import { ExpenseChart } from "@/components/finance/ExpenseChart";
import { useState } from "react";

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { initializeDefaultData } = useFinanceStore();
  const [showTransactionForm, setShowTransactionForm] = useState(false);

  useEffect(() => {
    if (status === "loading") return; // Still loading

    if (!session) {
      // Not authenticated, redirect to landing page
      router.push("/landing");
      return;
    }

    // User is authenticated, initialize data
    initializeDefaultData();
  }, [session, status, router, initializeDefaultData]);

  // Show loading while checking authentication
  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // If not authenticated, show nothing (will redirect)
  if (!session) {
    return null;
  }

  // Authenticated user sees the dashboard
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {session.user?.name}! Here's an overview of your
            finances.
          </p>
        </div>
        <Dialog
          open={showTransactionForm}
          onOpenChange={setShowTransactionForm}
        >
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Transaction
            </Button>
          </DialogTrigger>
          <DialogContent>
            <TransactionForm onSuccess={() => setShowTransactionForm(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Financial Summary */}
      <FinancialSummary />

      {/* Charts and Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ExpenseChart />
        <TransactionList limit={5} />
      </div>
    </div>
  );
}
