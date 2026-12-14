'use client';

import * as React from 'react';
import { Pie, PieChart, Cell } from 'recharts';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import {
	ChartConfig,
	ChartContainer,
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent,
} from '@/components/ui/chart';
import { formatCurrency } from '@/lib/utils/formatHelpers';

const CHART_COLORS = [
	'var(--chart-1)',
	'var(--chart-2)',
	'var(--chart-3)',
	'var(--chart-4)',
	'var(--chart-5)',
];

export default function DashboardCategoryBreakdown({
	monthlySpendByCategory,
}: {
	monthlySpendByCategory: Record<string, number>;
}) {
	const data = Object.entries(monthlySpendByCategory)
		.filter(([, amount]) => amount > 0)
		.sort((a, b) => b[1] - a[1])
		.map(([category, amount], index) => ({
			category,
			amount,
			fill: CHART_COLORS[index % CHART_COLORS.length],
		}));

	const chartConfig = data.reduce((config, entry, index) => {
		config[entry.category] = {
			label: entry.category,
			color: CHART_COLORS[index % CHART_COLORS.length],
		};
		return config;
	}, {} as ChartConfig);

	if (data.length === 0) return null;

	return (
		<Card className='pt-0'>
			<CardHeader className='border-b py-5'>
				<CardTitle>Spending by Category</CardTitle>
				<CardDescription>Where this month&apos;s expenses went</CardDescription>
			</CardHeader>
			<CardContent className='px-2 pt-4 sm:px-6 sm:pt-6'>
				<ChartContainer
					config={chartConfig}
					className='mx-auto aspect-square h-[280px]'>
					<PieChart>
						<ChartTooltip
							content={
								<ChartTooltipContent
									hideLabel
									formatter={(value, _name, item) => (
										<div className='flex w-full items-center justify-between gap-4'>
											<span className='text-muted-foreground'>
												{item.payload.category}
											</span>
											<span className='font-medium'>
												{formatCurrency(Number(value))}
											</span>
										</div>
									)}
								/>
							}
						/>
						<Pie data={data} dataKey='amount' nameKey='category' innerRadius={60}>
							{data.map((entry) => (
								<Cell key={entry.category} fill={entry.fill} />
							))}
						</Pie>
						<ChartLegend
							content={<ChartLegendContent nameKey='category' />}
							className='flex-wrap gap-x-4 gap-y-1'
						/>
					</PieChart>
				</ChartContainer>
			</CardContent>
		</Card>
	);
}
