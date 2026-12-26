import React, { useEffect, useMemo, useState } from 'react'

import { formatPersonaName } from '../utils/persona'

import {
	CATEGORY_COLORS,
	CATEGORY_LABELS,
	PERSONAS,
	SCOPE_FILTERS,
} from '../data/personas'
import type { CategoryId, Lang, Persona, ScopeMode } from '../types/matrix'

type ZonesMode = 'off' | 'partial' | 'full'

interface MatrixSectionProps {
	lang: Lang
	onSelectPersona: (persona: Persona) => void
	userPoint: { x: number; y: number } | null
}

interface SubZoneItem {
	id: string
	xMin: number
	xMax: number
	yMin: number
	yMax: number
	label: { ru: string; en: string }
	subLabel?: { ru: string; en: string }
	fill: string
}

// адаптированная подзонная разметка под наши оси:
// X: -10 (госрегулирование) .. +10 (свободный рынок)
// Y: -10 (авторитаризм) .. +10 (политические свободы)
const FULL_SUBZONES: SubZoneItem[] = [
	// верх-лево (Y > 0, X < 0): демократические свободы + госрегулирование/социалка
	{
		id: 'socdem',
		xMin: -6,
		xMax: 0,
		yMin: 0,
		yMax: 6,
		label: { ru: 'Социал-демократия', en: 'Social Democracy' },
		subLabel: {
			ru: 'смешанный рынок + соцгарантии',
			en: 'mixed market + welfare',
		},
		fill: '#38bdf8',
	},
	{
		id: 'demsoc',
		xMin: -10,
		xMax: -6,
		yMin: 0,
		yMax: 10,
		label: { ru: 'Демократический социализм', en: 'Democratic Socialism' },
		fill: '#0ea5e9',
	},
	{
		id: 'soclib',
		xMin: -6,
		xMax: 0,
		yMin: 6,
		yMax: 10,
		label: { ru: 'Социальный либерализм', en: 'Social Liberalism' },
		fill: '#7dd3fc',
	},

	// верх-право (Y > 0, X > 0): политические свободы + рынок
	{
		id: 'libdem',
		xMin: 0,
		xMax: 6,
		yMin: 0,
		yMax: 6,
		label: { ru: 'Либеральная демократия', en: 'Liberal Democracy' },
		subLabel: { ru: 'рынок + институты', en: 'market + institutions' },
		fill: '#22c55e',
	},
	{
		id: 'classlib',
		xMin: 0,
		xMax: 6,
		yMin: 6,
		yMax: 10,
		label: { ru: 'Классический либерализм', en: 'Classical Liberalism' },
		fill: '#4ade80',
	},
	{
		id: 'libertarianism',
		xMin: 6,
		xMax: 10,
		yMin: 0,
		yMax: 10,
		label: { ru: 'Либертарианство', en: 'Libertarianism' },
		subLabel: { ru: 'минимум государства', en: 'minimal state' },
		fill: '#16a34a',
	},

	// низ-лево (Y < 0, X < 0): авторитаризм + госрегулирование
	{
		id: 'state_statism',
		xMin: -6,
		xMax: 0,
		yMin: -6,
		yMax: 0,
		label: { ru: 'Государственный этатизм', en: 'State Statism' },
		subLabel: { ru: 'госкорпорации и центр', en: 'state sector & center' },
		fill: '#ef4444',
	},
	{
		id: 'auth_socialism',
		xMin: -10,
		xMax: -6,
		yMin: -10,
		yMax: 0,
		label: { ru: 'Авторитарный этатизм', en: 'Authoritarian Statism' },
		subLabel: { ru: 'жесткий контроль', en: 'strict state control' },
		fill: '#dc2626',
	},
	{
		id: 'paternal_pop',
		xMin: -6,
		xMax: 0,
		yMin: -10,
		yMax: -6,
		label: { ru: 'Патернализм / популизм', en: 'Paternalism / Populism' },
		fill: '#f87171',
	},

	// низ-право (Y < 0, X > 0): авторитаризм/сильный центр + рыночные элементы
	{
		id: 'auth_cap',
		xMin: 0,
		xMax: 6,
		yMin: -6,
		yMax: 0,
		label: { ru: 'Техно-консерватизм', en: 'Techno-Conservatism' },
		subLabel: { ru: 'рынок + сильная власть', en: 'market + strong power' },
		fill: '#eab308',
	},
	{
		id: 'auth_market',
		xMin: 6,
		xMax: 10,
		yMin: -10,
		yMax: 0,
		label: { ru: 'Рыночный авторитаризм', en: 'Market Authoritarianism' },
		fill: '#ca8a04',
	},
	{
		id: 'right_order',
		xMin: 0,
		xMax: 6,
		yMin: -10,
		yMax: -6,
		label: { ru: 'Консервативный порядок', en: 'Conservative Order' },
		fill: '#facc15',
	},
]

