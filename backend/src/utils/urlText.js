import { JSDOM } from 'jsdom';

export const extractTextFromUrl = async (url) => {
  const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!response.ok) {
    throw new Error('Unable to fetch URL content');
  }
  const html = await response.text();
  const dom = new JSDOM(html);
  const document = dom.window.document;
  document.querySelectorAll('script, style, noscript, header, footer, nav, aside').forEach((el) => el.remove());

  const paragraphs = Array.from(document.querySelectorAll('p, h1, h2, h3, article')).map((node) => node.textContent.trim());
  const text = paragraphs.filter(Boolean).join('\n\n').replace(/\s{2,}/g, ' ').slice(0, 25000);
  if (!text) {
    throw new Error('No text could be extracted from the URL');
  }
  return text;
};
