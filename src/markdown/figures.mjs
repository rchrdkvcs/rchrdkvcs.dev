// Turns a paragraph holding only images into figures captioned with their alt text.
// The project cover is dropped from the body: the page already shows it at the top.

const isBlank = (node) => node.type === "text" && !node.value.trim();
const isImage = (node) => node.type === "element" && node.tagName === "img";

export const figures = {
  name: "figures",
  element: {
    filter: ["p"],
    visit(node, ctx) {
      const children = node.children.filter((child) => !isBlank(child));
      if (!children.length || !children.every(isImage)) return;

      const cover = ctx.data.astro?.frontmatter?.cover;
      const images = children.filter((image) => image.properties.src !== cover);
      if (!images.length) return ctx.removeNode(node);

      const items = images.map((image) => {
        const alt = image.properties.alt?.trim();
        const caption = {
          type: "element",
          tagName: "figcaption",
          properties: {},
          children: [{ type: "text", value: alt }],
        };
        return {
          type: "element",
          tagName: "figure",
          properties: {},
          children: alt ? [image, caption] : [image],
        };
      });
      ctx.replaceNode(
        node,
        items.length === 1
          ? items[0]
          : {
              type: "element",
              tagName: "div",
              properties: { className: ["figure-row"] },
              children: items,
            },
      );
    },
  },
};
