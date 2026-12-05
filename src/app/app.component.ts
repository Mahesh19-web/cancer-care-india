import { Component } from '@angular/core';

type Language = 'en' | 'hi' | 'gu';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <header class="site-header">
      <a class="brand" href="#home" aria-label="Together Against Cancer home">
        <span class="brand-mark" aria-hidden="true">+</span>
        <span>Together <strong>Against Cancer</strong></span>
      </a>
      <nav class="main-nav" aria-label="Main navigation">
        <a href="#about">{{ t('about') }}</a>
        <a href="#library">{{ t('cancerTypes') }}</a>
        <a href="#prevention">{{ t('prevention') }}</a>
        <a href="#screening">{{ t('screening') }}</a>
        <a href="#support">{{ t('patientSupport') }}</a>
        <a href="#contact">{{ t('contact') }}</a>
      </nav>
      <label class="language-picker">
        <span class="visually-hidden">Choose language</span>
        <select [value]="language" (change)="setLanguage($event)" aria-label="Choose language">
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
          <option value="gu">ગુજરાતી</option>
        </select>
      </label>
    </header>

    <main>
      <section class="hero" id="home">
        <div class="hero-content">
          <p class="eyebrow">{{ t('eyebrow') }}</p>
          <h1>{{ t('headline') }}</h1>
          <p class="hero-copy">{{ t('intro') }}</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#library">{{ t('explore') }} <span aria-hidden="true">→</span></a>
            <a class="button button-light" href="#support">{{ t('getSupport') }}</a>
          </div>
          <p class="trust-note"><span aria-hidden="true">✓</span> {{ t('trustNote') }}</p>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="sun-orb"></div><div class="art-card"><span class="art-heart">♥</span><span class="art-caption">Care · Knowledge · Hope</span></div>
          <span class="art-dot dot-one"></span><span class="art-dot dot-two"></span>
        </div>
      </section>

      <section class="quick-links" aria-label="Explore topics">
        @for (item of quickLinks; track item.title) {
          <a class="quick-link" [href]="item.href"><span class="quick-icon" aria-hidden="true">{{ item.icon }}</span><span>{{ item.title }}</span><span class="link-arrow" aria-hidden="true">↗</span></a>
        }
      </section>

      <section class="section about-section" id="about">
        <div class="section-heading"><p class="eyebrow">{{ t('aboutEyebrow') }}</p><h2>{{ t('aboutTitle') }}</h2></div>
        <p class="section-intro">{{ t('aboutCopy') }}</p>
        <div class="value-grid">
          <article class="value-card"><span class="value-icon lavender" aria-hidden="true">✦</span><h3>{{ t('reliableTitle') }}</h3><p>{{ t('reliableCopy') }}</p></article>
          <article class="value-card"><span class="value-icon peach" aria-hidden="true">♡</span><h3>{{ t('compassionTitle') }}</h3><p>{{ t('compassionCopy') }}</p></article>
          <article class="value-card"><span class="value-icon mint" aria-hidden="true">◎</span><h3>{{ t('communityTitle') }}</h3><p>{{ t('communityCopy') }}</p></article>
        </div>
      </section>

      <section class="section library-section" id="library">
        <div class="section-heading"><p class="eyebrow">{{ t('libraryEyebrow') }}</p><h2>{{ t('libraryTitle') }}</h2><p>{{ t('libraryCopy') }}</p></div>
        <label class="search-box"><span aria-hidden="true">⌕</span><span class="visually-hidden">Search cancer information</span><input type="search" [value]="searchQuery" (input)="onSearch($event)" [placeholder]="t('searchPlaceholder')" aria-label="Search cancer information"></label>
        <div class="topic-grid">
          @for (topic of filteredTopics; track topic.title) {
            <a class="topic-card" [href]="topic.href"><span class="topic-icon" aria-hidden="true">{{ topic.icon }}</span><span class="topic-text"><strong>{{ topic.title }}</strong><small>{{ topic.description }}</small></span><span class="link-arrow" aria-hidden="true">↗</span></a>
          } @empty {
            <p class="no-results">{{ t('noResults') }}</p>
          }
        </div>
      </section>

      <section class="feature-band" id="prevention">
        <div class="feature-copy"><p class="eyebrow">{{ t('preventionEyebrow') }}</p><h2>{{ t('preventionTitle') }}</h2><p>{{ t('preventionCopy') }}</p><a class="text-link" href="#screening">{{ t('learnScreening') }} <span aria-hidden="true">→</span></a></div>
        <div class="feature-stat"><span class="stat-icon" aria-hidden="true">✳</span><strong>{{ t('smallSteps') }}</strong><span>{{ t('smallStepsCopy') }}</span></div>
      </section>

      <section class="section screening-section" id="screening">
        <div class="section-heading"><p class="eyebrow">{{ t('screeningEyebrow') }}</p><h2>{{ t('screeningTitle') }}</h2><p>{{ t('screeningCopy') }}</p></div>
        <div class="screening-note"><span class="note-icon" aria-hidden="true">i</span><p>{{ t('screeningNote') }}</p><a href="#contact">{{ t('talkDoctor') }} →</a></div>
      </section>

      <section class="campaign-section" id="campaigns">
        <div><p class="eyebrow">{{ t('campaignEyebrow') }}</p><h2>{{ t('campaignTitle') }}</h2><p>{{ t('campaignCopy') }}</p></div>
        <div class="campaign-actions"><a class="button button-white" href="#volunteer">{{ t('volunteer') }} <span aria-hidden="true">→</span></a><a class="campaign-secondary" href="#stories">{{ t('survivorStories') }} →</a></div>
      </section>

      <section class="section support-section" id="support">
        <div class="support-card"><div><p class="eyebrow">{{ t('supportEyebrow') }}</p><h2>{{ t('supportTitle') }}</h2><p>{{ t('supportCopy') }}</p></div><a class="button button-primary" href="#contact">{{ t('findSupport') }} <span aria-hidden="true">→</span></a></div>
        <div class="support-links" id="volunteer"><a href="#contact"><span aria-hidden="true">♡</span><strong>{{ t('volunteer') }}</strong><small>{{ t('volunteerCopy') }}</small></a><a href="#contact" id="stories"><span aria-hidden="true">✦</span><strong>{{ t('survivorStories') }}</strong><small>{{ t('storiesCopy') }}</small></a><a href="#contact"><span aria-hidden="true">▤</span><strong>{{ t('faqs') }}</strong><small>{{ t('faqsCopy') }}</small></a></div>
      </section>
    </main>

    <footer id="contact">
      <div class="footer-main"><div class="footer-brand"><a class="brand" href="#home"><span class="brand-mark" aria-hidden="true">+</span><span>Together <strong>Against Cancer</strong></span></a><p>{{ t('footerCopy') }}</p></div><div class="footer-column"><strong>{{ t('quickLinks') }}</strong><a href="#about">{{ t('about') }}</a><a href="#library">{{ t('cancerTypes') }}</a><a href="#prevention">{{ t('prevention') }}</a><a href="#screening">{{ t('screening') }}</a></div><div class="footer-column"><strong>{{ t('getInvolved') }}</strong><a href="#volunteer">{{ t('volunteer') }}</a><a href="#support">{{ t('patientSupport') }}</a><a href="#campaigns">{{ t('campaigns') }}</a><a href="mailto:hello@togetheragainstcancer.org">{{ t('contact') }}</a></div><div class="footer-contact"><strong>{{ t('contactUs') }}</strong><p>{{ t('contactCopy') }}</p><a href="mailto:hello@togetheragainstcancer.org">hello&#64;togetheragainstcancer.org</a></div></div>
      <div class="disclaimer"><strong>{{ t('disclaimerTitle') }}</strong> {{ t('disclaimer') }}</div>
      <div class="footer-bottom"><span>© {{ year }} Together Against Cancer. {{ t('rights') }}</span><a href="#home">{{ t('backTop') }} ↑</a></div>
    </footer>
  `,
  styles: [`
    :host { display: block; }
    .site-header { max-width: 1240px; min-height: 82px; margin: auto; padding: 14px 28px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
    .brand { display: inline-flex; align-items: center; gap: 10px; color: #173c36; font-size: 1rem; text-decoration: none; white-space: nowrap; }
    .brand strong { display: block; font-size: .77rem; letter-spacing: .12em; text-transform: uppercase; }
    .brand-mark { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 12px; background: #d7eee4; color: #24765e; font-size: 1.7rem; font-weight: 400; }
    .main-nav { display: flex; justify-content: center; gap: clamp(12px, 2vw, 26px); }
    .main-nav a, .footer-column a { color: #53655e; font-size: .86rem; text-decoration: none; }
    .main-nav a:hover, .footer-column a:hover { color: #168263; }
    .language-picker select { padding: 9px 28px 9px 12px; border: 1px solid #dfe9e3; border-radius: 9px; background: white; color: #304b42; }
    .hero { max-width: 1240px; min-height: 490px; margin: 0 auto; padding: 64px clamp(28px, 7vw, 92px); display: grid; grid-template-columns: 1.15fr .85fr; align-items: center; overflow: hidden; border-radius: 28px; background: #f0f7f2; }
    .hero-content { max-width: 620px; position: relative; z-index: 1; }
    .eyebrow { margin: 0 0 15px; color: #39876d; font-size: .75rem; font-weight: 750; letter-spacing: .16em; text-transform: uppercase; }
    h1, h2, h3, p { margin-top: 0; }
    h1 { margin-bottom: 20px; color: #183c34; font-size: clamp(2.6rem, 5vw, 4.65rem); line-height: 1.04; letter-spacing: -.045em; }
    .hero-copy { max-width: 520px; color: #587067; font-size: 1.1rem; line-height: 1.75; }
    .hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 27px; }
    .button { min-height: 48px; padding: 13px 20px; display: inline-flex; align-items: center; justify-content: center; gap: 16px; border-radius: 9px; font-size: .9rem; font-weight: 700; text-decoration: none; transition: transform .2s, background .2s; }
    .button:hover { transform: translateY(-2px); }
    .button-primary { background: #24765e; color: white; }.button-primary:hover { background: #195b48; }
    .button-light { border: 1px solid #d3e2d9; background: white; color: #285d4c; }
    .trust-note { margin: 23px 0 0; color: #71847b; font-size: .78rem; }.trust-note span { color: #2f9772; font-weight: 800; }
    .hero-art { min-height: 310px; position: relative; display: grid; place-items: center; }
    .sun-orb { width: min(27vw, 310px); aspect-ratio: 1; border-radius: 50%; background: #d5ecdf; }
    .art-card { position: absolute; width: 245px; height: 210px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; border: 8px solid white; border-radius: 28px; background: linear-gradient(145deg,#f9dfd1,#fff5e9); box-shadow: 0 25px 55px #1f5a421a; transform: rotate(4deg); }
    .art-heart { color: #e07963; font-size: 5.3rem; line-height: 1; }.art-caption { color: #6a655b; font-size: .73rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
    .art-dot { position: absolute; width: 18px; height: 18px; border-radius: 50%; background: #edac83; }.dot-one { top: 38px; right: 45px; }.dot-two { bottom: 40px; left: 28px; width: 12px; height: 12px; background: #78b79b; }
    .quick-links { max-width: 1120px; margin: -1px auto 0; padding: 26px 28px; display: grid; grid-template-columns: repeat(4,1fr); gap: 14px; }
    .quick-link { min-height: 70px; padding: 14px; display: flex; align-items: center; gap: 12px; border: 1px solid #e8eee9; border-radius: 12px; color: #385b4e; font-size: .86rem; font-weight: 700; text-decoration: none; }.quick-link:hover,.topic-card:hover { border-color: #9dcbb5; background: #f8fcf9; }
    .quick-icon { width: 38px; height: 38px; display: grid; place-items: center; border-radius: 11px; background: #eaf5ee; color: #388267; font-size: 1.15rem; }.link-arrow { margin-left: auto; color: #81a797; }
    .section { max-width: 1120px; margin: auto; padding: 86px 28px; }.section-heading { max-width: 660px; }.section-heading h2,.feature-copy h2,.campaign-section h2,.support-card h2 { margin-bottom: 13px; color: #183c34; font-size: clamp(1.9rem, 3vw, 2.7rem); line-height: 1.16; letter-spacing: -.035em; }.section-heading > p:not(.eyebrow),.feature-copy > p:not(.eyebrow),.campaign-section > div > p:not(.eyebrow),.support-card p:not(.eyebrow) { color: #687b72; line-height: 1.75; }
    .about-section { padding-top: 68px; }.section-intro { max-width: 670px; color: #687b72; line-height: 1.7; }
    .value-grid { margin-top: 34px; display: grid; grid-template-columns: repeat(3,1fr); gap: 18px; }.value-card { padding: 24px; border: 1px solid #e9efea; border-radius: 14px; }.value-icon { width: 43px; height: 43px; display: grid; place-items: center; margin-bottom: 22px; border-radius: 12px; font-size: 1.35rem; }.lavender { background: #f0eafa; color: #8269af; }.peach { background: #fff0e8; color: #d27b5f; }.mint { background: #e7f4ec; color: #438d6f; }.value-card h3 { margin-bottom: 8px; color: #25473b; font-size: 1.05rem; }.value-card p { margin-bottom: 0; color: #718078; font-size: .9rem; line-height: 1.65; }
    .library-section { padding-top: 60px; }.search-box { max-width: 430px; height: 48px; margin: 28px 0 20px; padding: 0 14px; display: flex; align-items: center; gap: 10px; border: 1px solid #dce8df; border-radius: 10px; color: #608070; }.search-box input { width: 100%; border: 0; outline: 0; color: #294a3d; background: transparent; }.search-box input::placeholder { color: #96a79e; }.topic-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 13px; }.topic-card { min-height: 92px; padding: 16px; display: flex; align-items: center; gap: 13px; border: 1px solid #e8eee9; border-radius: 12px; color: inherit; text-decoration: none; }.topic-icon { width: 42px; height: 42px; flex: 0 0 42px; display: grid; place-items: center; border-radius: 12px; background: #f2f7f2; color: #4a8c70; font-size: 1.15rem; }.topic-text { display: grid; gap: 5px; }.topic-text strong { color: #335548; font-size: .9rem; }.topic-text small { color: #84938b; font-size: .77rem; line-height: 1.35; }.no-results { color: #718078; }
    .feature-band { max-width: 1064px; margin: 10px auto; padding: 50px 58px; display: flex; align-items: center; justify-content: space-between; gap: 40px; border-radius: 20px; background: #eaf4ed; }.feature-copy { max-width: 600px; }.feature-copy h2 { max-width: 540px; }.feature-copy > p:not(.eyebrow) { max-width: 590px; }.text-link { display: inline-block; margin-top: 8px; color: #24765e; font-size: .9rem; font-weight: 750; text-decoration: none; }.feature-stat { min-width: 200px; padding: 22px; display: grid; gap: 8px; border-radius: 15px; background: #fff; color: #6d8076; font-size: .83rem; line-height: 1.5; }.feature-stat strong { color: #315746; font-size: 1.04rem; }.stat-icon { color: #5da886; font-size: 1.5rem; }
    .screening-section { padding-top: 75px; padding-bottom: 72px; }.screening-note { margin-top: 24px; padding: 18px 22px; display: flex; align-items: center; gap: 16px; border: 1px solid #e5ece6; border-radius: 12px; }.screening-note p { flex: 1; margin: 0; color: #687b72; font-size: .88rem; line-height: 1.6; }.screening-note a { color: #24765e; font-size: .84rem; font-weight: 700; text-decoration: none; white-space: nowrap; }.note-icon { width: 30px; height: 30px; flex: 0 0 30px; display: grid; place-items: center; border-radius: 50%; background: #eaf4ed; color: #408368; font-family: Georgia,serif; font-weight: 700; }
    .campaign-section { max-width: 1120px; margin: auto; padding: 42px 48px; display: flex; align-items: center; justify-content: space-between; gap: 30px; border-radius: 18px; background: #2b705b; }.campaign-section h2,.campaign-section > div > p:not(.eyebrow) { color: white; }.campaign-section .eyebrow { color: #b8e3cc; }.campaign-section > div > p:not(.eyebrow) { max-width: 620px; margin-bottom: 0; opacity: .83; }.campaign-actions { display: grid; justify-items: start; gap: 14px; flex: 0 0 auto; }.button-white { background: white; color: #28664f; }.campaign-secondary { color: #e2f2e7; font-size: .85rem; text-decoration: none; }
    .support-section { padding-top: 80px; padding-bottom: 85px; }.support-card { padding: 34px; display: flex; align-items: center; justify-content: space-between; gap: 25px; border-radius: 16px; background: #f8f3ec; }.support-card > div { max-width: 640px; }.support-card h2 { font-size: 2rem; }.support-card p:not(.eyebrow) { margin-bottom: 0; }.support-links { padding-top: 24px; display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }.support-links a { padding: 18px; display: grid; gap: 8px; border: 1px solid #e9efea; border-radius: 12px; color: #54856f; text-decoration: none; }.support-links a > span { font-size: 1.2rem; }.support-links strong { color: #335548; font-size: .92rem; }.support-links small { color: #809087; font-size: .8rem; line-height: 1.5; }
    footer { padding: 48px max(28px,calc((100vw - 1120px)/2)) 18px; background: #f5f8f5; }.footer-main { display: grid; grid-template-columns: 1.5fr .8fr .9fr 1.2fr; gap: 34px; padding-bottom: 35px; }.footer-brand p,.footer-contact p { max-width: 270px; margin: 17px 0 0; color: #798980; font-size: .84rem; line-height: 1.65; }.footer-column { display: grid; align-content: start; gap: 12px; }.footer-column strong,.footer-contact strong { margin-bottom: 4px; color: #365447; font-size: .88rem; }.footer-contact a { display: inline-block; margin-top: 8px; color: #36775e; font-size: .82rem; text-decoration: none; }.disclaimer { padding: 16px 0; border-top: 1px solid #e2eae3; color: #78877e; font-size: .76rem; line-height: 1.65; }.disclaimer strong { color: #566a5e; }.footer-bottom { padding-top: 15px; display: flex; justify-content: space-between; gap: 18px; border-top: 1px solid #e2eae3; color: #87948c; font-size: .75rem; }.footer-bottom a { color: #4b8068; text-decoration: none; }
    .visually-hidden { width: 1px; height: 1px; position: absolute; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; }
    @media (max-width: 900px) { .main-nav { order: 3; width: 100%; flex-wrap: wrap; justify-content: flex-start; }.site-header { flex-wrap: wrap; }.hero { min-height: 420px; }.hero-art { transform: scale(.85); }.quick-links { grid-template-columns: repeat(2,1fr); }.topic-grid { grid-template-columns: repeat(2,1fr); }.footer-main { grid-template-columns: repeat(2,1fr); } }
    @media (max-width: 600px) { .site-header { padding: 14px 18px; gap: 14px; }.main-nav { gap: 12px 18px; }.main-nav a { font-size: .78rem; }.hero { margin: 0 12px; padding: 45px 24px 25px; grid-template-columns: 1fr; }.hero-art { min-height: 230px; transform: scale(.75); margin-top: -15px; }.sun-orb { width: 245px; }.quick-links { padding: 20px 16px; gap: 9px; }.quick-link { padding: 10px; font-size: .77rem; }.quick-icon { width: 32px; height: 32px; }.section { padding: 62px 20px; }.value-grid,.topic-grid { grid-template-columns: 1fr; }.feature-band,.campaign-section { margin: 0 16px; padding: 30px 24px; flex-direction: column; align-items: flex-start; }.feature-stat { width: 100%; }.screening-note { align-items: flex-start; flex-wrap: wrap; }.screening-note p { flex-basis: calc(100% - 50px); }.screening-note a { margin-left: 46px; }.support-card { padding: 25px 20px; align-items: flex-start; flex-direction: column; }.support-links { grid-template-columns: 1fr; }.footer-main { grid-template-columns: 1fr 1fr; gap: 28px 18px; }footer { padding: 40px 20px 18px; } }
  `]
})
export class AppComponent {
  readonly year = new Date().getFullYear();
  language: Language = 'en';
  searchQuery = '';

  private readonly translations: Record<Language, Record<string, string>> = {
    en: {
      about: 'About Us', cancerTypes: 'Cancer Types', prevention: 'Prevention', screening: 'Screening', patientSupport: 'Patient Support', contact: 'Contact Us',
      eyebrow: 'Awareness · Support · Hope', headline: 'Knowledge brings us closer to a healthier tomorrow.', intro: 'A compassionate cancer awareness portal with clear information, practical resources, and support for every step.', explore: 'Explore the library', getSupport: 'Find patient support', trustNote: 'Understand your options. Talk with a qualified healthcare professional.',
      aboutEyebrow: 'Our purpose', aboutTitle: 'Information with empathy. Support without judgement.', aboutCopy: 'Together Against Cancer helps people and families find approachable education and pathways to support. We encourage informed conversations with qualified healthcare professionals.', reliableTitle: 'Reliable information', reliableCopy: 'Explore clear, educational resources to help you prepare questions and understand common terms.', compassionTitle: 'Care that sees you', compassionCopy: 'Cancer affects people in different ways. Find support resources for patients, caregivers, and families.', communityTitle: 'Stronger together', communityCopy: 'Connect with awareness initiatives, community campaigns, and opportunities to make a difference.',
      libraryEyebrow: 'Explore the library', libraryTitle: 'Find information that matters to you', libraryCopy: 'Search our growing library of cancer awareness topics and support resources.', searchPlaceholder: 'Search cancer information…', noResults: 'No matching topics found. Try a different search.',
      preventionEyebrow: 'Prevention & wellbeing', preventionTitle: 'Small steps can support lifelong wellbeing', preventionCopy: 'Learn about general steps that support health, understand possible risk factors, and bring your questions to a qualified healthcare professional. No single action can prevent every cancer.', learnScreening: 'Explore screening awareness', smallSteps: 'Everyday wellbeing', smallStepsCopy: 'Build healthy habits and seek reliable, personal guidance.',
      screeningEyebrow: 'Early detection awareness', screeningTitle: 'Screening conversations start with you', screeningCopy: 'Screening recommendations can depend on age, personal and family history, and local guidance. A clinician can help you understand what may be appropriate for you.', screeningNote: 'Screening is not the same as diagnosis and is not suitable for everyone. Discuss benefits, limitations, and timing with your healthcare professional.', talkDoctor: 'Prepare for a conversation',
      campaignEyebrow: 'Make a difference', campaignTitle: 'Awareness grows when we act together.', campaignCopy: 'Help share trustworthy information and create more supportive communities. Explore local awareness events and opportunities to contribute.', volunteer: 'Become a volunteer', survivorStories: 'Survivor stories',
      supportEyebrow: 'You are not alone', supportTitle: 'Support for patients and the people beside them', supportCopy: 'Explore ways to find emotional, practical, and community support. For personal guidance, please reach out to a qualified professional or local support service.', findSupport: 'Explore support resources', volunteerCopy: 'Help bring awareness and compassion into your community.', storiesCopy: 'Read and share experiences that inspire connection.', faqs: 'Frequently asked questions', faqsCopy: 'Find straightforward answers to common awareness questions.', footerCopy: 'Building awareness, sharing trusted education, and strengthening support across communities.', quickLinks: 'Explore', getInvolved: 'Get involved', campaigns: 'Campaigns', contactUs: 'Contact us', contactCopy: 'Questions, partnership, or campaign enquiries? Reach our team by email.', disclaimerTitle: 'Disclaimer:', disclaimer: 'This website provides educational information only. It is not a substitute for professional medical advice, diagnosis or treatment. Always consult a qualified healthcare professional.', rights: 'All rights reserved.', backTop: 'Back to top'
    },
    hi: {
      about: 'हमारे बारे में', cancerTypes: 'कैंसर के प्रकार', prevention: 'रोकथाम', screening: 'जाँच', patientSupport: 'रोगी सहायता', contact: 'संपर्क करें',
      eyebrow: 'जागरूकता · सहयोग · आशा', headline: 'ज्ञान हमें स्वस्थ कल के और करीब लाता है।', intro: 'हर कदम पर स्पष्ट जानकारी, उपयोगी संसाधन और सहयोग देने वाला संवेदनशील कैंसर जागरूकता पोर्टल।', explore: 'जानकारी देखें', getSupport: 'रोगी सहायता पाएँ', trustNote: 'अपने विकल्प समझें। योग्य स्वास्थ्य पेशेवर से बात करें।',
      aboutEyebrow: 'हमारा उद्देश्य', aboutTitle: 'संवेदनशील जानकारी। बिना किसी निर्णय के सहयोग।', aboutCopy: 'Together Against Cancer लोगों और परिवारों को सरल शैक्षिक जानकारी और सहायता के रास्ते खोजने में मदद करता है। हम योग्य स्वास्थ्य पेशेवरों के साथ जानकारीपूर्ण बातचीत को प्रोत्साहित करते हैं।', reliableTitle: 'विश्वसनीय जानकारी', reliableCopy: 'सवाल तैयार करने और सामान्य शब्दों को समझने के लिए स्पष्ट शैक्षिक संसाधन देखें।', compassionTitle: 'आपकी परवाह', compassionCopy: 'कैंसर हर व्यक्ति को अलग तरह से प्रभावित करता है। रोगियों, देखभालकर्ताओं और परिवारों के लिए सहायता खोजें।', communityTitle: 'साथ मिलकर मजबूत', communityCopy: 'जागरूकता पहलों, सामुदायिक अभियानों और योगदान के अवसरों से जुड़ें।',
      libraryEyebrow: 'जानकारी खोजें', libraryTitle: 'अपने लिए उपयोगी जानकारी पाएँ', libraryCopy: 'कैंसर जागरूकता और सहायता संसाधनों की हमारी लाइब्रेरी में खोजें।', searchPlaceholder: 'कैंसर की जानकारी खोजें…', noResults: 'कोई विषय नहीं मिला। कोई दूसरा शब्द खोजें।',
      preventionEyebrow: 'रोकथाम और स्वास्थ्य', preventionTitle: 'छोटे कदम बेहतर स्वास्थ्य में सहायक', preventionCopy: 'स्वास्थ्य का ध्यान रखने वाले सामान्य कदमों, संभावित जोखिम कारकों और डॉक्टर से पूछे जाने वाले सवालों के बारे में जानें। कोई एक कदम हर कैंसर को नहीं रोक सकता।', learnScreening: 'जाँच की जानकारी देखें', smallSteps: 'रोज़मर्रा का स्वास्थ्य', smallStepsCopy: 'स्वस्थ आदतें अपनाएँ और विश्वसनीय व्यक्तिगत सलाह लें।',
      screeningEyebrow: 'जल्दी पहचान की जानकारी', screeningTitle: 'जाँच पर बातचीत आपकी पहल से शुरू होती है', screeningCopy: 'जाँच की सलाह उम्र, व्यक्तिगत और पारिवारिक इतिहास तथा स्थानीय दिशा-निर्देशों पर निर्भर हो सकती है।', screeningNote: 'जाँच निदान के समान नहीं है और सभी के लिए उपयुक्त नहीं होती। लाभ, सीमाओं और समय के बारे में स्वास्थ्य पेशेवर से बात करें।', talkDoctor: 'बातचीत की तैयारी करें',
      campaignEyebrow: 'बदलाव लाएँ', campaignTitle: 'साथ मिलकर जागरूकता बढ़ाएँ।', campaignCopy: 'विश्वसनीय जानकारी साझा करने और सहयोगी समुदाय बनाने में मदद करें। जागरूकता कार्यक्रमों और योगदान के अवसरों को देखें।', volunteer: 'स्वयंसेवक बनें', survivorStories: 'सर्वाइवर की कहानियाँ',
      supportEyebrow: 'आप अकेले नहीं हैं', supportTitle: 'रोगियों और उनके साथ खड़े लोगों के लिए सहायता', supportCopy: 'भावनात्मक, व्यावहारिक और सामुदायिक सहायता के विकल्प देखें। व्यक्तिगत सलाह के लिए योग्य पेशेवर या स्थानीय सहायता सेवा से संपर्क करें।', findSupport: 'सहायता संसाधन देखें', volunteerCopy: 'अपने समुदाय में जागरूकता और संवेदना फैलाएँ।', storiesCopy: 'जुड़ाव की प्रेरणा देने वाले अनुभव पढ़ें और साझा करें।', faqs: 'अक्सर पूछे जाने वाले सवाल', faqsCopy: 'जागरूकता से जुड़े आम सवालों के सरल जवाब पाएँ।', footerCopy: 'समुदायों में जागरूकता, विश्वसनीय शिक्षा और बेहतर सहयोग को बढ़ावा देना।', quickLinks: 'जानकारी', getInvolved: 'भाग लें', campaigns: 'अभियान', contactUs: 'संपर्क', contactCopy: 'सवाल, साझेदारी या अभियान के लिए हमें ईमेल करें।', disclaimerTitle: 'अस्वीकरण:', disclaimer: 'यह वेबसाइट केवल शैक्षिक जानकारी देती है। यह चिकित्सकीय सलाह, निदान या उपचार का विकल्प नहीं है। हमेशा योग्य स्वास्थ्य पेशेवर से सलाह लें।', rights: 'सर्वाधिकार सुरक्षित।', backTop: 'ऊपर जाएँ'
    },
    gu: {
      about: 'અમારા વિશે', cancerTypes: 'કેન્સરના પ્રકારો', prevention: 'બચાવ', screening: 'તપાસ', patientSupport: 'દર્દી સહાય', contact: 'સંપર્ક કરો',
      eyebrow: 'જાગૃતિ · સહાય · આશા', headline: 'જ્ઞાન આપણને સ્વસ્થ આવતીકાલની નજીક લાવે છે.', intro: 'દરેક પગલે સ્પષ્ટ માહિતી, ઉપયોગી સંસાધનો અને સહાય આપતું સંવેદનશીલ કેન્સર જાગૃતિ પોર્ટલ.', explore: 'માહિતી શોધો', getSupport: 'દર્દી સહાય મેળવો', trustNote: 'તમારા વિકલ્પો સમજો. યોગ્ય આરોગ્ય નિષ્ણાત સાથે વાત કરો.',
      aboutEyebrow: 'અમારો હેતુ', aboutTitle: 'સંવેદનશીલ માહિતી. નિષ્પક્ષ સહાય.', aboutCopy: 'Together Against Cancer લોકોને અને પરિવારોને સરળ શૈક્ષણિક માહિતી અને સહાયના માર્ગો શોધવામાં મદદ કરે છે. અમે યોગ્ય આરોગ્ય નિષ્ણાત સાથે માહિતીસભર વાતચીતને પ્રોત્સાહિત કરીએ છીએ.', reliableTitle: 'વિશ્વસનીય માહિતી', reliableCopy: 'પ્રશ્નો તૈયાર કરવા અને સામાન્ય શબ્દો સમજવા માટે સ્પષ્ટ શૈક્ષણિક સંસાધનો જુઓ.', compassionTitle: 'તમારી કાળજી', compassionCopy: 'કેન્સર દરેકને અલગ રીતે અસર કરે છે. દર્દીઓ, સંભાળ રાખનારાઓ અને પરિવારો માટે સહાય શોધો.', communityTitle: 'સાથે મળીને મજબૂત', communityCopy: 'જાગૃતિ પહેલ, સમુદાય અભિયાન અને યોગદાનની તકો સાથે જોડાઓ.',
      libraryEyebrow: 'માહિતી શોધો', libraryTitle: 'તમારા માટે ઉપયોગી માહિતી મેળવો', libraryCopy: 'કેન્સર જાગૃતિના વિષયો અને સહાય સંસાધનોની લાઇબ્રેરીમાં શોધો.', searchPlaceholder: 'કેન્સરની માહિતી શોધો…', noResults: 'કોઈ વિષય મળ્યો નથી. બીજો શબ્દ શોધો.',
      preventionEyebrow: 'બચાવ અને સુખાકારી', preventionTitle: 'નાના પગલાં લાંબા ગાળાની સુખાકારીમાં મદદ કરે', preventionCopy: 'સ્વાસ્થ્યને ટેકો આપતા સામાન્ય પગલાં, સંભવિત જોખમો અને નિષ્ણાતને પૂછવાના પ્રશ્નો વિશે જાણો. કોઈ એક પગલું દરેક કેન્સરને અટકાવી શકતું નથી.', learnScreening: 'તપાસ વિશે જાણો', smallSteps: 'રોજિંદી સુખાકારી', smallStepsCopy: 'સ્વસ્થ આદતો કેળવો અને વિશ્વસનીય વ્યક્તિગત સલાહ મેળવો.',
      screeningEyebrow: 'વહેલી ઓળખ અંગે જાગૃતિ', screeningTitle: 'તપાસ અંગેની વાતચીત તમારી સાથે શરૂ થાય છે', screeningCopy: 'તપાસની ભલામણ ઉંમર, વ્યક્તિગત અને કૌટુંબિક ઇતિહાસ તથા સ્થાનિક માર્ગદર્શન પર આધારિત હોઈ શકે છે.', screeningNote: 'તપાસ એ નિદાન નથી અને દરેક માટે યોગ્ય નથી. લાભ, મર્યાદા અને સમય અંગે આરોગ્ય નિષ્ણાત સાથે ચર્ચા કરો.', talkDoctor: 'વાતચીતની તૈયારી કરો',
      campaignEyebrow: 'બદલાવ લાવો', campaignTitle: 'સાથે મળીને જાગૃતિ વધારીએ.', campaignCopy: 'વિશ્વસનીય માહિતી વહેંચવામાં અને સહાયક સમુદાયો બનાવવામાં મદદ કરો. સ્થાનિક કાર્યક્રમો અને યોગદાનની તકો જુઓ.', volunteer: 'સ્વયંસેવક બનો', survivorStories: 'સર્વાઇવરની વાર્તાઓ',
      supportEyebrow: 'તમે એકલા નથી', supportTitle: 'દર્દીઓ અને તેમની સાથે રહેનારાઓ માટે સહાય', supportCopy: 'ભાવનાત્મક, વ્યવહારુ અને સમુદાયની સહાયના માર્ગો શોધો. વ્યક્તિગત માર્ગદર્શન માટે યોગ્ય નિષ્ણાત અથવા સ્થાનિક સહાય સેવાનો સંપર્ક કરો.', findSupport: 'સહાય સંસાધનો જુઓ', volunteerCopy: 'તમારા સમુદાયમાં જાગૃતિ અને કરુણા ફેલાવો.', storiesCopy: 'જોડાણની પ્રેરણા આપતા અનુભવો વાંચો અને વહેંચો.', faqs: 'વારંવાર પૂછાતા પ્રશ્નો', faqsCopy: 'જાગૃતિના સામાન્ય પ્રશ્નોના સરળ જવાબો મેળવો.', footerCopy: 'સમુદાયોમાં જાગૃતિ, વિશ્વસનીય શિક્ષણ અને સહાયને મજબૂત બનાવવું.', quickLinks: 'વિષયો', getInvolved: 'જોડાઓ', campaigns: 'અભિયાનો', contactUs: 'સંપર્ક', contactCopy: 'પ્રશ્નો, ભાગીદારી અથવા અભિયાન માટે અમને ઇમેઇલ કરો.', disclaimerTitle: 'અસ્વીકરણ:', disclaimer: 'આ વેબસાઇટ ફક્ત શૈક્ષણિક માહિતી આપે છે. તે તબીબી સલાહ, નિદાન અથવા સારવારનો વિકલ્પ નથી. હંમેશા યોગ્ય આરોગ્ય નિષ્ણાતની સલાહ લો.', rights: 'બધા અધિકારો સુરક્ષિત.', backTop: 'ઉપર જાઓ'
    }
  };

  readonly quickLinks = [
    { title: 'Cancer Types', href: '#library', icon: '◉' },
    { title: 'Symptoms & Diagnosis', href: '#library', icon: '⌕' },
    { title: 'Prevention & Screening', href: '#prevention', icon: '✳' },
    { title: 'Nutrition & Mental Health', href: '#support', icon: '♡' }
  ];

  readonly topics = [
    { title: 'Cancer types', description: 'Understand common cancer terms', icon: '◉', href: '#contact', terms: 'types cancer' },
    { title: 'Symptoms & signs', description: 'Learn when to seek medical advice', icon: '⌕', href: '#contact', terms: 'symptoms signs' },
    { title: 'Prevention', description: 'Explore general health and risk factors', icon: '✳', href: '#prevention', terms: 'prevention risk health' },
    { title: 'Screening', description: 'Prepare questions about screening', icon: '▦', href: '#screening', terms: 'screening early detection' },
    { title: 'Diagnosis & treatment', description: 'Find information for care conversations', icon: '＋', href: '#contact', terms: 'diagnosis treatment care' },
    { title: 'Nutrition & wellbeing', description: 'Supportive information for everyday wellbeing', icon: '♡', href: '#support', terms: 'nutrition wellbeing mental health' },
    { title: 'Myths & facts', description: 'Explore common questions and misconceptions', icon: '✦', href: '#contact', terms: 'myths facts questions' },
    { title: 'Patient & caregiver support', description: 'Find emotional and practical support', icon: '⌂', href: '#support', terms: 'patient caregiver support' },
    { title: 'FAQs & survivor stories', description: 'Learn from community experiences', icon: '☰', href: '#stories', terms: 'faqs survivor stories' }
  ];

  get filteredTopics() {
    const query = this.searchQuery.trim().toLowerCase();
    return query ? this.topics.filter(topic => `${topic.title} ${topic.description} ${topic.terms}`.toLowerCase().includes(query)) : this.topics;
  }

  t(key: string): string {
    return this.translations[this.language][key] ?? this.translations.en[key] ?? key;
  }

  setLanguage(event: Event): void {
    this.language = (event.target as HTMLSelectElement).value as Language;
    document.documentElement.lang = this.language;
  }

  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value;
  }
}
