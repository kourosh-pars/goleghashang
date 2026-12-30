import { SEO_KEYWORDS, SHIRAZ_AREAS, SITE } from "@/lib/constants";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * llms.txt — a concise, machine-readable overview of the store for AI search
 * engines and answer engines (ChatGPT, Perplexity, Gemini, etc.).
 */
export function GET() {
  const body = `# ${SITE.name} (${SITE.latinName})

> ${SITE.description}

## Identity
- Brand: ${SITE.name} (${SITE.latinName})
- Type: Online florist / گل‌فروشی آنلاین
- City: ${SITE.city}, ${SITE.province}, Iran
- Address: ${SITE.address}
- Phone: ${SITE.phone}
- Hours: ${SITE.openingHours}
- Website: ${SITE_URL}

## Services
- خرید و ارسال گل در شیراز (same-day delivery for orders placed before 16:00)
- دسته‌گل، باکس گل، گل ارکیده و گیاهان آپارتمانی
- گل اشتراکی هفتگی برای دفتر کار، لابی، کافه و خانه (4 weeks / 4 weekly deliveries)
- استودیوی گل اختصاصی برای طراحی دسته‌گل و باکس گل سفارشی

## Key pages
- Home: ${SITE_URL}/
- گل شیراز (Shiraz flower guide & delivery): ${SITE_URL}/gol-shiraz
- همه محصولات: ${SITE_URL}/products
- گل اشتراکی: ${SITE_URL}/subscriptions
- گل اختصاصی: ${SITE_URL}/custom
- مجله قشنگ جان: ${SITE_URL}/blog
- تماس و مشاوره رایگان: ${SITE_URL}/contact

## Delivery areas in Shiraz
${SHIRAZ_AREAS.join("، ")}

## Primary topics
${SEO_KEYWORDS.join("، ")}
`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
