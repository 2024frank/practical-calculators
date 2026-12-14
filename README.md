# Practical calculators

Four small, free calculators you can use or embed in an article. Each starts with a worked example, explains the calculation and updates as you type. No signup or API key needed.

[**Open the calculator library**](https://counterkits-free.vercel.app/)

[![Court time, batch pricing, print size and booth planning calculators](static/preview.jpg)](https://counterkits-free.vercel.app/)

| Calculator | Example you can try |
| --- | --- |
| [Round robin time](https://counterkits-free.vercel.app/round-robin-time) | How much time does a fourth court save for eight teams? For [rotating doubles](https://counterkits-free.vercel.app/round-robin-time#mixer), how many games does each person play in 90 minutes? |
| [Home bakery pricing](https://counterkits-free.vercel.app/home-bakery-pricing) | What do you quote for 18 cookies when your recipe makes a dozen? |
| [Print resolution](https://counterkits-free.vercel.app/print-resolution) | How many pixels do you trim for a 12 × 18 inch frame? |
| [Craft fair break-even](https://counterkits-free.vercel.app/craft-fair-break-even) | How many $24 mugs cover a $120 day at a craft market? |

## Embed one in a web page

Anyone can include the hosted calculators for free. Pick a calculator above, choose **Embed this calculator**, and copy the code into an HTML block. The example below includes court time.

```html
<iframe
  src="https://counterkits-free.vercel.app/embed/round-robin-time"
  title="Round robin time calculator"
  width="100%" height="650"
  loading="lazy" referrerpolicy="no-referrer"
  style="border:0;max-width:560px">
</iframe>
```

The other embed paths end in `home-bakery-pricing`, `print-resolution` and `craft-fair-break-even`. If your site does not support iframes, use the public calculator links in the table.

The calculator runs in the visitor’s browser. Entries stay local. It uses no analytics script, tracking cookie, account, URL storage or remote computation. Hosting still involves ordinary web requests. Share links always open a clean example in the selected format. The rotating doubles view counts complete rounds, including any waves needed when courts are limited. Its results match the rotating draw in [RallyLoom](https://rallyloom.vercel.app/?format=mixer&utm_source=github). Each widget includes a link to Counterkits and one related tool. The linked tools have free features and optional paid upgrades.

## Check the calculations

The input limits and formulas live in [src/calculators.js](src/calculators.js). Tests cover examples, integer rounding, unworkable prices, odd teams, invalid dimensions and privacy controls. Court rounds always finish before the next begins. Bakery orders use whole batches and round up to cents per item. Print resolution assumes a fill crop. Market costs assume a single price and unit cost.

Use Node.js 24 to run the checks and generate the static site. There are no build dependencies.

```sh
npm test
npm run build
```

Serve `dist` at a local origin with extensionless HTML paths. The included `vercel.json` configures clean URLs, embedding and response headers. DM Sans and Bricolage Grotesque are bundled with their original font licenses in `fonts`.

Counterkits is a project of AnanseNet, Inc. [Explore all tools](https://counterkits.vercel.app/?utm_source=github).
