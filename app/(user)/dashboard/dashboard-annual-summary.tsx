'use client';

import { useState } from 'react';
import { Bar, BarChart, Cell, CartesianGrid, XAxis } from 'recharts';
import MonthYearPicker from '@/components/month-year-picker';
import { calculateTotal } from '@/lib/utils/transactionHelpers';
import { formatCurrency } from '@/lib/utils/formatHelpers';
import { Transaction } from '@/types/transaction';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
	ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from '@/components/ui/chart';

const MONTH_LABELS = [
	'Jan',
	'Feb',
	'Mar',
	'Apr',
	'May',
	'Jun',
	'Jul',
	'Aug',
	'Sep',
	'Oct',
	'Nov',
	'Dec',
];

const chartConfig = {
	total: {
		label: 'Net Total',
	},
} satisfies ChartConfig;

export default function DashboardAnnualSummary({
	transactions,
	initialMonth,
	initialYear,
}: {
	transactions: Transaction[];
	initialMonth: number;
	initialYear: number;
}) {
	const [month, setMonth] = useState(initialMonth);
	const [year, setYear] = useState(initialYear);

	const filteredTransactionsByYear = transactions.filter((t) => {
		const date = new Date(t.transactionDate);
		return date.getFullYear() === year;
	});

	const yearIncome = calculateTotal(filteredTransactionsByYear, 'INCOME');
	const yearExpense = calculateTotal(filteredTransactionsByYear, 'EXPENSE');
	const yearTotal = calculateTotal(filteredTransactionsByYear, 'ALL');

	const monthlyTrend = MONTH_LABELS.map((label, index) => {
		const monthTransactions = filteredTransactionsByYear.filter(
			(t) => new Date(t.transactionDate).getMonth() === index,
		);
		return { month: label, total: calculateTotal(monthTransactions, 'ALL') };
	});

	const handleYearChange = (selectedMonth: number, selectedYear: number) => {
		setMonth(selectedMonth);
		setYear(selectedYear);
	};

	return (
		<div className='flex flex-col gap-4'>
			<Card className='pt-0'>
				<CardHeader className='border-b py-5'>
					<CardTitle>Monthly Trend ({year})</CardTitle>
				</CardHeader>
				<CardContent className='px-2 pt-4 sm:px-6 sm:pt-6'>
					<ChartContainer config={chartConfig} className='aspect-auto h-[200px] w-full'>
						<BarChart data={monthlyTrend}>
							<CartesianGrid vertical={false} />
							<XAxis
								dataKey='month'
								tickLine={false}
								axisLine={false}
								tickMargin={8}
							/>
							<ChartTooltip
								cursor={false}
								content={
									<ChartTooltipContent
										indicator='dot'
										formatter={(value) => formatCurrency(Number(value))}
									/>
								}
							/>
							<Bar dataKey='total' radius={4}>
								{monthlyTrend.map((entry) => (
									<Cell
										key={entry.month}
										fill={entry.total >= 0 ? 'var(--secondary)' : 'var(--destructive)'}
									/>
								))}
							</Bar>
						</BarChart>
					</ChartContainer>
				</CardContent>
			</Card>
			<div className='flex justify-between items-center flex-col-reverse md:flex-row gap-4'>
				<MonthYearPicker
					initialMonth={month}
					initialYear={year}
					onMonthYearChangeAction={handleYearChange}
					withMonth={false}
				/>
			</div>
			<div className='flex gap-4 items-center flex-between flex-col md:flex-row'>
				<h2 className='text-2xl font-bold'>{year} Total</h2>
				<div className='flex flex-col md:flex-row gap-2 md:gap-4 w-full md:w-auto md:items-center'>
					<p className='font-bold text-right text-muted-foreground'>
						Income:{' '}
						<span className='text-left text-green-700 w-[50%] md:w-auto inline-block md:inline'>
							{formatCurrency(Math.abs(yearIncome))}
						</span>
					</p>
					<p className='font-bold text-right text-muted-foreground'>
						Expense:{' '}
						<span className='text-left text-red-700 w-[50%] md:w-auto inline-block md:inline'>
							{formatCurrency(Math.abs(yearExpense))}
						</span>
					</p>
					<p className='font-bold text-right text-muted-foreground'>
						Total:{' '}
						<span
							className={`text-lg text-left w-[50%] md:w-auto inline-block md:inline ${yearTotal >= 0 ? 'text-green-700' : 'text-red-700'}`}>
							{yearTotal >= 0 ? '+' : '-'}
							{formatCurrency(Math.abs(yearTotal))}
						</span>
					</p>
				</div>
			</div>
		</div>
	);
}
