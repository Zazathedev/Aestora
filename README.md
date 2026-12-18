# AESTORA ESSENTIALS — Outdoor Wellness

Shopify Online Store 2.0 theme.

**Upload a zip:** Online Store → Themes → Add theme → Upload zip. The zip root is the theme. Do not nest it in another folder.

**Connect from GitHub:** Shopify only accepts a branch when `layout`, `config`, `templates`, `sections`, `snippets`, `assets`, and `locales` are at the root of that branch. They are. In the theme library choose Add theme → Connect from GitHub → this repository → branch `main`. Do not look for a `shopify-theme` subfolder. Other folders in the repository belong to the preview site and are ignored by Shopify.

## Before you sell

This theme does not invent company facts, prices, specifications, warranties, or reviews.

1. Create collections with these handles if you want the default links to resolve:
   - outdoor-saunas
   - outdoor-barrel-saunas
   - outdoor-cabin-saunas
   - traditional-finnish-saunas
   - indoor-infrared-saunas
   - cold-plunges
   - sauna-heaters
   - sauna-accessories
2. In the theme editor, assign those collections to the homepage cards and choose real products for “Featured products”.
3. Replace lifestyle images. The included photographs are art direction for the brand, not supplier product photos. Product pages use each product’s own media.
4. Add product metafields in the `custom` namespace (single line text is enough):
   - seating_capacity
   - wood_material
   - heater_specifications
   - temperature
   - dimensions
   - installation
   - shipping_information
   - warranty_information
   Empty metafields stay hidden. The theme will not fill them in.
5. Create pages and assign the matching template:
   - about → page.about
   - contact → page.contact
   - shipping-policy → page.shipping
   - returns → page.returns
   - warranty → page.warranty
   - installation → page.installation
   - maintenance → page.maintenance
   - faq → page.faq
   - privacy-policy → page.privacy
   - terms-of-service → page.terms
   The text in the theme is a placeholder. Replace it, and also paste final policies into **Settings → Policies** so checkout shows them.
6. Add your support email on the contact page. None is included because none was supplied.
7. Add a reviews app and place its block in the Reviews section and on the product page. The theme does not show testimonials of its own.
8. Social icons in the footer link to Instagram, Facebook, and TikTok. Change those URLs in the footer settings if a profile moves.
9. Create a blog (handle `news`) for the journal, or point the footer and inspiration button at the blog you actually use.

Checkout, payment, accounts, and the cart are Shopify’s. The theme does not process cards.
