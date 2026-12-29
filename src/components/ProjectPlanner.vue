<script setup>
import { computed, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
const phone='8929256351'
const steps=[['Your details','A little about you and your business.'],['The project','What are you looking to improve or build?'],['Requirements','Choose the capabilities that matter.'],['The plan','Share your budget and ideal timeline.'],['Review','Make sure we have understood you.']]
const categories=[
{value:'Website design & development',label:'Websites & apps',desc:'Business websites, stores and web applications.'},
{value:'Branding & creative design',label:'Branding & design',desc:'Brand identity, logos and creative assets.'},
{value:'Digital marketing',label:'Digital marketing',desc:'Social media, content and campaigns.'},
{value:'Search & local visibility',label:'SEO & visibility',desc:'Local SEO and Google Business Profile.'},
{value:'Business automation',label:'Business automation',desc:'Lead capture, workflows and integrations.'},
{value:'Ongoing website care',label:'Website care',desc:'Maintenance, improvements and support.'},
{value:'Other / not sure yet',label:'Something else',desc:'A custom requirement or combination.'}]
const options={
'Website design & development':['Business website','Landing page','E-commerce / online store','Web application / portal','Mobile-friendly experience','Admin dashboard','User accounts & login','Online payments','Booking or enquiry forms','Third-party integrations'],
'Branding & creative design':['Logo design','Complete brand identity','Brand guidelines','Business cards & stationery','Social media templates','Marketing creatives','Packaging or print design'],
'Digital marketing':['Social media management','Content strategy','Post and reel creatives','Paid advertising campaigns','Lead generation','Campaign reporting','WhatsApp marketing'],
'Search & local visibility':['Google Business Profile setup','Local SEO','Website SEO improvements','Keyword research','Review and reputation strategy','Analytics and tracking'],
'Business automation':['Lead capture automation','WhatsApp automation','Email notifications','CRM setup or integration','Workflow automation','Custom internal tool','Reporting dashboard','Third-party API integration'],
'Ongoing website care':['Content and image updates','Security and software updates','Backups and monitoring','Speed improvements','Bug fixes and support','New pages or features'],
'Other / not sure yet':['I have a custom requirement','I need help defining the right solution','I need a combination of services']}
const budgets=['Below ₹25,000','₹25,000–₹50,000','₹50,000–₹1,00,000','₹1,00,000–₹3,00,000','Above ₹3,00,000','Not decided yet']
const timelines=['As soon as possible','Within 1 month','1–2 months','2–3 months','3–6 months','Flexible / not decided']
const stages=['Just an idea','Planning and research','Have a design or reference','Already in progress','Existing business / website improvement']
const f=reactive({name:'',business:'',email:'',phone:'',category:'',title:'',challenge:'',outcome:'',requirements:[],other:'',budget:'',timeline:'',stage:''})
const step=ref(0),errors=ref({}),copied=ref(false)
const choices=computed(()=>options[f.category]||[])
const progress=computed(()=>((step.value+1)/5)*100)
const brief=computed(()=>{
const req=[...f.requirements];if(f.other.trim())req.push(f.other.trim())
return ['AVERLOQ DIGITAL — PROJECT ENQUIRY','','CONTACT','Name: '+f.name.trim(),'Business: '+(f.business.trim()||'Not provided'),'Email: '+(f.email.trim()||'Not provided'),'Phone: '+(f.phone.trim()||'Not provided'),'','PROJECT','Service: '+f.category,'Project: '+(f.title.trim()||'Not provided'),'Current challenge: '+f.challenge.trim(),'Desired outcome: '+f.outcome.trim(),'','REQUIREMENTS',req.length?req.map(x=>'• '+x).join('\n'):'Not specified','','PLANNING','Budget: '+f.budget,'Timeline: '+f.timeline,'Stage: '+f.stage].join('\n')
})
function category(v){if(f.category!==v)f.requirements=[];f.category=v;delete errors.value.category}
function toggle(v){f.requirements=f.requirements.includes(v)?f.requirements.filter(x=>x!==v):[...f.requirements,v];delete errors.value.requirements}
function validate(){
const e={}
if(step.value===0){if(f.name.trim().length<2)e.name='Please enter your name.';if(!f.email.trim()&&!f.phone.trim())e.contact='Add an email address or phone number.';if(f.email.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))e.email='Enter a valid email address.'}
if(step.value===1){if(!f.category)e.category='Choose the service you need.';if(f.challenge.trim().length<20)e.challenge='Please add a little more detail (at least 20 characters).';if(f.outcome.trim().length<10)e.outcome='Tell us what a good result would look like.'}
if(step.value===2&&!f.requirements.length&&!f.other.trim())e.requirements='Choose at least one requirement or describe your own.'
if(step.value===3){if(!f.budget)e.budget='Choose a budget range.';if(!f.timeline)e.timeline='Choose a timeline.';if(!f.stage)e.stage='Choose the current project stage.'}
errors.value=e;return !Object.keys(e).length
}
function next(){if(validate()){step.value=Math.min(step.value+1,4);errors.value={};window.scrollTo({top:0,behavior:'smooth'})}}
function back(){step.value=Math.max(step.value-1,0);errors.value={}}
function edit(i){step.value=i;errors.value={};window.scrollTo({top:0,behavior:'smooth'})}
async function copy(){try{await navigator.clipboard.writeText(brief.value);copied.value=true;window.setTimeout(()=>copied.value=false,1800)}catch{copied.value=false}}
function send(){window.open('https://wa.me/91'+phone+'?text='+encodeURIComponent(brief.value),'_blank','noopener,noreferrer')}
</script>
<template>
<main class="planner">
<section class="hero"><div class="orb"></div><div class="wrap">
<RouterLink to="/" class="home-link">← Back to AVERLOQ</RouterLink>
<div class="eyebrow"><i></i> AVERLOQ PROJECT PLANNER</div>
<h1>Every good project<br>starts with <em>clarity.</em></h1>
<p>Tell us what you have in mind. We'll help turn the moving pieces into a clear starting point.</p>
<div class="meta"><span>✳ &nbsp; A few simple steps</span><span>◷ &nbsp; Around 5 minutes</span><span>↗ &nbsp; No commitment</span></div>
</div></section>
<section class="wrap workspace">
<aside class="side"><small>YOUR PROJECT, IN FOCUS</small><h2>A clearer brief.<br><span>A better conversation.</span></h2><p>Answer a few focused questions so we can understand what you need before we speak.</p>
<div class="steps"><div v-for="(s,i) in steps" :key="s[0]" :class="{active:step===i,done:step>i}"><b>{{step>i?'✓':'0'+(i+1)}}</b><span><strong>{{s[0]}}</strong><small>{{s[1]}}</small></span></div></div>
<div class="note"><b>GOOD TO KNOW</b><p>Your answers prepare an enquiry message. Nothing is sent until you choose to open WhatsApp.</p></div></aside>
<article class="card">
<header><div><small>STEP 0{{step+1}} / 05</small><h2>{{steps[step][0]}}</h2><p>{{steps[step][1]}}</p></div><b class="mark">A<span>.</span></b></header><div class="progress"><i :style="{width:progress+'%'}"></i></div>
<div v-if="step===0" class="fields">
<label>Your name <b>*</b><input v-model="f.name" autocomplete="name" placeholder="e.g. Harish Chauhan"><small v-if="errors.name" class="error">{{errors.name}}</small></label>
<label>Business or organisation <small class="optional">OPTIONAL</small><input v-model="f.business" placeholder="Your business name"></label>
<div class="two"><label>Email address<input v-model="f.email" type="email" placeholder="you@example.com"><small v-if="errors.email" class="error">{{errors.email}}</small></label><label>Phone / WhatsApp<input v-model="f.phone" type="tel" placeholder="+91 98765 43210"></label></div>
<small v-if="errors.contact" class="error">{{errors.contact}}</small><p class="hint">Add at least one way for us to get back to you — email or phone.</p>
</div>
<div v-else-if="step===1" class="fields">
<div class="field-title">What would you like help with? <b>*</b></div>
<div class="categories"><button v-for="c in categories" :key="c.value" type="button" :class="{selected:f.category===c.value}" @click="category(c.value)"><i>{{f.category===c.value?'✓':'↗'}}</i><strong>{{c.label}}</strong><small>{{c.desc}}</small></button></div>
<small v-if="errors.category" class="error">{{errors.category}}</small>
<label>Project title <small class="optional">OPTIONAL</small><input v-model="f.title" placeholder="A short name for your project"></label>
<label>What are you trying to solve? <b>*</b><textarea v-model="f.challenge" rows="3" placeholder="Tell us about your business, what isn't working today, or what you want to create..."></textarea><small v-if="errors.challenge" class="error">{{errors.challenge}}</small></label>
<label>What would success look like? <b>*</b><textarea v-model="f.outcome" rows="2" placeholder="What should this project help you achieve?"></textarea><small v-if="errors.outcome" class="error">{{errors.outcome}}</small></label>
</div>
<div v-else-if="step===2" class="fields">
<div class="field-title">What should the solution include? <b>*</b></div><p class="hint">Select as many as you need. These are starting points, not a fixed scope.</p>
<div class="requirements"><button v-for="v in choices" :key="v" type="button" :class="{selected:f.requirements.includes(v)}" @click="toggle(v)"><i>{{f.requirements.includes(v)?'✓':'+'}}</i>{{v}}</button></div>
<small v-if="errors.requirements" class="error">{{errors.requirements}}</small>
<label>Anything else we should know? <small class="optional">OPTIONAL</small><textarea v-model="f.other" rows="3" placeholder="Add a feature, integration, reference or special requirement..."></textarea></label>
</div>
<div v-else-if="step===3" class="fields">
<label>What budget range have you considered? <b>*</b><select v-model="f.budget"><option value="" disabled>Select a budget range</option><option v-for="v in budgets" :key="v">{{v}}</option></select><small v-if="errors.budget" class="error">{{errors.budget}}</small></label>
<label>When would you like to get started? <b>*</b><select v-model="f.timeline"><option value="" disabled>Select a timeline</option><option v-for="v in timelines" :key="v">{{v}}</option></select><small v-if="errors.timeline" class="error">{{errors.timeline}}</small></label>
<label>Where are you with the project? <b>*</b><select v-model="f.stage"><option value="" disabled>Select the current stage</option><option v-for="v in stages" :key="v">{{v}}</option></select><small v-if="errors.stage" class="error">{{errors.stage}}</small></label>
<div class="reassure"><b>Not sure about the budget?</b><p>That's completely fine. Choose “Not decided yet” and we can work through the scope together.</p></div>
</div>
<div v-else class="fields review">
<div class="review-intro"><b>YOUR PROJECT BRIEF</b><p>Review your answers. You can edit any section before sending.</p></div>
<section><div class="review-head"><b>01 / CONTACT</b><button type="button" @click="edit(0)">Edit ↗</button></div><p><strong>{{f.name}}</strong><span>{{f.business||'Business not provided'}}</span><span>{{f.email||f.phone}}</span></p></section>
<section><div class="review-head"><b>02 / PROJECT</b><button type="button" @click="edit(1)">Edit ↗</button></div><p><strong>{{f.category}}</strong><span>{{f.title||'Project title not provided'}}</span><span>{{f.challenge}}</span><span><b>Desired outcome:</b> {{f.outcome}}</span></p></section>
<section><div class="review-head"><b>03 / REQUIREMENTS</b><button type="button" @click="edit(2)">Edit ↗</button></div><div class="tags"><span v-for="v in f.requirements" :key="v">{{v}}</span><span v-if="f.other">{{f.other}}</span></div></section>
<section><div class="review-head"><b>04 / PLANNING</b><button type="button" @click="edit(3)">Edit ↗</button></div><p><span>Budget: {{f.budget}}</span><span>Timeline: {{f.timeline}}</span><span>Stage: {{f.stage}}</span></p></section>
<div class="reassure"><b>What happens next?</b><p>We'll receive your project brief in WhatsApp and follow up to discuss the details. No work starts until scope, pricing and next steps are agreed.</p></div>
</div>
<footer><button v-if="step>0" type="button" class="back" @click="back">← Back</button><span v-else class="privacy">YOUR DETAILS STAY IN YOUR CONTROL</span><button v-if="step<4" type="button" class="next" @click="next">Continue <i>→</i></button><button v-else type="button" class="next" @click="send">Send project brief <i>↗</i></button></footer>
<button v-if="step===4" type="button" class="copy" @click="copy">{{copied?'Copied to clipboard ✓':'Copy project brief instead'}}</button>
<p class="disclaimer">Your answers prepare a message in WhatsApp; they are not stored on this website. <RouterLink to="/contact">Contact us</RouterLink> if you prefer to speak directly.</p>
</article></section></main>
</template>
<style scoped>
.planner{min-height:100vh;background:#f4f7fb;color:#14243a}.wrap{width:min(1160px,calc(100% - 48px));margin:auto}.hero{position:relative;overflow:hidden;background:radial-gradient(ellipse at 78% 25%,rgba(55,114,194,.23),transparent 42%),#071426;padding:45px 0 78px;color:#f4f8ff}.hero>.wrap{position:relative;z-index:1}.orb{position:absolute;width:440px;height:440px;right:5%;top:-190px;border:1px solid rgba(89,174,235,.16);border-radius:50%;box-shadow:0 0 0 35px rgba(89,174,235,.025),0 0 0 70px rgba(89,174,235,.02)}.home-link{display:inline-block;color:#91a7c1;font-size:11px;margin-bottom:40px}.eyebrow{display:flex;gap:10px;align-items:center;color:#83cfff;font-size:9px;font-weight:800;letter-spacing:.2em}.eyebrow i{width:22px;height:1px;background:#58c6ff}.hero h1{font:800 clamp(44px,6vw,68px)/1.06 'Manrope';letter-spacing:-.06em;margin:23px 0 16px}.hero h1 em{font-style:normal;background:linear-gradient(100deg,#61d1ff,#9a91ff);background-clip:text;color:transparent}.hero p{max-width:560px;color:#a1b2c8;font-size:14px;line-height:1.8}.meta{display:flex;gap:24px;flex-wrap:wrap;margin-top:30px;color:#8ca3bf;font-size:10px}.workspace{display:grid;grid-template-columns:290px minmax(0,1fr);gap:56px;align-items:start;padding-top:62px;padding-bottom:90px}.side{position:sticky;top:30px}.side>small{font-size:9px;letter-spacing:.18em;color:#168bc6;font-weight:800}.side h2{font:800 29px/1.2 'Manrope';letter-spacing:-.05em;margin:20px 0 14px}.side h2 span{color:#8a96a8}.side>p{font-size:12px;line-height:1.8;color:#758399}.steps{margin-top:35px;border-top:1px solid #dce4ee}.steps>div{display:flex;gap:14px;padding:16px 0;border-bottom:1px solid #dce4ee;opacity:.5}.steps>div.active,.steps>div.done{opacity:1}.steps>div>b{width:30px;height:30px;flex:none;border:1px solid #cdd8e5;border-radius:50%;display:grid;place-items:center;font-size:9px;color:#718198}.steps>div.active>b{background:#102b49;color:#7bd4ff;border-color:#102b49}.steps>div.done>b{background:#e2f6ee;color:#16865f;border-color:#b9e8d3}.steps strong,.steps small{display:block}.steps strong{font:700 12px 'Manrope';color:#23364e}.steps small{font-size:9px;color:#8a98aa;margin-top:5px;line-height:1.5}.note{margin-top:34px;padding:18px;background:#eaf1f8;border-radius:7px}.note>b{font-size:8px;letter-spacing:.15em;color:#168bc6}.note p{font-size:10px;line-height:1.7;color:#718096;margin:8px 0 0}.card{background:#fff;border:1px solid #e1e8f0;border-radius:10px;box-shadow:0 18px 55px rgba(23,49,79,.07);overflow:hidden}.card>header{display:flex;justify-content:space-between;padding:30px 34px 24px}.card>header small{font-size:8px;font-weight:800;letter-spacing:.16em;color:#168bc6}.card>header h2{font:800 26px 'Manrope';margin:9px 0 5px;color:#14243a}.card>header p{font-size:11px;color:#8592a4}.mark{font:800 28px 'Manrope';color:#132e4d}.mark span{color:#48bff3}.progress{height:3px;background:#edf1f6}.progress i{display:block;height:100%;background:linear-gradient(90deg,#48c4f5,#8d84f7);transition:width .25s}.fields{padding:30px 34px 36px;min-height:360px}.fields label{display:flex;flex-direction:column;gap:8px;margin-bottom:20px;font-size:10px;font-weight:800;color:#34465e}.fields label>b,.field-title>b{color:#1597d0}.fields input,.fields textarea,.fields select{width:100%;border:1px solid #dce4ed;border-radius:5px;padding:13px 12px;font:400 11px 'Inter';color:#23364e;background:#fff;outline:none}.fields input:focus,.fields textarea:focus,.fields select:focus{border-color:#48b8e9;box-shadow:0 0 0 3px rgba(56,189,248,.1)}.fields input::placeholder,.fields textarea::placeholder{color:#aab5c3}.fields textarea{resize:vertical;line-height:1.7}.two{display:grid;grid-template-columns:1fr 1fr;gap:16px}.optional{font-size:8px;letter-spacing:.1em;color:#9aa7b7;font-weight:700}.error{font-size:9px;color:#c2414b;font-weight:600}.hint{font-size:9px;line-height:1.6;color:#8794a6;margin:-6px 0 22px}.field-title{font-size:10px;font-weight:800;color:#34465e;margin-bottom:14px}.categories,.requirements{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-bottom:22px}.categories button{position:relative;text-align:left;padding:15px;border:1px solid #e0e7ef;border-radius:6px;background:#fff;min-height:98px}.categories button:hover,.categories button.selected{border-color:#4ab9e9;background:#f3faff}.categories button>i{position:absolute;right:12px;top:12px;color:#168bc6;font-style:normal}.categories strong,.categories small{display:block;padding-right:14px}.categories strong{font:700 11px 'Manrope';color:#23364e}.categories small{font-size:9px;line-height:1.5;color:#8290a3;margin-top:7px}.requirements button{display:flex;align-items:center;gap:9px;text-align:left;padding:11px 12px;border:1px solid #e1e7ef;border-radius:5px;color:#52647b;background:#fff;font-size:9px;line-height:1.4}.requirements button.selected,.requirements button:hover{border-color:#53bde9;background:#f1faff;color:#1c5374}.requirements i{width:17px;height:17px;flex:none;border:1px solid #cbd6e2;border-radius:4px;display:grid;place-items:center;color:#168bc6;font-style:normal}.requirements button.selected i{background:#168bc6;color:#fff;border-color:#168bc6}.reassure{padding:16px 18px;background:#f0f6fb;border-left:2px solid #4ab9e9;border-radius:3px;margin-top:12px}.reassure>b{font:700 11px 'Manrope';color:#25415e}.reassure p{font-size:10px;line-height:1.7;color:#718096;margin:6px 0 0}.review-intro{padding:16px;background:#f3f8fc;border-radius:5px;margin-bottom:20px}.review-intro>b{font-size:8px;letter-spacing:.16em;color:#168bc6}.review-intro p{font-size:10px;color:#718096;margin:7px 0 0}.review section{padding:17px 0;border-bottom:1px solid #e8edf3}.review-head{display:flex;justify-content:space-between;align-items:center}.review-head>b{font-size:8px;letter-spacing:.13em;color:#168bc6}.review-head button{border:0;background:none;color:#168bc6;font-size:9px;font-weight:700}.review section p{display:flex;flex-direction:column;gap:6px;margin:12px 0 0;font-size:10px;line-height:1.7;color:#6f7e91}.review section p>strong{font-size:12px;color:#253a53}.tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}.tags span{font-size:8px;padding:6px 8px;border-radius:3px;background:#edf5fb;color:#48637d}.card footer{display:flex;align-items:center;justify-content:space-between;padding:20px 34px;border-top:1px solid #edf1f5;background:#fbfcfe}.privacy{font-size:8px;letter-spacing:.12em;color:#a0adbd}.back,.next{border:0;border-radius:4px;padding:13px 18px;font:700 10px 'Manrope';cursor:pointer}.back{background:transparent;color:#64758b}.next{background:linear-gradient(110deg,#5bcaff,#9290ff);color:#07172a;box-shadow:0 7px 18px rgba(56,189,248,.15)}.next i{font-size:14px;margin-left:15px;font-style:normal}.copy{display:block;margin:17px auto 0;border:0;background:none;color:#168bc6;font-size:9px;font-weight:700;cursor:pointer}.disclaimer{padding:0 34px 24px;text-align:center;color:#9aa6b5;font-size:8px;line-height:1.6}.disclaimer a{color:#168bc6;text-decoration:underline}@media(max-width:900px){.workspace{grid-template-columns:240px minmax(0,1fr);gap:28px}}@media(max-width:700px){.wrap{width:calc(100% - 32px)}.hero{padding:34px 0 58px}.hero h1{font-size:47px}.meta{gap:12px 18px}.workspace{display:flex;flex-direction:column;padding-top:32px;gap:22px}.side{position:static;width:100%}.side h2{font-size:23px;margin:12px 0 8px}.side>p{max-width:none}.steps{display:grid;grid-template-columns:repeat(5,1fr);margin-top:20px;border:0;gap:4px}.steps>div{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;border:0;padding:4px 0}.steps>div>b{width:27px;height:27px}.steps small,.note{display:none}.steps strong{font-size:8px}.card{width:100%}.card>header{padding:24px 21px 18px}.fields{padding:23px 21px 27px;min-height:0}.two{grid-template-columns:1fr;gap:0}.categories,.requirements{grid-template-columns:1fr 1fr;gap:7px}.categories button{padding:12px;min-height:100px}.card footer{padding:16px 20px}.disclaimer{padding:0 20px 20px}.privacy{font-size:7px}}@media(max-width:420px){.hero h1{font-size:40px}.categories,.requirements{grid-template-columns:1fr}.categories button{min-height:0}.steps strong{font-size:7px}.card>header h2{font-size:23px}}

/* Accessibility and contrast pass: keep all copy readable on the light canvas. */
.planner { color:#14243a; }
.side>small,.field-title,.fields label { color:#263b54; }
.side h2 { color:#172b43; }
.side h2 span { color:#53677f; }
.side>p,.steps small,.note p { color:#53657b; }
.steps>div { opacity:1; }
.steps>div:not(.active):not(.done) > b { color:#52647a; border-color:#aebdce; }
.steps>div:not(.active):not(.done) strong { color:#43566e; }
.steps>div:not(.active):not(.done) small { color:#687b91; }
.card>header p { color:#53657b; }
.fields input,.fields textarea,.fields select { color:#172b43; border-color:#c5d1df; }
.fields input::placeholder,.fields textarea::placeholder { color:#65768b; opacity:1; }
.optional { color:#586b82; }
.hint { color:#586b82; }
.categories strong { color:#1e344d; }
.categories small { color:#53677f; }
.categories button>i { color:#087eaf; }
.requirements button { color:#344b65; border-color:#cbd6e2; }
.requirements i { color:#087eaf; border-color:#aebdce; }
.reassure p { color:#4e627a; }
.reassure>b { color:#1d3b59; }
.review section p { color:#455a72; }
.review-intro p { color:#52677f; }
.privacy { color:#596c82; }
.disclaimer { color:#5d6f84; }
.disclaimer a,.review-head button,.copy { color:#087eaf; }
.back { color:#40556e; }


/* Final pass: darker secondary copy for strong readability on white. */
.planner .steps small,
.planner .side>p,
.planner .note p,
.planner .hint,
.planner .optional,
.planner .privacy,
.planner .disclaimer,
.planner .card>header p,
.planner .reassure p,
.planner .review-intro p { color:#40536a !important; }
.planner .fields input::placeholder,
.planner .fields textarea::placeholder { color:#53657a !important; opacity:1 !important; }
.planner .steps>div:not(.active):not(.done) { opacity:1 !important; }
.planner .steps>div:not(.active):not(.done) strong { color:#344960 !important; }
.planner .steps>div:not(.active):not(.done)>b { color:#40556d !important; border-color:#a7b6c8 !important; }
.planner .optional { color:#52647a !important; }

</style>