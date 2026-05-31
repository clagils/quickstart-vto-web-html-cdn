import '../styles/main.css'
import { handleVitraunCartEvent } from './cart-handlers.js'
import { getVitraunConfig } from './config/vitraun-config.js'

const loadWebarScript = (version) =>
  new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = `https://cdn.jsdelivr.net/npm/@vitraun/webar@${version}/dist/widget.min.js`
    script.onload = () => resolve(undefined)
    script.onerror = () => reject(new Error(`Failed to load @vitraun/webar@${version}`))
    document.head.appendChild(script)
  })

const bindWidgetEvents = (widget) => {
  widget.addEventListener('addToCart', (event) => {
    void handleVitraunCartEvent('addToCart', event.detail)
  })
  widget.addEventListener('removeFromCart', (event) => {
    void handleVitraunCartEvent('removeFromCart', event.detail)
  })
  widget.addEventListener('redirectToCart', (event) => {
    void handleVitraunCartEvent('redirectToCart', event.detail)
  })
  widget.addEventListener('analysisFinished', (event) => {
    void handleVitraunCartEvent('analysisFinished', event.detail)
  })
}

const handleOpenTryOn = async () => {
  const widget = document.querySelector('vitraun-vto')
  if (!widget?.open) {
    console.error('Vitraun widget not found')
    return
  }
  try {
    await widget.open()
  } catch (error) {
    console.error('Failed to open try-on:', error)
  }
}

const initPage = async () => {
  const config = getVitraunConfig()
  await loadWebarScript(config.webarVersion)
  const widget = document.querySelector('vitraun-vto')
  if (!widget) return
  widget.setAttribute('merchant-id', config.merchantId)
  widget.setAttribute('widget-id', config.widgetId)
  widget.setAttribute('lang', config.lang)
  widget.setAttribute('platform', 'web')
  widget.setAttribute('basket-opens-in', 'event')
  widget.setAttribute('checkout-opens-in', 'event')
  widget.setAttribute('currency-symbol', config.currencySymbol)
  if (config.env) widget.setAttribute('env', config.env)
  if (config.apiPort) widget.setAttribute('api-port', config.apiPort)
  if (config.appPort) widget.setAttribute('app-port', config.appPort)
  if (config.isolatedSku) widget.setAttribute('isolated-sku', config.isolatedSku)
  bindWidgetEvents(widget)
  document.getElementById('btn-try-on')?.addEventListener('click', () => {
    void handleOpenTryOn()
  })
}

void initPage()
