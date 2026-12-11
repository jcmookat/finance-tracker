import { type ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils/formatHelpers';
import { cn } from '@/lib/utils';
import { ArrowDownRight, ArrowUpRight, TrendingDown, TrendingUp } from 'lucide-react';
import MoodCharacter from '@/components/mood-character';

export default function DashboardStats({
	totalIncome,
	totalExpense,
	netIncome,
	monthTotal,
	lastMonthTotal,
	children,
}: {
	totalIncome: number;
	totalExpense: number;
	netIncome: number;
	monthTotal: number;
	lastMonthTotal: number;
	children?: ReactNode;
}) {
	const isPositive = netIncome >= 0;
	const isMonthPositive = monthTotal >= 0;
	const isLastMonthPositive = lastMonthTotal >= 0;
	const TrendIcon = isPositive ? TrendingUp : TrendingDown;
	const motivationalMessage = isPositive
		? 'Keep it up — your net worth is growing!'
		: 'Dial back spending to get this back in the green.';

	const stats = [
		{
			key: 'income',
			label: 'Total Income',
			value: formatCurrency(totalIncome),
			icon: ArrowUpRight,
			iconClass: 'bg-secondary/15 text-secondary',
			valueClass: 'text-secondary',
		},
		{
			key: 'expense',
			label: 'Total Expenses',
			value: formatCurrency(totalExpense),
			icon: ArrowDownRight,
			iconClass: 'bg-destructive/15 text-destructive',
			valueClass: 'text-destructive',
		},
	];

	return (
		<div className='flex flex-col gap-4'>
			<Card
				className={cn(
					'relative overflow-hidden border-0 p-6 shadow-none',
					'bg-[linear-gradient(135deg,oklch(0.93_0.14_95)_0%,oklch(0.82_0.17_78)_45%,oklch(0.96_0.1_100)_100%)]',
					'shadow-[0_0_0_1px_oklch(0.8_0.18_78/45%),0_8px_30px_-6px_oklch(0.8_0.18_78/60%)]',
					'dark:gradient-brand dark:glow-primary dark:shadow-none',
				)}>
				<div className='pointer-events-none absolute inset-0 overflow-hidden dark:hidden'>
					<div className='animate-shimmer-sweep absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-white/70 to-transparent' />
				</div>
				<div className='relative flex items-center justify-between gap-4'>
					<div>
						<p className='text-sm font-medium text-white/85 [text-shadow:0_1px_3px_oklch(0.3_0.1_75/60%)] dark:text-primary-foreground/80 dark:[text-shadow:none]'>
							Net Balance
						</p>
						<p className='mt-1 text-4xl font-extrabold tracking-tight text-white [text-shadow:0_1px_4px_oklch(0.3_0.1_75/60%)] dark:text-primary-foreground dark:[text-shadow:none]'>
							{isPositive ? '+' : '-'}
							{formatCurrency(Math.abs(netIncome))}
						</p>
						<p className='mt-2 text-sm text-white/85 [text-shadow:0_1px_3px_oklch(0.3_0.1_75/60%)] dark:text-primary-foreground/80 dark:[text-shadow:none]'>
							{motivationalMessage}
						</p>
					</div>
					<div className='shrink-0 rounded-full bg-white/30 p-4 dark:bg-white/15'>
						<TrendIcon className='h-8 w-8 text-white dark:text-primary-foreground' />
					</div>
				</div>
			</Card>
			<Card className='p-6'>
				<div className='flex items-center justify-between gap-4'>
					<div>
						<p className='text-sm text-muted-foreground'>This Month</p>
						<p
							className={cn(
								'mt-1 text-2xl font-bold',
								isMonthPositive ? 'text-secondary' : 'text-destructive',
							)}>
							{isMonthPositive ? '+' : '-'}
							{formatCurrency(Math.abs(monthTotal))}
						</p>
					</div>
					<MoodCharacter
						mood={isMonthPositive ? 'happy' : 'angry'}
						className='h-14 w-14 shrink-0'
					/>
				</div>
			</Card>
			<Card className='p-4'>
				<div className='flex items-center justify-between gap-4'>
					<div>
						<p className='text-xs text-muted-foreground'>Last Month</p>
						<p
							className={cn(
								'mt-0.5 text-lg font-semibold',
								isLastMonthPositive ? 'text-secondary' : 'text-destructive',
							)}>
							{isLastMonthPositive ? '+' : '-'}
							{formatCurrency(Math.abs(lastMonthTotal))}
						</p>
					</div>
					<MoodCharacter
						mood={isLastMonthPositive ? 'happy' : 'angry'}
						className='h-9 w-9 shrink-0'
					/>
				</div>
			</Card>
			{children}
			<div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
				{stats.map((stat) => (
					<Card key={stat.key} className='p-4'>
						<div className='flex items-center justify-between gap-4'>
							<div>
								<p className='text-xs text-muted-foreground'>{stat.label}</p>
								<p className={cn('mt-0.5 text-lg font-semibold', stat.valueClass)}>
									{stat.value}
								</p>
							</div>
							<div
								className={cn(
									'rounded-full p-2 ring-4 ring-background/60 transition-transform duration-200 hover:scale-110',
									stat.iconClass,
								)}>
								<stat.icon className='h-4 w-4' />
							</div>
						</div>
					</Card>
				))}
			</div>
		</div>
	);
}
