# VS Code setup

1. Open this extracted folder as the workspace root.
2. Install/enable GitHub Copilot and GitHub Copilot Chat.
3. Select Copilot as the session target and Agent mode.
4. Mark the workspace trusted so repository hooks can run.
5. Open Agents picker; select one of the eight agents under `.github/agents/`.
6. Use the matching prompt file under `.github/prompts/` for a guided start.
7. If an agent does not appear, reload VS Code and check the custom agent file frontmatter and Copilot extension version.
8. Open `/hooks` or Agent Customizations → Hooks and verify the workspace hook is detected. Inspect script/config before enabling.
9. Confirm hook behavior with the harmless test commands in `docs/HOOKS.md`.

Custom agent and skill formats evolve. If VS Code reports a schema error, consult the current official references linked from README and adjust only the metadata required by your installed version.
