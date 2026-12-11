import Image from 'next/image';
import { Reveal } from '../_components/PageMotion';
import { createPageMetadata } from '../data/seo';

export const metadata = createPageMetadata({
  title: 'Festival Team',
  description:
    'Meet the student tech team and faculty coordinators supporting Esperanza & Aashayein 2026–27 at PRMIT&R, Badnera-Amravati.',
  path: '/team/'
});

const heroColors = ['#E3B341', '#5B8CFF', '#7FD6FF', '#4CC38A', '#E5484D', '#9B7BFF'];
const teamCardArt = [2, 3, 1, 4, 5, 6, 7, 8, 9, 10];
const teamCardArtUrls = {
  1: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857604/website-assets/team-cards/1--webp.webp',
  2: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857605/website-assets/team-cards/2--webp.webp',
  3: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857605/website-assets/team-cards/3--webp.webp',
  4: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857605/website-assets/team-cards/4--webp.webp',
  5: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857606/website-assets/team-cards/5--webp.webp',
  6: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857607/website-assets/team-cards/6--webp.webp',
  7: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857607/website-assets/team-cards/7--webp.webp',
  8: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857607/website-assets/team-cards/8--webp.webp',
  9: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857608/website-assets/team-cards/9--webp.webp',
  10: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857604/website-assets/team-cards/10--webp.webp',
};
const teamPhotoUrls = {
  "1773072826740.png": 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857611/website-assets/team-photos/1773072826740--png.png',
  "anuj-sayankar.jpg": 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857612/website-assets/team-photos/anuj-sayankar--jpg.jpg',
  "bhaumik-dhore.jpg": 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857611/website-assets/team-photos/bhaumik-dhore--jpg.jpg',
  "dnyandeep-bendewar.jpeg": 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857611/website-assets/team-photos/dnyandeep-bendewar--jpeg.jpg',
  "jay-jadhao.jpg": 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857618/website-assets/team-photos/jay-jadhao--jpg.jpg',
  "pankaj-garole.png": 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857619/website-assets/team-photos/pankaj-garole--png.png',
  "parth-barad.jpg": 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857622/website-assets/team-photos/parth-barad--jpg.jpg',
};
const techTeam = [
  {
    name: 'Parth Barad',
    role: 'Team Lead',
    year: 'Final Year',
    poster: { src: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857626/website-assets/team-posters/parth-barad--webp.webp', width: 1108, height: 1536 },
    socials: [
      { label: 'Instagram', href: 'https://www.instagram.com/partttth_27', x: 62.7, y: 71.9 },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/parthbarad08', x: 73.3, y: 71.9 },
      { label: 'GitHub', href: 'https://github.com/ParthBarad27', x: 84, y: 71.9 }
    ]
  },
  {
    name: 'Anuj M. Sayankar',
    role: 'Graphics Designer',
    year: 'Final Year',
    branch: 'IT',
    poster: { src: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857620/website-assets/team-posters/anuj-sayankar--webp.webp', width: 1108, height: 1536 },
    socials: [
      { label: 'Instagram', href: 'https://www.instagram.com/anuj.sayankar', x: 73.8, y: 76.2 },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anuj-sayankar', x: 84.4, y: 76.2 }
    ]
  },
  {
    name: 'Jay Jadhao',
    role: 'Backend Developer',
    year: 'Final Year',
    branch: 'CSE',
    poster: { src: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857625/website-assets/team-posters/jay-jadhao--webp.webp', width: 1108, height: 1536 },
    socials: [
      { label: 'Instagram', href: 'https://www.instagram.com/j4y._j', x: 61.2, y: 72 },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jay-jadhao-687a572aa', x: 71.9, y: 72 },
      { label: 'GitHub', href: 'https://github.com/jadhao-j', x: 82.6, y: 72 }
    ]
  },
  {
    name: 'Dnyandeep S. Bendewar',
    role: 'UI/UX Designer',
    year: 'Final Year',
    branch: 'IT',
    poster: { src: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857624/website-assets/team-posters/dnyandeep-bendewar--webp.webp', width: 1108, height: 1536 },
    socials: [
      { label: 'Instagram', href: 'https://www.instagram.com/abhiii.2b', x: 73.5, y: 71.6 },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dnyandeep-bendewar-2325b8290', x: 85.1, y: 71.6 }
    ]
  },
  {
    name: 'Pankaj Garole',
    role: 'Frontend Developer',
    year: 'Final Year',
    branch: 'CSE',
    poster: { src: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857625/website-assets/team-posters/pankaj-garole--webp.webp', width: 1108, height: 1536 },
    socials: [
      { label: 'Instagram', href: 'https://www.instagram.com/pankajgarole', x: 73.9, y: 72.6 },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pankajgarole', x: 84.8, y: 72.6 }
    ]
  },
  {
    name: 'Bhaumik Nandkishor Dhore',
    role: 'Backend Developer',
    year: 'Final Year',
    branch: 'IT',
    poster: { src: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796857623/website-assets/team-posters/bhaumik-dhore--webp.webp', width: 1108, height: 1536 },
    socials: [
      { label: 'Instagram', href: 'https://www.instagram.com/bhaumik_dhore', x: 66.4, y: 71.5 },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/bhaumik-dhore', x: 76.7, y: 71.5 },
      { label: 'GitHub', href: 'https://github.com/bhaumikdhore', x: 87, y: 71.5 }
    ]
  }
];

const facultyCoordinators = [
  {
    name: 'Dr. Nikkoo Khalsa',
    role: 'Faculty Coordinator',
    poster: {
      src: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796976044/faculty/dr-nikkoo-khalsa--png.png',
      width: 1024,
      height: 1535
    }
  },
  {
    name: 'Dr. Anand Chaudhari',
    role: 'Faculty Coordinator',
    poster: {
      src: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796976051/faculty/dr-anand-chaudhari--png.png',
      width: 1024,
      height: 1535
    }
  },
  {
    name: 'Dr. Abhishek Gulhane',
    role: 'Faculty Coordinator',
    poster: {
      src: 'https://res.cloudinary.com/drw18zgvr/image/upload/v1796976059/faculty/dr-abhishek-gulhane--png.png',
      width: 1024,
      height: 1536
    }
  }
];

function SocialIcon({ name }) {
  if (name === 'Instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.7" cy="6.6" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === 'LinkedIn') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M5 9v10M5 5.5v.1M9.5 19v-10m0 4a4 4 0 0 1 8 0v6" strokeLinecap="round" />
        <circle cx="5" cy="5.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M8 19c-4.2 1.2-4.2-2-5.8-2.4m11.6 4v-3.1a2.7 2.7 0 0 0-.8-2.1c2.7-.3 5.5-1.3 5.5-5.9a4.6 4.6 0 0 0-1.2-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C5.6 2.8 4.6 3.1 4.6 3.1a4.2 4.2 0 0 0-.1 3.2 4.6 4.6 0 0 0-1.2 3.2c0 4.6 2.8 5.6 5.5 5.9a2.7 2.7 0 0 0-.8 2.1v3.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TeamCard({ person, index, showAcademicDetails, captainCard }) {
  const initials = person.pending
    ? 'FC'
    : person.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  const cardArtIndex = teamCardArt[index % teamCardArt.length];

  return (
    <Reveal
      as="article"
      className={`team-card team-member-card${person.poster ? ' team-poster-card' : ''}${captainCard ? ' captain-card' : ''}`}
      key={person.name}
      delay={index % 8 * 0.035}
      hover={{ y: -6 }}
      enterFromX={index % 2 === 0 ? -42 : 42}
      style={{
        '--team-card-art': `url('${teamCardArtUrls[cardArtIndex]}')`,
        '--hero-accent': captainCard ? '#F7CC7E' : heroColors[index % heroColors.length]
      }}
    >
      {person.poster ? (
        <>
          <Image
            className="team-poster-image"
            src={person.poster.src}
            alt={`${person.name} — ${person.role}`}
            width={person.poster.width}
            height={person.poster.height}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 320px"
            loading={captainCard ? 'eager' : 'lazy'}
            unoptimized={person.poster.src.startsWith('/')}
          />
          {person.socials?.map(({ label, href, x, y }) => (
            <a
              className="team-poster-social-link"
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${person.name} on ${label}`}
              title={`${person.name} on ${label}`}
              style={{ left: `${x}%`, top: `${y}%` }}
            />
          ))}
        </>
      ) : (
        <>
          <div className={`team-member-center${person.photo ? ' has-photo' : ''}`} aria-hidden="true">
            {person.photo ? (
              <span className="team-member-photo-frame">
                <Image className="team-member-photo" src={teamPhotoUrls[person.photo] || `/team-photos/${person.photo}`} alt="" fill sizes="(max-width: 640px) 65vw, 240px" unoptimized={!teamPhotoUrls[person.photo]} />
              </span>
            ) : (
              <span className="team-member-monogram">{initials}</span>
            )}
            {!person.photo ? <span className="team-member-label">{person.pending ? 'Profile pending' : 'Team member'}</span> : null}
          </div>
          <div className="team-member-details">
            <div className="team-member-heading">
              <h3>{person.name}</h3>
              {person.socials?.length ? (
                <div className="team-socials" aria-label="Social profiles">
                  {person.socials?.map(({ label, href }) => (
                    <a
                      className="team-social-link"
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${person.name} on ${label}`}
                      title={label}
                    >
                      <SocialIcon name={label} />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
            {showAcademicDetails ? (
              <div className="team-member-meta">
                <span>{person.year || 'Year not provided'}</span>
                {person.branch ? <span>{person.branch}</span> : null}
              </div>
            ) : null}
            <p className="team-member-responsibility">
              <span>Responsibility</span>
              {person.role}
            </p>
          </div>
        </>
      )}
    </Reveal>
  );
}

function TeamSection({ id, title, description, people, showAcademicDetails = false, showMemberCount = true }) {
  return (
    <section className="team-section" aria-labelledby={`${id}-heading`}>
      <Reveal className="team-section-heading" interactive={false}>
        <div>
          {showMemberCount ? <p className="eyebrow">{String(people.length).padStart(2, '0')} MEMBERS</p> : null}
          <h2 id={`${id}-heading`}>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>
      </Reveal>
      <div className="team-grid">
        {people.map((person, index) => (
          <TeamCard
            key={`${id}-${person.name}`}
            person={person}
            index={index}
            showAcademicDetails={showAcademicDetails}
            captainCard={id === 'tech-team' && index === 0}
          />
        ))}
      </div>
    </section>
  );
}

export default function TeamPage() {
  return (
    <section className="page-section container team-theme">
      <h1 className="sr-only">Esperanza &amp; Aashayein 2026–27 organizing team</h1>
      <TeamSection
        id="tech-team"
        title="Tech Team"
        description="The student coordinators supporting our technical events."
        people={techTeam}
        showAcademicDetails
        showMemberCount={false}
      />
      <TeamSection
        id="faculty-coordinators"
        title="Faculty Coordinators"
        people={facultyCoordinators}
        showMemberCount={false}
      />
    </section>
  );
}
