# Firstryke static site

Static HTML/CSS/JS copy of the WordPress site (captured live on 2026-12-11).

```
index.html            homepage
contact/index.html    contact page (form posts to a Google Apps Script web app owned by brandon@firstryke.com)
style.css, script.js  shared styles and behavior
assets/               logo files (firstryke-logo.jpg goes here — see TODO)
```

## TODO before go-live
1. Add `assets/firstryke-logo.jpg` (the logo shown in the nav/footer and used as favicon).
2. Form handler: Apps Script web app (script.google.com, account brandon@firstryke.com) emails submissions to brandon@firstryke.com. Edit the script there and use Deploy > Manage deployments to change it.
3. Create GitHub repo, upload these files, enable Pages (Settings > Pages), set custom domain `firstryke.com`.
4. Do NOT change nameservers until the Pages site loads at its github.io address.

## DNS as captured 2026-12-11 (still served by InMotion nameservers)
- NS: ns1.inmotionhosting.com, ns2.inmotionhosting.com
- A  firstryke.com -> 173.231.241.169 (InMotion; goes away)
- CNAME www -> firstryke.com
- A  ftp / cpanel / webmail / mail -> 173.231.241.169 (InMotion; not needed)
- MX (Google Workspace, KEEP):
  - 1  aspmx.l.google.com
  - 5  alt1.aspmx.l.google.com
  - 5  alt2.aspmx.l.google.com
  - 10 alt3.aspmx.l.google.com
  - 10 alt4.aspmx.l.google.com
- TXT at root: none (no SPF)
- google._domainkey TXT: none (no DKIM)
- _dmarc TXT: none (no DMARC)
- AAAA, CAA: none

## Records to set at Porkbun (after switching nameservers to Porkbun's)
- A  @  185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153  (GitHub Pages)
- CNAME www -> <github-account>.github.io
- MX: the five Google records above, exactly as listed
- Recommended additions for email deliverability (none exist today):
  - TXT @  `v=spf1 include:_spf.google.com ~all`
  - TXT _dmarc  `v=DMARC1; p=none; rua=mailto:sourcing@firstryke.com`
  - DKIM: generate in Google Admin > Apps > Google Workspace > Gmail > Authenticate email, then add the TXT it shows

## Cutover order
1. Site live on github.io and tested (HTTPS, form, mobile menu)
2. Add all records above at Porkbun
3. Switch nameservers at Porkbun to Porkbun's own
4. Check: site loads over HTTPS, send/receive test email, contact form
5. Leave InMotion alone until it expires (~2027-01-19)
