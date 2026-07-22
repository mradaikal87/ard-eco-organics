import sanitizeHtml from 'sanitize-html';

export const sanitize = (html) => {
  if (typeof html !== 'string') return html;
  
  return sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat([
      'img', 'iframe', 'style', 'h1', 'h2'
    ]),
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      '*': ['style', 'class', 'id', 'href', 'target', 'rel'],
      'img': ['src', 'alt', 'width', 'height', 'loading'],
      'iframe': ['src', 'width', 'height', 'frameborder', 'allow', 'allowfullscreen']
    },
    allowedIframeHostnames: ['www.youtube.com', 'player.vimeo.com'],
    allowVulnerableTags: true
  });
};
