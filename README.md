# PAXELUNE Official Website

Static website for PAXELUNE and PAXELUNE LIFE v26.3.4.

## Files
- `index.html` — homepage and current product overview
- `support.html` — support contact and FAQ
- `privacy-policy.html` — privacy information aligned to v26.3.4 source behavior
- `terms.html` — product terms and feature disclaimers
- `delete-account.html` — separate local-data and Firebase Authentication deletion instructions
- `assets/` — PAXELUNE logos, favicon, and app-provided hero artwork
- `css/style.css` — responsive styles
- `js/main.js` — navigation, FAQ, Play Store link, and support interactions

## Product facts reflected in this website
- App version: 26.3.4 (version code 11)
- Offline-first; personal records are stored locally on the device.
- Google Sign-In is optional and uses Firebase Authentication. Signing in does not automatically sync personal records to the cloud.
- Manual encrypted backup and restore are available; users choose the backup file location and password.
- Features include tasks, planner events, goals, habits, reminders, journal, notes, finance, investments, debts, wellness records, medical reminders, focus sessions, dashboard, and insights.
- App Lock supports a security PIN and biometric unlock where available.
- Local data deletion and Firebase Authentication account deletion are separate actions.

## GitHub Pages deployment
1. Create a GitHub repository, for example `paxelune-website`.
2. Upload the entire contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.

## Configure Google Play link
Open `js/main.js` and set the `playStoreUrl` constant to the real Google Play listing URL after publication. Until then, download buttons show a Coming Soon message.

## Before publication
- Verify the privacy policy against the final production APK/AAB, Firebase configuration, SDK behavior, and Google Play Data Safety declaration.
- Test local data deletion and Firebase Authentication account deletion independently.
- Test encrypted backup creation and restore, including password handling.
- Test all pages on mobile and desktop.
- Configure a custom domain and HTTPS if required.
