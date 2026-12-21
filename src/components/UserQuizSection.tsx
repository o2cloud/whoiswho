import React, { useState } from 'react'
import {
	calculateUserCoordinates,
	DEFAULT_QUIZ_ANSWERS,
} from '../utils/userQuiz'
import type { Lang, UserQuizAnswers } from '../types/matrix'

interface UserQuizSectionProps {
	lang: Lang
	userPoint: { x: number; y: number } | null
	onSetUserPoint: (point: { x: number; y: number } | null) => void
}

const PRIORITY_OPTIONS: {
	id: string
	ru: string
	en: string
}[] = [
	{
		id: 'deregulation',
		ru: 'Снижение госрегулирования и поддержка бизнеса',
		en: 'Lower regulation & business support',
	},
	{
		id: 'social_support',
		ru: 'Социальные гарантии и поддержка граждан',
		en: 'Social guarantees & citizen support',
	},
	{
		id: 'rule_of_law',
		ru: 'Верховенство права и гражданские свободы',
		en: 'Rule of law & civil liberties',
	},
	{
		id: 'sovereignty_order',
		ru: 'Сильный центр, порядок и суверенитет',
		en: 'Strong center, order & sovereignty',
	},
]

export const UserQuizSection: React.FC<UserQuizSectionProps> = ({
	lang,
	userPoint,
	onSetUserPoint,
}) => {
	const [answers, setAnswers] = useState<UserQuizAnswers>(DEFAULT_QUIZ_ANSWERS)
	const [submitted, setSubmitted] = useState<boolean>(false)

	const togglePriority = (id: string) => {
		setAnswers(prev => {
			const exists = prev.priorities.includes(id)
			return {
				...prev,
				priorities: exists
					? prev.priorities.filter(item => item !== id)
					: [...prev.priorities, id],
			}
		})
	}

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		const coords = calculateUserCoordinates(answers)
		onSetUserPoint(coords)
		setSubmitted(true)
	}

	const handleReset = () => {
		setAnswers(DEFAULT_QUIZ_ANSWERS)
		onSetUserPoint(null)
		setSubmitted(false)
	}

	return (
		<section className='mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6'>
			<div className='matrix-glass-panel rounded-2xl p-5 sm:p-7 shadow-xl'>
				<h2 className='text-xl sm:text-2xl font-bold text-[var(--text-main)]'>
					{lang === 'ru'
						? 'Узнайте свое положение на матрице'
						: 'Find Your Position on the Matrix'}
				</h2>
				<p className='mt-1.5 text-sm text-[var(--text-muted)] max-w-full'>
					{lang === 'ru'
						? 'Заполните несколько полей, и мы расположим вашу точку на матрице политических взглядов. Сравните свои взгляды с известными политиками России и мира. Не волнуйтесь, ваши данные нигде не сохраняются'
						: 'Select a few options below and we will place your point on the political views matrix. Compare your views with public figures from Russia and the world. Your selections are never stored on a server.'}
				</p>

				<form onSubmit={handleSubmit} className='mt-6 space-y-6'>
					{/* 1. Роль государства в экономике (кнопки выбора) */}
					<div>
						<label className='mb-2.5 block text-md font-bold text-white'>
							{lang === 'ru'
								? '1. Какой должна быть роль государства в экономике?'
								: '1. What should the state’s role in the economy be?'}
						</label>
						<div className='grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4'>
							{(
								[
									{
										id: 'state',
										ru: 'Ведущая роль и госрегулирование',
										en: 'Leading state & regulation',
									},
									{
										id: 'mixed_state',
										ru: 'Смешанная с упором на госбюджет',
										en: 'Mixed with state emphasis',
									},
									{
										id: 'mixed_market',
										ru: 'Смешанная с опорой на рынок',
										en: 'Mixed with market basis',
									},
									{
										id: 'free_market',
										ru: 'Минимальное вмешательство и рынок',
										en: 'Minimal state & free market',
									},
								] as const
							).map(opt => {
								const selected = answers.economyRole === opt.id
								return (
									<button
										key={opt.id}
										type='button'
										onClick={() =>
											setAnswers(prev => ({ ...prev, economyRole: opt.id }))
										}
										className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition ${
											selected
												? 'border-white bg-white/20 font-bold text-white'
												: 'border-white/15 bg-[var(--surface-control)] text-[var(--text-muted)] hover:bg-[var(--surface-control-hover)]'
										}`}
									>
										{opt[lang]}
									</button>
								)
							})}
						</div>
					</div>

					{/* 2. Налоги и собственность (селектор) */}
					<div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
						<div>
							<label
								htmlFor='taxesSelect'
								className='mb-2 block text-md font-bold text-white'
							>
								{lang === 'ru'
									? '2. Подход к налогам и собственности'
									: '2. Approach to taxes and property'}
							</label>
							<select
								id='taxesSelect'
								value={answers.taxesAndProperty}
								onChange={e =>
									setAnswers(prev => ({
										...prev,
										taxesAndProperty: e.target
											.value as UserQuizAnswers['taxesAndProperty'],
									}))
								}
								className='w-full rounded-xl border border-white/20 bg-[var(--surface-control)] px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/50'
							>
								<option value='redistribution'>
									{lang === 'ru'
										? 'Перераспределение доходов и прогрессивные налоги'
										: 'Income redistribution & progressive taxation'}
								</option>
								<option value='balanced'>
									{lang === 'ru'
										? 'Сбалансированная налоговая система'
										: 'Balanced taxation model'}
								</option>
								<option value='low_tax_priv'>
									{lang === 'ru'
										? 'Низкие налоги, дерегуляция и приватизация'
										: 'Low taxes, deregulation & privatization'}
								</option>
							</select>
						</div>

						{/* 3. Модель управления (селектор) */}
						<div>
							<label
								htmlFor='govSelect'
								className='mb-2 block text-md font-bold text-white'
							>
								{lang === 'ru'
									? '3. Предпочтительная модель государственного устройства'
									: '3. Preferred model of governance'}
							</label>
							<select
								id='govSelect'
								value={answers.governanceModel}
								onChange={e =>
									setAnswers(prev => ({
										...prev,
										governanceModel: e.target
											.value as UserQuizAnswers['governanceModel'],
									}))
								}
								className='w-full rounded-xl border border-white/20 bg-[var(--surface-control)] px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/50'
							>
								<option value='strong_vertical'>
									{lang === 'ru'
										? 'Сильная вертикаль власти и централизация'
										: 'Strong executive vertical & centralization'}
								</option>
								<option value='managed_inst'>
									{lang === 'ru'
										? 'Управляемые институты и порядок'
										: 'Managed institutions & order'}
								</option>
								<option value='checks_balances'>
									{lang === 'ru'
										? 'Парламентаризм, сменяемость и сдержки'
										: 'Parliamentarism, rotation & checks and balances'}
								</option>
								<option value='direct_lib'>
									{lang === 'ru'
										? 'Децентрализация и максимальные свободы'
										: 'Decentralization & broad liberties'}
								</option>
							</select>
						</div>
					</div>

					{/* 4. Права, свобода слова и порядок (кнопки) */}
					<div>
						<label className='mb-2.5 block text-md font-bold text-white'>
							{lang === 'ru'
								? '4. Баланс безопасности, порядка и гражданских свобод'
								: '4. Balance of security, order, and civil liberties'}
						</label>
						<div className='grid grid-cols-1 gap-2 sm:grid-cols-3'>
							{(
								[
									{
										id: 'security_first',
										ru: 'Безопасность и стабильность прежде всего',
										en: 'Security and stability first',
									},
									{
										id: 'pragmatic_order',
										ru: 'Прагматичный баланс порядка и прав',
										en: 'Pragmatic balance of order and rights',
									},
									{
										id: 'free_expression',
										ru: 'Приоритет свободы слова и прав человека',
										en: 'Priority of free speech and human rights',
									},
								] as const
							).map(opt => {
								const selected = answers.rightsAndSpeech === opt.id
								return (
									<button
										key={opt.id}
										type='button'
										onClick={() =>
											setAnswers(prev => ({ ...prev, rightsAndSpeech: opt.id }))
										}
										className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition ${
											selected
												? 'border-white bg-white/20 font-bold text-white'
												: 'border-white/15 bg-[var(--surface-control)] text-[var(--text-muted)] hover:bg-[var(--surface-control-hover)]'
										}`}
									>
										{opt[lang]}
									</button>
								)
							})}
						</div>
					</div>

					{/* 5. Чекбоксы приоритетов */}
					<div>
						<span className='mb-2.5 block text-md font-bold text-white'>
							{lang === 'ru'
								? '5. Дополнительные акценты (можно выбрать несколько)'
								: '5. Additional priorities (select any)'}
						</span>
						<div className='grid grid-cols-1 gap-2 sm:grid-cols-2'>
							{PRIORITY_OPTIONS.map(item => {
								const checked = answers.priorities.includes(item.id)
								return (
									<label
										key={item.id}
										className='cursor-pointer flex items-center gap-2.5 rounded-xl border border-white/15 bg-[var(--surface-control)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-main)] hover:bg-[var(--surface-control-hover)] transition'
									>
										<input
											type='checkbox'
											checked={checked}
											onChange={() => togglePriority(item.id)}
											className='h-4 w-4 accent-white rounded'
										/>
										<span>{item[lang]}</span>
									</label>
								)
							})}
						</div>
					</div>

					{/* Кнопки Сбросить / Отправить */}
					<div className='flex flex-wrap items-center gap-3 pt-1'>
						<button
							type='button'
							onClick={handleReset}
							className='cursor-pointer rounded-xl border border-white/20 bg-transparent px-5 py-2.5 text-sm font-bold text-[var(--text-muted)] hover:bg-white/10 hover:text-white transition'
						>
							{lang === 'ru' ? 'Сбросить' : 'Reset'}
						</button>

						<button
							type='submit'
							className='cursor-pointer rounded-xl border border-white/30 bg-white/20 px-6 py-2.5 text-sm font-bold text-white hover:bg-white/30 transition'
						>
							{lang === 'ru' ? 'Отправить' : 'Submit'}
						</button>

						{submitted && userPoint && (
							<span className='ml-auto text-sm font-bold text-emerald-300'>
								{lang === 'ru'
									? `Ваша точка добавлена на график: X = ${userPoint.x}, Y = ${userPoint.y}`
									: `Your point is plotted on the matrix: X = ${userPoint.x}, Y = ${userPoint.y}`}
							</span>
						)}
					</div>
				</form>
			</div>
		</section>
	)
}
