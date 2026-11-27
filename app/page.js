import SampleForm from "../components/SampleForm";
import { stats, about, pillars, books, faqs } from "./content";

export default function Home() {
  return (
    <>
      <header><div className="w">
        <a className="logo" href="#top">Sunlight <span>Ink</span> Publisher</a>
        <nav><a href="#about">About</a><a href="#ecosystem">Ecosystem</a><a href="#books">Books</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></nav>
        <a className="btn" href="#contact">Request Samples</a>
      </div></header>

      <main id="top">
        <div className="hero"><div className="w">
          <span className="tag">Trusted by schools</span>
          <h1>More Than Textbooks. A Complete Learning Ecosystem for Your School.</h1>
          <p>Sunlight Ink Publisher brings quality curriculum books, assessment tools, teacher training and digital learning together under one dependable partner.</p>
          <a className="btn" href="#ecosystem">Explore Our Solutions</a> <a className="btn o" href="#contact">Get in Touch</a>
          <div className="stats">{stats.map(([n, l]) => <div className="stat" key={l}><b>{n}</b><small>{l}</small></div>)}</div>
        </div></div>

        <section className="alt" id="about"><div className="w">
          <h2>Our Culture</h2>
          <p className="sub">We believe the learning journey never ends. Add your mission and team story here.</p>
          <div className="grid">{about.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div></section>

        <section id="ecosystem"><div className="w">
          <h2>One Partner. Five Pillars.</h2>
          <p className="sub">Choose the pillars that fit your school, and everything works together.</p>
          <div className="grid">{pillars.map(([n, t, d]) => <div className="card" key={n}><div className="num">{n}</div><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div></section>

        <section className="alt" id="books"><div className="w">
          <h2>Books for Every Level</h2>
          <p className="sub">Add your real series names and cover images.</p>
          <div className="grid">{books.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div></section>

        <section id="faq"><div className="w narrow">
          <h2>Common Questions</h2>
          {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div></section>

        <section className="alt" id="contact"><div className="w two">
          <div><h2>Request a Free Sample</h2><p className="sub">Fill the form and our team will reach out shortly.</p><SampleForm /></div>
          <div><h2>Get in Touch</h2>
            <ul className="ck"><li>Address: Your address, City, Pakistan</li><li>Phone: +92 XXX XXXXXXX</li><li>Email: info@sunlightinkpublisher.com</li></ul></div>
        </div></section>
      </main>

      <footer><div className="w">
        <b>Sunlight Ink Publisher</b>
        <p>Quality books and learning solutions for schools.</p>
        <div className="copy">© 2026 Sunlight Ink Publisher. All rights reserved.</div>
      </div></footer>
    </>
  );
}
