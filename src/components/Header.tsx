import React from 'react'
import type { Lang, ThemeMode } from '../types/matrix'

interface HeaderProps {
	lang: Lang
	theme: ThemeMode
	onToggleLang: () => void
	onToggleTheme: () => void
}

export const Header: React.FC<HeaderProps> = ({
	lang,
	theme,
	onToggleLang,
	onToggleTheme,
}) => {
	const themeLabel =
		lang === 'ru'
			? theme === 'red'
				? 'КРАСНЫЙ'
				: 'ЧЕРНЫЙ'
			: theme === 'red'
				? 'RED'
				: 'BLACK'

	return (
		<header className='w-full'>
			<div className='mx-auto flex max-w-full items-center justify-between px-4 py-4 sm:px-6'>
				<a
					href='#top'
					className='text-2xl font-bold text-white uppercase text-[var(--text-main)] transition'
				>
					{lang === 'ru' ? 'КТО ЕСТЬ КТО?' : 'WHO IS WHO?'}
				</a>

				<div className='flex items-center gap-4 sm:gap-6'>
					<button
						type='button'
						onClick={onToggleTheme}
						aria-label='Switch theme'
						className='cursor-pointer rounded !text-2xl px-2 py-1 text-sm font-bold uppercase text-[var(--text-main)] hover:bg-[var(--surface-control-hover)] transition'
					>
						{themeLabel}
					</button>

					<button
						type='button'
						onClick={onToggleLang}
						aria-label='Switch language'
						className='cursor-pointer rounded !text-2xl px-2 py-1 text-sm font-bold uppercase text-[var(--text-main)] hover:bg-[var(--surface-control-hover)] transition'
					>
						{lang === 'ru' ? 'RU' : 'EN'}
					</button>
				</div>
			</div>
		</header>
	)
}
