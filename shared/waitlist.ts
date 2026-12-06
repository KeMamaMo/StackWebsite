export const countryCodes = [
  ['+27', 'South Africa'],
  ['+263', 'Zimbabwe'],
  ['+258', 'Mozambique'],
  ['+265', 'Malawi'],
  ['+266', 'Lesotho'],
  ['+267', 'Botswana'],
  ['+260', 'Zambia'],
] as const

export const destinations = [
  ['Zimbabwe', 'Zimbabwe'],
  ['Malawi', 'Malawi'],
  ['Other', 'Somewhere else'],
] as const

export const roles = [
  ['Worker sending home', 'Sending home'],
  ['Employer', 'Employer'],
  ['Agent', 'Agent'],
] as const

export const referralPattern = /^[A-Z0-9]{6}$/

export function parseWaitlistSignup(value: unknown) {
  if (!value || typeof value !== 'object') return null

  const data = value as Record<string, unknown>
  const firstName = typeof data.firstName === 'string' ? data.firstName.trim() : ''
  const countryCode = countryCodes.find(([code]) => code === data.countryCode)?.[0]
  // Older clients offered Mozambique before this pilot.
  const sendTo = data.sendTo === 'Mozambique'
    ? data.sendTo
    : destinations.find(([option]) => option === data.sendTo)?.[0]
  const role = roles.find(([option]) => option === data.role)?.[0]
  if (!firstName || firstName.length > 60 || !countryCode || !sendTo || !role || data.consent !== true) return null

  const phone = typeof data.phone === 'string' ? data.phone.replace(/[\s().-]/g, '') : ''
  const local = phone.startsWith(countryCode) ? phone.slice(countryCode.length) : phone.replace(/^0/, '')
  if (!/^[1-9]\d{6,11}$/.test(local) || (countryCode === '+27' && local.length !== 9)) return null

  const whatsappNumber = countryCode + local
  if (whatsappNumber.length > 16) return null

  const referredBy = typeof data.referredBy === 'string' ? data.referredBy.trim().toUpperCase() : ''
  return {
    firstName,
    whatsappNumber,
    sendTo,
    role,
    referredBy: referralPattern.test(referredBy) ? referredBy : null,
  }
}
