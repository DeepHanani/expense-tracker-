import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';
import { getCategoryInfo } from '@/lib/constants';

interface CategoryChartProps {
  categoryBreakdown: Record<string, number>;
}

const COLORS = [
  'hsl(221, 83%, 53%)',  // chart-1 - primary blue
  'hsl(142, 76%, 36%)',  // chart-2 - green
  'hsl(25, 95%, 53%)',   // chart-3 - orange
  'hsl(262, 83%, 58%)',  // chart-4 - purple
  'hsl(340, 82%, 52%)',  // chart-5 - pink
  'hsl(200, 80%, 50%)',  // cyan
  'hsl(45, 93%, 47%)',   // yellow
  'hsl(280, 60%, 50%)',  // violet
];

export function CategoryChart({ categoryBreakdown }: CategoryChartProps) {
  const data = Object.entries(categoryBreakdown).map(([category, amount]) => ({
    name: getCategoryInfo(category).label,
    value: amount,
    icon: getCategoryInfo(category).icon,
  }));

  const total = data.reduce((sum, item) => sum + item.value, 0);

  if (data.length === 0) {
    return (
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PieChartIcon className="w-5 h-5" />
            Spending by Category
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <p>No expenses this month</p>
            <p className="text-sm mt-1">Add your first expense to see the breakdown</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PieChartIcon className="w-5 h-5" />
          Spending by Category
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                }}
                formatter={(value: number) => [
                  `$${value.toFixed(2)} (${((value / total) * 100).toFixed(1)}%)`,
                  'Amount'
                ]}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value) => (
                  <span className="text-sm text-foreground">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-2 mt-4">
          {data.sort((a, b) => b.value - a.value).slice(0, 5).map((item, index) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: COLORS[data.findIndex(d => d.name === item.name) % COLORS.length] }}
                />
                <span className="text-sm text-foreground">{item.icon} {item.name}</span>
              </div>
              <span className="text-sm font-medium text-foreground">
                ${item.value.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
