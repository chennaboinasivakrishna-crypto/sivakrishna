# Gallery review branch

This is a staging implementation. Do not merge until all 35 original files are uploaded and verified. No private Library URLs are embedded. The review page is noindex and does not request missing media. Local preview accepts filenames as saved in the Library. Videos are original MP4s and must be checked for size and playback before production.

## Media checklist

- OTT App Promotion.jpg → /work/media/sr-digital-agency/ott-app-promotion.webp
- Digital Marketing Services.jpg → /work/media/sr-digital-agency/digital-marketing-services.webp
- Maha Shivratri.webp → /work/media/sr-digital-agency/maha-shivratri.webp
- Shivaji Maharaj Jayanti.webp → /work/media/sr-digital-agency/shivaji-maharaj-jayanti.webp
- SEO Growth System.webp → /work/media/sr-digital-agency/seo-growth-system.webp
- Ads vs SEO.webp → /work/media/sr-digital-agency/ads-vs-seo.webp
- Creative Marketing Agency.webp → /work/media/sr-digital-agency/creative-marketing-agency.webp
- Friendship Day.webp → /work/media/sr-digital-agency/friendship-day.webp
- Raksha Bandhan.webp → /work/media/sr-digital-agency/raksha-bandhan.webp
- Data Engineering Corporate Training.webp → /work/media/visualpath/data-engineering-corporate-training.webp
- Learn Top AI Skills.webp → /work/media/visualpath/learn-top-ai-skills.webp
- Data Science and Gen AI.webp → /work/media/visualpath/data-science-and-gen-ai.webp
- Generative AI.webp → /work/media/visualpath/generative-ai.webp
- Data Science.webp → /work/media/visualpath/data-science.webp
- Are You Ready for AI.webp → /work/media/visualpath/are-you-ready-for-ai.webp
- AI ML with Data Science.webp → /work/media/visualpath/ai-ml-with-data-science.webp
- Master DevOps with GitLab.webp → /work/media/visualpath/master-devops-with-gitlab.webp
- Promote Local Business.webp → /work/media/localvyaparhub/promote-local-business.webp
- Go Big on Google.webp → /work/media/localvyaparhub/go-big-on-google.webp
- Find Local Business.jpg → /work/media/localvyaparhub/find-local-business.webp
- Grow Local Business.webp → /work/media/localvyaparhub/grow-local-business.webp
- Google First Page.webp → /work/media/localvyaparhub/google-first-page.webp
- Pension Distribution.webp → /work/media/public-events/pension-distribution.webp
- Pawan Kalyan Birthday.webp → /work/media/public-events/pawan-kalyan-birthday.webp
- Artifice Club.webp → /work/media/logos/artifice-club.webp
- Sri Gold Company - Rings.webp → /work/media/logos/sri-gold-company-rings.webp
- Sri Gold Company - SG Monogram.jpg → /work/media/logos/sri-gold-company-sg-monogram.webp
- Gandhibomma Center.jpg → /work/media/logos/gandhibomma-center.webp
- U Space Interiors.jpg → /work/media/logos/u-space-interiors.webp
- SR Digital Agency.png → /work/media/logos/sr-digital-agency.webp
- DevOps Master Program.mp4 → /work/media/videos/devops-master-program.mp4
- Okay - Reel.mp4 → /work/media/videos/okay-reel.mp4
- Generative AI Explainer.mp4 → /work/media/videos/generative-ai-explainer.mp4
- SR Digital Agency - Brand Promotion.mp4 → /work/media/videos/sr-digital-agency-brand-promotion.mp4
- Without vs With Digital Marketing.mp4 → /work/media/videos/without-vs-with-digital-marketing.mp4

## Release steps

1. Convert images to WebP while retaining aspect ratio and legibility. Add all media to paths above (for larger videos use a suitable approved video host; do not use Git LFS pointers as video files).
2. Replace each disabled review media button with a working HTML img (alt text, width/height, lazy loading) or video (controls, preload none, poster). Use direct permanent paths; do not load all video data at once. Bind the lightbox to the actual asset URL. Remove the review input and notice and noindex only after checking all assets and mobile behavior. Add self canonical and sitemap entry for the gallery.
3. Verify production main remains unchanged until all content is complete. Preserve homepage and existing blog URLs, canonical, robots, verification, favicon and redirect.
4. Confirm permission to showcase client materials; review old promotional claims as historical creative samples.

## Simplified preview upload (original filenames)
Upload the 35 saved originals from the Library to the single folder `work/media/` on this branch, keeping the filenames exactly as saved (no rename or conversion required for preview). The preview checks image/video response types and automatically shows the uploaded files. The original-size assets are for preview; optimize the public version and verify playback before merging. The production main branch remains unchanged.
