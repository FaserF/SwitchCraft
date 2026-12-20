// Custom theme with FaserF Design System v5 (eco: switchcraft)
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'

const theme: Theme = {
  extends: DefaultTheme,
  enhanceApp() {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-faserf-eco', 'switchcraft')
    }
  }
}

export default theme
