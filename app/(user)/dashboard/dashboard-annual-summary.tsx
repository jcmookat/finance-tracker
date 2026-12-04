'use client';

import { useState } from 'react';
import MonthYearPicker from '@/components/month-year-picker';
import { calculateTotal } from '@/lib/utils/transactionHelpers';
import { formatCurrency } from '@/lib/utils/formatHelpers';
import { Transaction } from '@/types/transaction';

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

	const handleYearChange = (selectedMonth: number, selectedYear: number) => {
		setMonth(selectedMonth);
		setYear(selectedYear);
	};

	return (
		<div className='flex flex-col gap-4'>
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
