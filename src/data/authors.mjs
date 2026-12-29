import { site } from './site.mjs';
export const authors = [{
  slug: 'darlene-aberin',
  name: 'Darlene Aberin',
  role: 'Writer and editor, Arizona Direct',
  lead: 'Darlene has spent six years writing pages that help people compare options and decide what to buy. Arizona Direct applies that work to local choices in Scottsdale and beyond.',
  short: 'Darlene Aberin writes and edits Arizona Direct. An SEO content writer and search specialist with six years of experience, Darlene checks each guide against official records and published prices.',
  background: [
    'Darlene is an SEO content writer and search specialist based in Albay, Philippines. The work covers search engines, answer engines and AI search, with one aim. A reader should finish the page able to decide.',
    'Darlene also edits Wellness Signal, Fin Loom, Stack Row and Verdict Point. Earlier roles covered social media, graphic design, Meta Ads and email marketing.',
  ],
  method: [
    'Start with the decision a reader faces, then list the questions around it.',
    'Read the primary source first, such as a statute, a city page or a published price list.',
    'Use AI tools to group questions and spot gaps, then check each claim against its source.',
    'Date the check, name the limits and link to the source.',
  ],
  limits: [
    'Darlene works remotely, so these guides rest on desk research. No guide claims a visit, a meal or a stay unless it says so.',
    'Darlene is not an attorney, clinician, contractor or real estate agent. Guides on those subjects explain public rules and point to licensed professionals.',
  ],
  links: [['LinkedIn', 'https://www.linkedin.com/in/darlene-aberin-a8565221b/'], ['Portfolio', 'https://darlene-seo-content-portfolio.darleneaberin760920.chatgpt.site/']],
}];
export const authorOf = (name) => authors.find((a) => a.name === name);
export const personOf = (a) => ({ '@type': 'Person', '@id': `${site.url}/authors/${a.slug}/#person`, name: a.name, url: `${site.url}/authors/${a.slug}/`, image: `${site.url}/photos/${a.slug}.webp`, jobTitle: a.role, worksFor: { '@id': `${site.url}/#organization` }, knowsAbout: ['Search engine optimization', 'Answer engine optimization', 'Content writing', 'Local research'], sameAs: a.links.map((l) => l[1]) });
