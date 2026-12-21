import type { Lang, Persona } from '../types/matrix'

// добавляет звездочку для персон со статусом иноагента
export const formatPersonaName = (persona: Persona, lang: Lang): string =>
	persona.isForeignAgent ? `${persona.name[lang]}*` : persona.name[lang]
