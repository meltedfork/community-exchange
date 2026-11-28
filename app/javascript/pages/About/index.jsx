import { Head, Link } from '@inertiajs/react'
import SiteLayout from '~/layouts/SiteLayout'
import DecorShapes from '~/components/DecorShapes'
import './styles.css'

const SHAPES = [
  { type: 'circle', color: 'pink', size: 110, top: '2rem', left: '-8%', hideOnPhone: true },
  { type: 'plus', color: 'green', size: 32, top: '40%', right: '-4%', rotate: 15, hideOnPhone: true },
  { type: 'triangle', color: 'yellow', size: 70, bottom: '6rem', left: '-5%', rotate: -12, hideOnPhone: true },
  { type: 'circle', color: 'blue', size: 20, top: '22%', right: '-2%', hideOnPhone: true },
  { type: 'square', color: 'orange', size: 44, bottom: '12%', right: '-6%', rotate: 20, hideOnPhone: true },
]

export default function About() {
  return (
    <>
      <Head title="About Us | The Community Exchange" />

      <section className="about" aria-labelledby="about-title">
        <DecorShapes shapes={SHAPES} />
        <p className="about-sticker">Our story</p>
        <h1 id="about-title" className="about-title">How It All Began</h1>

        <div className="about-card">
          <p>
            For as long as I can remember, I've loved exploring different arts and craft - jewelry making, painting,
            crochet, scrapbook - you name it, I've probably tried it. But like so many creative souls, my enthusiasm for
            each new medium would burn bright... and then fade just as quickly. What I didn't realize was that my art room
            was quietly turning into a time capsule of past creative phases, overflowing with supplies I wasn't using but
            couldn't bear to throw away.
          </p>

          <p>
            One day, faced with the daunting task of decluttering, I realized just how much untouched (or barely used) art
            material I had. And I wasn't alone. After chatting with my mom and a friend, I found out they had their own
            growing collections of abandoned supplies. It hit me. I needed to figure out a way they could find new life in
            someone else's hands!
          </p>

          <p>
            With that simple idea, I gathered up our supplies, reserved a space at the Oak Park Public Library, and started
            spreading the word with local businesses and a Facebook event. I had no idea what to expect, but on the day of
            our first Free Art Supplies Exchange, <strong className="about-highlight">35 people showed up</strong>, each
            bringing their own supplies to share, each leaving with fresh inspiration.
          </p>

          <p>
            What started as a small, one-time event has now grown into a thriving community of{' '}
            <strong className="about-highlight">over 150 creatives</strong>. The Community Exchange isn't just about
            swapping supplies; it's about fostering creativity, sustainability, and connection. What once felt like a
            personal struggle of too many supplies, too little use, turned into an opportunity to bring people together,
            reduce waste, and keep the creative spirit alive.
          </p>
        </div>

        <blockquote className="about-quote">
          <p>
            And it all started with a simple question: <em>What am I going to do with all this stuff?</em>
          </p>
        </blockquote>

        <div className="about-actions">
          <Link href="/home#next-event" className="nb-button primary">See upcoming events</Link>
          <Link href="/home#donations" className="about-button-secondary">How to donate</Link>
        </div>
      </section>
    </>
  )
}

About.layout = (page) => <SiteLayout>{page}</SiteLayout>
