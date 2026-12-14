import { buttonVariants } from "@/components/ui/button"
import { CopyEmail } from "@/components/copy-email"

const email = "duttaswastik004@gmail.com"

export default function Page() {
  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="wordmark" href="#top">
            Swastik Dutta
          </a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <svg
            className="hero-route"
            viewBox="0 0 800 700"
            fill="none"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M-40 610 C 120 610, 130 330, 300 330 S 500 110, 860 110"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="300" cy="330" r="6" fill="currentColor" />
            <circle cx="560" cy="207" r="4" fill="currentColor" />
            <circle cx="120" cy="545" r="4" fill="currentColor" />
          </svg>

          <div className="wrap hero-inner">
            <p className="hero-kicker">
              Full-stack developer based in Kolkata, India
            </p>

            <div className="hero-title-wrap">
              <h1>
                Swastik
                <br />
                Dutta
              </h1>
              <div className="stamp" aria-hidden="true">
                <span>Built &amp; shipped</span>
                <strong>Verified</strong>
                <span>2026</span>
              </div>
            </div>

            <p className="hero-lede">
              I build the parts of a product that have to be right: payments
              that verify before they credit, ledgers that balance, and bus
              routes that match in both directions.
            </p>

            <div className="hero-actions">
              <a
                className={`${buttonVariants({ variant: "default", size: "lg" })} portfolio-button`}
                href="#work"
              >
                See the work
              </a>
              <a
                className={`${buttonVariants({ variant: "link", size: "lg" })} portfolio-button-quiet`}
                href={`mailto:${email}`}
              >
                Email me
              </a>
            </div>
          </div>

          <div className="wrap hero-foot">
            <span>BCA graduate, 2026</span>
            <span>React, Node.js and PostgreSQL</span>
          </div>
        </section>

        <section className="wrap section work" id="work">
          <div className="section-head">
            <h2>Selected work</h2>
            <p>
              Two full-stack systems I built end to end, with the details that
              usually break handled up front.
            </p>
          </div>

          <article className="project">
            <div className="stub">
              <p className="stub-heading">Stack</p>
              <p className="stub-data">
                Node.js and Express
                <br />
                TypeScript
                <br />
                MongoDB and Razorpay
              </p>
              <p className="stub-heading">Deployed at</p>
              <a
                className="stub-link"
                href="https://wallet-transaction.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                wallet-transaction.vercel.app
              </a>
            </div>
            <div className="project-body">
              <h3>Wallet and payment processing</h3>
              <p className="project-sub">
                A digital wallet backend with Razorpay integration
              </p>
              <ul>
                <li>
                  Registration, login, JWT authentication, password hashing,
                  wallet creation, and balance management.
                </li>
                <li>
                  Wallet-to-wallet transfers, credit and debit operations, and
                  transaction history with status tracking, using ledger-based
                  accounting for consistent balances.
                </li>
                <li>
                  Razorpay order creation and server-side verification,
                  crediting wallets only after verification, with idempotency
                  to prevent duplicate operations.
                </li>
                <li>
                  Webhook processing, signature verification, full and partial
                  refunds, and reconciliation toward production-style fintech
                  architecture.
                </li>
              </ul>
              <a
                className="text-link"
                href="https://github.com/Swastik-Dutta2004/wallet-transaction"
                target="_blank"
                rel="noopener noreferrer"
              >
                View source
              </a>
            </div>
          </article>

          <article className="project project-flipped">
            <div className="stub">
              <p className="stub-heading">Stack</p>
              <p className="stub-data">
                Next.js
                <br />
                Node.js and Express
                <br />
                PostgreSQL and Prisma
              </p>
              <p className="stub-heading">Deployed at</p>
              <a
                className="stub-link"
                href="https://bustify-delta.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                bustify-delta.vercel.app
              </a>
            </div>
            <div className="project-body">
              <h3>BusTiFY</h3>
              <p className="project-sub">
                Online ticket booking for Kolkata&apos;s local buses
              </p>
              <ul>
                <li>
                  One flow for route search, seat selection, checkout, and
                  booking confirmation.
                </li>
                <li>
                  A direction-aware matching engine keeps outbound and return
                  routes from being confused, backed by cleaned and validated
                  data for 1,290+ real bus routes.
                </li>
                <li>
                  Razorpay orders are verified on the server, closing a gap
                  where failed or tampered payments could mark a booking as
                  paid. Also fixed a zero-fare bug caused by a field-name
                  mismatch.
                </li>
                <li>
                  Authentication and session handling with Appwrite and
                  Supabase, plus live location tracking through the Geolocation
                  API and OpenStreetMap with Leaflet.
                </li>
              </ul>
              <a
                className="text-link"
                href="https://github.com/Swastik-Dutta2004/BustiFy"
                target="_blank"
                rel="noopener noreferrer"
              >
                View source
              </a>
            </div>
          </article>
        </section>

        <section className="wrap section experience" id="experience">
          <div className="section-head">
            <h2>Experience</h2>
            <p>The teams I&apos;ve worked with and the parts I owned.</p>
          </div>

          <article className="entry">
            <div className="entry-meta">
              <p className="entry-role">Frontend developer</p>
              <p>HealthOS</p>
            </div>
            <div className="entry-body">
              <p>
                Worked in a 10-person team building a multi-tenant hospital
                revenue-cycle platform. Owned the Next.js and React frontend:
                25+ role-aware pages, a reusable Tailwind and Radix design
                system, authentication and role-based navigation, and typed API
                contracts with the Fastify backend.
              </p>
            </div>
          </article>

          <article className="entry">
            <div className="entry-meta">
              <p className="entry-role">Desktop application development</p>
              <p>
                <time dateTime="2026-08">Aug 2026</time> –{" "}
                <time dateTime="2026-11">Nov 2026</time>
              </p>
              <p>Zenera Lab</p>
            </div>
            <div className="entry-body">
              <h3>Application usage tracker</h3>
              <p>
                Designed a Windows app that monitors foreground-window activity
                through Windows APIs, maps processes to executables, and
                measures per-app usage with an efficient session-based polling
                model. An analytics dashboard is planned next.
              </p>
            </div>
          </article>
        </section>

        <section className="wrap section skills" id="skills">
          <div className="section-head">
            <h2>Technical skills</h2>
            <p>What I reach for when I build.</p>
          </div>

          <dl className="skills-list">
            <div className="skill-row">
              <dt>Languages</dt>
              <dd>Java, JavaScript, TypeScript, C, C++, Python</dd>
            </div>
            <div className="skill-row">
              <dt>Backend and databases</dt>
              <dd>
                Node.js, Express.js, REST APIs, JWT authentication, PostgreSQL,
                Prisma ORM, MongoDB
              </dd>
            </div>
            <div className="skill-row">
              <dt>Frontend</dt>
              <dd>Next.js, React, Tailwind CSS, Redux</dd>
            </div>
            <div className="skill-row">
              <dt>Payments and booking</dt>
              <dd>
                Razorpay integration and signature verification, transactional
                booking flows, geolocation with Leaflet and OpenStreetMap
              </dd>
            </div>
            <div className="skill-row">
              <dt>Fundamentals and tools</dt>
              <dd>
                Data structures and algorithms, computer networking, systems
                design, Git, GitHub, Vercel, Render
              </dd>
            </div>
            <div className="skill-row">
              <dt>Spoken languages</dt>
              <dd>English, Hindi, Bengali</dd>
            </div>
          </dl>
        </section>

        <section className="contact" id="contact">
          <div className="wrap section">
            <div className="section-head">
              <h2>Get in touch</h2>
              <p>
                Reach me directly, or find me on GitHub and LinkedIn.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-item contact-item-wide">
                <p className="contact-label">Email</p>
                <div className="email-row">
                  <a href={`mailto:${email}`}>{email}</a>
                  <CopyEmail email={email} />
                </div>
              </div>

              <div className="contact-item">
                <p className="contact-label">Phone</p>
                <a href="tel:+916297185767">+91 62971 85767</a>
              </div>

              <div className="contact-item">
                <p className="contact-label">Profiles</p>
                <a
                  href="https://github.com/Swastik-Dutta2004"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/swastik-dutta-890b39277/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </div>

              <div className="contact-item">
                <p className="contact-label">Education</p>
                <p>
                  BCA, Institute of Engineering &amp; Management, Kolkata. 7.73
                  CGPA, 2026.
                </p>
              </div>
            </div>

            <footer className="site-footer">
              <span>Swastik Dutta, Kolkata, India</span>
              <span>© 2026</span>
            </footer>
          </div>
        </section>
      </main>
    </>
  )
}
