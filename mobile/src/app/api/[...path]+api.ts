// Development proxy that lets the app talk to Laravel through the Expo dev
// server (LAN or tunnel). That means phones only need the Expo URL/QR code,
// never a hardcoded API address or extra open port.
//
// The Expo dev server runs this handler on the computer, so it reaches Laravel
// on localhost even when the phone is on another network via an Expo tunnel.

const API_ORIGIN = (process.env.NORTHGATE_API_ORIGIN ?? 'http://127.0.0.1:8000').replace(/\/+$/, '');

const FORWARDED_REQUEST_HEADERS = [
  'accept',
  'authorization',
  'content-type',
  'cookie',
  'user-agent',
  'x-requested-with',
];

const NULL_BODY_STATUSES = new Set([101, 204, 205, 304]);

async function proxy(request: Request): Promise<Response> {
  const incoming = new URL(request.url);
  const target = `${API_ORIGIN}${incoming.pathname}${incoming.search}`;

  const headers = new Headers();
  for (const name of FORWARDED_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  if (!headers.has('accept')) headers.set('accept', 'application/json');

  const method = request.method.toUpperCase();
  const hasBody = method !== 'GET' && method !== 'HEAD';
  const body = hasBody ? await request.text() : undefined;

  let upstream: Response;
  try {
    upstream = await fetch(target, {
      method,
      headers,
      body: body || undefined,
      redirect: 'manual',
    });
  } catch {
    return Response.json(
      {
        message:
          'The Northgate API is not running. Start Laravel on port 8000, then try again.',
      },
      { status: 502 },
    );
  }

  const responseHeaders = new Headers();
  const contentType = upstream.headers.get('content-type');
  if (contentType) responseHeaders.set('content-type', contentType);

  if (NULL_BODY_STATUSES.has(upstream.status)) {
    return new Response(null, { status: upstream.status, headers: responseHeaders });
  }

  return new Response(await upstream.text(), {
    status: upstream.status,
    headers: responseHeaders,
  });
}

export function GET(request: Request) {
  return proxy(request);
}

export function POST(request: Request) {
  return proxy(request);
}

export function PUT(request: Request) {
  return proxy(request);
}

export function PATCH(request: Request) {
  return proxy(request);
}

export function DELETE(request: Request) {
  return proxy(request);
}

export function OPTIONS(request: Request) {
  return proxy(request);
}
