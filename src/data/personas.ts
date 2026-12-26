import type { CategoryId, Persona, ScopeMode } from '../types/matrix'

const asset = (path: string) =>
	`${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`

export const CATEGORY_COLORS: Record<CategoryId, string> = {
	officials: '#e05252',
	politicians: '#f59e0b',
	opp_ru: '#38bdf8',
	opp_exile: '#a855f7',
	opinion_leaders: '#ec4899',
	historical: '#94a3b8',
	world_leaders: '#fb7185',
	world_opposition: '#34d399',
}

export const CATEGORY_LABELS: Record<CategoryId, { ru: string; en: string }> = {
	officials: { ru: 'Представители власти', en: 'Government Officials' },
	politicians: { ru: 'Политики', en: 'Politicians' },
	opp_ru: { ru: 'Оппозиция в России', en: 'Opposition in Russia' },
	opp_exile: { ru: 'Оппозиция в эмиграции', en: 'Opposition in Exile' },
	opinion_leaders: { ru: 'Лидеры мнений', en: 'Opinion Leaders' },
	historical: { ru: 'Исторические (умершие)', en: 'Historical (Deceased)' },
	world_leaders: { ru: 'Мировые лидеры и власть', en: 'World Leaders & Power' },
	world_opposition: {
		ru: 'Мировая оппозиция / критики',
		en: 'Global Opposition & Critics',
	},
}

export const SCOPE_FILTERS: Record<ScopeMode, CategoryId[]> = {
	russia: [
		'officials',
		'politicians',
		'opp_ru',
		'opp_exile',
		'opinion_leaders',
		'historical',
	],
	world: [
		'world_leaders',
		'politicians',
		'world_opposition',
		'opinion_leaders',
		'historical',
	],
}

