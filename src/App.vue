<script setup>
import { computed, ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import ProjectPlanner from './components/ProjectPlanner.vue'
const route = useRoute()
const page = computed(() => route.path.split('/')[1] || 'home')
const menuOpen = ref(false)
const mobileMenu = () => menuOpen.value = !menuOpen.value
const closeMenu = () => menuOpen.value = false
const phoneHarish = '8929256351'
const phoneParvej = '8882325936'
const waLink = (number, message = 'Hello AVERLOQ DIGITAL, I would like to discuss a project.') => `https://wa.me/91${number}?text=${encodeURIComponent(message)}`
const services = [
  { n:'01', title:'Website design & development', desc:'Fast, responsive websites that turn first impressions into meaningful enquiries.', tags:['Business websites','Landing pages','E-commerce'] },
  { n:'02', title:'Branding & creative design', desc:'A clear visual identity that makes your business recognisable and consistent.', tags:['Logo & identity','Social creatives','Print design'] },
  { n:'03', title:'Digital marketing', desc:'Practical campaigns and content that help the right people discover your business.', tags:['Social media','Campaign planning','Content'] },
  { n:'04', title:'Search & local visibility', desc:'Make it easier for nearby customers to find and contact your business online.', tags:['SEO basics','Google Business Profile','Local presence'] },
  { n:'05', title:'Business automation', desc:'Simplify repetitive tasks with lightweight forms, workflows and integrations.', tags:['Lead capture','Workflow setup','Integrations'] },
  { n:'06', title:'Ongoing website care', desc:'Keep your website updated, secure and working smoothly as your business grows.', tags:['Updates','Performance checks','Support'] },
]
const steps = [
  ['01','Discover','We learn about your business, audience and what success should look like.'],
  ['02','Plan','We agree on scope, priorities, timeline and a clear proposal before work begins.'],
  ['03','Create','We design, build and review the solution with your feedback at each key stage.'],
  ['04','Launch & support','We help you go live and make sure you know how to manage what we deliver.'],
]
const faqs = [
  ['How do we get started?','Tell us what you are building through the enquiry form or WhatsApp. We will arrange a conversation and understand your requirements.'],
  ['Do you work with small local businesses?','Yes. We are building AVERLOQ to help growing businesses and local teams improve their digital presence with practical solutions.'],
  ['Will I know the cost before work begins?','Yes. We discuss the scope and share a proposal before starting. Any additional work is discussed and approved separately.'],
  ['Can you maintain the website after launch?','Yes. We can discuss ongoing updates and support based on the website and your needs.'],
]
const form = ref({ name:'', email:'', phone:'', service:'Website design & development', budget:'Not sure yet', message:'' })
const submitted = ref(false)
const submitEnquiry = () => {
  const message = `New project enquiry\nName: ${form.value.name}\nEmail: ${form.value.email}\nPhone: ${form.value.phone}\nService: ${form.value.service}\nBudget: ${form.value.budget}\nProject details: ${form.value.message}`
  window.open(waLink(phoneHarish, message), '_blank', 'noopener,noreferrer')
  submitted.value = true
}
</script>

<template>
  <div class="site-shell">
    <div class="topline"><span class="status-dot"></span> Websites, design and digital support for growing businesses <span class="topline-right">Based in India · Working everywhere</span></div>
    <header class="header">
      <div class="container nav-wrap">
        <RouterLink to="/" class="brand" @click="closeMenu">
          <span class="brand-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 39 21 7h7l15 32H32L24 20l-8 19Z" fill="currentColor"/><path d="M5 34c12-12 25-15 39-10" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/></svg></span>
          <span class="brand-type"><b>AVERLOQ</b><small>DIGITAL</small></span>
        </RouterLink>
        <button class="menu-toggle" aria-label="Toggle navigation" @click="mobileMenu"><span></span><span></span></button>
        <nav :class="['nav-links',{open:menuOpen}]">
          <RouterLink to="/" @click="closeMenu">Home</RouterLink>
          <RouterLink to="/about" @click="closeMenu">About</RouterLink>
          <RouterLink to="/services" @click="closeMenu">Services</RouterLink>
          <RouterLink to="/work" @click="closeMenu">Our work</RouterLink>
          <RouterLink to="/team" @click="closeMenu">Team</RouterLink>
          <RouterLink to="/start-project" @click="closeMenu">Project planner</RouterLink>
          <RouterLink to="/insights" @click="closeMenu">Insights</RouterLink>
          <RouterLink to="/contact" @click="closeMenu">Contact</RouterLink>
          <RouterLink to="/start-project" class="nav-cta" @click="closeMenu">Let's talk <span>↗</span></RouterLink>
        </nav>
      </div>
    </header>

    <ProjectPlanner v-if="page === 'start-project' || page === 'quote'"/>
    <main v-else-if="page === 'home'">
      <section class="hero">
        <div class="hero-glow glow-one"></div><div class="hero-glow glow-two"></div>
        <div class="container hero-grid">
          <div class="hero-copy">
            <div class="eyebrow"><span class="eyebrow-line"></span> WEB · DESIGN · DIGITAL SUPPORT</div>
            <h1>A better website.<br><span class="gradient-text">A clearer way forward.</span></h1>
            <p class="hero-lead">We design and build websites, improve how businesses show up online, and take care of the practical details that keep things running.</p>
            <div class="hero-actions"><RouterLink to="/quote" class="btn btn-primary">Start a project <span>↗</span></RouterLink><RouterLink to="/work" class="text-link">Explore our approach <span>→</span></RouterLink></div>
            <div class="hero-proof"><div class="avatar-stack"><i>H</i><i>P</i></div><span>Small team. Direct communication.<br><b>Built around your business.</b></span></div>
          </div>
          <div class="hero-art" aria-label="Abstract digital growth illustration">
            <div class="art-orbit orbit-a"></div><div class="art-orbit orbit-b"></div>
            <div class="art-card card-back"><div class="mini-label">YOUR DIGITAL PRESENCE</div><div class="mini-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="mini-foot"><span>Built for momentum</span><b>↗</b></div></div>
            <div class="art-card card-front"><div class="card-top"><span class="tiny-mark">A.</span><span class="live-pill"><i></i> YOUR NEXT CHAPTER</span></div><div class="art-big">Ideas into<br><em>impact.</em></div><div class="art-spark">✳</div><div class="card-bottom"><span>DESIGN · BUILD · GROW</span><span>01 / 03</span></div></div>
            <div class="floating-chip chip-one"><span class="chip-icon">✦</span><span><b>Designed with intent</b><small>Not just decoration</small></span></div>
            <div class="floating-chip chip-two"><span class="chip-icon blue">↗</span><span><b>Made to move</b><small>Built around your goals</small></span></div>
          </div>
        </div>
        <div class="container hero-bottom"><span>UNDERSTAND THE BUSINESS</span><span>MAKE IT EASY TO USE</span><span>KEEP IT PRACTICAL</span><span>SUPPORT AFTER LAUNCH</span></div>
      </section>

      <section class="section intro-section"><div class="container intro-grid"><div><div class="eyebrow dark"><span class="eyebrow-line"></span> START WITH THE BUSINESS</div><h2>Before we build anything,<br>we want to <span class="gradient-text">understand it.</span></h2></div><div class="intro-text"><p>A website or digital tool should solve a real problem. We start by asking what your customers need, what your team finds difficult and what would make the biggest difference.</p><RouterLink to="/about" class="under-link">A little about AVERLOQ <span>↗</span></RouterLink></div></div></section>

      <section class="section services-section" id="services"><div class="container"><div class="section-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span> WHAT WE CAN HELP WITH</div><h2>The digital work<br>your business <span class="gradient-text">actually needs.</span></h2></div><p>You might need a new website, a clearer brand or a simpler way to handle enquiries. We can help you work out what to do first.</p></div><div class="service-grid"><RouterLink v-for="s in services" :key="s.n" to="/services" class="service-card"><div class="service-card-top"><span>{{s.n}}</span><span class="arrow-circle">↗</span></div><h3>{{s.title}}</h3><p>{{s.desc}}</p><div class="tag-row"><span v-for="tag in s.tags" :key="tag">{{tag}}</span></div></RouterLink></div><div class="center-action"><RouterLink to="/services" class="btn btn-outline">Explore all services <span>↗</span></RouterLink></div></div></section>

      <section class="section dark-panel"><div class="container split-panel"><div><div class="eyebrow"><span class="eyebrow-line"></span> WHY AVERLOQ</div><h2>No big promises.<br><span class="gradient-text">Just clear work.</span></h2><p class="panel-lead">You'll know what we're making, what it costs and what happens next. We keep the conversation direct and involve you at the important decisions.</p><RouterLink to="/about" class="btn btn-primary">Get to know us <span>↗</span></RouterLink></div><div class="principles"><div class="principle"><span>01</span><div><b>Direct collaboration</b><p>Work directly with the people shaping and building your project.</p></div><i>↗</i></div><div class="principle"><span>02</span><div><b>Thoughtful by design</b><p>Every decision has a reason, from the first sketch to the final detail.</p></div><i>↗</i></div><div class="principle"><span>03</span><div><b>Clarity at every step</b><p>Clear scope, honest conversations and no surprise commitments.</p></div><i>↗</i></div><div class="principle"><span>04</span><div><b>Built for the long run</b><p>Practical solutions that can grow as your business evolves.</p></div><i>↗</i></div></div></div></section>

      <section class="section process-section"><div class="container"><div class="section-heading"><div><div class="eyebrow dark"><span class="eyebrow-line"></span> HOW WE WORK</div><h2>A simple process,<br>with no <span class="gradient-text">surprises.</span></h2></div><p>We'll agree on the work before we start, share progress as we go and walk you through the finished result.</p></div><div class="process-grid"><div v-for="step in steps" :key="step[0]" class="process-card"><span>{{step[0]}}</span><h3>{{step[1]}}</h3><p>{{step[2]}}</p></div></div></div></section>

      <section class="section work-section"><div class="container work-cta"><div><div class="eyebrow"><span class="eyebrow-line"></span> LET'S MAKE SOMETHING USEFUL</div><h2>Need a website<br>or a hand with <span class="gradient-text">digital?</span></h2><p>Tell us what you're trying to do. We'll have an honest conversation about whether we can help and what the next step should be.</p></div><RouterLink to="/quote" class="btn btn-primary">Tell us about your project <span>↗</span></RouterLink><div class="cta-orb"></div></div></section>

      <section class="section faq-section"><div class="container faq-grid"><div><div class="eyebrow dark"><span class="eyebrow-line"></span> GOOD TO KNOW</div><h2>Before you<br>get in <span class="gradient-text">touch.</span></h2><p>Still have a question? We're happy to talk it through.</p><RouterLink to="/contact" class="under-link">Talk to our team <span>↗</span></RouterLink></div><div class="faq-list"><details v-for="faq in faqs" :key="faq[0]"><summary>{{faq[0]}}<span>+</span></summary><p>{{faq[1]}}</p></details></div></div></section>
    </main>

    <main v-else-if="page === 'about'">
      <section class="inner-hero"><div class="container"><div class="eyebrow"><span class="eyebrow-line"></span> A LITTLE ABOUT US</div><h1>A small team,<br>working <span class="gradient-text">directly with you.</span></h1><p>We're Harish and Parvej. AVERLOQ is our small digital studio. We work directly with business owners to plan and deliver websites and practical digital services.</p></div></section>
      <section class="section"><div class="container story-grid"><div class="story-visual"><div class="story-monogram">A<span>.</span></div><div class="story-caption">AVERLOQ DIGITAL<br><small>BUILDING YOUR BUSINESS FOR THE DIGITAL WORLD.</small></div></div><div class="story-copy"><div class="eyebrow dark"><span class="eyebrow-line"></span> OUR STORY</div><h2>Good technology should make everyday work <span class="gradient-text">easier.</span></h2><p>We started AVERLOQ to give businesses a straightforward way to get digital work done. That means understanding the requirement, explaining the options and being clear about what is included.</p><p>Our work covers website design and development, branding, online visibility and small business workflows. We keep the solution appropriate to the job rather than adding features for their own sake.</p><p>We're still building our portfolio. For now, we focus on doing the agreed work properly and keeping communication open throughout the project.</p></div></div></section>
      <section class="section dark-panel"><div class="container values-grid"><div><div class="eyebrow"><span class="eyebrow-line"></span> WHAT GUIDES US</div><h2>Our mission.<br><span class="gradient-text">Our direction.</span></h2></div><div class="value-card"><span>01 / MISSION</span><h3>Make digital accessible and useful.</h3><p>Help businesses use technology and creativity to build stronger connections with their customers.</p></div><div class="value-card"><span>02 / VISION</span><h3>Grow through work that matters.</h3><p>Become a trusted digital partner known for clear communication, thoughtful execution and lasting value.</p></div></div></section>
      <section class="section"><div class="container"><div class="section-heading"><div><div class="eyebrow dark"><span class="eyebrow-line"></span> OUR PRINCIPLES</div><h2>Small details.<br><span class="gradient-text">Big difference.</span></h2></div></div><div class="principle-grid"><div><b>Listen before building</b><p>Understand the business before choosing the tools.</p></div><div><b>Keep it transparent</b><p>Make scope, timelines and decisions easy to understand.</p></div><div><b>Respect the craft</b><p>Care about performance, accessibility and the details people notice.</p></div><div><b>Stay accountable</b><p>Communicate clearly and stand behind the work we agree to deliver.</p></div></div></div></section>
    </main>

    <main v-else-if="page === 'services'">
      <section class="inner-hero"><div class="container"><div class="eyebrow"><span class="eyebrow-line"></span> WHAT WE DO</div><h1>Services for the<br>work you need <span class="gradient-text">done.</span></h1><p>You don't need to buy everything at once. We can start with one clear requirement and plan any further work separately.</p></div></section>
      <section class="section"><div class="container service-page-grid"><article v-for="s in services" :key="s.n" class="service-detail"><span class="service-number">{{s.n}} / SERVICE</span><h2>{{s.title}}</h2><p>{{s.desc}}</p><div class="tag-row"><span v-for="tag in s.tags" :key="tag">{{tag}}</span></div><RouterLink to="/quote" class="under-link">Discuss this service <span>↗</span></RouterLink></article></div></section>
      <section class="section dark-panel"><div class="container center-copy"><div class="eyebrow"><span class="eyebrow-line"></span> NOT SURE WHAT YOU NEED?</div><h2>Let's find the<br><span class="gradient-text">right starting point.</span></h2><p>Share a little about your business and we'll help you map out a practical next step.</p><RouterLink to="/quote" class="btn btn-primary">Start a conversation <span>↗</span></RouterLink></div></section>
    </main>

    <main v-else-if="page === 'work'">
      <section class="inner-hero"><div class="container"><div class="eyebrow"><span class="eyebrow-line"></span> SELECTED WORK</div><h1>A portfolio should<br>show <span class="gradient-text">real work.</span></h1><p>We're building our public portfolio. Here's where selected projects and case studies will live as they are ready to share.</p></div></section>
      <section class="section"><div class="container portfolio-empty"><div class="portfolio-art"><div class="portfolio-window"><div class="window-bar"><i></i><i></i><i></i></div><div class="window-content"><span>YOUR NEXT BIG IDEA</span><b>Make it<br><em>real.</em></b><div class="window-line"></div></div></div></div><div><div class="eyebrow dark"><span class="eyebrow-line"></span> OUR PORTFOLIO IS GROWING</div><h2>Every project starts with a <span class="gradient-text">conversation.</span></h2><p>We won't fill this page with made-up client work or generic mockups presented as real projects. As our collaborations launch and clients approve them for sharing, you'll find the story, process and outcome here.</p><RouterLink to="/quote" class="btn btn-primary">Start your project <span>↗</span></RouterLink></div></div></section>
    </main>

    <main v-else-if="page === 'team'">
      <section class="inner-hero"><div class="container"><div class="eyebrow"><span class="eyebrow-line"></span> THE PEOPLE BEHIND THE WORK</div><h1>Two founders.<br><span class="gradient-text">Direct communication.</span></h1><p>You'll work directly with the founders—from the first conversation to the final handover.</p></div></section>
      <section class="section"><div class="container founders-grid"><article class="founder-card"><div class="founder-avatar avatar-h">H<span>.</span></div><div class="founder-meta"><span>CO-FOUNDER</span><h2>Harish Chauhan</h2><p>Digital development · Technology · Project delivery</p><a :href="'tel:+91'+phoneHarish" class="under-link">+91 {{phoneHarish}} <span>↗</span></a></div></article><article class="founder-card"><div class="founder-avatar avatar-p">P<span>.</span></div><div class="founder-meta"><span>CO-FOUNDER</span><h2>Parvej Khan</h2><p>Business development · Client relationships · Growth</p><a :href="'tel:+91'+phoneParvej" class="under-link">+91 {{phoneParvej}} <span>↗</span></a></div></article></div></section>
      <section class="section dark-panel"><div class="container center-copy"><div class="eyebrow"><span class="eyebrow-line"></span> WORK WITH THE FOUNDERS</div><h2>Let's build something<br><span class="gradient-text">worth sharing.</span></h2><RouterLink to="/contact" class="btn btn-primary">Get in touch <span>↗</span></RouterLink></div></section>
    </main>

    <main v-else-if="page === 'contact' || page === 'quote'">
      <section class="inner-hero compact"><div class="container"><div class="eyebrow"><span class="eyebrow-line"></span> {{page === 'quote' ? 'START A PROJECT' : 'GET IN TOUCH'}}</div><h1>{{page === 'quote' ? 'Tell us what you’re' : 'Tell us what you'}}<br><span class="gradient-text">{{page === 'quote' ? 'thinking about.' : 'need help with.'}}</span></h1><p>Share the basics below. Your enquiry will open in WhatsApp so you can check the message and send it to us.</p></div></section>
      <section class="section"><div class="container contact-grid"><div class="contact-aside"><div class="contact-card"><span class="contact-icon">↗</span><small>CALL OR WHATSAPP</small><h3>Let's talk it through.</h3><a :href="'tel:+91'+phoneHarish">Harish · +91 {{phoneHarish}}</a><a :href="'tel:+91'+phoneParvej">Parvej · +91 {{phoneParvej}}</a><a :href="waLink(phoneHarish)" class="under-link">Message us on WhatsApp ↗</a></div><div class="contact-note"><span>OUR PROMISE</span><p>No pressure, no confusing jargon. Just a straightforward conversation about your goals.</p></div></div><form class="enquiry-form" @submit.prevent="submitEnquiry"><div class="form-heading"><span>PROJECT ENQUIRY</span><h2>Let's make a plan.</h2></div><div class="form-row"><label>Your name<input v-model="form.name" required placeholder="Name"></label><label>Email address<input v-model="form.email" type="email" required placeholder="you@example.com"></label></div><div class="form-row"><label>Phone number<input v-model="form.phone" type="tel" placeholder="+91"></label><label>What do you need?<select v-model="form.service"><option v-for="s in services" :key="s.n">{{s.title}}</option><option>Something else</option></select></label></div><label>Approximate budget<select v-model="form.budget"><option>Not sure yet</option><option>Under ₹10,000</option><option>₹10,000 – ₹25,000</option><option>₹25,000 – ₹50,000</option><option>₹50,000 – ₹1,00,000</option><option>₹1,00,000+</option></select></label><label>Tell us a little about your project<textarea v-model="form.message" rows="5" placeholder="What are you looking to build or improve?"></textarea></label><button class="btn btn-primary form-submit" type="submit">Open WhatsApp enquiry <span>↗</span></button><p class="form-help">This opens WhatsApp with your enquiry ready to send. Nothing is stored on a server.</p><p v-if="submitted" class="form-success">WhatsApp should open with your enquiry ready to send.</p></form></div></section>
    </main>

    <main v-else-if="page === 'insights'">
      <section class="inner-hero"><div class="container"><div class="eyebrow"><span class="eyebrow-line"></span> IDEAS & PERSPECTIVES</div><h1>Useful thoughts for<br><span class="gradient-text">building online.</span></h1><p>We'll publish short, useful guides here when we have something worth sharing. No filler articles just to keep the page busy.</p></div></section>
      <section class="section"><div class="container insights-empty"><div class="insight-symbol">✳</div><div class="eyebrow dark"><span class="eyebrow-line"></span> COMING INTO FOCUS</div><h2>Good ideas take<br><span class="gradient-text">a little thought.</span></h2><p>We're working on helpful, no-fluff guides for business owners. Check back soon—or ask us about a challenge you're working through.</p><RouterLink to="/contact" class="btn btn-outline">Ask us a question <span>↗</span></RouterLink></div></section>
    </main>

    <main v-else-if="page === 'careers'">
      <section class="inner-hero"><div class="container"><div class="eyebrow"><span class="eyebrow-line"></span> CAREERS AT AVERLOQ</div><h1>Make good things<br><span class="gradient-text">happen together.</span></h1><p>We don't have a formal vacancy listed at the moment. If you have relevant skills and would like to work with us, introduce yourself.</p></div></section>
      <section class="section"><div class="container careers-box"><div><span class="service-number">OPEN CONVERSATION</span><h2>Think we'd work<br><span class="gradient-text">well together?</span></h2><p>Tell us what you do, what you're curious about and how you'd like to contribute.</p><a class="btn btn-primary"  :href="waLink(phoneParvej)" target="_blank" rel="noopener">Introduce yourself <span>↗</span></a></div><div class="career-orbit">A<span>.</span></div></div></section>
    </main>

    <footer class="footer"><div class="container"><div class="footer-main"><div class="footer-brand"><RouterLink to="/" class="brand"><span class="brand-mark"><svg viewBox="0 0 48 48"><path d="M5 39 21 7h7l15 32H32L24 20l-8 19Z" fill="currentColor"/><path d="M5 34c12-12 25-15 39-10" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/></svg></span><span class="brand-type"><b>AVERLOQ</b><small>DIGITAL</small></span></RouterLink><p>Building Your Business<br>for the Digital World.</p><span class="footer-small">A small team for practical digital work.</span></div><div class="footer-col"><b>EXPLORE</b><RouterLink to="/about">About us</RouterLink><RouterLink to="/services">Services</RouterLink><RouterLink to="/work">Our work</RouterLink><RouterLink to="/team">Our team</RouterLink></div><div class="footer-col"><b>LET'S CONNECT</b><RouterLink to="/contact">Contact</RouterLink><RouterLink to="/quote">Get a quote</RouterLink><RouterLink to="/insights">Insights</RouterLink><RouterLink to="/careers">Careers</RouterLink></div><div class="footer-contact"><b>HAVE A PROJECT IN MIND?</b><h3>Let's make it<br><span class="gradient-text">happen.</span></h3><RouterLink to="/quote" class="footer-link">Start a conversation ↗</RouterLink></div></div><div class="footer-bottom"><span>© {{new Date().getFullYear()}} AVERLOQ DIGITAL. All rights reserved.</span><span>Made with intent in India <i>✳</i></span><span><a href="tel:+918929256351">Call</a> · <a href="https://wa.me/918929256351">WhatsApp</a></span></div></div></footer>
    <a class="floating-wa" :href="waLink(phoneHarish)" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.8Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.3 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.9 1.2 1.6 2.1 2.1.3.2.5.2.7 0l.7-.8c.2-.2.4-.2.7-.1l1.6.8c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.5.4-1.1.6-1.8.4-1.1-.2-2.5-.9-3.9-2.2-1.2-1.1-2-2.5-2.2-3.5-.2-.8 0-1.5.4-2.1.1-.1.2-.2.2-.2Z" fill="currentColor"/></svg></a>
  </div>
</template>