export const MatrixSection: React.FC<MatrixSectionProps> = ({
	lang,
	onSelectPersona,
	userPoint,
}) => {
	const [scope, setScope] = useState<ScopeMode>('russia')
	const [zonesMode, setZonesMode] = useState<ZonesMode>('partial')
	const [showPartiesBanner, setShowPartiesBanner] = useState<boolean>(false)
	const [showControls] = useState<boolean>(true)
	const [hoveredPersona, setHoveredPersona] = useState<Persona | null>(null)

	const [showPhotoDots, setShowPhotoDots] = useState<boolean>(false)
	const [loadedAvatars, setLoadedAvatars] = useState<Record<string, boolean>>({})

	const [scopeAnimKey, setScopeAnimKey] = useState(0)

	const [brokenAvatarIds, setBrokenAvatarIds] = useState<
		Record<string, boolean>
	>({})

	const availableCategories = useMemo(() => SCOPE_FILTERS[scope], [scope])

	const [enabledCategories, setEnabledCategories] = useState<
		Record<CategoryId, boolean>
	>({
		officials: true,
		politicians: true,
		opp_ru: true,
		opp_exile: true,
		opinion_leaders: true,
		historical: true,
		world_leaders: true,
		world_opposition: true,
	})

	const cycleZonesMode = () => {
		setZonesMode(prev => {
			if (prev === 'off') return 'partial'
			if (prev === 'partial') return 'full'
			return 'off'
		})
	}

	const getZonesBadgeText = () => {
		if (zonesMode === 'off') return lang === 'ru' ? 'выкл' : 'off'
		if (zonesMode === 'partial') return lang === 'ru' ? 'част.' : 'part.'
		return lang === 'ru' ? 'полн.' : 'full'
	}

	const handleScopeChange = (nextScope: ScopeMode) => {
		setScope(nextScope)
		setHoveredPersona(null)
	}

	const toggleCategory = (cat: CategoryId) => {
		setEnabledCategories(prev => ({ ...prev, [cat]: !prev[cat] }))
	}

	// ровно 20 персон на выбранный контур ("russia" или "world")
	const visiblePersonas = useMemo(() => {
		const inScope = PERSONAS.filter(p => p.scopes.includes(scope)).slice(0, 20)
		return inScope.filter(p => p.categories.some(c => enabledCategories[c]))
	}, [scope, enabledCategories])

	// прогрев аватаров при включении фото-точек
	useEffect(() => {
		if (!showPhotoDots) return

		visiblePersonas.forEach(person => {
			if (
				!person.avatar ||
				brokenAvatarIds[person.id] ||
				loadedAvatars[person.id]
			) {
				return
			}

			const img = new Image()
			img.decoding = 'async'
			img.src = person.avatar

			const markLoaded = () => {
				setLoadedAvatars(prev =>
					prev[person.id] ? prev : { ...prev, [person.id]: true },
				)
			}

			if (img.complete && img.naturalWidth > 0) {
				markLoaded()
				return
			}

			img.onload = markLoaded
			img.onerror = () => {
				setBrokenAvatarIds(prev => ({ ...prev, [person.id]: true }))
			}
		})
	}, [showPhotoDots, visiblePersonas, brokenAvatarIds, loadedAvatars])

	const isAnyAvatarLoading = useMemo(() => {
		if (!showPhotoDots) return false
		return visiblePersonas.some(
			p => p.avatar && !brokenAvatarIds[p.id] && !loadedAvatars[p.id],
		)
	}, [showPhotoDots, visiblePersonas, brokenAvatarIds, loadedAvatars])

	// перевод координат [-10..10] в svg пространство [0..700]
	const SVG_SIZE = 700
	const PAD = 38
	const plotSpan = SVG_SIZE - PAD * 2
	const center = SVG_SIZE / 2

	const toSvgX = (val: number) => center + (val / 10) * (plotSpan / 2)
	const toSvgY = (val: number) => center - (val / 10) * (plotSpan / 2)

	// расчет позиции плашки прямо под точкой (с защитой от выхода за край графика)
	const hoveredTooltipStyle = useMemo(() => {
		if (!hoveredPersona) return null
		const cx = toSvgX(hoveredPersona.x)
		const cy = toSvgY(hoveredPersona.y)

		const leftPct = Math.min(82, Math.max(18, (cx / SVG_SIZE) * 100))
		const isNearBottom = cy > SVG_SIZE - 140
		const topPct = ((cy + (isNearBottom ? -14 : 14)) / SVG_SIZE) * 100

		return {
			left: `${leftPct}%`,
			top: `${topPct}%`,
			transform: isNearBottom ? 'translate(-50%, -100%)' : 'translate(-50%, 0)',
		} as React.CSSProperties
	}, [hoveredPersona])

	return (
		<section className='mx-auto w-full max-w-7xl px-4 pt-2 pb-6 sm:px-6'>
			<style>{`
				@keyframes matrixDotFadeIn {
					from { opacity: 0; }
					to { opacity: 1; }
				}
				.matrix-dot-fade {
					opacity: 0;
					animation: matrixDotFadeIn 260ms ease-out forwards;
				}
			`}</style>

			<div className='matrix-glass-panel rounded-2xl p-4 sm:p-7 border !border-[#CCA551]/40'>
				{/* заголовок блока */}
				<div className='mb-5 flex flex-wrap items-center justify-between gap-3'>
					<h1 className='text-xl sm:text-2xl font-bold tracking-wide text-[var(--text-main)]'>
						{lang === 'ru'
							? 'Матрица политических взглядов'
							: 'Political Views Matrix'}
					</h1>
				</div>

				{/* верхняя панель кнопок управления */}
				{showControls && (
					<div className='mb-6 grid grid-cols-1 gap-3 md:grid-cols-3'>
						{/* зоны идеологий: выкл -> част. -> полн. */}
						<button
							type='button'
							onClick={cycleZonesMode}
							className='cursor-pointer flex items-center justify-between rounded-xl border border-white/15 bg-[var(--surface-control)] px-4 py-3 text-left hover:bg-[var(--surface-control-hover)] transition'
						>
							<div>
								<div className='text-base font-bold text-[var(--text-main)]'>
									{lang === 'ru' ? 'Зоны идеологий' : 'Ideology Zones'}
								</div>
								<div className='text-sm text-[var(--text-muted)]'>
									{lang === 'ru'
										? 'выкл / част. / полн. разметка'
										: 'off / partial / full overlay'}
								</div>
							</div>
							<span
								className={`rounded px-2 py-0.5 text-sm font-bold uppercase ${
									zonesMode !== 'off'
										? 'bg-white/20 text-white'
										: 'bg-black/30 text-[var(--text-muted)]'
								}`}
							>
								{getZonesBadgeText()}
							</span>
						</button>

						{/* показать партии */}
						<button
							type='button'
							onClick={() => setShowPartiesBanner(v => !v)}
							className='cursor-pointer flex items-center justify-between rounded-xl border border-white/15 bg-[var(--surface-control)] px-4 py-3 text-left hover:bg-[var(--surface-control-hover)] transition'
						>
							<div>
								<div className='text-base font-bold text-[var(--text-main)]'>
									{lang === 'ru' ? 'Показать партии' : 'Show Parties'}
								</div>
								<div className='text-sm text-[var(--text-muted)]'>
									{lang === 'ru'
										? 'партии в россии и за рубежом'
										: 'parties in russia and abroad'}
								</div>
							</div>
							<span
								className={`rounded px-2 py-0.5 text-sm font-bold uppercase ${
									showPartiesBanner
										? 'bg-amber-500/30 text-amber-200'
										: 'bg-black/30 text-[var(--text-muted)]'
								}`}
							>
								{showPartiesBanner
									? lang === 'ru'
										? 'вкл'
										: 'on'
									: lang === 'ru'
										? 'выкл'
										: 'off'}
							</span>
						</button>

						{/* точки/фото */}
						<button
							type='button'
							onClick={() => setShowPhotoDots(prev => !prev)}
							className='cursor-pointer flex items-center justify-between rounded-xl border border-white/15 bg-[var(--surface-control)] px-4 py-3 text-left hover:bg-[var(--surface-control-hover)] transition'
						>
							<div>
								<div className='text-base font-bold text-[var(--text-main)]'>
									{lang === 'ru' ? 'Точки с фото' : 'Photo Markers'}
								</div>
								<div className='text-sm text-[var(--text-muted)]'>
									{lang === 'ru'
										? 'портреты вместо цветных точек'
										: 'portraits instead of color dots'}
								</div>
							</div>
							<span
								className={`rounded px-2 py-0.5 text-sm font-bold uppercase ${
									showPhotoDots
										? 'bg-sky-500/30 text-sky-200'
										: 'bg-black/30 text-[var(--text-muted)]'
								}`}
							>
								{showPhotoDots
									? lang === 'ru'
										? 'вкл'
										: 'on'
									: lang === 'ru'
										? 'выкл'
										: 'off'}
							</span>
						</button>
					</div>
				)}

				{/* заглушка для партий */}
				{showPartiesBanner && (
					<div className='mb-5 rounded-xl border border-amber-400/30 bg-amber-950/40 px-4 py-3 text-sm text-amber-100 flex items-center justify-between'>
						<span>
							{lang === 'ru'
								? 'Раздел «Партии» находится в разработке — скоро добавим ключевые партии России и мира.'
								: 'The "Parties" layer is currently in development — key Russian and international parties are coming soon.'}
						</span>
						<button
							type='button'
							onClick={() => setShowPartiesBanner(false)}
							className='cursor-pointer ml-4 text-xs font-bold uppercase underline'
						>
							{lang === 'ru' ? 'Закрыть' : 'Close'}
						</button>
					</div>
				)}

				{/* основная рабочая область: график слева + переключатель мир/россия и фильтры справа */}
				<div className='grid grid-cols-1 gap-6 lg:grid-cols-12 items-start'>
					{/* график */}
					<div className='relative lg:col-span-9 rounded-xl border border-white/15 bg-[#120708]/85 p-2 sm:p-3'>
						{/* индикатор загрузки портретов в углу */}
						{isAnyAvatarLoading && (
							<div className='pointer-events-none absolute top-4 right-4 z-20 flex items-center gap-2 rounded-lg border border-white/15 bg-[#190809]/90 px-2.5 py-1.5 text-xs text-white/85 backdrop-blur-sm'>
								<span className='h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/25 border-t-sky-300' />
								<span>
									{lang === 'ru' ? 'Загрузка фото...' : 'Loading photos...'}
								</span>
							</div>
						)}

						<div className='relative w-full'>
							<svg
								viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
								className='w-full h-auto select-none overflow-visible'
								role='img'
								aria-label={
									lang === 'ru'
										? 'Матрица политических взглядов'
										: 'Political Views Matrix'
								}
							>
								<defs>
									<clipPath id='leftHalfClip'>
										<rect x='-20' y='-20' width='20' height='40' />
									</clipPath>
									<clipPath id='rightHalfClip'>
										<rect x='0' y='-20' width='20' height='40' />
									</clipPath>
									<clipPath id='avatarCircleClip'>
										<circle r={12} />
									</clipPath>
									<marker
										id='axisArrow'
										markerWidth='8'
										markerHeight='8'
										refX='6'
										refY='4'
										orient='auto'
									>
										<path d='M 0 1 L 7 4 L 0 7 z' fill='#ffffff' />
									</marker>
									<marker
										id='axisArrowStart'
										markerWidth='8'
										markerHeight='8'
										refX='1'
										refY='4'
										orient='auto'
									>
										<path d='M 7 1 L 0 4 L 7 7 z' fill='#ffffff' />
									</marker>
								</defs>

								{/* режим "част.": 4 цветных квадранта */}
								{zonesMode === 'partial' && (
									<g opacity='0.24'>
										<rect
											x={PAD}
											y={PAD}
											width={plotSpan / 2}
											height={plotSpan / 2}
											fill='#38bdf8'
										/>
										<rect
											x={center}
											y={PAD}
											width={plotSpan / 2}
											height={plotSpan / 2}
											fill='#22c55e'
										/>
										<rect
											x={PAD}
											y={center}
											width={plotSpan / 2}
											height={plotSpan / 2}
											fill='#ef4444'
										/>
										<rect
											x={center}
											y={center}
											width={plotSpan / 2}
											height={plotSpan / 2}
											fill='#eab308'
										/>
									</g>
								)}

								{/* режим "полн.": цветные зоны + адаптированные подзоны с подписями */}
								{zonesMode === 'full' && (
									<g>
										{FULL_SUBZONES.map(zone => {
											const x1 = toSvgX(zone.xMin)
											const x2 = toSvgX(zone.xMax)
											const yTop = toSvgY(zone.yMax)
											const yBot = toSvgY(zone.yMin)
											const w = Math.abs(x2 - x1)
											const h = Math.abs(yBot - yTop)
											const midX = (x1 + x2) / 2
											const midY = (yTop + yBot) / 2

											return (
												<g key={zone.id}>
													<rect
														x={Math.min(x1, x2)}
														y={Math.min(yTop, yBot)}
														width={w}
														height={h}
														fill={zone.fill}
														fillOpacity='0.18'
														stroke='rgba(255,255,255,0.2)'
														strokeWidth='0.8'
													/>
													<text
														x={midX}
														y={zone.subLabel ? midY - 3 : midY + 3}
														textAnchor='middle'
														fill='rgba(255,255,255,0.72)'
														fontSize='10'
														fontWeight='700'
													>
														{zone.label[lang]}
													</text>
													{zone.subLabel && (
														<text
															x={midX}
															y={midY + 9}
															textAnchor='middle'
															fill='rgba(255,255,255,0.48)'
															fontSize='8'
														>
															{zone.subLabel[lang]}
														</text>
													)}
												</g>
											)
										})}
									</g>
								)}

								{/* сетка шагом 2 (-10..10) */}
								{Array.from({ length: 11 }, (_, i) => -10 + i * 2).map(tick => {
									const posX = toSvgX(tick)
									const posY = toSvgY(tick)
									return (
										<g key={tick}>
											<line
												x1={posX}
												y1={PAD}
												x2={posX}
												y2={SVG_SIZE - PAD}
												stroke='rgba(255,255,255,0.12)'
												strokeWidth='1'
											/>
											<line
												x1={PAD}
												y1={posY}
												x2={SVG_SIZE - PAD}
												y2={posY}
												stroke='rgba(255,255,255,0.12)'
												strokeWidth='1'
											/>
										</g>
									)
								})}

								{/* базовые подписи квадрантов в режиме "част." */}
								{zonesMode === 'partial' && (
									<g
										fill='rgba(255,255,255,0.52)'
										fontSize='11'
										fontWeight='700'
									>
										<text x={PAD + 10} y={PAD + 18}>
											{lang === 'ru'
												? 'СОЦИАЛ-ЛИБЕРАЛИЗМ'
												: 'SOCIAL LIBERALISM'}
										</text>
										<text x={SVG_SIZE - PAD - 10} y={PAD + 18} textAnchor='end'>
											{lang === 'ru' ? 'ЛИБЕРТАРИАНСТВО' : 'LIBERTARIANISM'}
										</text>
										<text x={PAD + 10} y={SVG_SIZE - PAD - 10}>
											{lang === 'ru'
												? 'ЭТАТИЗМ / ПАТЕРНАЛИЗМ'
												: 'STATISM / PATERNALISM'}
										</text>
										<text
											x={SVG_SIZE - PAD - 10}
											y={SVG_SIZE - PAD - 10}
											textAnchor='end'
										>
											{lang === 'ru' ? 'РЫНОЧНЫЙ ПОРЯДОК' : 'MARKET ORDER'}
										</text>
									</g>
								)}

								{/* жирные оси со стрелками через центр (0, 0) */}
								<line
									x1={PAD - 8}
									y1={center}
									x2={SVG_SIZE - PAD + 8}
									y2={center}
									stroke='rgba(255,255,255,0.88)'
									strokeWidth='1.6'
									markerStart='url(#axisArrowStart)'
									markerEnd='url(#axisArrow)'
								/>
								<line
									x1={center}
									y1={SVG_SIZE - PAD + 8}
									x2={center}
									y2={PAD - 8}
									stroke='rgba(255,255,255,0.88)'
									strokeWidth='1.6'
									markerStart='url(#axisArrowStart)'
									markerEnd='url(#axisArrow)'
								/>

								{/* подписи осей */}
								<text
									x={center}
									y={22}
									textAnchor='middle'
									fill='#ffffff'
									fontSize='13'
									fontWeight='700'
								>
									{lang === 'ru'
										? 'ПОЛИТИЧЕСКИЕ СВОБОДЫ'
										: 'POLITICAL FREEDOMS'}
								</text>

								<text
									x={center}
									y={SVG_SIZE - 12}
									textAnchor='middle'
									fill='#ffffff'
									fontSize='13'
									fontWeight='700'
								>
									{lang === 'ru' ? 'АВТОРИТАРИЗМ' : 'AUTHORITARIANISM'}
								</text>

								<g transform={`translate(18, ${center}) rotate(-90)`}>
									<text
										x={0}
										y={0}
										textAnchor='middle'
										fill='#ffffff'
										fontSize='12'
										fontWeight='700'
									>
										{lang === 'ru'
											? 'ГОСУДАРСТВЕННОЕ РЕГУЛИРОВАНИЕ'
											: 'STATE REGULATION'}
									</text>
								</g>

								<g
									transform={`translate(${SVG_SIZE - 18}, ${center}) rotate(90)`}
								>
									<text
										x={0}
										y={0}
										textAnchor='middle'
										fill='#ffffff'
										fontSize='12'
										fontWeight='700'
									>
										{lang === 'ru' ? 'СВОБОДНЫЙ РЫНОК' : 'FREE MARKET'}
									</text>
								</g>

								{/* точки персон: без framer motion, координаты жестко на месте + легкий fade */}
								{visiblePersonas.map((person, idx) => {
									const cx = toSvgX(person.x)
									const cy = toSvgY(person.y)
									const c1 = CATEGORY_COLORS[person.categories[0]]
									const c2 = person.categories[1]
										? CATEGORY_COLORS[person.categories[1]]
										: null
									const isHovered = hoveredPersona?.id === person.id
									const radius = showPhotoDots
										? isHovered
											? 13.5
											: 11
										: isHovered
											? 8.5
											: 6.8
									const hasAvatar =
										showPhotoDots &&
										Boolean(person.avatar) &&
										!brokenAvatarIds[person.id]
									const isAvatarLoaded = Boolean(loadedAvatars[person.id])

									return (
										<g
											key={`${scope}-${person.id}`}
											transform={`translate(${cx}, ${cy})`}
											className='cursor-pointer'
											onMouseEnter={() => setHoveredPersona(person)}
											onMouseLeave={() => setHoveredPersona(null)}
											onClick={() => onSelectPersona(person)}
										>
											<g
												key={`${scopeAnimKey}-${person.id}`}
												className='matrix-dot-fade'
												style={{
													animationDelay: `${Math.min(idx * 14, 180)}ms`,
												}}
											>
												<circle
													r={Math.max(14, radius + 4)}
													fill='transparent'
												/>

												{hasAvatar ? (
													<g transform={`scale(${radius / 12})`}>
														<circle
															r={12}
															fill='#18090a'
															stroke={c1}
															strokeWidth={isHovered ? 2.6 : 1.8}
														/>
														<image
															href={person.avatar}
															x={-12}
															y={-12}
															width={24}
															height={24}
															preserveAspectRatio='xMidYMid slice'
															clipPath='url(#avatarCircleClip)'
															opacity={isAvatarLoaded ? 1 : 0}
															style={{ transition: 'opacity 200ms ease' }}
															onLoad={() =>
																setLoadedAvatars(prev => ({
																	...prev,
																	[person.id]: true,
																}))
															}
															onError={() =>
																setBrokenAvatarIds(prev => ({
																	...prev,
																	[person.id]: true,
																}))
															}
														/>
														{!isAvatarLoaded && (
															<circle
																r={8.2}
																fill='none'
																stroke='#ffffff'
																strokeOpacity={0.85}
																strokeWidth={1.8}
																strokeDasharray='16 36'
																strokeLinecap='round'
															>
																<animateTransform
																	attributeName='transform'
																	type='rotate'
																	from='0 0 0'
																	to='360 0 0'
																	dur='0.85s'
																	repeatCount='indefinite'
																/>
															</circle>
														)}
														<circle
															r={12}
															fill='none'
															stroke='#ffffff'
															strokeOpacity={isHovered ? 0.95 : 0.55}
															strokeWidth={isHovered ? 1.8 : 1}
														/>
													</g>
												) : c2 ? (
													<g>
														<circle
															r={radius}
															fill={c1}
															clipPath='url(#leftHalfClip)'
														/>
														<circle
															r={radius}
															fill={c2}
															clipPath='url(#rightHalfClip)'
														/>
														<circle
															r={radius}
															fill='none'
															stroke='#ffffff'
															strokeWidth={isHovered ? 2.2 : 1.5}
														/>
													</g>
												) : (
													<circle
														r={radius}
														fill={c1}
														stroke='#ffffff'
														strokeWidth={isHovered ? 2.2 : 1.5}
													/>
												)}
											</g>
										</g>
									)
								})}

								{/* точка пользователя из формы самооценки */}
								{userPoint && (
									<g
										transform={`translate(${toSvgX(userPoint.x)}, ${toSvgY(userPoint.y)})`}
									>
										<circle
											r={11}
											fill='#ffffff'
											fillOpacity='0.22'
											stroke='#ffffff'
											strokeWidth='2'
											strokeDasharray='3 2'
										/>
										<circle r={5.5} fill='#ffffff' />
										<text
											x={0}
											y={-15}
											textAnchor='middle'
											fill='#ffffff'
											fontSize='12'
											fontWeight='700'
										>
											{lang === 'ru' ? 'ВЫ' : 'YOU'}
										</text>
									</g>
								)}
							</svg>

							{/* плашка при наведении прямо под точкой */}
							{hoveredPersona && hoveredTooltipStyle && (
								<div
									style={hoveredTooltipStyle}
									className='pointer-events-none absolute z-20 w-max max-w-60 rounded-lg border border-white/25 bg-[#190809]/95 px-3 py-2 shadow-xl'
								>
									<div className='text-sm font-bold text-white leading-tight'>
										{formatPersonaName(hoveredPersona, lang)}
									</div>
									<div className='text-xs text-[var(--text-muted)] leading-tight mt-0.5'>
										{hoveredPersona.roleShort[lang]}
									</div>
									<div className='mt-1 text-[11px] text-white/60'>
										X:{' '}
										{hoveredPersona.x > 0
											? `+${hoveredPersona.x}`
											: hoveredPersona.x}{' '}
										· Y:{' '}
										{hoveredPersona.y > 0
											? `+${hoveredPersona.y}`
											: hoveredPersona.y}
									</div>
								</div>
							)}
						</div>
					</div>

					{/* правая колонка: мир / россия и фильтры */}
					<aside className='lg:col-span-3 flex flex-col gap-5'>
						<div className='flex flex-col gap-2.5'>
							<button
								type='button'
								onClick={() => handleScopeChange('world')}
								className={`cursor-pointer flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-base font-bold tracking-wider uppercase transition ${
									scope === 'world'
										? 'text-white'
										: 'text-[var(--text-muted)] hover:text-white'
								}`}
							>
								<span
									className={`inline-block h-3.5 w-3.5 rounded-full border-2 ${
										scope === 'world'
											? 'border-sky-400 bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]'
											: 'border-white/40 bg-transparent'
									}`}
								/>
								<span>{lang === 'ru' ? 'МИР' : 'WORLD'}</span>
							</button>

							<button
								type='button'
								onClick={() => handleScopeChange('russia')}
								className={`cursor-pointer flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-base font-bold tracking-wider uppercase transition ${
									scope === 'russia'
										? 'text-white'
										: 'text-[var(--text-muted)] hover:text-white'
								}`}
							>
								<span
									className={`inline-block h-3.5 w-3.5 rounded-full border-2 ${
										scope === 'russia'
											? 'border-sky-400 bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]'
											: 'border-white/40 bg-transparent'
									}`}
								/>
								<span>{lang === 'ru' ? 'РОССИЯ' : 'RUSSIA'}</span>
							</button>
						</div>

						<div className='border-t border-white/15 pt-4'>
							<div className='mb-3 text-lg font-bold text-[var(--text-main)]'>
								{lang === 'ru' ? 'Фильтры' : 'Filters'}
							</div>

							<div className='flex flex-col gap-2.5'>
								{availableCategories.map(cat => {
									const active = enabledCategories[cat]
									const color = CATEGORY_COLORS[cat]

									return (
										<button
											key={cat}
											type='button'
											onClick={() => toggleCategory(cat)}
											className={`cursor-pointer flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-base transition ${
												active
													? 'text-[var(--text-main)]'
													: 'text-[var(--text-muted)] opacity-55'
											} hover:bg-white/5`}
										>
											<span
												className='inline-block h-3 w-3 shrink-0 rounded-full border'
												style={{
													borderColor: color,
													backgroundColor: active ? color : 'transparent',
												}}
											/>
											<span className='leading-snug'>
												{CATEGORY_LABELS[cat][lang]}
											</span>
										</button>
									)
								})}
							</div>
						</div>

						<div className='rounded-xl border border-white/10 bg-black/25 p-3 text-sm text-[var(--text-muted)] leading-relaxed'>
							{lang === 'ru'
								? 'Кликните по точке на матрице, чтобы открыть подробную карточку персоны. Двухцветные точки обозначают сочетание двух категорий'
								: 'Click any point on the matrix to view detailed persona notes. Two-tone markers indicate two overlapping categories'}
						</div>
					</aside>
				</div>
			</div>
		</section>
	)
}