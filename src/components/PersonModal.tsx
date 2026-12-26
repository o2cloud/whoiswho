import React, { useEffect, useState } from 'react'
import { Globe, User, X } from 'lucide-react'
import { formatPersonaName } from '../utils/persona'
import type { Lang, Persona } from '../types/matrix'

interface PersonModalProps {
	persona: Persona | null
	lang: Lang
	onClose: () => void
}

export const PersonModal: React.FC<PersonModalProps> = ({
	persona,
	lang,
	onClose,
}) => {
	const [imgError, setImgError] = useState(false)

	useEffect(() => {
		setImgError(false)
	}, [persona?.id])

	useEffect(() => {
		if (!persona) return
		const handleKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose()
		}
		window.addEventListener('keydown', handleKey)
		return () => window.removeEventListener('keydown', handleKey)
	}, [persona, onClose])

	if (!persona) return null

	const showPhoto = Boolean(persona.avatar) && !imgError

	return (
		<div
			className='fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm'
			onClick={onClose}
		>
			<div
				className='relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/20 bg-[var(--modal-bg)] p-5 sm:p-7 text-[var(--text-main)] shadow-2xl'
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

				{/* Верхний блок: портрет + базовые данные */}
				<div className='flex flex-col gap-5 sm:flex-row sm:items-start pr-8'>
					<div className='h-40 w-32 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-black/40 flex items-center justify-center'>
						{showPhoto ? (
							<img
								src={persona.avatar}
								alt={persona.name[lang]}
								onError={() => setImgError(true)}
								className='persona-avatar h-full w-full object-cover object-top'
							/>
						) : (
							<User className='h-14 w-14 text-white/35' />
						)}
					</div>

					<div className='space-y-1.5'>
						<h2 className='text-2xl sm:text-3xl font-bold text-white'>
							{formatPersonaName(persona, lang)}
						</h2>
						<p className='text-base text-[var(--text-muted)]'>
							{persona.birthInfo[lang]}
						</p>
						<p className='text-base text-[var(--text-muted)]'>
							{persona.location[lang]}
						</p>
						<p className='text-base font-bold text-white/90'>
							{persona.roleFull[lang]}
						</p>
						<p className='text-base text-[var(--text-muted)]'>
							{persona.statusNote[lang]}
						</p>
					</div>
				</div>

				{/* Развернутый блок «О персоне» */}
				<div className='mt-6'>
					<h3 className='mb-2 text-lg font-bold text-white'>
						{lang === 'ru' ? 'О персоне' : 'About Persona'}
					</h3>
					<p className='text-base leading-relaxed text-[var(--text-main)]/90 whitespace-pre-line'>
						{persona.about[lang]}
					</p>
				</div>

				{/* Развернутое обоснование оценки */}
				<div className='mt-6 rounded-xl border border-white/15 bg-[var(--modal-card)] p-4 sm:p-5'>
					<div className='mb-2.5 flex flex-wrap items-center gap-2'>
						<h3 className='text-lg font-bold text-white'>
							{lang === 'ru'
								? 'Как формировалась оценка'
								: 'How the Rating Was Formed'}
						</h3>
						<span className='text-white/40'>·</span>
						<span className='text-base font-bold text-rose-300'>
							{persona.ideologyTag[lang]}
						</span>
						<span className='ml-auto text-xs font-bold text-[var(--text-muted)]'>
							X: {persona.x > 0 ? `+${persona.x}` : persona.x} / Y:{' '}
							{persona.y > 0 ? `+${persona.y}` : persona.y}
						</span>
					</div>
					<p className='text-base leading-relaxed text-[var(--text-main)]/85 whitespace-pre-line'>
						{persona.methodologyNote[lang]}
					</p>
				</div>

				{/* Полезные ссылки */}
				<div className='mt-6'>
					<h3 className='mb-2.5 text-base font-bold text-white'>
						{lang === 'ru' ? 'Полезные ссылки' : 'Useful Links'}
					</h3>
					<div className='flex flex-wrap gap-2.5'>
						{persona.socialLinks?.website && (
							<a
								href={persona.socialLinks.website.url}
								target='_blank'
								rel='noopener noreferrer'
								className='inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20 transition'
							>
								<Globe className='h-3.5 w-3.5' />
								<span>{persona.socialLinks.website.label}</span>
							</a>
						)}
						{persona.socialLinks?.telegram && (
							<a
								href={persona.socialLinks.telegram.url}
								target='_blank'
								rel='noopener noreferrer'
								className='inline-flex items-center gap-2 rounded-lg border border-sky-400/35 bg-sky-500/15 px-3 py-1.5 text-xs font-bold text-sky-200 hover:bg-sky-500/25 transition'
							>
								<img
									src={`${import.meta.env.BASE_URL}icons/telegram.svg`}
									alt=''
									aria-hidden='true'
									className='h-3.5 w-3.5 shrink-0'
								/>
								<span>{persona.socialLinks.telegram.label}</span>
							</a>
						)}
						{persona.socialLinks?.youtube && (
							<a
								href={persona.socialLinks.youtube.url}
								target='_blank'
								rel='noopener noreferrer'
								className='inline-flex items-center gap-2 rounded-lg border border-rose-400/35 bg-rose-500/15 px-3 py-1.5 text-xs font-bold text-rose-200 hover:bg-rose-500/25 transition'
							>
								<img
									src={`${import.meta.env.BASE_URL}icons/youtube.svg`}
									alt=''
									aria-hidden='true'
									className='h-3.5 w-3.5 shrink-0'
								/>
								<span>{persona.socialLinks.youtube.label}</span>
							</a>
						)}
					</div>

					{persona.foreignAgentNote && (
						<p className='mt-3 text-[11px] leading-snug text-[var(--text-muted)]'>
							{'*' + persona.foreignAgentNote[lang]}
						</p>
					)}
				</div>
			</div>
		</div>
	)
}
