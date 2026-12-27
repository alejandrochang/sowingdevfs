import Image from 'next/image';
import AuthorPic from '../img/linkedInme.jpg';
import { Curve, Roots, Seedling } from './Illustrations';
import styles from './Home.module.css';

const EMAIL = 'alejandrochang10@gmail.com';

const expertise = [
  {
    title: '1:1 Meetings',
    body: 'Mentorship is built on trust and proximity. There is no better way to build your career than with vision from yourself or from others. At SowingDev, we value 1:1 meetings with mentees to understand individuals’ goals, hurdles, vision and any needs that are deterring you from achieving your dream.',
  },
  {
    title: 'Interview Prep',
    body: 'Whether you’re looking for a new role or getting your foot in the door of the software world, we’ll prepare for interviews together. We’ll break down what today’s interview process really looks like, cut through the noise of everything you could be learning, and focus on what is most likely to lead to a job offer. From polishing your resume and LinkedIn to mock interviews and whiteboarding sessions, you’ll be ready for the next step in your career.',
  },
  {
    title: 'Technology Deep Dives',
    body: 'We’ll go deep on the technologies that matter most for your stack and your goals. That could mean breaking down complex algorithms, working through a system design round, or building a side project from scratch. The aim is for you to truly understand the tools you’re working with and how to apply them in the real world. Whether you want to grow in your current position or prepare for your dream role, we’ll create a curated plan to help you get there.',
  },
];

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <h1>
          At SowingDev, we believe in the power of growth, mentorship, and
          community.
        </h1>
        <a className="button" href={`mailto:${EMAIL}`}>
          Email your mentor
        </a>
        <Seedling className={styles.seedling} />
      </section>

      <div className={styles.timeline}>
        <Curve className={styles.stemIn} />

        <section className={styles.section} id="what_is_sowing_dev">
          <div className={styles.label}>
            <h2>What is SowingDev?</h2>
          </div>
          <div className={styles.content}>
            <p className={styles.lead}>
              Our mentorship program is more than just a resource; it’s a
              nurturing ground for beginner, junior and aspiring developers
              looking to cultivate their skills and thrive in the world of
              software engineering.
            </p>
            <p>
              In a rapidly evolving industry, finding the right path can be
              challenging and finding the right mentor can be even more
              daunting. Our mentorship program tailors to the needs of the
              student to ensure their success in the field.
            </p>
            <p>
              Our mentorship is about sowing the seeds of knowledge, innovation,
              and collaboration, and reaping the rewards of personal and
              professional growth. It’s an opportunity to network, learn, and
              give back to the tech community while fostering lasting
              relationships with fellow developers.
            </p>
            <p>
              Interested in being the best developer you can be? Join us at
              SowingDev and let’s grow together!
            </p>
          </div>
        </section>

        <section className={styles.section} id="meet_your_mentor">
          <div className={styles.label}>
            <h2>Meet your mentor</h2>
            <Image
              className={styles.portrait}
              src={AuthorPic}
              sizes="233px"
              alt="Alejandro Chang"
            />
          </div>
          <div className={styles.content}>
            <div>
              <h3>Alejandro Chang</h3>
              <p className={styles.role}>Engineering Leader</p>
            </div>
            <p>
              Welcome to SowingDev! My name is Alejandro Chang, your dedicated
              mentor. I’m thrilled to be your guide on your journey to growing
              as an engineering expert! With over 10 years of experience in the
              field, I’m here to share my knowledge and expertise in the rapidly
              changing world of AI. I have extensive experience in Product
              Engineering, Design Engineering, Frontend/Web/Backend and System
              Architecture, AI development/consulting and Forward Deployment
              Engineering.
            </p>
            <p>
              Although technology is changing at a faster rate than ever,
              principles have remained the same. Growing people, character and
              teams is truly a passion of mine. I firmly believe that
              relationship is where value is created at any company or
              individual and that’s what this mentorship is all about.
            </p>
          </div>
        </section>

        <section
          className={`${styles.section} ${styles.expertise}`}
          id="expertise"
        >
          <div className={styles.branch}>
            <Curve className={styles.branchOut} />
            <Curve className={styles.branchIn} />
          </div>
          <div className={styles.label}>
            <h2>Expertise</h2>
            <p>Here’s what you can expect from our mentorship journey:</p>
          </div>
          <div className={styles.content}>
            {expertise.map(({ title, body }) => (
              <div className={styles.skill} key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section} id="what_it_cost">
          <div className={styles.label}>
            <h2>What does it cost?</h2>
          </div>
          <div className={styles.content}>
            <p className={styles.promise}>
              In the spirit of empowerment and fostering a thriving community of
              developers, our mentorship program comes with a promise: it costs
              nothing but your dedication, time, and commitment.
            </p>
            <p>
              We firmly believe that knowledge should be freely shared, and
              success should be within reach for all aspiring engineers. Our
              mentorship is entirely accessible without any financial burden.
              All we ask is for focus, dedication and commitment to the goals
              you’re trying to accomplish.
            </p>
          </div>
        </section>

        <Curve className={styles.stemOut} />
      </div>

      <section className={styles.mission} id="why_sowing_dev">
        <Roots className={styles.roots} />
        <h2>Our mission</h2>
        <figure>
          <blockquote>
            Remember this: Whoever sows sparingly will also reap sparingly, and
            whoever sows generously will also reap generously.
          </blockquote>
          <figcaption>2 Corinthians 9:6</figcaption>
        </figure>
        <div className={styles.missionBody}>
          <p>
            SowingDev is built on the foundation that those who sow sparingly
            will reap sparingly. The foundation of this program is built on
            biblical principles of generosity and excellence. We believe that
            generosity is a gift to steward, and to give is better than to
            receive.
          </p>
          <p>
            Our mission is to provide a safe space for engineers of all levels
            to grow, learn and thrive in this ever-changing world. We believe
            that mentorship is the key to unlocking the potential of the next
            generation of engineering. More than ever, in a world of
            deterministic outputs, we need non-deterministic solutions.
            Mentorship, vision and principles are what will remain in a changing
            environment, and that is our focus for our mentees.
          </p>
        </div>
      </section>

      <footer className={styles.footer} id="contact">
        <div className={styles.footerInner}>
          <h2>Contact</h2>
          <div className={styles.contacts}>
            <div>
              <h3>Email</h3>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
            <div>
              <h3>Phone</h3>
              <a href="tel:+16507168403">+1 (650) 716-8403</a>
            </div>
            <div>
              <h3>Online</h3>
              <div className={styles.links}>
                <a
                  href="https://www.linkedin.com/in/alejandro-chang/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href="https://www.alejandrochang.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Personal website
                </a>
              </div>
            </div>
          </div>
          <div className={styles.legal}>
            <strong>SowingDev</strong>
            <span>© Copyright 2023</span>
          </div>
        </div>
      </footer>
    </>
  );
}
