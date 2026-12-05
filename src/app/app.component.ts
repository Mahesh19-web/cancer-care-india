import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main class="page">
      <header class="header">
        <a class="brand" href="#home" aria-label="CancerCare India home">CancerCare India</a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#support">Support</a>
        </nav>
      </header>

      <section class="hero" id="home">
        <p class="eyebrow">Awareness · Prevention · Support</p>
        <h1>Knowledge and support for every step.</h1>
        <p class="intro">Find clear, compassionate information about cancer awareness and care in India.</p>
        <a class="button" href="#about">Learn more</a>
      </section>

      <section class="content" id="about">
        <h2>Start with trusted information</h2>
        <p>Understanding cancer and discussing concerns with a qualified healthcare professional can help you make informed decisions.</p>
      </section>

      <section class="support" id="support">
        <h2>You are not alone</h2>
        <p>For personal medical advice, diagnosis, or treatment, please speak with a qualified healthcare professional.</p>
      </section>

      <footer>© {{ year }} CancerCare India · For educational purposes only; not a substitute for professional medical advice.</footer>
    </main>
  `,
  styles: [`
    :host { display: block; min-height: 100vh; }
    .page { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
    .header { min-height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
    .brand { color: #6b21a8; font-size: 1.15rem; font-weight: 750; text-decoration: none; }
    nav { display: flex; gap: 24px; }
    nav a { color: #4b3154; text-decoration: none; }
    nav a:hover, nav a:focus-visible { color: #7e22ce; text-decoration: underline; }
    .hero { margin: 28px 0 32px; padding: clamp(40px, 8vw, 88px); border-radius: 24px; background: linear-gradient(135deg, #faf5ff, #fce7f3); }
    .eyebrow { color: #7e22ce; font-size: .9rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
    h1 { max-width: 680px; margin: 16px 0; color: #3b164c; font-size: clamp(2.4rem, 6vw, 4.5rem); line-height: 1.08; }
    .intro { max-width: 580px; color: #563d60; font-size: 1.15rem; line-height: 1.7; }
    .button { display: inline-block; margin-top: 16px; padding: 12px 20px; border-radius: 999px; background: #7e22ce; color: white; font-weight: 650; text-decoration: none; }
    .button:hover, .button:focus-visible { background: #6b21a8; }
    .content, .support { padding: 28px 0; }
    h2 { color: #4b1d5e; font-size: 1.65rem; }
    .content p, .support p { max-width: 720px; color: #563d60; line-height: 1.7; }
    footer { margin-top: 28px; padding: 24px 0; border-top: 1px solid #eadcf0; color: #6b5b70; font-size: .9rem; line-height: 1.6; }
    @media (max-width: 520px) { .page { padding: 0 16px; } nav { gap: 14px; } .header { min-height: 68px; } }
  `]
})
export class AppComponent {
  readonly year = new Date().getFullYear();
}
