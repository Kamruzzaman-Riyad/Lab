# Fieldnote — Online Course Storefront

Static HTML, CSS, and JavaScript course storefront connected to Firebase (`e-larning-33091`). Ready for **GitHub Pages** with zero build step.

## Files Needed for GitHub Pages
- `index.html`
- `style.css`
- `script.js`
- `images/` (course & hero photography)
- `.nojekyll`
- `404.html`
- `firestore.rules` (paste into Firebase Console → Firestore Database → Rules)

## Deploy on GitHub Pages
1. Push this repository to GitHub (e.g. `Lab`).
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select branch **`main`** and folder **`/ (root)`**, and click **Save**.
4. Your site will be live at `https://kamruzzaman-riyad.github.io/Lab/`.

## Firebase Setup
1. Open Firebase Console for project **`e-larning-33091`**.
2. Enable **Cloud Firestore** and paste the contents of `firestore.rules` into **Rules** (restrict course writes to your admin account before launch).
3. Under **Authentication → Sign-in method**, enable **Google** and/or **Email/Password**.
4. Under **Authentication → Settings → Authorized domains**, add `kamruzzaman-riyad.github.io`.
5. Open the live site, click **Manage → Firebase Setup**, and click **Sync Courses to Firestore**.

## Promo Codes
- `WELCOME10` — 10% off
- `SAVE20` — 20% off
