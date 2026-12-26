# SansaUI components

React components in eight design languages. This is the free core: 117 components, MIT licensed, and the code is yours to change.

![The same form in eight design languages](media/looks.gif)

Change one word and everything follows, from colors and corners to how a press feels and how fast things move:

```tsx
<SansaUI influence="material">
  <Button>Save changes</Button>
</SansaUI>
```

The eight looks are our own (`sansa`) and seven inspired by Apple (`cupertino`), Material, Fluent, Carbon, Ant Design (`antd`), Primer and shadcn. None of those companies made or endorsed them.

## Use them in your project

```bash
npx sansaui init
npx sansaui add button dialog datepicker
```

No account needed. The source lands in your project with everything it depends on, and only the styles you use. Keyboard and screen reader behavior comes from [Base UI](https://base-ui.com).

**With a coding agent:** a free, read-only MCP server lets it look up real props and examples.

```bash
claude mcp add --transport http sansaui https://sansaui.my/mcp
```

It works with [Codex, Cursor and others](https://sansaui.my/docs/agents) too.

**Without React:** the [css](css) folder has one stylesheet per look for plain HTML. [How to use it](https://sansaui.my/docs/css).

## Try them here

```bash
git clone https://github.com/Sansa-Organisation/sansaui-components.git
cd sansaui-components
npm install
npm run dev
```

You need Node 22 or later.

## What's in this repository

| Folder | What it holds |
| --- | --- |
| [src/components/sansaui](src/components/sansaui) | The components, exactly as `npx sansaui add` writes them |
| [src/components/sansaui/styles](src/components/sansaui/styles) | Their styles in all eight looks |
| [palettes](palettes) | 50 color palettes, light and dark. Put one in place of `styles/palette.css` |
| [css](css) | The version without React |
| [COMPONENTS.md](COMPONENTS.md) | Every component and what it does |

## Free and Pro

Everything here is free, also in products you sell. [SansaUI Pro](https://sansaui.my) is a paid plan with larger pieces: charts, a kanban board, page templates and animated art. Those aren't in this repository.

## Help and changes

Found a bug, or missing something? [Open an issue](https://github.com/Sansa-Organisation/sansaui-components/issues). Before sending a pull request, read [CONTRIBUTING.md](CONTRIBUTING.md). For a security problem, write to support@sansaui.my instead of opening an issue.

## License

[MIT](LICENSE). Made by Sansavision, a division of Sansa Group AB.
