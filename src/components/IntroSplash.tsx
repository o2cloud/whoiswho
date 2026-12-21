import React, { useEffect, useState } from 'react'
import type { Lang } from '../types/matrix'

interface IntroSplashProps {
	lang: Lang
	onFinish: () => void
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ lang, onFinish }) => {
	const [phase, setPhase] = useState<'fade' | 'split' | 'done'>('fade')

	useEffect(() => {
		const t1 = window.setTimeout(() => setPhase('split'), 1200)
		const t2 = window.setTimeout(() => {
			setPhase('done')
			onFinish()
		}, 2050)
		return () => {
			clearTimeout(t1)
			clearTimeout(t2)
		}
	}, [onFinish])

	if (phase === 'done') return null

	return (
		<div className='fixed inset-0 z-50 flex items-center justify-center overflow-hidden pointer-events-none'>
			{/* Левая створка */}
			<div
				className={`absolute inset-y-0 left-0 w-1/2 bg-black transition-transform duration-700 ease-in-out ${
					phase === 'split' ? '-translate-x-full' : 'translate-x-0'
				}`}
			/>
			{/* Правая створка */}
			<div
				className={`absolute inset-y-0 right-0 w-1/2 bg-black transition-transform duration-700 ease-in-out ${
					phase === 'split' ? 'translate-x-full' : 'translate-x-0'
				}`}
			/>
			{/* Текст по центру */}
			<div
				className={`font-roslindale relative z-10 px-4 text-center text-5xl sm:text-7xl md:text-[320px] font-bold uppercase text-[#6c0c0d] transition-all duration-700 ${
					phase === 'split' ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
				}`}
			>
				{lang === 'ru' ? 'КТО ЕСТЬ КТО?' : 'WHO IS WHO?'}
			</div>
		</div>
	)
}
