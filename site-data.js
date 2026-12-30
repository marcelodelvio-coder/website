/* Text and settings shared by every page. Edit the words here. */
const SK2 = 'mg_settings_v3';
const SK3 = 'mg_faqs_v3';

const DEF_SETTINGS = {
  name:     'Marcelo Gomes',
  eyebrow:  'AI video ads · Based in Europe',
  tagline:  'AI video ads that tell a story and show your product.',
  bio:      'I\'ve made <strong>300+ short video ads</strong> for brands and apps.<br><br>AI video isn\'t a shortcut. In the right hands, it\'s a production studio, one that moves at the speed of a good idea. I started in creative work and got pulled deeper into AI as the tools got serious. Now I build brand campaigns, short films, UGC ads, and visual stories for brands, agencies, and creators.<br><br>Based in Europe. Working globally. No crew, no location fees, no six-week timelines.<br><br><strong>Just send me the brief.</strong>',
  contact:  'I take on a limited number of projects at a time, so when I\'m in, I\'m <strong>fully in</strong>.<br><br>Reach out if you\'re building something worth making.',
  heroImage:'',
  email:    'marcelodelvio@gmail.com',
  copy:     'Marcelo Gomes © 2026 · Europe',
  linkedin: 'https://www.linkedin.com/in/marcelo-gomes-6b9788258/',
  instagram:'https://www.instagram.com/marcelo_delvio',
  youtube:  'https://www.youtube.com/@marcelod%C3%A9lvio',
};

const DEF_FAQS = [
  { id:'f1', q:'What types of AI video can you create?', a:'Brand campaigns, short films, music videos, concept pieces, and prompt studies. If it moves and tells a story, I can build it with AI, from fully generative to hybrid live/AI workflows.' },
  { id:'f2', q:'How long does a project take?', a:'Depends on scope. A single campaign spot can turn around in 1 to 2 weeks. A short film or series can take 4 to 8 weeks. I\'ll give you a clear timeline before we start.' },
  { id:'f3', q:'What tools do you work with?', a:'Seedance, Kling, Higgsfield, ElevenLabs, Premiere Pro and After Effects.' },
  { id:'f4', q:'How much does a project cost?', a:'Short ads start from €300 per ad. Story ads are quoted per project. A monthly package, with new ads every month for one brand, starts from €1,500 per month. Send me your brief and I\'ll come back with a clear proposal.' },
  { id:'f5', q:'Can you work with existing brand assets?', a:'Yes. Logos, color systems, existing footage, photography. I integrate your brand DNA into the AI workflow so the output feels unmistakably yours.' },
];

/* A browser with older saved settings keeps its links and email, and gets the new text */
function loadSettings() {
  const saved = JSON.parse(localStorage.getItem(SK2) || 'null');
  if (saved) return saved;
  const old = JSON.parse(localStorage.getItem('mg_settings_v2') || 'null') || {};
  const settings = { ...DEF_SETTINGS };
  ['email', 'heroImage', 'linkedin', 'instagram', 'youtube'].forEach(k => { if (old[k]) settings[k] = old[k]; });
  return settings;
}
