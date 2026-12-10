# Apartment Offer Check

A static, client-side offer screening tool. Open `index.html` in a modern browser, or publish the contents of this folder at the root of a static site. No build, account, server, analytics, or dependencies are required. Entries are not saved by the app. Sharing or copying a summary transfers its contents wherever the user chooses to paste or share it.

## Language

The page opens in Egyptian Arabic, right to left. The **English** button in the header switches to English, left to right, and back. The choice is the one thing the app stores, in `localStorage` under `lang`; offer entries are never saved. Amounts use Western digits with Arabic currency text (`2,992,000 ج.م`), the way prices are usually quoted in Egypt. All interface text is in the `I18N` table at the top of `app.js`, with one key per string in both languages.

## How-to guide in the app

A collapsible “How to use it” card at the top walks through the form step by step, explains what each verdict means and the harder terms in plain words, and has **Try an example** (fills in a sample offer with dates relative to today, then reviews it) and **Clear form** buttons.

## Preferences

Every screening threshold is in the `PREFS` object at the top of `app.js`: the down-payment, installment, area and term ranges, the delivery horizon, the NPV rate and the reconciliation tolerance. `downFlexUntil` asks whether down payments due before that date can be deferred; the check stops applying automatically once the date has passed. Location is a reminder only and does not change the verdict.

## Using the calculator

Enter the quoted contract price, total down payment and its dated splits, installment plan, and every dated contract extra. Contract extras are **inside** the price; maintenance, finishing, and fees are **outside** it. Enter zero for an additional cost only if it is confirmed to be zero. Maintenance dates must add up to the maintenance total. Finishing and fees share one due date; for separate dates, NPV and peak funding are approximations and should be checked separately.

Fixed quarterly amounts are paid every three months, starting on the first installment date. Progressive and custom plans are monthly; increases occur at the start of each payment year. A custom plan needs one monthly figure per year. The calculator does not infer missing installments or automatically adjust a plan to the price. Reconciliation permits a 1 EGP rounding tolerance. An incomplete schedule or a discrepancy needs review.

Monthly equivalent is the average of recurring installments across the term, excluding down payments, extras, and costs. Calendar month and year peaks include dated down payments, installments, contract extras, maintenance, and dated finishing/fees. Undated or missing costs are omitted. Known all-in cost is the quoted price plus the amounts entered for maintenance, finishing, and fees; it is incomplete if any are unknown. Price per square metre uses contract price. NPV discounts dated cash flows from the current day using `amount / 1.12^(days/365)`; overdue amounts are treated as due today. NPV and peaks are partial if dates or amounts are missing. The 12% rate is illustrative, not a forecast.

The result is a preliminary screen, not an approval or a financial plan. Location and unusual schedules require human verification. The client-side rules and published preferences are visible to anyone; do not add private financial information, identity, negotiation limits, or a private affordability model to public files.

## Publish on GitHub Pages

1. Create a dedicated repository or choose an existing repository whose contents you are comfortable publishing. On GitHub Free, the repository must be public for Pages; check your plan for private repository support. Pages itself is publicly accessible.
2. Upload `index.html`, `style.css`, and `app.js` to the repository root on its default branch. Do not upload personal information or real offer entries.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose the default branch and `/ (root)`, and save.
4. Wait for deployment and use the URL shown in Settings → Pages. Test the form and share button on a phone. If the site is under a repository path, the relative asset links work without changes.
5. GitHub Pages is not allowed as free hosting for an online business or a site primarily facilitating commercial transactions or providing commercial SaaS. This tool is intended for personal offer screening; check the actual use against GitHub's current terms before publishing. GitHub also advises against sensitive transactions on Pages.

## Connect a subdomain when known

1. In GitHub account or organization settings, verify the domain using GitHub's supplied TXT record. Verification reduces takeover risk.
2. In the repository's **Settings → Pages**, add the exact custom subdomain and save it **before** configuring DNS. For branch publishing, GitHub creates a `CNAME` file; retain it when updating the repository.
3. At the DNS provider, create a CNAME record with the chosen subdomain as host and `<owner>.github.io` as target, replacing `<owner>` with the actual GitHub user or organization name. Do not include the repository name or a URL path in the target. Resolve conflicting records for that host. Do not use wildcard DNS records.
4. Wait for DNS and GitHub's checks. Enable **Enforce HTTPS** once a certificate is available; DNS and certificate issuance can take time. Verify the displayed Pages URL and custom domain both load correctly.

No domain or DNS record has been configured for this package.

Official references: [Pages limits and acceptable use](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [custom domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), [domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages), and [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).
