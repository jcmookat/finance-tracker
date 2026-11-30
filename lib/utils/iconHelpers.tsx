import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';

export type LucideIconComponent = React.ComponentType<{ className?: string }>;

function EmojiIcon({
	emoji,
	label,
	className,
}: {
	emoji: string;
	label: string;
	className?: string;
}) {
	return (
		<span
			className={cn('inline-flex items-center justify-center', className)}
			role='img'
			aria-label={label}>
			{emoji}
		</span>
	);
}

// Resolve a stored icon value (a Lucide icon name like "ShoppingBag", or a
// literal emoji character like "🍔") to a renderable component, falling back
// to a default when the value is missing.
export function resolveIcon(
	iconValue: string | null | undefined,
	itemName: string,
	fallback: LucideIconComponent = LucideIcons.ShoppingBag,
): LucideIconComponent {
	if (!iconValue) return fallback;

	const emoji = iconValue;
	const potentialIcon = LucideIcons[emoji as keyof typeof LucideIcons];

	if (potentialIcon && typeof potentialIcon !== 'string') {
		return potentialIcon as LucideIconComponent;
	}

	function BoundEmojiIcon({ className }: { className?: string }) {
		return (
			<EmojiIcon emoji={emoji} label={`${itemName} icon`} className={className} />
		);
	}

	return BoundEmojiIcon;
}
