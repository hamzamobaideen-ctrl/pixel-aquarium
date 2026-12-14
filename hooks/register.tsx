import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Deep ocean, dark only: the water is the scene.
const { theme, problems } = makeColors({
  label: 'Pixel aquarium',
  only: 'dark',
  roles: { accent: '#3fa7f5', danger: '#f0646b', success: '#5ccf6c', warning: '#f2a93b', pro: '#b78cf0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#061a2b',
        'surface-1': '#0a2337',
        'surface-2': '#0d2a41',
        'surface-3': '#10304a',
        'text-primary': '#e8f4ff',
        'text-secondary': '#b9d3e8',
        'text-muted': '#93b2cc',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'pixel-aquarium', glass: { blur: 6, tint: '#061a2b', opacity: 0.55 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.log(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Pixel-art fish swimming in a deep blue sea" />
  })
}