export const PERSONAS: Persona[] = [
	// ================= РОССИЯ (20 персон) =================
	{
		id: 'putin',
		name: { ru: 'Владимир Путин', en: 'Vladimir Putin' },
		roleShort: { ru: 'Президент РФ', en: 'President of Russia' },
		roleFull: {
			ru: 'Президент Российской Федерации',
			en: 'President of the Russian Federation',
		},
		birthInfo: { ru: 'Род. 1952 · 74 года', en: 'Born 1952 · Age 74' },
		location: { ru: 'Россия, Москва', en: 'Russia, Moscow' },
		statusNote: {
			ru: 'Действующий глава государства',
			en: 'Incumbent head of state',
		},
		x: -1.8,
		y: -7.8,
		scopes: ['russia', 'world'],
		categories: ['officials', 'world_leaders'],
		ideologyTag: {
			ru: 'Государственный консерватизм',
			en: 'State Conservatism',
		},
		avatar: asset('/images/avatars/putin.jpg'),
		about: {
			ru: 'Многолетний глава российского государства с бэкграундом в органах внешней разведки и петербургской администрации 1990-х годов. За более чем два десятилетия у власти выстроил модель суперпрезидентской вертикали, где ключевые решения в сфере безопасности, внешней политики, кадровой политики и крупных инфраструктурных проектов концентрируются в Кремле. В экономической сфере сохранял базовые рыночные институты, частную собственность, налоговую систему и бюджетную осторожность, но последовательно усиливал роль государства, госкорпораций, оборонных заказов и импортозамещения в стратегических отраслях.',
			en: 'Long-serving Russian head of state with intelligence and 1990s St. Petersburg administrative roots. Over more than two decades in power, he shaped a super-presidential vertical concentrating security, foreign policy, appointments, and major projects in the Kremlin. Economically, he preserved core market institutions, private property, and fiscal caution while expanding state corporations, defense procurement, and import substitution.',
		},
		methodologyNote: {
			ru: 'По оси Y (-7.8) позиция определяется приоритетом государственного суверенитета, сильной исполнительной и силовой вертикали, а также жёсткими рамками для несистемной политики и независимых медиа в пользу управляемой стабильности. По оси X (-1.8) оценка отражает смешанную экономическую систему: рыночные механизмы и частный бизнес сосуществуют с высоким весом государства в добыче, финансах и крупных контрактах. Учитывались как публичные выступления, так и реальная институциональная практика.',
			en: 'On the Y axis (-7.8), the score reflects prioritization of state sovereignty, executive/security centralization, and tight limits on non-systemic politics and independent media. On the X axis (-1.8), it captures a mixed economy combining market mechanisms and private enterprise with heavy state weight in commodities, finance, and major contracts.',
		},
		socialLinks: {
			website: { label: 'kremlin.ru', url: 'https://kremlin.ru' },
		},
	},
	{
		id: 'mishustin',
		name: { ru: 'Михаил Мишустин', en: 'Mikhail Mishustin' },
		roleShort: {
			ru: 'Председатель Правительства РФ',
			en: 'Prime Minister of Russia',
		},
		roleFull: {
			ru: 'Председатель Правительства РФ',
			en: 'Prime Minister of the Russian Federation',
		},
		birthInfo: { ru: 'Род. 1966 · 60 лет', en: 'Born 1966 · Age 60' },
		location: { ru: 'Россия, Москва', en: 'Russia, Moscow' },
		statusNote: {
			ru: 'Действующий глава кабмина',
			en: 'Incumbent Prime Minister',
		},
		x: 0.4,
		y: -5.2,
		scopes: ['russia'],
		categories: ['officials'],
		ideologyTag: {
			ru: 'Административный технократизм',
			en: 'Administrative Technocracy',
		},
		avatar: asset('/images/avatars/mishustin.jpg'),
		about: {
			ru: 'Государственный управленец и экономист, получивший широкую известность во время руководства Федеральной налоговой службой (2010–2020) за масштабную цифровизацию налогового администрирования, онлайн-касс и госуслуг. На посту председателя правительства фокусируется на оперативном управлении экономикой, координации министерств, импортозамещении, промышленной кооперации, точечной поддержке отдельных секторов бизнеса и внедрении цифровых платформ в госсекторе.',
			en: 'Public manager and economist widely recognized during his tenure leading the Federal Tax Service (2010–2020) for large-scale digitalization of tax administration, fiscal reporting, and public services. As Prime Minister, he focuses on day-to-day economic management, ministerial coordination, import substitution, industrial cooperation, targeted business support, and digital governance.',
		},
		methodologyNote: {
			ru: 'Координата X (+0.4) расположена вблизи нейтрального центра: цифровизация, предсказуемость администрирования и поддержка бизнеса соседствуют с активными государственными программами, субсидиями и промышленным регулированием. Координата Y (-5.2) отражает статус высшего должностного лица исполнительной вертикали, действующего в рамках заданной политической архитектуры без самостоятельной идеологической или оппозиционной повестки.',
			en: 'An X score of +0.4 sits near the center, balancing digital efficiency and business support against active state industrial programs and subsidies. A Y score of -5.2 reflects serving as a senior executive inside a centralized vertical without an independent ideological platform.',
		},
		socialLinks: {
			website: { label: 'government.ru', url: 'https://government.ru' },
		},
	},
	{
		id: 'nabiullina',
		name: { ru: 'Эльвира Набиуллина', en: 'Elvira Nabiullina' },
		roleShort: {
			ru: 'Глава Банка России',
			en: 'Governor of the Bank of Russia',
		},
		roleFull: {
			ru: 'Председатель Центрального банка РФ',
			en: 'Governor of the Central Bank of Russia',
		},
		birthInfo: { ru: 'Род. 1963 · 63 года', en: 'Born 1963 · Age 63' },
		location: { ru: 'Россия, Москва', en: 'Russia, Moscow' },
		statusNote: { ru: 'Глава ЦБ РФ', en: 'Central Bank Governor' },
		x: 3.6,
		y: -3.6,
		scopes: ['russia'],
		categories: ['officials'],
		ideologyTag: { ru: 'Монетарный технократизм', en: 'Monetary Technocracy' },
		avatar: asset('/images/avatars/nabiullina.jpg'),
		about: {
			ru: 'Экономист и государственный деятель, возглавляющая Банк России с 2013 года (ранее — министр экономического развития РФ). В своей публичной позиции последовательно защищает независимость монетарной логики от популистских решений, удерживает режим таргетирования инфляции, использует ключевую ставку и валютный контроль для сдерживания ценового давления и выступает против административного регулирования цен и льготных перекосов, искажающих рынок.',
			en: 'Economist and public official leading the Bank of Russia since 2013 (formerly Minister of Economic Development). She consistently defends monetary discipline against short-term populism, maintains inflation targeting, uses policy interest rates and macroprudential tools to curb inflation, and pushes back against administrative price controls and market-distorting subsidies.',
		},
		methodologyNote: {
			ru: 'По оси X (+3.6) оценка заметно смещена в сторону рыночных механизмов: в публичных выступлениях она регулярно отстаивает рыночное ценообразование, финансовую стабильность, развитие финансового рынка и борьбу с инфляцией через классические инструменты ЦБ. По оси Y (-3.6) отражена работа в качестве системного руководителя финансового мегарегулятора в рамках действующей власти.',
			en: 'On X (+3.6), the score leans market-oriented due to consistent advocacy of market price signals, financial stability, and inflation control via monetary tools. On Y (-3.6), it reflects serving as a senior systemic regulator within the existing state structure.',
		},
		socialLinks: {
			website: { label: 'cbr.ru', url: 'https://cbr.ru' },
		},
	},
	{
		id: 'zyuganov',
		name: { ru: 'Геннадий Зюганов', en: 'Gennady Zyuganov' },
		roleShort: { ru: 'Лидер КПРФ', en: 'Leader of the CPRF' },
		roleFull: {
			ru: 'Председатель ЦК КПРФ, депутат Госдумы',
			en: 'Chairman of the CPRF Central Committee, State Duma MP',
		},
		birthInfo: { ru: 'Род. 1944 · 82 года', en: 'Born 1944 · Age 82' },
		location: { ru: 'Россия, Москва', en: 'Russia, Moscow' },
		statusNote: { ru: 'Системный политик', en: 'Systemic politician' },
		x: -7.8,
		y: -5.4,
		scopes: ['russia'],
		categories: ['politicians', 'opp_ru'],
		ideologyTag: {
			ru: 'Левый консерватизм / этатизм',
			en: 'Left Conservatism / Statism',
		},
		avatar: asset('/images/avatars/zyuganov.jpg'),
		about: {
			ru: 'Бессменный лидер КПРФ с момента создания партии в 1993 году и многолетний депутат Государственной думы. В своих программных заявлениях и выступлениях опирается на советское наследие, государственно-патриотическую риторику, усиление социальной поддержки, прогрессивное налогообложение, госрегулирование цен на базовые товары, расширение государственного сектора и стратегическое планирование в экономике.',
			en: 'Long-time leader of the Communist Party of the Russian Federation since its founding in 1993 and veteran State Duma lawmaker. His platform draws on Soviet heritage and state-patriotic themes, advocating stronger social guarantees, progressive taxation, price controls on essentials, a broader state sector, and indicative planning.',
		},
		methodologyNote: {
			ru: 'Выраженный минус по оси X (-7.8) связан с программными требованиями национализации ключевых отраслей, госрегулирования, ценового контроля и перераспределения. По оси Y (-5.4) учтены культурный и государственнический консерватизм, патернализм и встроенность партии в парламентский формат.',
			en: 'A strongly negative X score (-7.8) reflects programmatic calls for nationalization, state economic steering, price controls, and redistribution. A Y score of -5.4 reflects cultural/state conservatism, paternalism, and participation within the established parliamentary system.',
		},
		socialLinks: {
			website: { label: 'kprf.ru', url: 'https://kprf.ru' },
		},
	},
	{
		id: 'myachin',
		name: { ru: 'Николай Мячин', en: 'Nikolay Myachin' },
		roleShort: { ru: 'Экономист, блогер', en: 'Economist, Blogger' },
		roleFull: {
			ru: 'Кандидат экономических наук, автор «Простой экономики»',
			en: 'PhD in Economics, creator of "Simple Economics"',
		},
		birthInfo: { ru: 'Род. ~1980-е', en: 'Born ~1980s' },
		location: { ru: 'Россия', en: 'Russia' },
		statusNote: { ru: 'Действует в России', en: 'Active in Russia' },
		x: 2.8,
		y: -1.2,
		scopes: ['russia'],
		categories: ['opinion_leaders'],
		ideologyTag: {
			ru: 'Умеренный лоялист-технократ',
			en: 'Moderate Loyalist Technocrat',
		},
		avatar: asset('/images/avatars/myachin.jpg'),
		about: {
			ru: 'Кандидат экономических наук, преподаватель и автор популярного образовательного проекта «Простая экономика», имеющий за плечами службу в системе МВД и опыт работы в ведомственном вузе. В своих видео и лекциях разбирает макроэкономику, инфляцию, бюджет, курс валют, банковские ставки, долговую нагрузку и личные финансы через рыночную логику и расчёты, сохраняя спокойный экспертный тон и работая в правовом поле России.',
			en: 'Economist, educator, and creator of the "Simple Economics" channel with prior service in law enforcement and departmental academia. He breaks down macroeconomics, inflation, budgets, exchange rates, interest rates, debt loads, and personal finance through market logic and quantitative analysis inside Russia.',
		},
		methodologyNote: {
			ru: 'По оси X (+2.8) оценка положительная: он объясняет экономику через спрос, предложение, монетарные стимулы и рыночные ограничения, критикуя популистские иллюзии вроде тотальной заморозки цен. По оси Y (-1.2) позиция близка к центру с лёгким технократическим уклоном: государство воспринимается как сложный управленческий институт без призывов к политическому радикализму.',
			en: 'On X (+2.8), the score is moderately pro-market, analyzing trade-offs via market mechanics and warning against populist price controls. On Y (-1.2), it sits near center with a mild technocratic tilt without radical political activism.',
		},
		socialLinks: {
			youtube: {
				label: 'Мячин Николай',
				url: 'https://www.youtube.com/@nmiachin',
			},
		},
	},
	{
		id: 'shtefanov',
		name: { ru: 'Александр Штефанов', en: 'Alexander Shtefanov' },
		roleShort: { ru: 'Историк, публицист', en: 'Historian, Publicist' },
		roleFull: {
			ru: 'Историк, видеоблогер и публицист',
			en: 'Historian, video blogger, and publicist',
		},
		birthInfo: { ru: 'Род. ~1990-е', en: 'Born ~1990s' },
		location: { ru: 'Россия / зарубежье', en: 'Russia / Abroad' },
		statusNote: {
			ru: 'Внесён в реестр иноагентов РФ',
			en: 'Designated foreign agent in Russia',
		},
		x: 1.8,
		y: 5.2,
		scopes: ['russia'],
		categories: ['opinion_leaders', 'opp_ru'],
		ideologyTag: {
			ru: 'Демократический реформизм',
			en: 'Democratic Reformism',
		},
		avatar: asset('/images/avatars/shtefanov.jpg'),
		isForeignAgent: true,
		foreignAgentNote: {
			ru: 'Внесён Минюстом РФ в реестр физических лиц — «иностранных агентов» (август 2023 года).',
			en: 'Designated as a foreign agent by the Russian Ministry of Justice (August 2023).',
		},
		about: {
			ru: 'Историк и автор длинных разборов на YouTube, посвящённых политической истории, идеологиям, пропаганде и современным общественным процессам. В своих материалах регулярно критикует авторитарные практики, цензуру, давление на институты и культ силы, защищая права личности и открытую дискуссию; при этом его оценки по отдельным историческим и внешнеполитическим сюжетам не всегда совпадают с мейнстримным либеральным консенсусом.',
			en: 'Historian and long-form video essayist covering political history, ideologies, propaganda, and contemporary affairs. Regularly critiques authoritarian practices, censorship, and glorification of force while defending individual rights and debate, though specific historical and geopolitical takes do not always match liberal consensus.',
		},
		methodologyNote: {
			ru: 'По оси Y (+5.2) позиция смещена в сторону политических свобод, процедур и антиавторитарной критики. По оси X (+1.8) отражены умеренно рыночные взгляды в сочетании с вниманием к социальным издержкам реформ. Статус иностранного агента вынесен в правовой блок и автоматически не сдвигает координаты.',
			en: 'On Y (+5.2), the score reflects anti-authoritarian critique and defense of civil/political liberties. On X (+1.8), it captures moderately market views mindful of social costs. Foreign-agent status is shown in the legal notice without shifting coordinates.',
		},
		socialLinks: {
			youtube: {
				label: 'Александр Штефанов',
				url: 'https://www.youtube.com/@alexandrshtefanov',
			},
			telegram: {
				label: 'alexandrshtefanov',
				url: 'https://t.me/alexandrshtefanov',
			},
		},
	},
	{
		id: 'nadezhdin',
		name: { ru: 'Борис Надеждин', en: 'Boris Nadezhdin' },
		roleShort: { ru: 'Политик', en: 'Politician' },
		roleFull: {
			ru: 'Российский политик и общественный деятель',
			en: 'Russian politician and public figure',
		},
		birthInfo: { ru: 'Род. 1963 · 63 года', en: 'Born 1963 · Age 63' },
		location: { ru: 'Россия, Долгопрудный', en: 'Russia, Dolgoprudny' },
		statusNote: { ru: 'Действует в России', en: 'Active in Russia' },
		x: 4.5,
		y: 6.4,
		scopes: ['russia'],
		categories: ['politicians', 'opp_ru'],
		ideologyTag: { ru: 'Классический либерализм', en: 'Classical Liberalism' },
		avatar: asset('/images/avatars/nadezhdin.jpg'),
		about: {
			ru: 'Политик, участник разработки законодательства и избирательных норм 1990-х годов, бывший депутат Госдумы (1999–2003) и публичный спикер, получивший новую волну известности во время сбора подписей на президентскую кампанию 2024 года. Выступает за развитие рыночной экономики и предпринимательства, парламентскую демократию, сменяемость власти, европейскую интеграцию и мирное урегулирование конфликтов.',
			en: 'Politician involved in 1990s lawmaking, former State Duma member (1999–2003), and public speaker who gained renewed prominence during the 2024 presidential signature drive. Advocates market enterprise, parliamentary democracy, rotation of power, institutional openness, and peaceful conflict resolution.',
		},
		methodologyNote: {
			ru: 'Координата X (+4.5) отражает прорыночную, пропредпринимательскую и антимонопольную повестку; координата Y (+6.4) — приверженность конституционным сдержкам, конкурентным выборам, местному самоуправлению и гражданским свободам.',
			en: 'An X score of +4.5 reflects a pro-market, pro-enterprise agenda; a Y score of +6.4 reflects commitment to constitutional checks, competitive elections, local self-government, and civil liberties.',
		},
		socialLinks: {
			website: { label: 'nadezhdin.com', url: 'https://nadezhdin.com' },
			telegram: { label: 'BorisNadezhdin', url: 'https://t.me/BorisNadezhdin' },
		},
	},
	{
		id: 'yavlinsky',
		name: { ru: 'Григорий Явлинский', en: 'Grigory Yavlinsky' },
		roleShort: { ru: 'Основатель «Яблока»', en: 'Founder of Yabloko' },
		roleFull: {
			ru: 'Экономист, основатель партии «Яблоко»',
			en: 'Economist, founder of the Yabloko party',
		},
		birthInfo: { ru: 'Род. 1952 · 74 года', en: 'Born 1952 · Age 74' },
		location: { ru: 'Россия, Москва', en: 'Russia, Moscow' },
		statusNote: {
			ru: 'Общественно-политический деятель',
			en: 'Public and political figure',
		},
		x: 3.2,
		y: 6.8,
		scopes: ['russia'],
		categories: ['politicians', 'opp_ru'],
		ideologyTag: { ru: 'Социальный либерализм', en: 'Social Liberalism' },
		avatar: asset('/images/avatars/yavlinsky.jpg'),
		about: {
			ru: 'Экономист и политик, один из разработчиков программы перехода к рынку «500 дней» (1990), экс-депутат Госдумы и основатель партии «Яблоко». На протяжении десятилетий отстаивает правовое государство, независимую судебную систему, неприкосновенность частной собственности, политическую конкуренцию, антимилитаристскую линию и защиту социальных прав граждан.',
			en: 'Economist and politician, co-author of the "500 Days" transition plan (1990), former State Duma MP, and founder of Yabloko. For decades he has championed the rule of law, judicial independence, private property rights, political competition, anti-militarism, and social protections.',
		},
		methodologyNote: {
			ru: 'По оси Y (+6.8) позиция опирается на классические либерально-демократические институты, разделение властей и права человека. По оси X (+3.2) сочетаются рыночная экономика, защита конкуренции и социальная ответственность государства.',
			en: 'On Y (+6.8), the rating reflects classical liberal-democratic institutions, separation of powers, and human rights; on X (+3.2), it combines market economics with social responsibility.',
		},
		socialLinks: {
			website: { label: 'yabloko.ru', url: 'https://www.yabloko.ru' },
		},
	},
	{
		id: 'katz',
		name: { ru: 'Максим Кац', en: 'Maxim Katz' },
		roleShort: { ru: 'Политик, блогер', en: 'Politician, Blogger' },
		roleFull: {
			ru: 'Политический деятель, урбанист и видеоблогер',
			en: 'Political figure, urbanist, and video blogger',
		},
		birthInfo: { ru: 'Род. 1984 · 42 года', en: 'Born 1984 · Age 42' },
		location: { ru: 'В эмиграции (Израиль)', en: 'In exile (Israel)' },
		statusNote: {
			ru: 'В эмиграции; внесён в реестр иноагентов РФ',
			en: 'In exile; designated foreign agent in Russia',
		},
		x: 2.6,
		y: 7.4,
		scopes: ['russia'],
		categories: ['opp_exile', 'opinion_leaders'],
		ideologyTag: {
			ru: 'Социал-демократия / либерализм',
			en: 'Social Democracy / Liberalism',
		},
		avatar: asset('/images/avatars/katz.jpg'),
		isForeignAgent: true,
		about: {
			ru: 'Экс-муниципальный депутат московского района Щукино, сооснователь проектов «Городские проекты» и «Фонд сохранения культурного наследия», автор крупного политического YouTube-канала и Telegram-сообщества. Выступает за парламентскую республику, сменяемость власти, местное самоуправление, права человека и европейскую смешанную экономику с развитым общественным транспортом и городской средой.',
			en: 'Former Moscow municipal councilor, co-founder of City Projects and heritage initiatives, and creator of a major political YouTube channel and Telegram presence. Advocates a parliamentary republic, rotation of power, local self-government, human rights, and a European mixed economy with strong urban infrastructure.',
		},
		methodologyNote: {
			ru: 'Высокий балл по оси Y (+7.4) отражает последовательную защиту демократических институтов, избирательных прав и политических свобод. По оси X (+2.6) позиция соответствует социал-либеральной модели: рыночная экономика с сильными публичными сервисами, антимонопольной политикой и адресной социальной поддержкой.',
			en: 'A high Y score (+7.4) reflects consistent advocacy for democratic institutions, electoral rights, and political liberties. An X score of +2.6 matches a social-liberal model combining market enterprise with strong public services and targeted support.',
		},
		foreignAgentNote: {
			ru: 'Внесён Минюстом РФ в реестр иностранных агентов; в РФ вынесен заочный приговор по уголовным делам.',
			en: 'Designated as a foreign agent by the Russian Ministry of Justice; convicted in absentia in Russian criminal proceedings.',
		},
		socialLinks: {
			website: { label: 'maxkatz.ru', url: 'https://maxkatz.ru' },
			youtube: { label: 'maxkatz1', url: 'https://www.youtube.com/@maxkatz1' },
		},
	},
	{
		id: 'guriev',
		name: { ru: 'Сергей Гуриев', en: 'Sergei Guriev' },
		roleShort: { ru: 'Экономист', en: 'Economist' },
		roleFull: {
			ru: 'Профессор экономики, экс-ректор РЭШ',
			en: 'Economics professor, former NES rector',
		},
		birthInfo: { ru: 'Род. 1971 · 55 лет', en: 'Born 1971 · Age 55' },
		location: { ru: 'В эмиграции (Франция)', en: 'In exile (France)' },
		statusNote: {
			ru: 'В эмиграции; внесён в реестр иноагентов РФ',
			en: 'In exile; designated foreign agent in Russia',
		},
		x: 4.4,
		y: 7.0,
		scopes: ['russia', 'world'],
		categories: ['opp_exile', 'opinion_leaders'],
		ideologyTag: {
			ru: 'Институциональный либерализм',
			en: 'Institutional Liberalism',
		},
		avatar: asset('/images/avatars/guriev.jpg'),
		isForeignAgent: true,
		about: {
			ru: 'Известный экономист, бывший ректор Российской экономической школы (2004–2013) и главный экономист ЕБРР, профессор Sciences Po. Исследует политическую экономию, информационные автократии, коррупцию и роль институтов в развитии стран; в публичных выступлениях подчёркивает, что долгосрочный экономический рост требует конкуренции, верховенства права, открытых границ и подотчётности власти.',
			en: 'Prominent economist, former rector of the New Economic School (2004–2013), former EBRD chief economist, and Sciences Po professor. Researches political economy, information autocracies, corruption, and institutional growth, arguing that sustainable development requires competition, rule of law, open markets, and accountability.',
		},
		methodologyNote: {
			ru: 'По оси X (+4.4) оценка отражает приверженность рыночной конкуренции, защите собственности, макроэкономической стабильности и открытым рынкам. По оси Y (+7.0) — акцент на демократических институтах, независимых судах и сменяемости власти как условии устойчивого развития.',
			en: 'On X (+4.4), the score reflects support for market competition, property protection, and open markets. On Y (+7.0), it reflects emphasis on democratic institutions, independent courts, and political accountability.',
		},
		foreignAgentNote: {
			ru: 'Внесён Минюстом РФ в реестр иностранных агентов.',
			en: 'Designated as a foreign agent by the Russian Ministry of Justice.',
		},
		socialLinks: {
			website: { label: 'Sciences Po', url: 'https://www.sciencespo.fr' },
		},
	},
	{
		id: 'khodorkovsky',
		name: { ru: 'Михаил Ходорковский', en: 'Mikhail Khodorkovsky' },
		roleShort: { ru: 'Общественный деятель', en: 'Public Figure' },
		roleFull: {
			ru: 'Предприниматель и общественно-политический деятель',
			en: 'Entrepreneur and public/political figure',
		},
		birthInfo: { ru: 'Род. 1963 · 63 года', en: 'Born 1963 · Age 63' },
		location: {
			ru: 'В эмиграции (Великобритания)',
			en: 'In exile (United Kingdom)',
		},
		statusNote: {
			ru: 'В эмиграции; внесён в реестр иноагентов РФ',
			en: 'In exile; designated foreign agent in Russia',
		},
		x: 5.5,
		y: 6.8,
		scopes: ['russia'],
		categories: ['opp_exile'],
		ideologyTag: {
			ru: 'Либеральный консерватизм / рынок',
			en: 'Liberal Conservatism / Market',
		},
		avatar: asset('/images/avatars/khodorkovsky.jpg'),
		isForeignAgent: true,
		about: {
			ru: 'Российский предприниматель и общественный деятель, бывший глава нефтяной компании ЮКОС, проведший более десяти лет в местах лишения свободы в РФ. Выступает за парламентскую модель правления, децентрализацию и подлинный федерализм, независимое правосудие, рыночную экономику, снижение регуляторного давления и защиту частной собственности.',
			en: 'Russian entrepreneur and public figure, former head of Yukos Oil Company who spent over a decade imprisoned in Russia. Advocates a parliamentary system, decentralization and federalism, judicial independence, market economics, lower regulatory burdens, and protection of private property.',
		},
		methodologyNote: {
			ru: 'Позиция по оси X (+5.5) выражает прорыночный подход, поддержку предпринимательства и приоритет прав собственности; по оси Y (+6.8) — поддержку парламентаризма, децентрализации власти, независимых судов и гражданских свобод.',
			en: 'An X score of +5.5 reflects a pro-market stance and emphasis on property rights; a Y score of +6.8 reflects support for parliamentarism, decentralization, judicial independence, and civil liberties.',
		},
		foreignAgentNote: {
			ru: 'Внесён Минюстом РФ в реестр иностранных агентов.',
			en: 'Designated as a foreign agent by the Russian Ministry of Justice.',
		},
		socialLinks: {
			website: {
				label: 'khodorkovsky.com',
				url: 'https://www.khodorkovsky.com',
			},
		},
	},
	{
		id: 'svetov',
		name: { ru: 'Михаил Светов', en: 'Mikhail Svetov' },
		roleShort: { ru: 'Публицист, либертарианец', en: 'Publicist, Libertarian' },
		roleFull: {
			ru: 'Политический обозреватель и публицист',
			en: 'Political commentator and publicist',
		},
		birthInfo: { ru: 'Род. 1985 · 41 год', en: 'Born 1985 · Age 41' },
		location: { ru: 'В эмиграции', en: 'In exile' },
		statusNote: {
			ru: 'В эмиграции; внесён в реестр иноагентов РФ',
			en: 'In exile; designated foreign agent in Russia',
		},
		x: 8.8,
		y: 8.4,
		scopes: ['russia'],
		categories: ['opp_exile', 'opinion_leaders'],
		ideologyTag: { ru: 'Либертарианство', en: 'Libertarianism' },
		avatar: asset('/images/avatars/svetov.jpg'),
		isForeignAgent: true,
		about: {
			ru: 'Политический обозреватель и публицист, придерживающийся либертарианских взглядов и один из заметных популяризаторов этой рамки в русскоязычном сегменте. Выступает за кардинальное сокращение государственного вмешательства в экономику и частную жизнь, отмену избыточных лицензий и налоговых барьеров, защиту частной собственности, децентрализацию и широкую свободу слова.',
			en: 'Political commentator and publicist adhering to libertarian principles and a prominent Russian-language advocate of that framework. Advocates sharply reducing state intervention in both the economy and private life, rolling back licensing and tax barriers, protecting property rights, decentralization, and broad free speech.',
		},
		methodologyNote: {
			ru: 'Высокие значения по обеим осям (X: +8.8, Y: +8.4) отражают последовательную либертарианскую рамку: минимизация государства в хозяйственной жизни и максимальный акцент на индивидуальных свободах. Статус иностранного агента учтён в правовом блоке.',
			en: 'High scores on both axes (X: +8.8, Y: +8.4) reflect a consistent libertarian framework emphasizing minimal state interference in economic life and broad individual liberties. Foreign-agent status is noted in the legal block.',
		},
		foreignAgentNote: {
			ru: 'Внесён Минюстом РФ в реестр иностранных агентов.',
			en: 'Designated as a foreign agent by the Russian Ministry of Justice.',
		},
		socialLinks: {
			youtube: { label: 'YouTube', url: 'https://www.youtube.com' },
		},
	},
	{
		id: 'sobchak',
		name: { ru: 'Ксения Собчак', en: 'Ksenia Sobchak' },
		roleShort: {
			ru: 'Журналист, медиаменеджер',
			en: 'Journalist, Media Manager',
		},
		roleFull: {
			ru: 'Журналист, телеведущая и общественный деятель',
			en: 'Journalist, TV host, and public figure',
		},
		birthInfo: { ru: 'Род. 1981 · 45 лет', en: 'Born 1981 · Age 45' },
		location: { ru: 'Россия, Москва', en: 'Russia, Moscow' },
		statusNote: {
			ru: 'Медиаперсона, работает в РФ',
			en: 'Media figure active in Russia',
		},
		x: 3.5,
		y: 2.2,
		scopes: ['russia'],
		categories: ['opinion_leaders', 'politicians'],
		ideologyTag: {
			ru: 'Умеренный либеральный прагматизм',
			en: 'Moderate Liberal Pragmatism',
		},
		avatar: asset('/images/avatars/sobchak.jpg'),
		about: {
			ru: 'Журналист, медиаменеджер и участница президентских выборов 2018 года. В своих медиапроектах, расследованиях и длинных интервью сочетает рыночно-либеральные взгляды на бизнес, конкуренцию, культуру и личные свободы с прагматичным подходом к работе в российском медийном пространстве и диалогу с представителями разных лагерей.',
			en: 'Journalist, media manager, and 2018 presidential candidate. In her media projects and interviews, she blends market-liberal views on business, competition, culture, and personal freedoms with a pragmatic approach to operating in Russia and engaging diverse sides.',
		},
		methodologyNote: {
			ru: 'Умеренный плюс по X (+3.5) отражает рыночную и предпринимательскую ориентацию; по Y (+2.2) сочетаются либеральные акценты в культуре и правах с прагматичной адаптацией к текущим институциональным ограничениям.',
			en: 'A moderate positive X (+3.5) reflects market and entrepreneurial orientation; Y (+2.2) balances liberal cultural/rights themes with pragmatic adaptation to current constraints.',
		},
		socialLinks: {
			youtube: {
				label: 'Осторожно, Собчак',
				url: 'https://www.youtube.com/@sobchak',
			},
		},
	},
	{
		id: 'kadyrov',
		name: { ru: 'Рамзан Кадыров', en: 'Ramzan Kadyrov' },
		roleShort: {
			ru: 'Глава Чеченской Республики',
			en: 'Head of the Chechen Republic',
		},
		roleFull: {
			ru: 'Глава Чеченской Республики',
			en: 'Head of the Chechen Republic',
		},
		birthInfo: { ru: 'Род. 1976 · 50 лет', en: 'Born 1976 · Age 50' },
		location: { ru: 'Россия, Грозный', en: 'Russia, Grozny' },
		statusNote: { ru: 'Руководитель региона', en: 'Regional executive head' },
		x: -3.5,
		y: -8.6,
		scopes: ['russia'],
		categories: ['officials'],
		ideologyTag: {
			ru: 'Жесткий авторитарный традиционализм',
			en: 'Hardline Authoritarian Traditionalism',
		},
		avatar: asset('${import.meta.env.BASE_URL}/images/avatars/kadyrov.jpg'),
		about: {
			ru: 'Руководитель Чеченской Республики (с 2007 года). В публичной линии делает ставку на жёсткую административную и силовую дисциплину, единоначалие, консервативно-религиозные нормы, приоритет безопасности, коллективную ответственность и безусловную лояльность федеральному центру.',
			en: 'Head of the Chechen Republic (since 2007). His public stance emphasizes strict administrative and security discipline, centralized command, conservative-religious norms, security priority, and firm alignment with the federal center.',
		},
		methodologyNote: {
			ru: 'Глубоко отрицательное значение по Y (-8.6) отражает жёстко централизованное управление и приоритет силового контроля над публичной политикой; по X (-3.5) — сильную роль государства, внерыночные рычаги и дотационно-административную модель.',
			en: 'A strongly negative Y (-8.6) reflects centralized rule and security control over public politics; X (-3.5) reflects heavy state involvement and an administrative, subsidy-driven model.',
		},
		socialLinks: {
			website: { label: 'chechnya.gov.ru', url: 'https://chechnya.gov.ru' },
		},
	},
	{
		id: 'navalny',
		name: { ru: 'Алексей Навальный', en: 'Alexei Navalny' },
		roleShort: { ru: 'Оппозиционный политик', en: 'Opposition Politician' },
		roleFull: {
			ru: 'Российский оппозиционный политик и общественный деятель (1976–2024)',
			en: 'Russian opposition politician and public figure (1976–2024)',
		},
		birthInfo: { ru: '1976–2024', en: '1976–2024' },
		location: { ru: 'Историческая фигура', en: 'Historical figure' },
		statusNote: {
			ru: 'Умер в 2024 году · экстремистский статус структур/перечня',
			en: 'Deceased in 2024 · extremism designations apply',
		},
		x: 1.2,
		y: 8.2,
		scopes: ['russia'],
		categories: ['historical'],
		ideologyTag: {
			ru: 'Антикоррупционный популизм / демократия',
			en: 'Anti-Corruption Populism / Democracy',
		},
		avatar: asset('/images/avatars/navalny.jpg'),
		legalNotices: [
			{
				ru: 'Структуры ФБК и штабы признаны экстремистскими организациями; включён в перечень причастных к экстремистской деятельности и терроризму.',
				en: 'FBK and headquarters structures were designated extremist; listed in Russia’s extremism/terrorism registry.',
			},
		],
		about: {
			ru: 'Один из наиболее заметных фигур российской несистемной оппозиции 2010-х — начала 2020-х годов, организатор антикоррупционных расследований, кампании «Умное голосование» и сети региональных штабов. В программных тезисах сочетал требование сменяемости власти, независимых судов, парламентского контроля и прозрачности госзакупок с поддержкой малого бизнеса, антимонопольных мер, отмены «закона Яровой» и роста МРОТ.',
			en: 'A central figure of 2010s–early 2020s Russian non-systemic opposition, known for anti-corruption investigations, Smart Voting, and regional campaigns. Combined demands for rotation of power, independent courts, and procurement transparency with small-business support, anti-monopoly measures, and higher minimum wages.',
		},
		methodologyNote: {
			ru: 'Высокий балл по Y (+8.2) обусловлен акцентом на демократические институты, подотчётность власти и политические свободы. Умеренный плюс по X (+1.2) отражает сочетание рыночных тезисов (защита предпринимателей против монополий) с популистско-социальными обещаниями. Правовые статусы и приговоры вынесены в отдельный блок карточки.',
			en: 'A high Y score (+8.2) reflects emphasis on democratic institutions, political accountability, and civil liberties. A moderate positive X (+1.2) captures pro-business/anti-monopoly points paired with social promises. Legal statuses are noted separately.',
		},
		socialLinks: {
			website: { label: 'navalny.com', url: 'https://navalny.com' },
		},
	},
	{
		id: 'nemtsov',
		name: { ru: 'Борис Немцов', en: 'Boris Nemtsov' },
		roleShort: {
			ru: 'Государственный деятель, политик',
			en: 'Statesman, Politician',
		},
		roleFull: {
			ru: 'Вице-премьер РФ (1997–1998), депутат, оппозиционный политик (1959–2015)',
			en: 'Deputy Prime Minister (1997–1998), MP, opposition politician (1959–2015)',
		},
		birthInfo: { ru: '1959–2015', en: '1959–2015' },
		location: { ru: 'Историческая фигура', en: 'Historical figure' },
		statusNote: { ru: 'Убит в 2015 году', en: 'Assassinated in 2015' },
		x: 5.8,
		y: 7.4,
		scopes: ['russia'],
		categories: ['historical'],
		ideologyTag: { ru: 'Правый либерализм', en: 'Right Liberalism' },
		avatar: asset('/images/avatars/nemtsov.jpg'),
		about: {
			ru: 'Первый губернатор Нижегородской области, вице-премьер правительства РФ (отвечал за топливно-энергетический комплекс и социальный блок), сопредседатель партии РПР-ПАРНАС и один из лидеров либеральной оппозиции. Выступал за развитие рыночной экономики и конкуренции, сокращение госмонополий, бюджетный федерализм, свободу прессы и сменяемость власти.',
			en: 'First governor of Nizhny Novgorod Oblast, Deputy Prime Minister of Russia, co-chair of RPR-PARNAS, and a leading figure of liberal opposition. Advocated market competition, curbing state monopolies, fiscal federalism, press freedom, and rotation of power.',
		},
		methodologyNote: {
			ru: 'По оси X (+5.8) позиция отражает рыночно-либеральный подход, антимонопольную логику и поддержку частной инициативы; по оси Y (+7.4) — приверженность демократическим институтам, федерализму и свободе слова.',
			en: 'On X (+5.8), the rating reflects a market-liberal approach supporting private enterprise; on Y (+7.4), it reflects commitment to democratic institutions, federalism, and freedom of speech.',
		},
		socialLinks: {
			website: { label: 'nemtsovfond.org', url: 'https://www.nemtsovfond.org' },
		},
	},
	{
		id: 'zhirinovsky',
		name: { ru: 'Владимир Жириновский', en: 'Vladimir Zhirinovsky' },
		roleShort: { ru: 'Основатель ЛДПР', en: 'Founder of LDPR' },
		roleFull: {
			ru: 'Основатель и многолетний лидер ЛДПР, депутат Госдумы (1946–2022)',
			en: 'Founder and long-time leader of LDPR, State Duma MP (1946–2022)',
		},
		birthInfo: { ru: '1946–2022', en: '1946–2022' },
		location: { ru: 'Историческая фигура', en: 'Historical figure' },
		statusNote: { ru: 'Умер в 2022 году', en: 'Deceased in 2022' },
		x: -2.4,
		y: -6.8,
		scopes: ['russia'],
		categories: ['historical'],
		ideologyTag: { ru: 'Национал-популизм', en: 'National Populism' },
		avatar: asset('/images/avatars/zhirinovsky.jpg'),
		about: {
			ru: 'Яркий российский политик, основатель и бессменный руководитель ЛДПР с 1991 года. Сочетал резкую популистскую и имперско-государственническую риторику, требование сильной централизованной власти, жёсткого порядка и монополии государства на ряд ресурсов с поддержкой мелкого предпринимательства, снижения части налогов и ситуативных рыночных инициатив.',
			en: 'Prominent Russian politician and leader of LDPR since 1991. Combined sharp populist and imperial-statist rhetoric, calls for strong centralized authority and strict order, with support for small business, selected tax cuts, and situational market proposals.',
		},
		methodologyNote: {
			ru: 'Отрицательные значения по Y (-6.8) и X (-2.4) отражают авторитарно-популистский стиль, идею жёсткой централизации и государственный протекционизм при наличии отдельных рыночных тезисов в думской риторике.',
			en: 'Negative scores on Y (-6.8) and X (-2.4) reflect an authoritarian-populist style, centralized rule, and state protectionism alongside occasional market proposals.',
		},
		socialLinks: {
			website: { label: 'ldpr.ru', url: 'https://ldpr.ru' },
		},
	},
	{
		id: 'gaidar',
		name: { ru: 'Егор Гайдар', en: 'Yegor Gaidar' },
		roleShort: { ru: 'Реформатор, экономист', en: 'Reformer, Economist' },
		roleFull: {
			ru: 'И.о. Председателя Правительства РФ (1992), экономист (1956–2009)',
			en: 'Acting Prime Minister of Russia (1992), economist (1956–2009)',
		},
		birthInfo: { ru: '1956–2009', en: '1956–2009' },
		location: { ru: 'Историческая фигура', en: 'Historical figure' },
		statusNote: { ru: 'Умер в 2009 году', en: 'Deceased in 2009' },
		x: 8.2,
		y: 5.8,
		scopes: ['russia'],
		categories: ['historical'],
		ideologyTag: { ru: 'Рыночный либерализм', en: 'Market Liberalism' },
		avatar: asset('/images/avatars/gaidar.jpg'),
		about: {
			ru: 'Экономист и государственный деятель, возглавлявший экономический блок реформ в правительстве России в начале 1990-х годов. Выступал за отказ от административного распределения и плановых цен, преодоление товарного дефицита, макроэкономическую стабилизацию, развитие частного сектора, открытость торговли и интеграцию в мировую экономику.',
			en: 'Economist and statesman who led Russia’s early-1990s economic reforms. Advocated ending administrative allocation and controlled prices, resolving shortages, macroeconomic stabilization, private sector growth, and integration into the global economy.',
		},
		methodologyNote: {
			ru: 'Высокий рыночный балл по X (+8.2) обусловлен ключевой ролью в либерализации цен и торговли и последовательной защитой рыночных институтов; Y (+5.8) отражает либерально-реформаторскую рамку.',
			en: 'A high market score on X (+8.2) reflects his central role in market liberalization and defense of market institutions; Y (+5.8) reflects a liberal-reformist orientation.',
		},
		socialLinks: {
			website: { label: 'gaidarfund.ru', url: 'https://www.gaidarfund.ru' },
		},
	},
	{
		id: 'primakov',
		name: { ru: 'Евгений Примаков', en: 'Yevgeny Primakov' },
		roleShort: {
			ru: 'Государственный деятель, дипломат',
			en: 'Statesman, Diplomat',
		},
		roleFull: {
			ru: 'Председатель Правительства РФ (1998–1999), глава МИД и СВР (1929–2015)',
			en: 'Prime Minister of Russia (1998–1999), Foreign Minister & SVR head (1929–2015)',
		},
		birthInfo: { ru: '1929–2015', en: '1929–2015' },
		location: { ru: 'Историческая фигура', en: 'Historical figure' },
		statusNote: { ru: 'Умер в 2015 году', en: 'Deceased in 2015' },
		x: -3.2,
		y: -3.2,
		scopes: ['russia'],
		categories: ['historical'],
		ideologyTag: { ru: 'Государственный прагматизм', en: 'State Pragmatism' },
		avatar: asset('/images/avatars/primakov.jpg'),
		about: {
			ru: 'Дипломат, востоковед, руководитель внешней разведки, министр иностранных дел и председатель правительства РФ в 1998–1999 годах (период стабилизации после дефолта). Сторонник многополярного мира, укрепления государственных институтов, поддержки реального сектора и взвешенного сочетания государственного регулирования с рыночными механизмами.',
			en: 'Diplomat, Orientalist, intelligence chief, foreign minister, and Prime Minister of Russia in 1998–1999 during post-crisis stabilization. Advocated a multipolar world, stronger state institutions, support for industry, and a balanced mix of state regulation and market mechanisms.',
		},
		methodologyNote: {
			ru: 'Умеренные минусы по X (-3.2) и Y (-3.2) отражают государственнический прагматизм, акцент на роли государства в преодолении кризисов и внешнеполитическом суверенитете.',
			en: 'Moderate negative scores on X (-3.2) and Y (-3.2) reflect statist pragmatism emphasizing the state’s stabilizing role and foreign-policy sovereignty.',
		},
		socialLinks: {
			website: { label: 'IMEMO RAS', url: 'https://www.imemo.ru' },
		},
	},
	{
		id: 'kudrin',
		name: { ru: 'Алексей Кудрин', en: 'Alexei Kudrin' },
		roleShort: { ru: 'Экономист, финансист', en: 'Economist, Financier' },
		roleFull: {
			ru: 'Экс-министр финансов РФ и экс-председатель Счетной палаты',
			en: 'Former Finance Minister of Russia and former Accounts Chamber head',
		},
		birthInfo: { ru: 'Род. 1960 · 66 лет', en: 'Born 1960 · Age 66' },
		location: { ru: 'Россия, Москва', en: 'Russia, Moscow' },
		statusNote: { ru: 'Экономист и управленец', en: 'Economist and manager' },
		x: 4.8,
		y: -1.8,
		scopes: ['russia'],
		categories: ['opinion_leaders'],
		ideologyTag: { ru: 'Фискальный консерватизм', en: 'Fiscal Conservatism' },
		avatar: asset('/images/avatars/kudrin.jpg'),
		about: {
			ru: 'Экономист и государственный деятель, занимавший пост министра финансов РФ в 2000–2011 годах и возглавлявший Счётную палату (2018–2022). Известен приверженностью бюджетной дисциплине, формированию суверенных резервных фондов, низкой инфляции, снижению непроизводительных трат, реформе госуправления и поддержке конкурентной рыночной среды.',
			en: 'Economist and public official who served as Russian Finance Minister (2000–2011) and headed the Accounts Chamber (2018–2022). Known for fiscal discipline, sovereign reserve accumulation, low inflation, curbing unproductive spending, public-sector reform, and a competitive market environment.',
		},
		methodologyNote: {
			ru: 'По оси X (+4.8) оценка выраженно рыночно-фискальная благодаря защите бюджетного правила, макростабильности и рыночных принципов. По оси Y (-1.8) отражён опыт работы в высших эшелонах государственной администрации.',
			en: 'On X (+4.8), the score is distinctly market-fiscal due to advocacy of fiscal rules and market principles; on Y (-1.8), it reflects senior administrative service within the state apparatus.',
		},
		socialLinks: {
			website: { label: 'РАНХиГС', url: 'https://www.ranepa.ru' },
		},
	},

	// ================= МИР (20 персон) =================
	{
		id: 'trump',
		name: { ru: 'Дональд Трамп', en: 'Donald Trump' },
		roleShort: { ru: 'Президент США', en: 'President of the United States' },
		roleFull: {
			ru: '45-й и 47-й Президент США',
			en: '45th and 47th President of the United States',
		},
		birthInfo: { ru: 'Род. 1946 · 80 лет', en: 'Born 1946 · Age 80' },
		location: { ru: 'США, Вашингтон', en: 'USA, Washington, D.C.' },
		statusNote: {
			ru: 'Действующий президент США',
			en: 'Incumbent US President',
		},
		x: 2.2,
		y: -2.4,
		scopes: ['world'],
		categories: ['world_leaders', 'politicians'],
		ideologyTag: {
			ru: 'Правый популизм / протекционизм',
			en: 'Right Populism / Protectionism',
		},
		avatar: asset('/images/avatars/world/trump.jpg'),
		about: {
			ru: 'Американский политик и предприниматель, занимающий пост президента США во второй срок. Его курс сочетает снижение внутренних налогов и дерегуляцию бизнеса с жесткой тарифной и протекционистской политикой во внешней торговле, ужесточением миграционного контроля и популистской апелляцией к «национальным интересам».',
			en: 'American politician and businessman serving a second term as U.S. President. His platform pairs domestic tax cuts and business deregulation with strict trade tariffs and protectionism, tighter immigration enforcement, and populist appeals to national interest.',
		},
		methodologyNote: {
			ru: 'По оси X (+2.2) внутренние дерегуляция и налоговые стимулы частично уравновешиваются протекционизмом и импортными пошлинами. По оси Y (-2.4) учтены акцент на сильную исполнительную власть, правопорядок и популистский антиэлитный стиль.',
			en: 'On X (+2.2), domestic deregulation and tax cuts are partially offset by tariffs and trade protectionism. On Y (-2.4), it reflects strong executive emphasis, law-and-order themes, and populist anti-establishment rhetoric.',
		},
		socialLinks: {
			website: { label: 'whitehouse.gov', url: 'https://www.whitehouse.gov' },
		},
	},
	{
		id: 'xi_jinping',
		name: { ru: 'Си Цзиньпин', en: 'Xi Jinping' },
		roleShort: { ru: 'Председатель КНР', en: 'President of China' },
		roleFull: {
			ru: 'Генеральный секретарь ЦК КПК, Председатель КНР',
			en: 'General Secretary of the CCP, President of the PRC',
		},
		birthInfo: { ru: 'Род. 1953 · 73 года', en: 'Born 1953 · Age 73' },
		location: { ru: 'Китай, Пекин', en: 'China, Beijing' },
		statusNote: { ru: 'Глава КНР и КПК', en: 'Head of State and CCP' },
		x: -5.8,
		y: -8.8,
		scopes: ['world'],
		categories: ['world_leaders'],
		ideologyTag: {
			ru: 'Государственный капитализм / партийный контроль',
			en: 'State Capitalism / Party Control',
		},
		avatar: asset('/images/avatars/world/xi_jinping.jpg'),
		about: {
			ru: 'Руководитель Китайской Народной Республики и Коммунистической партии Китая. Укрепил централизацию партийно-государственного управления, усилил надзор за крупными технологическими и финансовыми компаниями, сделал ставку на стратегические отрасли и технологическую самодостаточность при сохранении рыночной торговли и частного производства.',
			en: 'Leader of the People’s Republic of China and the Chinese Communist Party. He consolidated centralized party-state authority, tightened oversight over major tech and financial firms, and prioritized strategic sectors and technological self-reliance alongside market trade and private enterprise.',
		},
		methodologyNote: {
			ru: 'Низкое значение по оси Y (-8.8) отражает монополию правящей партии на власть и жесткий контроль над общественной и информационной сферой. По оси X (-5.8) — сильное направляющее участие государства и партии в экономике при сохранении рыночного сектора.',
			en: 'A low Y score (-8.8) reflects ruling-party dominance and tight control over public and information spaces; X (-5.8) reflects strong party-state economic steering alongside a market sector.',
		},
		socialLinks: {
			website: { label: 'gov.cn', url: 'https://english.www.gov.cn' },
		},
	},
	{
		id: 'starmer',
		name: { ru: 'Кир Стармер', en: 'Keir Starmer' },
		roleShort: {
			ru: 'Премьер-министр Великобритании',
			en: 'Prime Minister of the UK',
		},
		roleFull: {
			ru: 'Премьер-министр Великобритании, лидер Лейбористской партии',
			en: 'Prime Minister of the United Kingdom, Labour Party leader',
		},
		birthInfo: { ru: 'Род. 1962 · 64 года', en: 'Born 1962 · Age 64' },
		location: { ru: 'Великобритания, Лондон', en: 'United Kingdom, London' },
		statusNote: {
			ru: 'Глава правительства Великобритании',
			en: 'Prime Minister of the UK',
		},
		x: -0.6,
		y: 6.2,
		scopes: ['world'],
		categories: ['world_leaders', 'politicians'],
		ideologyTag: { ru: 'Лейбористский центризм', en: 'Labour Centrism' },
		avatar: asset('/images/avatars/world/starmer.jpg'),
		about: {
			ru: 'Британский политик и государственный деятель, бывший глава Королевской прокурорской службы и лидер Лейбористской партии. На посту премьер-министра продвигает центристско-лейбористскую программу: стабильность государственных финансов, укрепление публичных сервисов, инвестиции в инфраструктуру и чистую энергетику при опоре на парламентские институты.',
			en: 'British politician, former Director of Public Prosecutions, and Labour Party leader. As Prime Minister, he advances a centrist-Labour agenda focused on fiscal stability, public services, infrastructure and clean energy investment, and parliamentary governance.',
		},
		methodologyNote: {
			ru: 'Близость к нулю по оси X (-0.6) отражает умеренный баланс между государственными социальными приоритетами и бюджетной/рыночной осторожностью. По оси Y (+6.2) — устойчивые парламентско-демократические институты и правовая традиция.',
			en: 'An X score near zero (-0.6) reflects a moderate balance between public/social priorities and fiscal/market caution; Y (+6.2) reflects established parliamentary-democratic institutions and legal norms.',
		},
		socialLinks: {
			website: { label: 'gov.uk', url: 'https://www.gov.uk' },
		},
	},
	{
		id: 'macron',
		name: { ru: 'Эмманюэль Макрон', en: 'Emmanuel Macron' },
		roleShort: { ru: 'Президент Франции', en: 'President of France' },
		roleFull: {
			ru: 'Президент Французской Республики',
			en: 'President of the French Republic',
		},
		birthInfo: { ru: 'Род. 1977 · 48 лет', en: 'Born 1977 · Age 48' },
		location: { ru: 'Франция, Париж', en: 'France, Paris' },
		statusNote: {
			ru: 'Действующий президент Франции',
			en: 'Incumbent President of France',
		},
		x: 2.8,
		y: 5.4,
		scopes: ['world'],
		categories: ['world_leaders', 'politicians'],
		ideologyTag: { ru: 'Центризм / либерализм', en: 'Centrism / Liberalism' },
		avatar: asset('/images/avatars/world/macron.jpg'),
		about: {
			ru: 'Президент Франции, бывший министр экономики и финансов. Выступает за модернизацию экономики, гибкость трудового рынка, привлечение инвестиций, укрепление европейских институтов и стратегической автономии Европы при сохранении ключевых элементов французской социальной модели.',
			en: 'President of France and former economy and finance minister. Advocates economic modernization, labor-market flexibility, investment attraction, stronger European institutions, and European strategic autonomy alongside core elements of France’s social model.',
		},
		methodologyNote: {
			ru: 'По оси X (+2.8) оценка умеренно рыночная за счет реформ делового климата и конкуренции в рамках европейской смешанной модели. По оси Y (+5.4) — конституционно-демократическая система с сильными полномочиями президента в рамках Пятой республики.',
			en: 'On X (+2.8), the score is moderately market-oriented through business/labor reforms within a European mixed model; on Y (+5.4), it reflects a constitutional democracy with strong executive powers under the Fifth Republic.',
		},
		socialLinks: {
			website: { label: 'elysee.fr', url: 'https://www.elysee.fr' },
		},
	},
	{
		id: 'modi',
		name: { ru: 'Нарендра Моди', en: 'Narendra Modi' },
		roleShort: { ru: 'Премьер-министр Индии', en: 'Prime Minister of India' },
		roleFull: {
			ru: 'Премьер-министр Республики Индия',
			en: 'Prime Minister of India',
		},
		birthInfo: { ru: 'Род. 1950 · 76 лет', en: 'Born 1950 · Age 76' },
		location: { ru: 'Индия, Нью-Дели', en: 'India, New Delhi' },
		statusNote: {
			ru: 'Глава правительства Индии',
			en: 'Prime Minister of India',
		},
		x: 1.5,
		y: -2.6,
		scopes: ['world'],
		categories: ['world_leaders'],
		ideologyTag: {
			ru: 'Национал-консерватизм / про-бизнес',
			en: 'National Conservatism / Pro-Business',
		},
		avatar: asset('/images/avatars/world/modi.jpg'),
		about: {
			ru: 'Премьер-министр Индии и лидер «Бхаратия джаната парти». Сочетает культурный и религиозно-национальный консерватизм с масштабным развитием транспортной и цифровой инфраструктуры, упрощением ряда бизнес-процедур, стимулированием локального производства и активной многовекторной внешней политикой.',
			en: 'Prime Minister of India and leader of the Bharatiya Janata Party. Combines cultural and national conservatism with large-scale transport and digital infrastructure expansion, business-process streamlining, domestic manufacturing incentives, and multi-aligned diplomacy.',
		},
		methodologyNote: {
			ru: 'По оси X (+1.5) учтены про-инвестиционные и инфраструктурные реформы наряду с государственными социальными и промышленными программами. По оси Y (-2.6) — национал-консервативный акцент и концентрация политического влияния вокруг исполнительной власти.',
			en: 'On X (+1.5), investment and infrastructure drives sit alongside state welfare and industrial schemes; on Y (-2.6), national conservatism and executive centralization shape the score.',
		},
		socialLinks: {
			website: { label: 'pmindia.gov.in', url: 'https://www.pmindia.gov.in' },
		},
	},
	{
		id: 'milei',
		name: { ru: 'Хавьер Милей', en: 'Javier Milei' },
		roleShort: { ru: 'Президент Аргентины', en: 'President of Argentina' },
		roleFull: {
			ru: 'Президент Аргентины, экономист',
			en: 'President of Argentina, economist',
		},
		birthInfo: { ru: 'Род. 1970 · 56 лет', en: 'Born 1970 · Age 56' },
		location: { ru: 'Аргентина, Буэнос-Айрес', en: 'Argentina, Buenos Aires' },
		statusNote: {
			ru: 'Действующий президент Аргентины',
			en: 'Incumbent President of Argentina',
		},
		x: 9.2,
		y: 4.5,
		scopes: ['world'],
		categories: ['world_leaders', 'politicians'],
		ideologyTag: {
			ru: 'Анархо-капитализм / либертарианство',
			en: 'Anarcho-Capitalism / Libertarianism',
		},
		avatar: asset('/images/avatars/world/milei.jpg'),
		about: {
			ru: 'Экономист и президент Аргентины, получивший мировую известность жесткой антиэтатистской программой. Выступает за ликвидацию бюджетного дефицита через резкое сокращение государственных расходов и числа министерств, приватизацию госактивов, дерегуляцию рынков и расширение экономической свободы.',
			en: 'Economist and President of Argentina known internationally for a sharp anti-statist agenda. Advocates eliminating fiscal deficits through steep spending and ministry cuts, privatizing state assets, deregulating markets, and expanding economic freedom.',
		},
		methodologyNote: {
			ru: 'Крайне высокий балл по оси X (+9.2) отражает радикально рыночную и антирегуляторную программу. По оси Y (+4.5) учтены либертарианские лозунги на фоне жесткого конфронтационного стиля управления и давления на оппонентов.',
			en: 'A very high X score (+9.2) reflects a radically market-oriented and deregulatory program; Y (+4.5) reflects libertarian rhetoric alongside a confrontational executive style toward opponents.',
		},
		socialLinks: {
			website: {
				label: 'casarosada.gob.ar',
				url: 'https://www.casarosada.gob.ar',
			},
		},
	},
	{
		id: 'bernie',
		name: { ru: 'Берни Сандерс', en: 'Bernie Sanders' },
		roleShort: { ru: 'Сенатор США', en: 'U.S. Senator' },
		roleFull: {
			ru: 'Сенатор США от штата Вермонт',
			en: 'U.S. Senator from Vermont',
		},
		birthInfo: { ru: 'Род. 1941 · 85 лет', en: 'Born 1941 · Age 85' },
		location: { ru: 'США, Вашингтон', en: 'USA, Washington, D.C.' },
		statusNote: { ru: 'Действующий сенатор США', en: 'Incumbent U.S. Senator' },
		x: -7.2,
		y: 7.6,
		scopes: ['world'],
		categories: ['politicians', 'world_opposition'],
		ideologyTag: {
			ru: 'Демократический социализм',
			en: 'Democratic Socialism',
		},
		avatar: asset('/images/avatars/world/bernie.jpg'),
		about: {
			ru: 'Независимый сенатор США от Вермонта и двукратный участник президентских праймериз от Демократической партии. Выступает за всеобщее государственное медицинское страхование, бесплатное высшее образование, повышение налогов на корпорации и сверхвысокие доходы, усиление профсоюзов и защиту гражданских прав.',
			en: 'Independent U.S. Senator from Vermont and two-time presidential primary contender. Advocates universal public healthcare, tuition-free public higher education, higher taxes on corporations and top incomes, stronger labor unions, and civil rights protections.',
		},
		methodologyNote: {
			ru: 'Глубокий минус по оси X (-7.2) отражает курс на масштабное перераспределение, государственные социальные программы и ограничение влияния крупного капитала. По оси Y (+7.6) — приверженность демократическим процедурам и гражданским свободам.',
			en: 'A strongly negative X (-7.2) reflects large-scale redistribution, public social programs, and curbing corporate power; Y (+7.6) reflects commitment to democratic processes and civil liberties.',
		},
		socialLinks: {
			website: {
				label: 'sanders.senate.gov',
				url: 'https://www.sanders.senate.gov',
			},
		},
	},
	{
		id: 'musk',
		name: { ru: 'Илон Маск', en: 'Elon Musk' },
		roleShort: {
			ru: 'Предприниматель, техно-лидер',
			en: 'Entrepreneur, Tech Leader',
		},
		roleFull: {
			ru: 'Предприниматель, руководитель технологических и аэрокосмических компаний',
			en: 'Entrepreneur and executive in technology and aerospace',
		},
		birthInfo: { ru: 'Род. 1971 · 55 лет', en: 'Born 1971 · Age 55' },
		location: { ru: 'США, Техас', en: 'USA, Texas' },
		statusNote: {
			ru: 'Влиятельный бизнес- и медиа-актор',
			en: 'Influential business and media figure',
		},
		x: 7.4,
		y: 1.5,
		scopes: ['world'],
		categories: ['opinion_leaders'],
		ideologyTag: {
			ru: 'Техно-либертарианство / популизм',
			en: 'Techno-Libertarianism / Populism',
		},
		avatar: asset('/images/avatars/world/musk.jpg'),
		about: {
			ru: 'Предприниматель и один из самых заметных участников глобальных общественно-политических дискуссий. Выступает за дерегуляцию, сокращение бюрократии и госрасходов, рыночную конкуренцию, технологический прогресс и расширение свободы слова на платформах, активно комментируя политику, миграцию и культуру.',
			en: 'Entrepreneur and a prominent voice in global political debate. Advocates deregulation, cutting bureaucracy and government spending, market competition, technological drive, and broader speech on digital platforms while actively commenting on politics, immigration, and culture.',
		},
		methodologyNote: {
			ru: 'Высокий плюс по оси X (+7.4) обусловлен антирегуляторной и рыночно-инновационной риторикой. По оси Y (+1.5) сочетаются тезисы о свободе слова и поддержке жестких мер по порядку/границам.',
			en: 'A high positive X (+7.4) reflects deregulatory and market-innovation themes; Y (+1.5) balances free-speech advocacy with support for strict order and border measures.',
		},
		socialLinks: {
			website: { label: 'X', url: 'https://x.com' },
		},
	},
	{
		id: 'chomsky',
		name: { ru: 'Ноам Хомский', en: 'Noam Chomsky' },
		roleShort: { ru: 'Лингвист, публицист', en: 'Linguist, Publicist' },
		roleFull: {
			ru: 'Лингвист, философ и политический публицист',
			en: 'Linguist, philosopher, and political publicist',
		},
		birthInfo: { ru: 'Род. 1928 · 98 лет', en: 'Born 1928 · Age 98' },
		location: { ru: 'США', en: 'USA' },
		statusNote: {
			ru: 'Публицист и интеллектуал',
			en: 'Publicist and public intellectual',
		},
		x: -7.6,
		y: 8.2,
		scopes: ['world'],
		categories: ['opinion_leaders', 'world_opposition'],
		ideologyTag: {
			ru: 'Либертарный социализм / анархо-синдикализм',
			en: 'Libertarian Socialism / Anarcho-Syndicalism',
		},
		avatar: asset('/images/avatars/world/chomsky.jpg'),
		about: {
			ru: 'Лингвист, философ и один из наиболее цитируемых левых публицистов мира. На протяжении десятилетий критикует корпоративный капитализм, империализм и военные интервенции великих держав, концентрацию медиавласти и выступает за гражданские свободы, права человека и рабочее самоуправление.',
			en: 'Linguist, philosopher, and one of the world’s most cited left publicists. Over decades he has criticized corporate capitalism, great-power interventions, and media concentration while advocating civil liberties, human rights, and worker self-management.',
		},
		methodologyNote: {
			ru: 'Выраженный минус по X (-7.6) отражает антикорпоративную и антикапиталистическую критику; высокий плюс по Y (+8.2) — акцент на гражданских свободах, антивоенной позиции и критике любых форм принуждения.',
			en: 'A strong negative X (-7.6) reflects anti-corporate and anti-capitalist critique; a high positive Y (+8.2) reflects emphasis on civil liberties, anti-war stances, and opposition to coercion.',
		},
		socialLinks: {
			website: { label: 'chomsky.info', url: 'https://chomsky.info' },
		},
	},
	{
		id: 'orban',
		name: { ru: 'Виктор Орбан', en: 'Viktor Orbán' },
		roleShort: {
			ru: 'Премьер-министр Венгрии',
			en: 'Prime Minister of Hungary',
		},
		roleFull: {
			ru: 'Премьер-министр Венгрии, лидер партии «Фидес»',
			en: 'Prime Minister of Hungary, Fidesz leader',
		},
		birthInfo: { ru: 'Род. 1963 · 63 года', en: 'Born 1963 · Age 63' },
		location: { ru: 'Венгрия, Будапешт', en: 'Hungary, Budapest' },
		statusNote: {
			ru: 'Глава правительства Венгрии',
			en: 'Prime Minister of Hungary',
		},
		x: -2.2,
		y: -5.8,
		scopes: ['world'],
		categories: ['world_leaders', 'politicians'],
		ideologyTag: {
			ru: 'Национал-консерватизм / «нелиберальная демократия»',
			en: 'National Conservatism / Illiberalism',
		},
		avatar: asset('/images/avatars/world/orban.jpg'),
		about: {
			ru: 'Премьер-министр Венгрии и лидер партии «Фидес». Продвигает концепцию «нелиберального государства», христианско-семейный консерватизм, жесткую миграционную политику, защиту национального суверенитета в спорах с институтами ЕС и активное государственное регулирование отдельных отраслей.',
			en: 'Prime Minister of Hungary and Fidesz leader. Promotes an "illiberal state" concept, Christian and family conservatism, strict migration controls, national sovereignty disputes with EU institutions, and active state intervention in selected economic sectors.',
		},
		methodologyNote: {
			ru: 'По оси Y (-5.8) учтены критика либеральных институциональных сдержек, усиление исполнительного контроля и консервативно-националистический курс; по оси X (-2.2) — вмешательство государства в ряд рынков.',
			en: 'On Y (-5.8), critique of liberal institutional checks, stronger executive control, and national conservatism shape the score; on X (-2.2), state intervention in specific markets is reflected.',
		},
		socialLinks: {
			website: { label: 'kormany.hu', url: 'https://kormany.hu' },
		},
	},
	{
		id: 'le_pen',
		name: { ru: 'Марин Ле Пен', en: 'Marine Le Pen' },
		roleShort: { ru: 'Французский политик', en: 'French Politician' },
		roleFull: {
			ru: 'Лидер парламентской фракции «Национального объединения»',
			en: 'National Rally parliamentary leader',
		},
		birthInfo: { ru: 'Род. 1968 · 58 лет', en: 'Born 1968 · Age 58' },
		location: { ru: 'Франция, Париж', en: 'France, Paris' },
		statusNote: {
			ru: 'Оппозиционный лидер во Франции',
			en: 'Opposition leader in France',
		},
		x: -1.8,
		y: -2.2,
		scopes: ['world'],
		categories: ['politicians', 'world_opposition'],
		ideologyTag: {
			ru: 'Национал-популизм / социальный протекционизм',
			en: 'National Populism / Social Protectionism',
		},
		avatar: asset('/images/avatars/world/le_pen.jpg'),
		about: {
			ru: 'Один из ведущих политиков Франции и лидер парламентской фракции «Национального объединения». Выступает за ужесточение миграционной политики, приоритет национального суверенитета и идентичности, экономический протекционизм и сохранение социальной поддержки для граждан.',
			en: 'Prominent French politician and National Rally parliamentary leader. Advocates stricter immigration controls, national sovereignty and identity, economic protectionism, and preserving social support for citizens.',
		},
		methodologyNote: {
			ru: 'Умеренный минус по X (-1.8) отражает протекционистские и социально-поддерживающие акценты; по Y (-2.2) — национально-консервативный и популистский вектор.',
			en: 'A moderate negative X (-1.8) reflects protectionist and social-support themes; Y (-2.2) reflects a national-conservative and populist orientation.',
		},
		socialLinks: {
			website: {
				label: 'rassemblementnational.fr',
				url: 'https://rassemblementnational.fr',
			},
		},
	},
	{
		id: 'meloni',
		name: { ru: 'Джорджа Мелони', en: 'Giorgia Meloni' },
		roleShort: { ru: 'Премьер-министр Италии', en: 'Prime Minister of Italy' },
		roleFull: {
			ru: 'Председатель Совета министров Италии, лидер «Братьев Италии»',
			en: 'Prime Minister of Italy, Brothers of Italy leader',
		},
		birthInfo: { ru: 'Род. 1977 · 49 лет', en: 'Born 1977 · Age 49' },
		location: { ru: 'Италия, Рим', en: 'Italy, Rome' },
		statusNote: {
			ru: 'Глава правительства Италии',
			en: 'Prime Minister of Italy',
		},
		x: 1.4,
		y: -1.6,
		scopes: ['world'],
		categories: ['world_leaders', 'politicians'],
		ideologyTag: { ru: 'Правый консерватизм', en: 'Right Conservatism' },
		avatar: asset('/images/avatars/world/meloni.jpg'),
		about: {
			ru: 'Премьер-министр Италии и лидер партии «Братья Италии». Сочетает социальный и семейный консерватизм, жесткую риторику в сфере миграции и национальной идентичности с фискальной осмотрительностью, поддержкой бизнеса и тесной координацией с ЕС и западными союзами.',
			en: 'Prime Minister of Italy and leader of Brothers of Italy. Combines social and family conservatism, firm migration and identity themes with fiscal caution, business support, and close alignment with the EU and Western alliances.',
		},
		methodologyNote: {
			ru: 'Небольшой плюс по X (+1.4) отражает рыночно-бюджетную осторожность и поддержку бизнеса; по Y (-1.6) — консервативный культурно-ценностный уклон при сохранении парламентской системы.',
			en: 'A slight positive X (+1.4) reflects fiscal caution and business support; Y (-1.6) reflects a conservative cultural tilt within a parliamentary system.',
		},
		socialLinks: {
			website: { label: 'governo.it', url: 'https://www.governo.it' },
		},
	},
	{
		id: 'lula',
		name: { ru: 'Луис Инасиу Лула да Силва', en: 'Luiz Inácio Lula da Silva' },
		roleShort: { ru: 'Президент Бразилии', en: 'President of Brazil' },
		roleFull: {
			ru: 'Президент Федеративной Республики Бразилия',
			en: 'President of Brazil',
		},
		birthInfo: { ru: 'Род. 1945 · 81 год', en: 'Born 1945 · Age 81' },
		location: { ru: 'Бразилия, Бразилиа', en: 'Brazil, Brasilia' },
		statusNote: {
			ru: 'Действующий президент Бразилии',
			en: 'Incumbent President of Brazil',
		},
		x: -3.8,
		y: 4.2,
		scopes: ['world'],
		categories: ['world_leaders', 'politicians'],
		ideologyTag: {
			ru: 'Левый популизм / социал-демократия',
			en: 'Left Populism / Social Democracy',
		},
		avatar: asset('/images/avatars/world/lula.jpg'),
		about: {
			ru: 'Президент Бразилии и бывший профсоюзный лидер, возглавляющий страну на третьем президентском сроке. Делает ставку на масштабные государственные социальные программы, борьбу с бедностью, активную роль государственных банков и институтов развития, а также многовекторную внешнюю политику.',
			en: 'President of Brazil and former labor union leader serving a third presidential term. Emphasizes large-scale state social programs, poverty reduction, active public banks and development institutions, and multi-aligned foreign policy.',
		},
		methodologyNote: {
			ru: 'По оси X (-3.8) оценка отражает социально-перераспределительную модель и сильную роль государства в экономике; по оси Y (+4.2) — демократическую институциональную рамку и социальную повестку.',
			en: 'On X (-3.8), the score reflects a social-redistributive model and substantial state economic role; on Y (+4.2), it reflects a democratic institutional framework and social agenda.',
		},
		socialLinks: {
			website: { label: 'gov.br', url: 'https://www.gov.br' },
		},
	},
	{
		id: 'bukele',
		name: { ru: 'Найиб Букеле', en: 'Nayib Bukele' },
		roleShort: { ru: 'Президент Сальвадора', en: 'President of El Salvador' },
		roleFull: {
			ru: 'Президент Республики Сальвадор',
			en: 'President of El Salvador',
		},
		birthInfo: { ru: 'Род. 1981 · 45 лет', en: 'Born 1981 · Age 45' },
		location: {
			ru: 'Сальвадор, Сан-Сальвадор',
			en: 'El Salvador, San Salvador',
		},
		statusNote: {
			ru: 'Действующий президент Сальвадора',
			en: 'Incumbent President of El Salvador',
		},
		x: 2.0,
		y: -7.2,
		scopes: ['world'],
		categories: ['world_leaders'],
		ideologyTag: {
			ru: 'Авторитарный техно-популизм',
			en: 'Authoritarian Techno-Populism',
		},
		avatar: asset('/images/avatars/world/bukele.jpg'),
		about: {
			ru: 'Президент Сальвадора, получивший широкую известность за счет жесткой кампании по борьбе с уличными бандами и длительного режима чрезвычайного положения, позволившего резко снизить уровень преступности. Сочетает концентрацию власти в руках исполнительной ветви с продвижением инвестиций, туризма и цифровых инициатив.',
			en: 'President of El Salvador widely known for a tough crackdown on gangs under extended states of exception that sharply reduced violent crime. Combines executive power concentration with pushes for investment, tourism, and digital initiatives.',
		},
		methodologyNote: {
			ru: 'Глубокий минус по Y (-7.2) связан с концентрацией власти и приостановкой ряда гражданских гарантий ради политики безопасности; по X (+2.0) — про-инвестиционный и цифровой акцент.',
			en: 'A strongly negative Y (-7.2) reflects executive centralization and suspension of civil guarantees during security crackdowns; X (+2.0) reflects investment and digital initiatives.',
		},
		socialLinks: {
			website: {
				label: 'presidencia.gob.sv',
				url: 'https://www.presidencia.gob.sv',
			},
		},
	},
	{
		id: 'erdogan',
		name: { ru: 'Реджеп Тайип Эрдоган', en: 'Recep Tayyip Erdoğan' },
		roleShort: { ru: 'Президент Турции', en: 'President of Turkey' },
		roleFull: {
			ru: 'Президент Турецкой Республики',
			en: 'President of Turkey',
		},
		birthInfo: { ru: 'Род. 1954 · 72 года', en: 'Born 1954 · Age 72' },
		location: { ru: 'Турция, Анкара', en: 'Turkey, Ankara' },
		statusNote: {
			ru: 'Действующий президент Турции',
			en: 'Incumbent President of Turkey',
		},
		x: -0.8,
		y: -6.4,
		scopes: ['world'],
		categories: ['world_leaders', 'politicians'],
		ideologyTag: {
			ru: 'Консервативный популизм / сильный центр',
			en: 'Conservative Populism / Strong Executive',
		},
		avatar: asset('/images/avatars/world/erdogan.jpg'),
		about: {
			ru: 'Президент Турции, ранее возглавлявший правительство страны и мэрию Стамбула. Сочетает социально-консервативную и исламско-консервативную риторику, сильную президентскую власть и активную роль государства в крупных инфраструктурных и оборонных проектах с рыночно-экспортной моделью экономики.',
			en: 'President of Turkey and former Prime Minister and Mayor of Istanbul. Pairs social and religious conservatism, strong presidential authority, and state-backed infrastructure and defense projects with a market- and export-driven economy.',
		},
		methodologyNote: {
			ru: 'По оси Y (-6.4) оценка отражает переход к сильной президентской системе и консервативно-популистскую политику; по оси X (-0.8) — баланс между рыночным предпринимательством и активным госучастием.',
			en: 'On Y (-6.4), the score reflects a strong presidential system and conservative populism; on X (-0.8), it reflects market enterprise alongside active state participation.',
		},
		socialLinks: {
			website: { label: 'tccb.gov.tr', url: 'https://www.tccb.gov.tr' },
		},
	},
	{
		id: 'merkel',
		name: { ru: 'Ангела Меркель', en: 'Angela Merkel' },
		roleShort: {
			ru: 'Экс-канцлер Германии',
			en: 'Former Chancellor of Germany',
		},
		roleFull: {
			ru: 'Федеральный канцлер Германии (2005–2021)',
			en: 'Chancellor of Germany (2005–2021)',
		},
		birthInfo: { ru: 'Род. 1954 · 72 года', en: 'Born 1954 · Age 72' },
		location: { ru: 'Германия, Берлин', en: 'Germany, Berlin' },
		statusNote: {
			ru: 'Экс-глава правительства ФРГ',
			en: 'Former German Chancellor',
		},
		x: 1.6,
		y: 6.0,
		scopes: ['world'],
		categories: ['politicians'],
		ideologyTag: {
			ru: 'Христианско-демократический центризм',
			en: 'Christian Democratic Centrism',
		},
		avatar: asset('/images/avatars/world/merkel.jpg'),
		about: {
			ru: 'Федеральный канцлер Германии с 2005 по 2021 год, лидер ХДС. Воплощала прагматичный центризм, бюджетную дисциплину, опору на социальное рыночное хозяйство, многостороннюю дипломатию и европейские институты, часто принимая компромиссные решения по мере развития кризисов.',
			en: 'Chancellor of Germany from 2005 to 2021 and former CDU leader. Embodied pragmatic centrism, fiscal discipline, the social market economy, multilateral diplomacy, and European institutions, often favoring incremental consensus during crises.',
		},
		methodologyNote: {
			ru: 'Умеренный плюс по X (+1.6) отражает рыночную базу при социальной и бюджетной осмотрительности; высокий плюс по Y (+6.0) — парламентско-демократические институты и правовое государство.',
			en: 'A moderate positive X (+1.6) reflects a market foundation with social and fiscal prudence; a strong positive Y (+6.0) reflects parliamentary-democratic institutions and rule of law.',
		},
		socialLinks: {
			website: {
				label: 'bundeskanzler.de',
				url: 'https://www.bundeskanzler.de',
			},
		},
	},
	{
		id: 'hayek',
		name: { ru: 'Фридрих фон Хайек', en: 'Friedrich Hayek' },
		roleShort: { ru: 'Экономист, философ', en: 'Economist, Philosopher' },
		roleFull: {
			ru: 'Экономист и политический философ, лауреат Нобелевской премии (1899–1992)',
			en: 'Economist and political philosopher, Nobel laureate (1899–1992)',
		},
		birthInfo: { ru: '1899–1992', en: '1899–1992' },
		location: { ru: 'Историческая фигура', en: 'Historical figure' },
		statusNote: { ru: 'Умер в 1992 году', en: 'Deceased in 1992' },
		x: 9.4,
		y: 7.8,
		scopes: ['world'],
		categories: ['historical'],
		ideologyTag: {
			ru: 'Классический либерализм / австрийская школа',
			en: 'Classical Liberalism / Austrian School',
		},
		avatar: asset('/images/avatars/world/hayek.jpg'),
		about: {
			ru: 'Один из ключевых мыслителей классического либерализма и австрийской экономической школы XX века, лауреат Нобелевской премии по экономике. Доказывал, что рыночные цены эффективно передают рассеянную информацию, а централизованное планирование подрывает и экономическую эффективность, и личную свободу.',
			en: 'A foundational thinker of 20th-century classical liberalism and the Austrian school of economics, and Nobel laureate. Argued that market prices transmit dispersed information efficiently while central planning undermines both economic efficiency and individual liberty.',
		},
		methodologyNote: {
			ru: 'Эталонно высокие значения по осям X (+9.4) и Y (+7.8) отражают его центральный вклад в обоснование свободного рынка, верховенства закона и защиты индивидуальной свободы от государственного принуждения.',
			en: 'Benchmark high scores on X (+9.4) and Y (+7.8) reflect his seminal defense of free markets, rule of law, and individual liberty against state coercion.',
		},
		socialLinks: {
			website: { label: 'Nobel Prize', url: 'https://www.nobelprize.org' },
		},
	},
	{
		id: 'keynes',
		name: { ru: 'Джон Мейнард Кейнс', en: 'John Maynard Keynes' },
		roleShort: { ru: 'Экономист', en: 'Economist' },
		roleFull: {
			ru: 'Британский экономист, основатель кейнсианства (1883–1946)',
			en: 'British economist, founder of Keynesian economics (1883–1946)',
		},
		birthInfo: { ru: '1883–1946', en: '1883–1946' },
		location: { ru: 'Историческая фигура', en: 'Historical figure' },
		statusNote: { ru: 'Умер в 1946 году', en: 'Deceased in 1946' },
		x: -2.6,
		y: 6.5,
		scopes: ['world'],
		categories: ['historical'],
		ideologyTag: {
			ru: 'Кейнсианство / либеральный реформизм',
			en: 'Keynesianism / Liberal Reformism',
		},
		avatar: asset('/images/avatars/world/keynes.jpg'),
		about: {
			ru: 'Выдающийся британский экономист XX века, заложивший основы современной макроэкономики. Обосновывал необходимость активной бюджетной и монетарной политики государства для сглаживания спадов и безработицы при сохранении рыночного предпринимательства и либеральных свобод.',
			en: 'Landmark 20th-century British economist who helped shape modern macroeconomics. Argued for active fiscal and monetary state policies to cushion recessions and unemployment while preserving market enterprise and liberal freedoms.',
		},
		methodologyNote: {
			ru: 'Умеренный минус по X (-2.6) отражает идею государственного регулирования совокупного спроса для стабилизации рыночных циклов; высокий плюс по Y (+6.5) — приверженность либеральным ценностям и открытому обществу.',
			en: 'A moderate negative X (-2.6) reflects demand-side state stabilization of market cycles; a high positive Y (+6.5) reflects liberal values and an open society.',
		},
		socialLinks: {
			website: {
				label: 'King’s College Cambridge',
				url: 'https://www.kings.cam.ac.uk',
			},
		},
	},
]
