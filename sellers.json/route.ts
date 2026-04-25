export const dynamic = 'force-static';

export async function GET() {
  const data = [
    {
      "seller_id": "pub-7313000145195507",
      "is_confidential": false,
      "seller_type": "PUBLISHER",
      "name": "Adnane Ellouzi",
      "domain": "swiam.app"
    }
  ];
  
  return new Response(JSON.stringify(data, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
