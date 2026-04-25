export const dynamic = 'force-static';

export async function GET() {
  const content = `google.com, pub-7313000145195507, DIRECT, f08c47fec0942fa0
facebook.com, 177962199552089, DIRECT, c3e20eee3f780d68`;
  
  return new Response(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
