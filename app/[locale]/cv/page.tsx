import { Download } from 'lucide-react'
import { site } from '@/data/studio'
import { jsonLd, pageLocale, pageMetadata } from '@/lib/site'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const locale = await pageLocale(params)
  return pageMetadata(
    locale,
    '/cv',
    'CV | Maulana Kayyis Purnadiva',
    'Full-stack engineer working on AI generation products, API integrations and automation. Experience, education and open-source work.',
  )
}

// Content is taken from the owner's own resume (Full-Stack AI version, 27 Nov 2026).
// Left out on purpose: phone number, precise home location, employer-internal architecture and the self-rated English score.
const experience = [
  {
    role: 'Full Stack Developer',
    org: 'CFactory',
    period: 'Aug 2026 to present',
    points: [
      'Build Gamgen, an AI generation product for image, video and audio, across frontend and backend',
      'Redesigned the audio studio and built the MCP visual UI',
      'Work on job-generation workflows with background workers and queues for audio and music generation jobs',
    ],
  },
  {
    role: 'Freelance Full-Stack Developer',
    org: 'Selected engagements',
    period: 'Jun 2022 to present',
    points: [
      'Build web applications with React, Next.js, TypeScript and Node.js',
      'Deliver API design, database integration, deployment and ongoing production support',
    ],
  },
  {
    role: 'Management Information Systems Developer',
    org: 'Studio Dhisan Atelier',
    period: 'Jun 2022 to Sep 2025',
    points: [
      'Developed and maintained an internal management platform, turning operational requirements into software features',
      'Contributed to application architecture, code reviews, technical documentation and production debugging',
    ],
  },
  {
    role: 'Backend Developer',
    org: 'Juke Solutions',
    period: '2023',
    points: ['Laravel microservices and REST APIs for PDDikti data management on PostgreSQL, as part of an existing team (EMIS)'],
  },
]

export default async function CV({ params }: Props) {
  const locale = await pageLocale(params)
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Maulana Kayyis Purnadiva',
            alternateName: 'Alan',
            jobTitle: 'Full Stack Developer',
            url: site.url + '/' + locale + '/cv',
            sameAs: [site.github, site.linkedin],
            alumniOf: { '@type': 'CollegeOrUniversity', name: 'BINUS University' },
          }),
        }}
      />
      <article className="shell cv">
        <header className="page-intro">
          <p className="eyebrow">CV{locale === 'id' ? ' (dalam bahasa Inggris)' : ''}</p>
          <h1>Maulana Kayyis Purnadiva</h1>
          <p>Full-stack software engineer: AI products, API integrations and automation. Jakarta, Indonesia (UTC+7).</p>
          <p className="cv-links">
            <a href={'mailto:' + site.email}>{site.email}</a>
            <a href={site.github}>GitHub</a>
            <a href={site.linkedin}>LinkedIn</a>
            <a className="text-link" href="/cv/maulana-kayyis-purnadiva-cv.pdf">
              <Download size={14} aria-hidden="true" /> PDF
            </a>
          </p>
        </header>
        <section>
          <h2>Experience</h2>
          {experience.map((job) => (
            <div className="cv-row" key={job.role + job.org}>
              <p className="mono">{job.period}</p>
              <div>
                <h3>
                  {job.role}, {job.org}
                </h3>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>
        <section>
          <h2>Projects and open source</h2>
          <div className="cv-row">
            <p className="mono">Dec 2025 to Apr 2026</p>
            <div>
              <h3>AI Trading Bot</h3>
              <p>
                Claude-based reasoning workflow with retrieval of historical market data and n8n orchestration. Logged output
                quality, latency and cost in Supabase. Self-hosted with Docker on Oracle Cloud and AWS EC2.
              </p>
            </div>
          </div>
          <div className="cv-row">
            <p className="mono">Ongoing</p>
            <div>
              <ul>
                <li>Maintainer of repro-doctor (MIT)</li>
                <li>External contributor to agentinspect</li>
              </ul>
            </div>
          </div>
        </section>
        <section>
          <h2>Education</h2>
          <div className="cv-row">
            <p className="mono">Sep 2024 to Aug 2028 (expected)</p>
            <div>
              <h3>BINUS University</h3>
              <p>S1 Computer Science, in progress</p>
            </div>
          </div>
        </section>
        <section>
          <h2>Skills</h2>
          <p><strong>Development:</strong> TypeScript, JavaScript, React, Next.js, Node.js, NestJS, REST APIs, HTML/CSS</p>
          <p>
            <strong>AI and automation:</strong> LLM API integration (Anthropic Claude, Gemini), RAG, MCP integrations,
            ElevenLabs and Gemini TTS voice pipelines, AI agents, n8n, webhooks
          </p>
          <p>
            <strong>Data and infrastructure:</strong> PostgreSQL, MySQL, Supabase, Docker, AWS EC2, Oracle Cloud, Git, GitHub
            Actions, CI/CD
          </p>
        </section>
        <section>
          <h2>Languages</h2>
          <p>Indonesian (native), English</p>
        </section>
      </article>
    </main>
  )
}
