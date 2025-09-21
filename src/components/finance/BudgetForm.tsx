"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useFinanceStore } from "@/store/finance-store";
import { BudgetFormData } from "@/types";

const budgetSchema = z.object({
  name: z.string().min(1, "Budget name is required"),
  amount: z.number().min(0.01, "Amount must be greater than 0"),
  categories: z.array(z.string()).min(1, "At least one category is required"),
  period: z.enum(["weekly", "monthly", "yearly"]),
  startDate: z.date(),
  endDate: z.date(),
  isActive: z.boolean(),
});

interface BudgetFormProps {
  onSuccess?: () => void;
  initialData?: Partial<BudgetFormData>;
}

export function BudgetForm({ onSuccess, initialData }: BudgetFormProps) {
  const { addBudget, categories } = useFinanceStore();

  const form = useForm<BudgetFormData>({
    resolver: zodResolver(budgetSchema),
    defaultValues: {
      name: initialData?.name || "",
      amount: initialData?.amount || 0,
      categories: initialData?.categories || [],
      period: initialData?.period || "monthly",
      startDate: initialData?.startDate || new Date(),
      endDate:
        initialData?.endDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      isActive: initialData?.isActive ?? true,
    },
  });

  const onSubmit = (data: BudgetFormData) => {
    addBudget(data);
    form.reset();
    onSuccess?.();
  };

  const expenseCategories = categories.filter(
    (cat) => cat.type === "expense" || cat.type === "both"
  );

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Create Budget</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Budget Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Monthly Groceries" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Budget Amount</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      {...field}
                      onChange={(e) =>
                        field.onChange(parseFloat(e.target.value) || 0)
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="period"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Budget Period</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select period" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="startDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Start Date</FormLabel>
                  <FormControl>
                    <Input
                      type="date"
                      {...field}
                      value={
                        field.value instanceof Date
                          ? field.value.toISOString().split("T")[0]
                          : ""
                      }
                      onChange={(e) => field.onChange(new Date(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="endDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>End Date</FormLabel>
                  <FormControl>
                    <Input
                      type="date"
                      {...field}
                      value={
                        field.value instanceof Date
                          ? field.value.toISOString().split("T")[0]
                          : ""
                      }
                      onChange={(e) => field.onChange(new Date(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-2">
              <Label>Categories</Label>
              <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
                {expenseCategories.map((category) => (
                  <div
                    key={category.id}
                    className="flex items-center space-x-2"
                  >
                    <input
                      type="checkbox"
                      id={category.id}
                      checked={form.watch("categories").includes(category.name)}
                      onChange={(e) => {
                        const currentCategories = form.getValues("categories");
                        if (e.target.checked) {
                          form.setValue("categories", [
                            ...currentCategories,
                            category.name,
                          ]);
                        } else {
                          form.setValue(
                            "categories",
                            currentCategories.filter((c) => c !== category.name)
                          );
                        }
                      }}
                      className="rounded border-gray-300"
                    />
                    <Label
                      htmlFor={category.id}
                      className="text-sm cursor-pointer"
                    >
                      {category.icon} {category.name}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <Button type="submit" className="w-full">
              Create Budget
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
