// Code colors for the ink panels: greys carry the structure, the logo's blue the meaning.

const color = (scope, foreground, fontStyle) => ({ scope, settings: { foreground, fontStyle } });

export const codeTheme = {
  name: "ink",
  type: "dark",
  colors: { "editor.background": "#0d0d0d", "editor.foreground": "#e5e5e5" },
  tokenColors: [
    color(["comment", "punctuation.definition.comment"], "#8c8c8c"),
    color(["string", "string.quoted", "punctuation.definition.string"], "#a9c1ff"),
    color(["keyword", "storage", "keyword.operator.new"], "#6f97ff"),
    color(["keyword.operator", "punctuation", "meta.brace"], "#a6a6a6"),
    color(["constant", "constant.numeric", "support.constant"], "#a9c1ff"),
    color(["entity.name.function", "support.function", "entity.name.command"], "#ffffff", "bold"),
    color(["entity.name.type", "entity.name.tag", "support.type", "support.class"], "#ffffff"),
    color(["entity.other.attribute-name", "variable.parameter"], "#c9c9c9"),
  ],
};
