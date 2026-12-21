import type { UserQuizAnswers } from '../types/matrix'

export const DEFAULT_QUIZ_ANSWERS: UserQuizAnswers = {
	economyRole: 'mixed_market',
	taxesAndProperty: 'balanced',
	governanceModel: 'checks_balances',
	rightsAndSpeech: 'pragmatic_order',
	priorities: [],
}

export function calculateUserCoordinates(answers: UserQuizAnswers): {
	x: number
	y: number
} {
	let x = 0
	let y = 0

	switch (answers.economyRole) {
		case 'state':
			x -= 5.5
			break
		case 'mixed_state':
			x -= 2.0
			break
		case 'mixed_market':
			x += 2.0
			break
		case 'free_market':
			x += 5.5
			break
	}

	switch (answers.taxesAndProperty) {
		case 'redistribution':
			x -= 3.0
			break
		case 'balanced':
			x += 0
			break
		case 'low_tax_priv':
			x += 3.0
			break
	}

	switch (answers.governanceModel) {
		case 'strong_vertical':
			y -= 5.5
			break
		case 'managed_inst':
			y -= 2.0
			break
		case 'checks_balances':
			y += 2.5
			break
		case 'direct_lib':
			y += 5.5
			break
	}

	switch (answers.rightsAndSpeech) {
		case 'security_first':
			y -= 3.0
			break
		case 'pragmatic_order':
			y += 0.5
			break
		case 'free_expression':
			y += 3.0
			break
	}

	if (answers.priorities.includes('deregulation')) x += 1.5
	if (answers.priorities.includes('social_support')) x -= 1.5
	if (answers.priorities.includes('rule_of_law')) y += 1.5
	if (answers.priorities.includes('sovereignty_order')) y -= 1.5

	const clamp = (val: number) =>
		Math.max(-9.5, Math.min(9.5, Number(val.toFixed(1))))
	return { x: clamp(x), y: clamp(y) }
}
