import { useEffect, useState } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { MatrixSection } from './components/MatrixSection'
import { PersonModal } from './components/PersonModal'
import { UserQuizSection } from './components/UserQuizSection'
import { IntroSplash } from './components/IntroSplash'
import type { Lang, Persona, ThemeMode } from './types/matrix'

export function App() {
	const [theme, setTheme] = useState<ThemeMode>('red')
	const [lang, setLang] = useState<Lang>('ru')
	const [selectedPersona, setSelectedPersona] = useState<Persona | null>(null)
	const [userPoint, setUserPoint] = useState<{ x: number; y: number } | null>(
		null,
	)

	useEffect(() => {
		document.documentElement.setAttribute('data-theme', theme)
		document.documentElement.lang = lang
	}, [theme, lang])

	const coatOfArmsSrc =
		theme === 'red'
			? `${import.meta.env.BASE_URL}images/coat-of-arms-ru-v2.png`
			: `${import.meta.env.BASE_URL}/images/coat-of-arms-ru-black.png`

	return (
		<div
			id='top'
			className='relative min-h-screen w-full overflow-x-hidden bg-[var(--bg-page)] text-[var(--text-main)] transition-colors duration-300'
		>
			<IntroSplash lang={lang} onFinish={() => {}} />
			{/* Фоновый герб России */}
			<div
				aria-hidden='true'
				className='pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden'
			>
				<img
					src={coatOfArmsSrc}
					alt=''
					className='h-[92vh] w-auto max-w-[95vw] object-contain select-none mix-blend-lighten transition-opacity duration-300'
					style={{ opacity: theme === 'red' ? 0.55 : 0.75 }}
				/>
			</div>

			{/* Контент поверх фона */}
			<div className='relative z-10 flex min-h-screen flex-col'>
				<Header
					lang={lang}
					theme={theme}
					onToggleLang={() => setLang(prev => (prev === 'ru' ? 'en' : 'ru'))}
					onToggleTheme={() =>
						setTheme(prev => (prev === 'red' ? 'black' : 'red'))
					}
				/>

				<main className='flex-1'>
					<MatrixSection
						lang={lang}
						onSelectPersona={p => setSelectedPersona(p)}
						userPoint={userPoint}
					/>

					<UserQuizSection
						lang={lang}
						userPoint={userPoint}
						onSetUserPoint={setUserPoint}
					/>
				</main>

				<Footer lang={lang} />
			</div>

			{/* Модальное окно с подробной информацией о персоне */}
			<PersonModal
				persona={selectedPersona}
				lang={lang}
				onClose={() => setSelectedPersona(null)}
			/>
		</div>
	)
}

export default App
