const asset = (e, t, n) => '/media/' + e + '?scale-down-to=2048&width=' + t + '&height=' + n
const baseWorks = [
  {
    id: 'voice',
    title: 'At the Edge of Voice:',
    subtitle: 'When Identity Speaks before the Self',
    type: 'Curatorial / Spatial narrative',
    category: 'Spatial',
    year: '2026',
    bg: '#171717',
    ink: '#efeee8',
    image: asset('5u3DDJEFr5AGde69Gq62grIpjE.jpg', 4717, 2653),
    link: '/at-the-edge-of-voice',
    context: 'A curatorial project exploring the moment when identity speaks before the self.',
    approach: 'The project develops its question through curatorial design and spatial narrative.',
  },
  {
    id: 'rules',
    title: 'Rules for Sorting, Rules for Living:',
    subtitle: 'How Waste Sorting Presumes the \u2018Ideal Citizen\u2019',
    type: 'Curatorial / Systems thinking',
    category: 'Spatial',
    year: '2026',
    bg: '#266b4e',
    ink: '#f5f8e1',
    image: asset('6TQd2S8KohIzqV2yfbXGekrXU.png', 5760, 3200),
    link: '/rules-for-sorting',
    context: 'How waste sorting presumes the \u2018ideal citizen\u2019.',
    approach: 'A curatorial exploration of everyday rules, systems and civic life.',
  },
  {
    id: 'tethered',
    title: 'The Tethered:',
    subtitle: 'AIGC Dreamscape Experiment',
    type: 'Short film / Visual development',
    category: 'Film',
    year: '2026',
    bg: '#dedcd1',
    ink: '#222529',
    image: '/media/tethered/poster.jpg',
    link: '/the-tethered',
    context: 'In a dream, a young man carries a crowd of tiny figures tied to the ribs of a kite.',
  },
]
const categories = [...new Set(baseWorks.map((work) => work.category))]
const baseEssays = [
  {
    id: 'shoes',
    title: 'Please take off your shoes',
    subtitle: '“Which gallery?”, you ask. The sign does not know.',
    type: 'Essay / BA',
    year: '2025',
    date: '2025',
    link: '/please-take-off-your-shoes',
    abstract:
      'A visitor follows the signs through eight exhibitions, learning where to stand, when to sit and whose example to follow when the instructions run out.',
    topics: ['Gallery etiquette', 'Participation', 'Performance'],
  },
  {
    id: 'authorship',
    title: 'Scattered Authorship, Centred Responsibility',
    subtitle: 'Rethinking Generative AI in Creative Industries',
    type: 'Video essay / MA coursework',
    year: '2025',
    date: 'November 2025',
    length: '741 words',
    link: '/scattered-authouship',
    abstract:
      'This essay argues that generative AI does not kill the author but scatters authorship across XR pipelines, online platforms and academic publishing, demanding a renewed, responsibility-centred view of human agency in creative work.',
    topics: ['Generative AI', 'Authorship', 'XR production', 'Human agency'],
  },
  {
    id: 'dragonfly',
    title: 'The Dragonfly\u2019s Eyes',
    subtitle: 'Multiple Gaze in the Logic of Power and the Concealment of Subjectivity',
    type: 'Master\u2019s thesis / MFA',
    year: '2023',
    date: 'May 2023',
    length: '104 pages of main text',
    link: '/the-dragonfly-s-eyes',
    abstract:
      'This thesis argues, through a close reading of Dragonfly Eyes, that subjectivity is not secured through self-affirmation but is continuously disciplined and depleted by a gaze/surveillance regime structured by modernity and patriarchy, ultimately making self-assurance impossible.',
    topics: ['Xu Bing', 'Dragonfly Eyes', 'Subjectivity', 'Patriarchy', 'Logic of power'],
  },
]
const portfolioRoutes = [
  {
    path: '/',
    area: 'Work',
  },
  {
    path: '/writing-samples',
    area: 'Writing',
  },
  {
    path: '/Info',
    area: 'Info',
  },
  ...baseWorks.map(({ id, link }) => ({ path: link, project: id, area: 'Work' })),
  ...baseEssays.map(({ id, link }) => ({ path: link, project: id, area: 'Writing' })),
]
const portfolioHistoryKey = 'latentFormRoute'
const areas = ['Work', 'Writing', 'Info']
const pad = (e) => String(e).padStart(2, '0')

export { areas, baseEssays, baseWorks, categories, pad, portfolioHistoryKey, portfolioRoutes }
