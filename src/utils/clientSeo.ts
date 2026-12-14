import { BASE_URL, getPages } from './pageMetadata';

/** Use the same page definition after navigation as in the built HTML. */
export function applyPageMetadata(path: string) {
  const [page] = getPages(path);
  if (!page) return;

  const { title, description, canonical, category, schema } = page;
  document.title = title;
  const link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]') ?? document.createElement('link');
  link.rel = 'canonical';
  link.href = canonical;
  if (!link.isConnected) document.head.append(link);

  function setMeta(key: string, value?: string) {
    const attribute = key.startsWith('og:') || key.startsWith('article:') ? 'property' : 'name';
    const tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`) ?? document.createElement('meta');
    if (!value) {
      tag.remove();
      return;
    }
    tag.setAttribute(attribute, key);
    tag.content = value;
    if (!tag.isConnected) document.head.append(tag);
  }
  setMeta('description', description);
  for (const prefix of ['og', 'twitter']) {
    setMeta(prefix + ':title', title);
    setMeta(prefix + ':description', description);
    setMeta(prefix + ':image', BASE_URL + (page.image ?? '/og-image.png'));
  }
  setMeta('og:url', canonical);
  setMeta('og:type', schema ? 'article' : 'website');
  setMeta('article:section', category?.replace(/^\d+\.\s*/, ''));

  document.getElementById('schema-topic')?.remove();
  if (schema) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'schema-topic';
    script.textContent = schema;
    document.head.append(script);
  }
}
