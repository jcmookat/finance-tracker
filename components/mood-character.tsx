export default function MoodCharacter({
	mood,
	className,
}: {
	mood: 'happy' | 'angry';
	className?: string;
}) {
	if (mood === 'happy') {
		return (
			<svg
				viewBox='0 0 64 64'
				className={className}
				role='img'
				aria-label='Happy character'>
				<circle cx='32' cy='32' r='28' className='fill-secondary/20' />
				<circle
					cx='32'
					cy='32'
					r='28'
					className='fill-none stroke-secondary'
					strokeWidth='2'
				/>
				<circle cx='16' cy='38' r='5' className='fill-secondary/40' />
				<circle cx='48' cy='38' r='5' className='fill-secondary/40' />
				<path
					d='M16 26 Q22 18 28 26'
					className='fill-none stroke-secondary'
					strokeWidth='3'
					strokeLinecap='round'
				/>
				<path
					d='M36 26 Q42 18 48 26'
					className='fill-none stroke-secondary'
					strokeWidth='3'
					strokeLinecap='round'
				/>
				<path
					d='M20 38 Q32 52 44 38'
					className='fill-none stroke-secondary'
					strokeWidth='3'
					strokeLinecap='round'
				/>
			</svg>
		);
	}

	return (
		<svg
			viewBox='0 0 64 64'
			className={className}
			role='img'
			aria-label='Angry character'>
			<circle cx='32' cy='32' r='28' className='fill-destructive/20' />
			<circle
				cx='32'
				cy='32'
				r='28'
				className='fill-none stroke-destructive'
				strokeWidth='2'
			/>
			<path
				d='M14 22 L26 27'
				className='stroke-destructive'
				strokeWidth='3'
				strokeLinecap='round'
			/>
			<path
				d='M50 22 L38 27'
				className='stroke-destructive'
				strokeWidth='3'
				strokeLinecap='round'
			/>
			<circle cx='22' cy='32' r='3' className='fill-destructive' />
			<circle cx='42' cy='32' r='3' className='fill-destructive' />
			<path
				d='M20 46 Q32 36 44 46'
				className='fill-none stroke-destructive'
				strokeWidth='3'
				strokeLinecap='round'
			/>
		</svg>
	);
}
