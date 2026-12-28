# Shopping List — installable PWA

## Deploy to your existing GitHub repository and Vercel
1. Extract the ZIP.
2. Open the existing GitHub shopping-list repository. Upload the files in the extracted folder **directly at the repository root** (not inside another folder). Replace the current index.html. Keep any existing README you want.
3. Commit the changes. The connected Vercel project should redeploy automatically.
4. If necessary, choose framework preset Other, no build command, and output directory `.` in Vercel.
5. Open your existing production website over HTTPS. Load the page online at least once.
6. On Android Chrome, use the browser's three-dot menu > Install app or Add to Home screen. The app may also show an Install app button under Settings. On iPhone, open in Safari and use Share > Add to Home Screen.
7. Launch Shopping List from the new home screen icon.

## Important
- The existing app and its local-storage keys are preserved. Existing items should remain when you upgrade at the exact same web origin, using the same browser profile. Items entered in a local HTML file, on another domain, or in another browser do not automatically transfer.
- Offline mode requires one successful initial online load, including service-worker installation. Test by reopening while offline.
- Data stays on this device/browser, not a cloud database. Clearing browser/site data can erase lists.
- This is an installable PWA, not an Android APK.
