'use client';

import { useState } from 'react';
import { Pencil, PiggyBank } from 'lucide-react';
import { toast } from 'sonner';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils/formatHelpers';
import { cn } from '@/lib/utils';
import { updateSavingsGoal } from '@/lib/actions/user.actions';

export default function DashboardSavingsGoal({
	initialGoal,
	thisMonthIncome,
	thisMonthExpense,
}: {
	initialGoal: number | null;
	thisMonthIncome: number;
	thisMonthExpense: number;
}) {
	const [goal, setGoal] = useState(initialGoal);
	const [isEditing, setIsEditing] = useState(initialGoal === null);
	const [inputValue, setInputValue] = useState(String(initialGoal ?? ''));

	const handleSave = async () => {
		const parsed = Number(inputValue);
		if (!inputValue || Number.isNaN(parsed) || parsed <= 0) {
			toast('Enter a savings goal greater than 0');
			return;
		}

		setGoal(parsed);
		setIsEditing(false);

		const result = await updateSavingsGoal(parsed);
		if (!result.success) {
			toast('Failed to save savings goal', { description: result.message });
		}
	};

	if (isEditing) {
		return (
			<Card className='p-6'>
				<div className='flex flex-col gap-3'>
					<div className='flex items-center gap-2'>
						<PiggyBank className='h-5 w-5 text-secondary' />
						<p className='text-sm font-medium'>Set a monthly savings goal</p>
					</div>
					<div className='flex gap-2'>
						<Input
							type='number'
							min={0}
							placeholder='e.g. 150000'
							value={inputValue}
							onChange={(e) => setInputValue(e.target.value)}
							onKeyDown={(e) => e.key === 'Enter' && handleSave()}
							autoFocus
						/>
						<Button onClick={handleSave}>Save</Button>
						{goal !== null && (
							<Button variant='ghost' onClick={() => setIsEditing(false)}>
								Cancel
							</Button>
						)}
					</div>
				</div>
			</Card>
		);
	}

	const safeToSpend = Math.max(0, thisMonthIncome - (goal as number));
	const hasIncome = thisMonthIncome > 0;
	const percentUsed = hasIncome
		? safeToSpend > 0
			? Math.min(100, Math.round((thisMonthExpense / safeToSpend) * 100))
			: 100
		: 0;
	const isOver = thisMonthExpense > safeToSpend;
	const remaining = safeToSpend - thisMonthExpense;

	const indicatorClassName = isOver
		? 'bg-destructive'
		: percentUsed >= 80
			? 'bg-amber-500'
			: 'bg-secondary';

	return (
		<Card className='p-6'>
			<CardHeader className='flex items-center justify-between gap-2 p-0 pb-4'>
				<CardTitle className='flex items-center gap-2'>
					<PiggyBank className='h-5 w-5 text-secondary' />
					Savings Goal
				</CardTitle>
				<Button
					variant='ghost'
					size='icon'
					className='h-7 w-7'
					onClick={() => {
						setInputValue(String(goal));
						setIsEditing(true);
					}}>
					<Pencil className='h-3.5 w-3.5' />
				</Button>
			</CardHeader>
			<CardContent className='flex flex-col gap-3 p-0'>
				<p className='text-sm text-muted-foreground'>
					Goal: {formatCurrency(goal as number)} saved this month
				</p>
				{hasIncome ? (
					<>
						<Progress value={percentUsed} indicatorClassName={indicatorClassName} />
						<div className='flex items-center justify-between text-sm'>
							<span className='text-muted-foreground'>
								Spent {formatCurrency(thisMonthExpense)} of{' '}
								{formatCurrency(safeToSpend)} safe to spend
							</span>
							<span
								className={cn(
									'font-semibold',
									isOver ? 'text-destructive' : 'text-secondary',
								)}>
								{isOver ? '-' : ''}
								{formatCurrency(Math.abs(remaining))} {isOver ? 'over' : 'left'}
							</span>
						</div>
					</>
				) : (
					<p className='text-sm text-muted-foreground'>
						Log this month&apos;s income to see how much you can safely spend.
					</p>
				)}
			</CardContent>
		</Card>
	);
}
