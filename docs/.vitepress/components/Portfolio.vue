<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'
import './portfolio.css'

const props = defineProps({ layout: { type: String, required: true } })
const evidenceFirst = computed(() => props.layout === 'A')
const projects = [
  {
    id: 'tshirt', title: 'Common Canvas T-shirt storefront', status: 'Storefront published',
    question: 'How can a plain white tee feel approachable to students who want an everyday basic?',
    decision: 'The brand exercise compared modernist and postmodernist previews. Seaf picked preview B because he found it easier to navigate. He reviewed the keyboard and narrow-page experience and approved keeping and publishing the result.',
    ai: 'AI researched references, built the previews, logo, storefront and style guide, and helped run checks.',
    checks: 'The project log records a missing-size message and a successful add with size M. The demo bag is published. Checkout and SQLite are planned.',
    image: '/portfolio/white-shirt.svg', alt: 'White T-shirt illustration from the Common Canvas storefront',
    links: [
      ['Open T-shirt storefront', 'https://seafelsayed.github.io/is117-brand-studio/'],
      ['T-shirt repository', 'https://github.com/seafelsayed/is117-brand-studio'],
      ['Contribution and test log', 'https://github.com/seafelsayed/is117-brand-studio/blob/main/LEARNING.md'],
      ['Checkout plan', 'https://seafelsayed.github.io/is117-brand-studio/plan.html']
    ]
  },
  {
    id: 'group', title: 'Common Canvas group business', status: 'Research published · Build in progress',
    question: 'What would help a first-time buyer decide whether this basic tee fits their everyday needs?',
    decision: 'The research compared an accessible everyday basic with a premium essentials position. The proposal favors accessible basics and clearer fit and product information. Seaf supplied the teammate identity and authorized the proposed business concept. The published team record documents those contributions.',
    ai: 'AI compared source material and drafted and implemented the research page. The named team is Seaf Elsayed and Varnit Monga.',
    checks: 'The current research page is public. Fit guidance, proof points and their user checks are proposed. The current group work uses the Brand Studio repository.',
    links: [
      ['Open current group research', 'https://seafelsayed.github.io/is117-brand-studio/research.html'],
      ['Group project repository (shared with T-shirt)', 'https://github.com/seafelsayed/is117-brand-studio'],
      ['Group code and research source', 'https://github.com/seafelsayed/is117-brand-studio/blob/main/public/research.html'],
      ['Group project issue #6', 'https://github.com/seafelsayed/is117-brand-studio/issues/6']
    ]
  },
  {
    id: 'portfolio', title: 'AI Career Atlas and portfolio', status: 'A/B build ready · Peer review pending',
    question: 'Can an internship reviewer quickly find project evidence and reach professional materials?',
    decision: 'The Portfolio Plan compares leading with case studies against leading with qualifications. Seaf supplied the LinkedIn destination and reported the earlier Plan review. The Build record links the checks for both layouts.',
    ai: 'Codex traced the project records, drafted the case studies and public résumé, wrote and checked both layouts, and prepared the published record.',
    checks: 'The two versions share the same case studies and links. The Build record documents technical checks and tracks classmate feedback.',
    image: '/compass.svg', alt: 'Compass mark from the AI Career Atlas',
    links: [
      ['Portfolio repository', 'https://github.com/seafelsayed/ai-career-atlas'],
      ['Portfolio Plan', withBase('/portfolio-plan.html')],
      ['Build A/B results', withBase('/portfolio-build.html')]
    ]
  }
]
</script>

<template>
  <div class="pf" :class="evidenceFirst ? 'pf-a' : 'pf-b'">
    <a class="pf-skip" href="#main">Skip to portfolio content</a>
    <header class="pf-header">
      <a class="pf-brand" href="#main"><img :src="withBase('/compass.svg')" width="36" height="36" alt=""> Seaf Elsayed</a>
      <nav aria-label="Portfolio navigation">
        <a href="#work">Projects</a><a :href="withBase('/resume.html')">Résumé</a>
        <a :href="withBase('/portfolio-build.html')">Build A/B</a>
        <a :href="withBase(evidenceFirst ? '/portfolio-b.html' : '/portfolio-a.html')">Layout {{ evidenceFirst ? 'B' : 'A' }}</a>
      </nav>
    </header>
    <main id="main" tabindex="-1" class="pf-main">
      <div class="pf-intro">
        <p class="pf-label">Business Information Systems · NJIT</p>
        <h1>Seaf Elsayed</h1>
        <p>I’m seeking internships in information systems, business technology, data analysis or IT. These course projects show how I approach design decisions, document what changed, and check whether a site works as intended.</p>
      </div>
      <div class="pf-sections">
        <template v-for="section in (evidenceFirst ? ['work', 'professional'] : ['professional', 'work'])" :key="section">
          <section v-if="section === 'professional'" class="pf-professional" aria-labelledby="professional">
            <h2 id="professional">Résumé and profiles</h2>
            <p>Coursework in Python, Excel and web development. Shift supervision experience includes coaching teams and coordinating service.</p>
            <ul class="pf-profile-links">
              <li><a :href="withBase('/resume.html')">Read résumé draft</a></li>
              <li><a href="https://www.linkedin.com/in/seaf-elsayed-a36a3927b">LinkedIn profile</a></li>
              <li><a href="https://github.com/seafelsayed">GitHub profile</a></li>
            </ul>
          </section>
          <section v-else class="pf-work" aria-labelledby="work">
            <h2 id="work">Selected projects</h2>
            <ul class="pf-index"><li v-for="project in projects" :key="project.id"><a :href="'#' + project.id">{{ project.title }}</a></li></ul>
            <div class="pf-projects">
              <article v-for="project in projects" :key="project.id" :id="project.id" class="pf-project">
                <div v-if="project.image" class="pf-art"><img :src="withBase(project.image)" :alt="project.alt" width="160" height="118"></div>
                <div class="pf-card">
                  <p class="pf-status">{{ project.status }}</p>
                  <h3>{{ project.title }}</h3>
                  <p>{{ project.question }}</p>
                  <h4>Decision and Seaf’s contribution</h4>
                  <p>{{ project.decision }}</p>
                  <h4>AI assistance</h4>
                  <p>{{ project.ai }}</p>
                  <h4>Checks and next steps</h4>
                  <p>{{ project.checks }}</p>
                  <ul class="pf-project-links"><li v-for="[label, url] in project.links" :key="url"><a :href="url">{{ label }}</a></li></ul>
                </div>
              </article>
            </div>
          </section>
        </template>
      </div>
    </main>
    <footer class="pf-footer"><a :href="withBase('/')">AI Career Atlas</a><a :href="withBase('/portfolio-build.html')">Portfolio project record</a></footer>
  </div>
</template>
