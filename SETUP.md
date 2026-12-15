# Tenda waitlist: going live

Sign-ups go into the **Tenda waitlist** Google Sheet:
https://docs.google.com/spreadsheets/d/1n-9bbpQ9ceSIKDyWVqWMflA3NCTp1J-kXHc3KnxQEi4/edit

## 1. Add the script to the sheet (about 3 minutes)

1. Open the sheet above, then **Extensions → Apps Script**.
2. Delete what's in `Code.gs` and paste in all of `waitlist-apps-script.gs`. Save.
3. Click **Deploy → New deployment**. Under "Select type" (gear icon) choose **Web app**.
4. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy**.
5. Google asks you to authorise the script. Approve it with the account that owns the sheet.
6. Copy the **Web app URL**. It ends in `/exec`.

## 2. Put the URL in the page

In `index.html`, find this line near the bottom and paste your URL between the quotes:

```js
const ENDPOINT = "";
```

## 3. Host the page

Any static host works. The quickest:

- **Netlify Drop:** go to https://app.netlify.com/drop and drag the `tenda` folder in. You get a live link in seconds, and can add your own domain later.
- **GitHub Pages** or **Vercel** work too if you prefer.

## 4. Test it

Open the live page, sign up with your own email, and check that a row appears in the sheet.
Signing up again with the same email doesn't add a second row; it shows the original place in line.

## Tracking where sign-ups come from

Add `?utm_source=` to links you share, for example `yoursite.com/?utm_source=instagram`.
That value lands in the sheet's **Source** column.

## Changing the script later

After editing the script, use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**.
That keeps the same `/exec` URL, so the page doesn't need changing.
