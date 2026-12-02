export const pad = (n) => String(n).padStart(2, '0');

const escapeAttribute = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

export function mediaImage({ src, alt, label, color, className, style, loading = 'lazy' }) {
  return `<img class="${escapeAttribute(className || '')}" src="${escapeAttribute(src)}" alt="${escapeAttribute(alt || '')}" loading="${escapeAttribute(loading)}" decoding="async" data-fallback-title="${escapeAttribute(label || alt || '')}" data-fallback-color="${escapeAttribute(color || '#8fcbbe')}"${style ? ` style="${escapeAttribute(style)}"` : ''}>`;
}

export function attachImageFallbacks(root) {
  root.querySelectorAll('img[data-fallback-title]').forEach((image) => {
    image.onerror = () => {
      image.onerror = null;
      const style = getComputedStyle(image);
      const fallback = document.createElement('div');
      const position = image.style.position || style.position;
      const isPositioned = position === 'absolute' || position === 'fixed';
      fallback.className = 'media-fallback';
      fallback.textContent = image.dataset.fallbackTitle || image.alt;
      fallback.setAttribute('role', 'img');
      fallback.setAttribute('aria-label', fallback.textContent);
      Object.assign(fallback.style, {
        position: isPositioned ? position : 'relative',
        top: isPositioned ? image.style.top || style.top : '',
        right: isPositioned ? image.style.right || style.right : '',
        bottom: isPositioned ? image.style.bottom || style.bottom : '',
        left: isPositioned ? image.style.left || style.left : '',
        display: 'grid',
        placeItems: 'center',
        boxSizing: 'border-box',
        width: image.style.width || style.width,
        height: image.style.height || style.height,
        minHeight: image.style.minHeight || style.minHeight || (style.height === '0px' && !image.style.height ? '96px' : ''),
        padding: '16px',
        overflow: 'hidden',
        backgroundColor: image.dataset.fallbackColor || '#8fcbbe',
        color: '#fff',
        font: '600 14px/1.5 sans-serif',
        textAlign: 'center',
        overflowWrap: 'anywhere',
        borderRadius: style.borderRadius,
        flexShrink: style.flexShrink
      });
      image.replaceWith(fallback);
    };
  });
}

export function panel(id, inner, extra = '') {
  return `<section id="${id}" class="panel ${extra}" tabindex="0"><div class="panel-inner">${inner}</div></section>`;
}

export function contactLinks(items, className = '') {
  return items.map((item) => `<a${className ? ` class="${className}"` : ''} href="${item.href || '#'}">${item.value}</a>`).join('');
}
