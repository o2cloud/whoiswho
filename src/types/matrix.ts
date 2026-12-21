export type Lang = 'ru' | 'en'
export type ThemeMode = 'red' | 'black'
export type ScopeMode = 'world' | 'russia'

export type CategoryId =
	| 'officials'
	| 'politicians'
	| 'opp_ru'
	| 'opp_exile'
	| 'opinion_leaders'
	| 'historical'
	| 'world_leaders'
	| 'world_opposition'

export interface LocalizedText {
	ru: string
	en: string
}

export interface PersonSocialLinks {
	website?: { label: string; url: string }
	telegram?: { label: string; url: string }
	youtube?: { label: string; url: string }
}

export interface Persona {
	id: string
	name: LocalizedText
	roleShort: LocalizedText
	roleFull: LocalizedText
	birthInfo: LocalizedText
	location: LocalizedText
	statusNote: LocalizedText
	x: number
	y: number
	scopes: ScopeMode[]
	categories: CategoryId[]
	ideologyTag: LocalizedText
	about: LocalizedText
	methodologyNote: LocalizedText
	isForeignAgent?: boolean
	foreignAgentNote?: LocalizedText
	legalNotices?: LocalizedText[]
	avatar?: string
	socialLinks?: PersonSocialLinks
}

export interface UserQuizAnswers {
	economyRole: 'state' | 'mixed_state' | 'mixed_market' | 'free_market'
	taxesAndProperty: 'redistribution' | 'balanced' | 'low_tax_priv'
	governanceModel:
		| 'strong_vertical'
		| 'managed_inst'
		| 'checks_balances'
		| 'direct_lib'
	rightsAndSpeech: 'security_first' | 'pragmatic_order' | 'free_expression'
	priorities: string[]
}
