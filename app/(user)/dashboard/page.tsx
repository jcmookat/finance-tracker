import { Metadata } from 'next';
import { auth } from '@/auth';
import { getTransactionsByUserId } from '@/lib/data/transaction';
import { getCategoriesByUserId } from '@/lib/data/category';
import { getUserSavingsGoal } from '@/lib/data/user';
import CreateTransactionButtons from '@/components/form/transaction-buttons';
import { type ReactElement } from 'react';
import DashboardClient from './dashboard-client';
import DashboardStats from './dashboard-stats';
import DashboardAnnualSummary from './dashboard-annual-summary';
import DashboardCategoryBreakdown from './dashboard-category-breakdown';
import DashboardSavingsGoal from './dashboard-savings-goal';
import BudgetStatus from './budget-status';
import { ChartEntry } from '@/types';
import {
	calculateTotal,
	getTotalsByKey,
} from '@/lib/utils/transactionHelpers';
import { getCurrentMonthAndYear } from '@/lib/utils/dateHelpers';

export const metadata: Metadata = {
	title: 'Dashboard',
};

export default async function ProfilePage(): Promise<ReactElement> {
	const session = await auth();
	if (!session) {
		throw new Error('User is not authenticated');
	}
	const userId = session.user.id;

	const transactions = await getTransactionsByUserId(userId);

	const groupedData: { [date: string]: ChartEntry } = {};
	for (const txn of transactions) {
		const date = new Date(txn.transactionDate).toISOString().slice(0, 10);
		if (!groupedData[date]) {
			groupedData[date] = { date, INCOME: 0, EXPENSE: 0 };
		}

		// Safely assign amount to INCOME or EXPENSE
		if (txn.type === 'INCOME' || txn.type === 'EXPENSE') {
			groupedData[date][txn.type] += txn.amount;
		}
	}

	const chartData: ChartEntry[] = Object.values(groupedData);
	chartData.sort(
		(a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
	);

	const totalIncome = calculateTotal(transactions, 'INCOME');
	const totalExpense = calculateTotal(transactions, 'EXPENSE');
	const netIncome = totalIncome - totalExpense;

	const userCategories = await getCategoriesByUserId(userId);
	const { month, year } = getCurrentMonthAndYear();
	const thisMonthTransactions = transactions.filter((t) => {
		const date = new Date(t.transactionDate);
		return date.getMonth() + 1 === month && date.getFullYear() === year;
	});
	const thisMonthExpenses = thisMonthTransactions.filter(
		(t) => t.type === 'EXPENSE',
	);
	const monthlySpendByCategory = getTotalsByKey(
		thisMonthExpenses,
		'categoryName',
	);
	const monthTotal = calculateTotal(thisMonthTransactions, 'ALL');
	const thisMonthIncome = calculateTotal(thisMonthTransactions, 'INCOME');
	const thisMonthExpense = calculateTotal(thisMonthTransactions, 'EXPENSE');
	const savingsGoal = await getUserSavingsGoal(userId);

	const lastMonth = month === 1 ? 12 : month - 1;
	const lastMonthYear = month === 1 ? year - 1 : year;
	const lastMonthTransactions = transactions.filter((t) => {
		const date = new Date(t.transactionDate);
		return (
			date.getMonth() + 1 === lastMonth && date.getFullYear() === lastMonthYear
		);
	});
	const lastMonthTotal = calculateTotal(lastMonthTransactions, 'ALL');

	return (
		<div className='flex flex-col gap-6'>
			<div className='flex flex-col gap-4 pt-4 sm:flex-row sm:items-center sm:justify-between'>
				<div>
					<h1 className='text-2xl font-bold tracking-tight'>Dashboard</h1>
					<p className='text-sm text-muted-foreground'>
						Track your income, expenses, and overall balance
					</p>
				</div>
				<CreateTransactionButtons />
			</div>
			<DashboardStats
				totalIncome={totalIncome}
				totalExpense={totalExpense}
				netIncome={netIncome}
				monthTotal={monthTotal}
				lastMonthTotal={lastMonthTotal}>
				<DashboardAnnualSummary
					transactions={transactions}
					initialMonth={month}
					initialYear={year}
				/>
			</DashboardStats>
			<DashboardSavingsGoal
				initialGoal={savingsGoal}
				thisMonthIncome={thisMonthIncome}
				thisMonthExpense={thisMonthExpense}
			/>
			<BudgetStatus
				categories={userCategories}
				monthlySpendByCategory={monthlySpendByCategory}
			/>
			<DashboardCategoryBreakdown
				monthlySpendByCategory={monthlySpendByCategory}
			/>
			<DashboardClient chartData={chartData} transactions={transactions} />
		</div>
	);
}
