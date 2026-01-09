import { TrendingUp, TrendingDown, Receipt, Calendar } from 'lucide-react';

interface StatsCardsProps {
  stats: {
    currentMonthTotal: number;
    lastMonthTotal: number;
    percentChange: number;
    expenseCount: number;
  };
}

export function StatsCards({ stats }: StatsCardsProps) {
  const currentMonth = new Date().toLocaleString('default', { month: 'long' });
  const isIncrease = stats.percentChange > 0;

  const cards = [
    {
      title: `${currentMonth} Spending`,
      value: `$${stats.currentMonthTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      subtitle: `${Math.abs(stats.percentChange).toFixed(1)}% ${isIncrease ? 'more' : 'less'} than last month`,
      icon: isIncrease ? TrendingUp : TrendingDown,
      gradient: 'gradient-expense',
      textColor: 'text-expense-foreground',
    },
    {
      title: 'Last Month',
      value: `$${stats.lastMonthTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      subtitle: 'Total spending',
      icon: Calendar,
      gradient: 'gradient-accent',
      textColor: 'text-accent-foreground',
    },
    {
      title: 'Transactions',
      value: stats.expenseCount.toString(),
      subtitle: 'This month',
      icon: Receipt,
      gradient: 'gradient-primary',
      textColor: 'text-primary-foreground',
    },
    {
      title: 'Daily Average',
      value: `$${(stats.currentMonthTotal / new Date().getDate()).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      subtitle: 'Based on this month',
      icon: TrendingUp,
      gradient: 'bg-gradient-to-br from-purple-500 to-purple-600',
      textColor: 'text-white',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <div
          key={card.title}
          className={`stat-card ${card.gradient} ${card.textColor} animate-slide-up`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium opacity-90">{card.title}</p>
              <p className="text-3xl font-display font-bold mt-1">{card.value}</p>
              <p className="text-sm opacity-75 mt-1">{card.subtitle}</p>
            </div>
            <card.icon className="w-8 h-8 opacity-75" />
          </div>
        </div>
      ))}
    </div>
  );
}
