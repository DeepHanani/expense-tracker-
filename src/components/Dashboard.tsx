import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useExpenses, useMonthlyStats, useMonthlyHistory } from '@/hooks/useExpenses';
import { Header } from './Header';
import { StatsCards } from './StatsCards';
import { AddExpenseForm } from './AddExpenseForm';
import { ExpenseList } from './ExpenseList';
import { MonthlyHistory } from './MonthlyHistory';
import { CategoryChart } from './CategoryChart';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';

export function Dashboard() {
  const { user } = useAuth();
  const { expenses, isLoading, createExpense, deleteExpense } = useExpenses();
  const stats = useMonthlyStats(expenses);
  const monthlyHistory = useMonthlyHistory(expenses);
  const [activeTab, setActiveTab] = useState('overview');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            {[1, 2, 3, 4].map(i => (
              <Skeleton key={i} className="h-32 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-96 rounded-xl" />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8 animate-fade-in">
        <div className="mb-8">
          <h2 className="text-2xl font-display font-bold text-foreground">
            Welcome back{user?.email ? `, ${user.email.split('@')[0]}` : ''}!
          </h2>
          <p className="text-muted-foreground">Here's your expense summary</p>
        </div>

        <StatsCards stats={stats} />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-8">
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="add">Add Expense</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <CategoryChart categoryBreakdown={stats.categoryBreakdown} />
              <ExpenseList 
                expenses={stats.currentMonthExpenses.slice(0, 5)} 
                onDelete={(id) => deleteExpense.mutate(id)}
                title="Recent Expenses"
                showViewAll
                onViewAll={() => setActiveTab('history')}
              />
            </div>
          </TabsContent>

          <TabsContent value="add">
            <AddExpenseForm 
              onSubmit={(data) => createExpense.mutate(data)} 
              isLoading={createExpense.isPending}
            />
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <MonthlyHistory monthlyData={monthlyHistory} />
            <ExpenseList 
              expenses={expenses} 
              onDelete={(id) => deleteExpense.mutate(id)}
              title="All Expenses"
              showFilters
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
