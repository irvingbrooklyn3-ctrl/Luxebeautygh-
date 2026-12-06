# Luxe Beauty GH — website starter

A responsive, static perfume storefront. It includes a product catalogue, category filters, search, sorting, product detail views, a shopping bag saved in the browser, and WhatsApp order handoff.

## Files
- `index.html` — page structure and business content
- `styles.css` — luxury black, ivory and gold responsive styling
- `products.js` — **edit this file to add, remove or change products**
- `app.js` — search, filters, cart and WhatsApp order logic

## Important before publishing
1. Open `products.js` and replace every sample product, price, description and image with your real catalogue.
2. The current sample prices are placeholders in Ghana cedis. Verify all prices and availability.
3. Replace the sample image URLs with image URLs for your own product photos. For best results, use square JPG/WebP images.
4. The contact WhatsApp number is set to `233536405605` (international format, no `+`).
5. The email address shown in the footer is a placeholder. Replace it with your real business email or remove it.
6. This starter does not take card or Mobile Money payments. It sends the cart details to WhatsApp; confirm stock, delivery and payment manually.

## Add a product
In `products.js`, add another object inside `PRODUCTS`:
```js
{
  id: "brand-fragrance-name",
  name: "Fragrance Name",
  brand: "Brand",
  category: "Men's", // or "Women's" or "Unisex"
  price: 350,
  size: "100ml",
  tag: "New",
  description: "Your verified product description.",
  image: "https://your-image-url.jpg"
}
```
Give every product a unique `id`. Use a number for `price` (not a formatted string).

## Test locally
You can open `index.html` in a modern browser. For best testing, serve the folder through a local static server or deploy it to Netlify/Vercel. Test:
- search by product or brand
- category filters and sort options
- open a product detail by tapping its image
- add items, change quantities, remove items, refresh the page
- WhatsApp checkout (opens a pre-filled message)

## Publish free with Netlify (phone-friendly)
1. Extract the ZIP file on your phone.
2. In Chrome, open `https://app.netlify.com/drop`.
3. Sign up or sign in.
4. Upload the extracted `luxe-beauty-gh` folder (or drag the folder into the drop area on a computer).
5. Netlify publishes it and gives you a temporary `*.netlify.app` address.
6. Open the link on your Android phone and test the full order flow.

If the mobile browser will not upload a folder, use Netlify's GitHub import flow: create a GitHub repository, upload these four website files, then in Netlify choose **Add new site → Import an existing project**, connect GitHub and select the repository.

## Connect your own domain
1. Buy a domain from a registrar (for example, a `.com` domain).
2. In Netlify, open your site → **Domain management** → **Add a domain**.
3. Enter the domain you own and follow Netlify's DNS instructions at your registrar.
4. Set the primary domain and wait for DNS/HTTPS provisioning. DNS changes can take time to propagate.
5. Test both the root domain and `www` version.

Do not enter a domain you do not own. A domain name is separate from hosting.
