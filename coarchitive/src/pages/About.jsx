import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "../router.jsx";
import { PageHero, SectionHead, Stats, Principles, HoverList, AboutStory, SectionNote, useSectionFlags } from "../components/UI.jsx";
import { Reveal } from "../components/Motion.jsx";
import { T, EBg } from "../content/Editable.jsx";
import { STATS, VALUES, SECTORS, DIRECTORS, TEAM, ABOUT_STORY } from "../data.js";

// People and About are one page: the story first, then who carries it.

const initialsOf = (name) =>
  String(name || "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

// Portrait stacks the real photo over a placeholder. If public/team/<slug>.jpg
// is missing the browser just paints the layer beneath it. When an admin has
// turned photos off (`hidePhoto`), a monogram shows in place of the portrait so
// the grid stays aligned and the name/role still read.
function Person({ ek, name, role, quals, bio, photo, fallback, delay, hidePhoto }) {
  return (
    <Reveal as="article" variant="clip" className="person" delay={delay}>
      {hidePhoto ? (
        <div className="person-mono" role="img" aria-label={name}>
          <span aria-hidden="true">{initialsOf(name)}</span>
        </div>
      ) : (
        <EBg
          k={`${ek}.photo`}
          layers={[photo, fallback]}
          className="person-img"
          role="img"
          aria-label={name}
        />
      )}
      <T as="h3" k={`${ek}.name`} markup={false}>
        {name}
      </T>
      {role && (
        <T as="span" k={`${ek}.role`} markup={false}>
          {role}
        </T>
      )}
      {quals && (
        <ul className="person-quals">
          {quals.map((q, i) => (
            <T as="li" key={i} k={`${ek}.qual.${i}`} markup={false}>
              {q}
            </T>
          ))}
        </ul>
      )}
      {bio && (
        <details className="person-bio">
          <summary>Read profile</summary>
          {bio.map((para, i) => (
            <T as="p" key={i} k={`${ek}.bio.${i}`} markup={false} multiline>
              {para}
            </T>
          ))}
        </details>
      )}
    </Reveal>
  );
}

function PeopleGroup({ ek, index, label, blurb, people, hidePhotos, children }) {
  return (
    <div className="people-group">
      <Reveal as="header" className="people-group-head">
        <span className="people-group-index">{index}</span>
        <T as="h3" k={`${ek}.label`} markup={false}>
          {label}
        </T>
        <T as="p" k={`${ek}.blurb`} markup={false}>
          {blurb}
        </T>
      </Reveal>
      <div className="people-grid three">
        {people.map((p, i) => (
          <Person key={p.name} ek={`${ek}.${i}`} {...p} delay={i * 110} hidePhoto={hidePhotos} />
        ))}
        {children && (
          <Reveal variant="clip" delay={people.length * 110}>
            {children}
          </Reveal>
        )}
      </div>
    </div>
  );
}

const LOGO_MEANING = [
  ["[ ]  Collaboration", "The outer brackets are a universal symbol of inclusion — working together across disciplines, with clients, communities and partners."],
  ["O  People at the centre", "Every plan, space and structure we design is created for and around human life."],
  ["9  Architecture", "The right bracket as it is — the forward form of creation, design and built form."],
  ["6  Engineering", "Mirrored vertically it becomes an “e” — the logic, structure and systems that build our designs."],
  ["p  Planning", "Mirrored horizontally it becomes a “p” — the vision, strategy and organisation behind every project."],
];

export default function About() {
  const { hideDirectors, hideTeam, hideDirectorPhotos, hideTeamPhotos } = useSectionFlags();
  const hidePeopleHead = hideDirectors && hideTeam;

  return (
    <>
      <PageHero
        ek="hero.about"
        eyebrow="About"
        title="We connect disciplines to solve *complex challenges.*"
        lede="Innovative. Sustainable. Data-driven. CoArchitive was built for projects where the problem crosses conventional boundaries."
        img="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2200&q=85"
        meta={["Est. Telangana, India", "8 disciplines", "One integrated team"]}
      />

      <AboutStory ek="about.story" story={ABOUT_STORY} />

      <section className="sec">
        {!hidePeopleHead && (
          <SectionHead ek="about.people.head" kicker="Directors & team" title="Different expertise. *Shared purpose.*" />
        )}

        {hideDirectors ? (
          <SectionNote
            ek="about.directors.note"
            align="left"
            eyebrow="Leadership"
            title="Guided by experienced *directors.*"
            body="Our directors lead every engagement, bringing together urban planning, architecture and environmental engineering."
            linkLabel="Start a conversation"
            to="contact"
          />
        ) : (
          <PeopleGroup
            ek="about.directors"
            index="01"
            label="Directors"
            blurb="Setting the direction of the practice and leading every engagement."
            people={DIRECTORS}
            hidePhotos={hideDirectorPhotos}
          />
        )}

        {hideTeam ? (
          <SectionNote
            ek="about.team.note"
            align="left"
            eyebrow="Our team"
            title="A *multidisciplinary* team."
            body="Expert members across architecture, planning, GIS and engineering carry each project from first brief to delivery."
            linkLabel="See open roles"
            to="careers"
          />
        ) : (
          <PeopleGroup
            ek="about.team"
            index="02"
            label="Our team"
            blurb="Expert members who carry the work from first brief to delivery."
            people={TEAM}
            hidePhotos={hideTeamPhotos}
          >
            <Link to="careers" className="person-join">
              <T as="span" k="about.join.eyebrow" markup={false} className="eyebrow">
                Careers
              </T>
              <T as="strong" k="about.join.title" markup={false}>
                Your place could be here.
              </T>
              <em>
                <T as="span" k="about.join.link" markup={false}>
                  See open roles
                </T>{" "}
                <ArrowRight size={15} />
              </em>
            </Link>
          </PeopleGroup>
        )}
      </section>

      <section className="sec grey">
        <SectionHead ek="about.mark.head" kicker="Our mark" title="The meaning *behind the logo*" />
        <Principles ek="about.mark" items={LOGO_MEANING} />
      </section>

      <section className="sec dark">
        <SectionHead ek="about.numbers.head" kicker="In numbers" title="The practice *at a glance*" />
        <Stats ek="about.numbers" items={STATS} />
      </section>

      <section className="sec">
        <SectionHead ek="about.clients.head" kicker="Who we work with" title="Four kinds of client, *one way of working*" link="contact" linkLabel="Start a conversation" />
        <HoverList ek="about.clients" items={SECTORS.map((s) => ({ ...s, to: "contact" }))} />
      </section>

      <section className="sec grey">
        <SectionHead ek="about.principles.head" kicker="Guiding principles" title="What we hold to" />
        <Principles ek="about.principles" items={VALUES} />
      </section>
    </>
  );
}
