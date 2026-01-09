export const EXPENSE_CATEGORIES = [
  { value: 'food', label: 'Food & Dining', icon: '🍔' },
  { value: 'transport', label: 'Transportation', icon: '🚗' },
  { value: 'shopping', label: 'Shopping', icon: '🛍️' },
  { value: 'bills', label: 'Bills & Utilities', icon: '📄' },
  { value: 'entertainment', label: 'Entertainment', icon: '🎬' },
  { value: 'health', label: 'Health & Fitness', icon: '💊' },
  { value: 'education', label: 'Education', icon: '📚' },
  { value: 'travel', label: 'Travel', icon: '✈️' },
  { value: 'groceries', label: 'Groceries', icon: '🛒' },
  { value: 'other', label: 'Other', icon: '📦' },
] as const;

export const getCategoryInfo = (category: string) => {
  return EXPENSE_CATEGORIES.find(c => c.value === category) || { value: category, label: category, icon: '📦' };
};

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
