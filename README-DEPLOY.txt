RAJSTHAN CAR RENTAL JAIPUR — WEBSITE SETUP GUIDE
Design & Developed by www.zvyii.com
===================================================

1) SET YOUR DOMAIN (important for SEO)
   All pages, sitemap.xml, robots.txt and CNAME use this address:
       https://www.rajsthanselfdrivecarrental.in
   If your domain is different, open the folder in VS Code and use
   Find & Replace in all files (Ctrl+Shift+H) to put in your domain.

2) UPLOAD / HOSTING
   Upload the whole folder as it is (Netlify, Vercel, Hostinger, cPanel, etc.).
   The installable app (install popup) only works on HTTPS. Most hosts give free SSL.

3) GOOGLE SEARCH CONSOLE + GOOGLE BUSINESS PROFILE
   Add the site at search.google.com/search-console, then submit "sitemap.xml".
   In your Google Business Profile tap "Add website" and put your domain.

4) PRICES (RATE LIST)
   All car prices are in app.js, in the list called CARS:
     pl.h = 12 hrs price, pl.d = 24 hrs price, hr = price per hour (Willy Jeep)
   The rate list tables and car pages also show the prices as plain text for Google,
   so after changing a price, update the same number in the HTML pages too
   (index.html, cars.html, cars/<car>.html) — Find & Replace "₹1,800" etc.
   Please also check seats / fuel / gearbox of each car in CARS.

5) WEB APP (PWA)
   - Android / Chrome: an "Install app" popup appears a few seconds after opening the site.
   - iPhone (Safari): the popup shows the "Share > Add to Home Screen" steps.
   - After changing any file, raise VERSION in sw.js (for example rajsthan-self-drive-car-rental-v1.0.1)
     so installed phones get the new version.

6) CAR PHOTOS
   Put your own photos in the images/ folder (file names are listed in images/README.txt).
