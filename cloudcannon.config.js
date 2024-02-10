module.exports = {
  editor: {
    default_path: "/",
  },
  _enabled_editors: ["visual", "content"],
  collections_config: {
    Layour: {
      name: "Layout",
      path: "src/_layout",
      parser: "frontmatter",
      output: true,
    },
    posts: {
      name: "Posts",
      path: "src/_posts",
      parser: "frontmatter",
      output: true,
      url: "/posts/[slug]",
    },
    pages: {
      name: "Pages",
      path: "src/_pages",
      output: true,
      url: "/[slug]",
      _enabled_editors: ["visual", "content"],
    },
    data: {
      // Reads the contents of each file in this directory
      path: "src/_pages",
      _enabled_editors: ["visual", "content"],

      // How to parse the files in this collection
      parser: (filePath, raw, { parsers, filters }) => {
        const parsed = parsers["front-matter"].parse(raw);
        const slug = filters.slugify(parsed.title || "");
        return { ...data, slug };
      },
    },
  },
  paths: {
    uploads: "public/images",
    static: "public",
  },
};
