// Cloudflare Pages answers a request for part of a file with the whole file ("Pages returns 200
// responses for HTTP range requests", developers.cloudflare.com/pages/configuration/serving-pages).
// Safari asks for a video in parts and plays nothing unless a 206 comes back, so the films are
// answered here. Anything that is not one plain range gets what Pages would have sent.

const ONE_RANGE = /^bytes=(\d*)-(\d*)$/;

export async function onRequestGet({ request, env }) {
  // the file as Pages serves it, with the headers from _headers
  const plain = new Headers(request.headers);
  plain.delete('Range');
  plain.delete('If-Range');
  const asset = await env.ASSETS.fetch(new Request(request.url, { headers: plain }));

  const type = asset.headers.get('Content-Type') || '';
  if (asset.status !== 200 || !type.startsWith('video/') || asset.headers.has('Content-Encoding')) return asset;

  const headers = new Headers(asset.headers);
  headers.set('Accept-Ranges', 'bytes');

  const range = ONE_RANGE.exec((request.headers.get('Range') || '').trim());
  const [from, to] = range ? [range[1], range[2]] : ['', ''];
  // a copy the browser holds from an older upload cannot be continued
  const stale = request.headers.has('If-Range') && request.headers.get('If-Range') !== asset.headers.get('ETag');
  const backwards = from !== '' && to !== '' && Number(to) < Number(from);
  if ((from === '' && to === '') || stale || backwards) return new Response(asset.body, { status: 200, headers });

  const bytes = await asset.arrayBuffer();
  const size = bytes.byteLength;
  // "-n" asks for the last n bytes
  const start = from === '' ? Math.max(0, size - Number(to)) : Number(from);
  const end = from === '' || to === '' ? size - 1 : Math.min(Number(to), size - 1);
  if (start >= size || (from === '' && Number(to) === 0)) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}`, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' } });
  }

  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}
