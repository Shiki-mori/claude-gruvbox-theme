# Gruvbox for Claude

A [Gruvbox](https://github.com/morhetz/gruvbox) look for the Claude desktop app's Code sessions, made as a Claude Code mod.

- **Dark**: Gruvbox dark-hard background (`#1d2021`) with warm cream text.
- **Light**: Gruvbox light-medium paper (`#f2e5bc` / `#fbf1c7`) with dark brown text.
- Follows the app's light/dark mode automatically.
- Accent, error, success, warning and purple use Gruvbox's own colors for each mode.
- Secondary and muted text are toned down so prompt suggestions in the message box stand apart from what you type.

Code highlighting is left to your own choice under the app's Appearance settings (the app offers no Gruvbox code theme).

## Install

At the prompt of a terminal session:

```
/plugin install gruvbox --marketplace Shiki-mori/claude-gruvbox-theme
```

Answer `y` to add the marketplace, then press Enter to pick the user scope.

From a shell:

```bash
claude plugin install gruvbox --marketplace Shiki-mori/claude-gruvbox-theme
```

In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `Shiki-mori/claude-gruvbox-theme`, then **Add plugin**.

## claude.ai in the browser (Stylus)

The mod only themes Claude Code sessions. For chats on claude.ai in Chrome or Firefox, there is a matching userstyle: [`stylus/claude-gruvbox.user.css`](stylus/claude-gruvbox.user.css). It uses the same colors as the mod, including the sidebar, and follows claude.ai's light / dark / system appearance setting.

1. Install the [Stylus](https://github.com/openstyles/stylus) extension.
2. Open [the raw file](https://raw.githubusercontent.com/Shiki-mori/claude-gruvbox-theme/main/stylus/claude-gruvbox.user.css); Stylus offers to install it. (Or create a new style in Stylus and paste the file's contents.)
3. Reload claude.ai.

It does not reach the desktop app's chat mode, which offers no way to add styles.

## Uninstall

```
/plugin uninstall gruvbox
```
