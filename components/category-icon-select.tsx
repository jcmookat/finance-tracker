'use client';

import { BaseFormFieldProps } from '@/types';
import { ZodType } from 'zod';
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from './ui/form';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { icons } from '@/lib/constants';
import EmojiPicker, { EmojiClickData, Theme } from 'emoji-picker-react';
import { useTheme } from 'next-themes';

const CategoryIconSelect = <Tschema extends ZodType>({
	name,
	label,
	formControl,
}: BaseFormFieldProps<Tschema>) => {
	const { resolvedTheme } = useTheme();

	return (
		<FormField
			control={formControl}
			name={name}
			render={({ field }) => {
				const isKnownIcon = Boolean(field.value && icons[field.value]);
				const selectedEmoji = field.value && !isKnownIcon ? field.value : '';

				return (
					<FormItem className='w-full'>
						{label && (
							<FormLabel htmlFor={field.name} className='mb-1'>
								{label}
							</FormLabel>
						)}
						<FormControl>
							<Tabs defaultValue={selectedEmoji ? 'emoji' : 'icons'}>
								<TabsList className='mb-2'>
									<TabsTrigger value='icons'>Icons</TabsTrigger>
									<TabsTrigger value='emoji'>
										Emoji {selectedEmoji && <span>{selectedEmoji}</span>}
									</TabsTrigger>
								</TabsList>
								<TabsContent value='icons'>
									<ToggleGroup
										type='single'
										size='lg'
										onValueChange={field.onChange}
										value={isKnownIcon ? field.value : undefined}
										className='flex flex-wrap justify-center gap-2'>
										{Object.entries(icons)
											.sort(([nameA], [nameB]) => nameA.localeCompare(nameB))
											.map(([iconName, IconComponent], index) => (
												<ToggleGroupItem
													key={iconName}
													value={iconName}
													id={index === 0 ? field.name : undefined}
													className='gap 2 rounded-lg border-1 min-w-[50px] max-w-[50px]'
													aria-label={`${iconName} icon`}>
													<IconComponent className='m-2 h-5 w-5' />
												</ToggleGroupItem>
											))}
									</ToggleGroup>
								</TabsContent>
								<TabsContent value='emoji'>
									<EmojiPicker
										onEmojiClick={(emojiData: EmojiClickData) =>
											field.onChange(emojiData.emoji)
										}
										theme={resolvedTheme === 'dark' ? Theme.DARK : Theme.LIGHT}
										width='100%'
										height={350}
										lazyLoadEmojis
									/>
								</TabsContent>
							</Tabs>
						</FormControl>
						<FormMessage />
					</FormItem>
				);
			}}
		/>
	);
};
export default CategoryIconSelect;
