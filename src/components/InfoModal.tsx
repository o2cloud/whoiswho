import React, { useEffect } from 'react'
import { X } from 'lucide-react'
import type { Lang } from '../types/matrix'

export type InfoModalType = 'authors' | 'collab' | null

interface InfoModalProps {
	type: InfoModalType
	lang: Lang
	onClose: () => void
}

export const InfoModal: React.FC<InfoModalProps> = ({
	type,
	lang,
	onClose,
}) => {
	useEffect(() => {
		if (!type) return
		const handleKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose()
		}
		window.addEventListener('keydown', handleKey)
		return () => window.removeEventListener('keydown', handleKey)
	}, [type, onClose])

	if (!type) return null

	const isAuthors = type === 'authors'

	return (
		<div
			className='fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm'
			onClick={onClose}
		>
			<div
				className='relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/20 bg-[var(--modal-bg)] p-5 sm:p-7 text-[var(--text-main)] shadow-2xl'
				onClick={e => e.stopPropagation()}
			>
				<button
					type='button'
					onClick={onClose}
					aria-label={lang === 'ru' ? 'Закрыть' : 'Close'}
					className='cursor-pointer absolute top-4 right-4 rounded-lg border border-white/15 bg-white/5 p-2 text-white/80 hover:bg-white/15 hover:text-white transition'
				>
					<X className='h-5 w-5' />
				</button>

				<h2 className='pr-10 text-2xl sm:text-3xl font-bold text-white'>
					{isAuthors
						? lang === 'ru'
							? 'О проекте'
							: 'About'
						: lang === 'ru'
							? 'Сотрудничество'
							: 'Collaboration'}
				</h2>

				{isAuthors ? (
					<div className='mt-6 space-y-5 text-sm leading-relaxed text-[var(--text-main)]/90'>
						<div>
							<h3 className='mb-1.5 text-base font-bold text-white'>
								{lang === 'ru' ? 'О проекте' : 'About the Project'}
							</h3>
							<p>
								{lang === 'ru'
									? '«КТО ЕСТЬ КТО?» — независимый визуально-аналитический проект, который раскладывает политиков, чиновников, общественных деятелей и исторические фигуры по двум осям координат. Проект находится в начальной стадии развития: выборка, формулировки и методология будут постепенно дорабатываться.'
									: 'WHO IS WHO? is an independent visual and analytical project mapping politicians, officials, public figures, and historical personalities across two axes. The project is in an early stage of development, so the roster, copy, and methodology will continue to evolve.'}
							</p>
						</div>

						<div>
							<h3 className='mb-1.5 text-base font-bold text-white'>
								{lang === 'ru' ? 'Приватность и данные' : 'Privacy & Data'}
							</h3>
							<p>
								{lang === 'ru'
									? 'Сайт не хранит на своих серверах персональные данные посетителей, историю просмотров или ответы из формы самооценки. Всё работает локально в браузере.'
									: 'The site does not store visitors’ personal data, browsing history, or self-assessment inputs on its servers. Everything runs locally in your browser.'}
							</p>
						</div>

						<div>
							<h3 className='mb-1.5 text-base font-bold text-white'>
								{lang === 'ru' ? 'Планы развития' : 'Roadmap'}
							</h3>
							<p>
								{lang === 'ru'
									? 'В планах — полноценный слой партий и движений (в России и за рубежом), более детальная аналитика по осям, расширение биографий и источников, а также дополнительные режимы сравнения.'
									: 'Planned updates include a dedicated parties and movements layer (in Russia and abroad), deeper axis analytics, expanded biographies and sources, and additional comparison modes.'}
							</p>
						</div>
					</div>
				) : (
					<div className='mt-6 space-y-5 text-sm leading-relaxed text-[var(--text-main)]/90'>
						<div>
							<h3 className='mb-1.5 text-base font-bold text-white'>
								{lang === 'ru'
									? 'Правки и предложения'
									: 'Corrections & Suggestions'}
							</h3>
							<p>
								{lang === 'ru'
									? 'Если вы заметили неточность в биографии, устаревший юридический статус, битую ссылку или хотите предложить новых персон для матрицы — напишите редакции с указанием источников.'
									: 'If you spot a biographical inaccuracy, an outdated legal status, a broken link, or want to suggest new figures for the matrix, reach out with supporting sources.'}
							</p>
						</div>

						<div>
							<h3 className='mb-1.5 text-base font-bold text-white'>
								{lang === 'ru' ? 'Контакты' : 'Contact'}
							</h3>
							<p>
								{lang === 'ru'
									? 'По вопросам редакционного сотрудничества и разборов обращайтесь по адресу o2cloud.ai@gmail.com'
									: 'For editorial collaboration and analytical inquiries, contact o2cloud.ai@gmail.com'}
							</p>
						</div>
					</div>
				)}
			</div>
		</div>
	)
}
