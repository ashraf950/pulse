# PULSE website v8 – light & minimal, 4 slides with results

White / black / grey with one green accent (growth / revenue), light like tyltaa.com,
punch line "Promote. Upload. List. Sell. Expand." and full-size professional photos.

- Right side has four slides (each with floating result cards such as "+300 customers", "Revenue +38%"):
  1. Woman entrepreneur photo – "Empowering rural India to grow online."
  2. Laptop dashboard + phone with the live Instagram ad.
  3. Office building – "Scale your business online", with Get noticed / Reach the right audience /
     Turn clicks into customers.
  4. "Turn clicks into customers." with a glowing green heartbeat line.
- Computer: the slide follows the section you read (About → 3, Growth → 4, How it works → 2)
  and auto-plays at the top. Phone: slides play right under the punch line.

## Run
    npm install
    npm run dev           # http://localhost:5173
    npm run dev -- --host # open on your phone (same Wi-Fi)
    npm run build

## Change things
- Punch line, steps, slides, result cards and product-picture numbers: src/content.js
- Layout: src/App.jsx · Look: src/styles.css (accent colour = --accent / --accent-dark)
- Enquiry form (Formspree): src/components/Enquiry.jsx, URL in src/config.js

## Photos (public/images, Unsplash – free to use)
empower.jpg (woman entrepreneur, also used inside the phone ad), scale.jpg (office building).
Replace a file with the same name to use your own photo. All result numbers and names are examples (marked "Example results").
