// Live "What our customers are buying": top 3 products by orders over the last 7 days.
// Needs two Netlify environment variables:
//   SHOPIFY_STORE_DOMAIN  e.g. your-store.myshopify.com
//   SHOPIFY_ADMIN_TOKEN   Admin API access token with read_reports and read_products scopes
// Without them it returns 404 and the page falls back to /top-sellers.json.
const API_VERSION = '2025-10'

async function admin(domain, token, query, variables = {}) {
  const r = await fetch(`https://${domain}/admin/api/${API_VERSION}/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Access-Token': token },
    body: JSON.stringify({ query, variables }),
  })
  if (!r.ok) throw new Error(`Shopify ${r.status}`)
  const j = await r.json()
  if (j.errors) throw new Error(JSON.stringify(j.errors))
  return j.data
}

export default async () => {
  const domain = process.env.SHOPIFY_STORE_DOMAIN
  const token = process.env.SHOPIFY_ADMIN_TOKEN
  if (!domain || !token) return new Response('Not configured', { status: 404 })
  try {
    const report = await admin(domain, token, `{ shopifyqlQuery(query: "FROM sales SHOW orders GROUP BY product_title SINCE -6d UNTIL today ORDER BY orders DESC LIMIT 3") { parseErrors tableData { rows } } }`)
    const q = report.shopifyqlQuery
    if (q.parseErrors?.length) throw new Error(q.parseErrors.join('; '))
    const titles = q.tableData.rows.map((row) => row.product_title)
    const items = []
    for (const title of titles) {
      const d = await admin(domain, token, `query($q: String!) { products(first: 1, query: $q) { nodes { title onlineStoreUrl featuredMedia { preview { image { url } } } priceRangeV2 { minVariantPrice { amount } } } } }`, { q: `title:'${title.replace(/'/g, "\\'")}'` })
      const p = d.products.nodes[0]
      if (!p?.onlineStoreUrl) continue
      const img = p.featuredMedia?.preview?.image?.url ?? ''
      items.push({
        title: p.title,
        url: p.onlineStoreUrl,
        image: img ? `${img}${img.includes('?') ? '&' : '?'}width=200` : '',
        price: Number(p.priceRangeV2.minVariantPrice.amount).toFixed(2),
      })
    }
    return new Response(JSON.stringify({ items, updated: new Date().toISOString() }), {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=300',
        'Netlify-CDN-Cache-Control': 'public, s-maxage=900, stale-while-revalidate=300',
      },
    })
  } catch (e) {
    console.error(e)
    return new Response('Error', { status: 502 })
  }
}
