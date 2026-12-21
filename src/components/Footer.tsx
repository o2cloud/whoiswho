import React, { useState } from 'react'
import type { Lang } from '../types/matrix'
import { InfoModal, type InfoModalType } from './InfoModal'

interface FooterProps {
	lang: Lang
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
	const [infoModal, setInfoModal] = useState<InfoModalType>(null)

	return (
		<footer className='mx-auto w-full max-w-full px-4 pb-8 pt-2 sm:px-6'>
			<div className='space-y-4 text-sm leading-relaxed text-[var(--text-muted)]'>
				<p>
					{lang === 'ru'
						? 'Данный сайт создан исключительно в информационных и образовательных целях. Авторы не призывают к вступлению в какие-либо партии, участию в несогласованных акциях или иной политической активности, не занимаются политической агитацией и не выступают от имени государственных органов или каких-либо организаций. Авторы уважают территориальную целостность Российской Федерации в рамках действующего законодательства и осуждают проявление любых форм насилия, дискриминации или вражды, в том числе по расовому, национальному, языковому или иному признаку. Все координаты, характеристики и описания персон носят оценочно-аналитический характер, сформированы на основе открытых источников с использованием аналитических методов и ИИ-инструментов, не претендуют на истину в последней инстанции и не являются официальной оценкой, клеветой или юридическим утверждением.'
						: 'This website is created strictly for informational and educational purposes. The authors do not call for joining political parties, participating in unauthorized protests, or engaging in political agitation, nor do they represent any government body or organization. The authors respect the territorial integrity of the Russian Federation within applicable law and condemn any form of violence, discrimination, or hostility, including on racial, national, linguistic, or other grounds. All coordinates, profiles, and descriptions are analytical estimates based on open sources and AI-assisted synthesis; they do not constitute official assessments or legal statements.'}
				</p>

				<div className='flex flex-wrap items-center justify-between gap-4 text-xs font-bold uppercase text-[var(--text-main)]'>
					<div className='flex items-center gap-6'>
						<button
							type='button'
							onClick={() => setInfoModal('authors')}
							className='cursor-pointer text-2xl hover:opacity-75 transition'
						>
							{lang === 'ru' ? 'О ПРОЕКТЕ' : 'ABOUT'}
						</button>
						<button
							type='button'
							onClick={() => setInfoModal('collab')}
							className='cursor-pointer text-2xl hover:opacity-75 transition'
						>
							{lang === 'ru' ? 'СОТРУДНИЧЕСТВО' : 'COLLABORATION'}
						</button>
					</div>

					<div className='text-2xl'>RUSSIA - WORLD - 2026</div>
				</div>

				<InfoModal
					type={infoModal}
					lang={lang}
					onClose={() => setInfoModal(null)}
				/>
			</div>
		</footer>
	)
}
