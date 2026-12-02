import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Gruvbox：浅色用 light-medium 的米黄纸面，深色用 dark-hard 的深暖灰。
// 代码高亮不在这里设：App 不提供 gruvbox 高亮，由用户在「外观」里自选。
// 语义色在两种模式下各用 gruvbox 自己的那一组（浅色偏深、深色偏亮）。
const { theme, problems } = makeColors({
  label: 'Gruvbox',
  roles: { accent: '#d65d0e', danger: '#cc241d', success: '#98971a', warning: '#d79921', pro: '#b16286' },
  light: {
    roles: { accent: '#af3a03', danger: '#9d0006', success: '#79740e', warning: '#b57614', pro: '#8f3f71' },
    gray: {
      anchors: {
        'surface-0': '#f2e5bc',
        'surface-1': '#f7ecc6',
        'surface-2': '#fbf1c7',
        'surface-3': '#fbf1c7',
        'text-primary': '#282828',
        'text-secondary': '#665c54',
        'text-muted': '#73675d',
      },
    },
  },
  dark: {
    roles: { accent: '#fe8019', danger: '#fb4934', success: '#b8bb26', warning: '#fabd2f', pro: '#d3869b' },
    gray: {
      anchors: {
        'surface-0': '#1d2021',
        'surface-1': '#222425',
        'surface-2': '#282828',
        'surface-3': '#282828',
        'text-primary': '#fbf1c7',
        // 输入框的推荐文字（data-prompt-suggestion-ghost）用 text-secondary，压暗以便和正文区分
        'text-secondary': '#a89984',
        'text-muted': '#9d8f7c',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
