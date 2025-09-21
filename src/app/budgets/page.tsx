"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { BudgetForm } from "@/components/finance/BudgetForm";
import { BudgetList } from "@/components/finance/BudgetList";

export default function BudgetsPage() {
  const [showBudgetForm, setShowBudgetForm] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Budgets</h1>
          <p className="text-muted-foreground">
            Create and track budgets to manage your spending.
          </p>
        </div>
        <Dialog open={showBudgetForm} onOpenChange={setShowBudgetForm}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Budget
            </Button>
          </DialogTrigger>
          <DialogContent>
            <BudgetForm onSuccess={() => setShowBudgetForm(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Budget List */}
      <BudgetList />
    </div>
  );
}
