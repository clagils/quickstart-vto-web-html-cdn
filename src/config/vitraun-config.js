import { TRYON_ENV_KEYS } from '../constants/tryon-env-keys.js'

const readEnvValue = (key) => {
  const raw = import.meta.env[key]
  if (typeof raw !== 'string') return undefined
  const trimmed = raw.trim()
  return trimmed.length > 0 ? trimmed : undefined
}

const readRequiredEnv = (key) => {
  const value = readEnvValue(key)
  if (!value) {
    throw new Error(`Missing ${key} in .env — copy .env.example to .env`)
  }
  return value
}

export const getVitraunConfig = () => ({
  merchantId: readRequiredEnv(TRYON_ENV_KEYS.merchantId),
  widgetId: readRequiredEnv(TRYON_ENV_KEYS.widgetId),
  lang: readRequiredEnv(TRYON_ENV_KEYS.lang),
  currencySymbol: readRequiredEnv(TRYON_ENV_KEYS.currencySymbol),
  webarVersion: readRequiredEnv(TRYON_ENV_KEYS.webarVersion),
  env: readEnvValue(TRYON_ENV_KEYS.env),
  apiPort: readEnvValue(TRYON_ENV_KEYS.apiPort),
  appPort: readEnvValue(TRYON_ENV_KEYS.appPort),
  isolatedSku: readEnvValue(TRYON_ENV_KEYS.isolatedSku),
})
