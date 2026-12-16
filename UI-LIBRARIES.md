# UI libraries and design tools

The UI libraries are available for future projects and components. The current
site does not import the example components.

The registry aliases in `components.json` provide access to BoardUI, Bencho,
React Bits, Animate UI, Skiper UI and affectUI. For example, run
`shadcn view @bencho/image-compare` to inspect an item and
`shadcn add @bencho/image-compare` to add it to a compatible project.
Check the individual item's dependencies and setup before using it.

The project includes examples from each registry. Bencho's Compare requires
both `before` and `after` content. Skiper's free example includes an
attribution link. Astryx and Hairline are installed as project dependencies.
Astryx components need their theme provider and styles configured when adopted.

Some catalogs have paid components requiring a purchase or access key. Check
their current terms before use in client work. Skiper's free components require
attribution. React Bits and Animate UI restrict redistribution of components.
The terms for affectUI's free components should be confirmed before client use.
License copies for the included BoardUI, Bencho, React Bits and Animate UI
examples are in `licenses/`.

The Astryx, Hairline, Hallmark and Unslop skills are installed for Codex and
Claude Code. The 21st.dev MCP server is configured for both and may require
authentication on first use. Restart the agent application to load new tools.
For a different website, initialize the project's own dependencies and registry
configuration. Installing dependencies here does not install them in every
future project.
