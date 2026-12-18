import athletesVp8Url from "../../assets/Why Us/Atheletes-vp8.webm";
import athletesVp9Url from "../../assets/Why Us/Atheletes.webm";
import busyPeopleVp8Url from "../../assets/Why Us/Busy people-vp8.webm";
import busyPeopleVp9Url from "../../assets/Why Us/Busy people.webm";
import gymVp8Url from "../../assets/Why Us/Gym-vp8.webm";
import gymVp9Url from "../../assets/Why Us/Gym.webm";
import societiesVp8Url from "../../assets/Why Us/Societies-vp8.webm";
import societiesVp9Url from "../../assets/Why Us/Societies.webm";

export const pageMarkup = `
<title>Jog & Eat</title>
<meta name="claude:search" content="Landing page for Jog &amp; Eat, a healthy breakfast subscription in Bangalore for housing societies, athletes, gym-goers and busy people. Animated 3D menu carousel, a Coming Soon 7 Bite section and an enquiry form.">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,700;1,800&family=Figtree:wght@400;500;700&display=swap">
<style>
/* Layout: hero with live 3D dish switcher, menu cards with dishes popping out, plans, coming-soon 7 slots, order builder. Single white theme by request. */
:root{--bg:#fff;--ink:#0f3d17;--muted:#52695a;--leaf:#3f8f16;--lime:#86c515;--mist:#eff9e1;--line:#d9efc0;
--d:'Montserrat',system-ui,sans-serif;--b:'Figtree',system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--ink);font:400 16px/1.6 var(--b);overflow-x:hidden}
.wrap{width:100%;max-width:none;margin:0;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
h1,h2,h3{font-family:var(--d);line-height:1.1;margin:0;text-wrap:balance}
h1{font-style:italic;font-weight:800;font-size:clamp(2.2rem,4.6vw,3.5rem);letter-spacing:-.02em}
h2{font-style:italic;font-weight:800;font-size:clamp(1.8rem,3.8vw,2.7rem)}
h3{font-size:1.15rem;font-weight:700}
em.l{color:var(--lime);font-style:inherit}
p{margin:0}
header{position:sticky;top:env(safe-area-inset-top,0px);background:rgba(255,255,255,.92);backdrop-filter:blur(10px);z-index:20;border-bottom:1px solid var(--line)}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);background:var(--bg);z-index:30}
nav{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-block:6px}
nav img{height:72px;mix-blend-mode:multiply;display:block}
.links{display:flex;gap:24px;align-items:center}
.links a{color:var(--ink);text-decoration:none;font-weight:500}
@media(max-width:640px){.links a:not(.btn){display:none}}
.btn{display:inline-block;border:0;cursor:pointer;font:700 15px var(--b);padding:12px 22px;border-radius:40px;background:var(--leaf);color:#fff!important;text-decoration:none;box-shadow:0 5px 0 var(--ink);transition:transform .12s,box-shadow .12s}
.btn:hover{transform:translateY(-2px);box-shadow:0 7px 0 var(--ink)}
.btn:active{transform:translateY(4px);box-shadow:0 1px 0 var(--ink)}
.btn.alt{background:#fff;color:var(--ink)!important;box-shadow:0 5px 0 var(--line);border:1.5px solid var(--line)}
:focus-visible{outline:3px solid var(--lime);outline-offset:3px}
.hero{display:grid;grid-template-columns:1fr 1.05fr;gap:16px;align-items:center;padding-block:32px}
.hero>*{min-width:0}
.hero p{font-size:1.15rem;color:var(--muted);max-width:44ch;margin-block:18px 28px}
.row{display:flex;gap:14px;flex-wrap:wrap}
#stage{position:relative;height:clamp(340px,48vw,520px);touch-action:pan-y;cursor:grab}
#stage canvas{display:block}
.hint{position:absolute;bottom:0;width:100%;text-align:center;font-size:.8rem;color:var(--muted)}
@media(max-width:820px){.hero{grid-template-columns:1fr}}
section{padding-block:64px;scroll-margin-top:70px}
.lead{color:var(--muted);max-width:56ch;margin-top:10px}
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:40px;perspective:1200px}
@media(max-width:860px){.plans{grid-template-columns:1fr}}
.plan{background:#fff;border:1.5px solid var(--line);border-radius:26px;padding:26px;display:flex;flex-direction:column;gap:14px;transform-style:preserve-3d;transition:transform .2s;box-shadow:0 24px 40px -22px rgba(11,51,18,.28)}
.plan.on{border-color:var(--leaf);background:var(--mist)}
.orb{width:74px;height:74px;border-radius:50%;transform:translateZ(46px);box-shadow:0 16px 18px -8px rgba(11,51,18,.4),inset -9px -11px 18px rgba(0,0,0,.28),inset 8px 9px 14px rgba(255,255,255,.5)}
.price{font:700 2rem var(--d);transform:translateZ(28px);font-variant-numeric:tabular-nums}
.price small{font:500 .85rem var(--b);color:var(--muted)}
.plan ul{margin:0;padding-left:18px;color:var(--muted);flex:1}
.band{background:var(--mist)}
.ringbox{perspective:1300px;height:330px;position:relative;margin-top:24px;overflow:hidden;touch-action:pan-y}
#ring{position:absolute;left:50%;top:40px;width:200px;height:250px;margin-left:-100px;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.bite{position:absolute;inset:0;background:#fff;border:1.5px solid var(--line);border-radius:22px;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;font:inherit;color:var(--ink);cursor:pointer;backface-visibility:hidden;transition:opacity .5s}
.bite.on{border:3px solid var(--leaf)}
.bite b{font:700 1.05rem/1.25 var(--d)}
.bite span{font-size:.85rem;color:var(--muted)}
.bite .orb{transform:none}
.ctl{display:flex;justify-content:center;align-items:center;gap:18px;margin-top:8px;flex-wrap:wrap}
#cap{text-align:center;max-width:52ch;margin:20px auto;min-height:3.4em}
.build{display:grid;grid-template-columns:1.4fr 1fr;gap:32px;margin-top:32px;align-items:start}
.build>*{min-width:0}
@media(max-width:820px){.build{grid-template-columns:1fr}}
fieldset{border:0;padding:0;margin:0 0 22px}
legend{font-weight:700;margin-bottom:8px}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chips input{position:absolute;opacity:0}
.chips span{display:block;padding:10px 18px;border:1.5px solid var(--line);border-radius:30px;cursor:pointer}
.chips input:checked+span{background:var(--leaf);border-color:var(--leaf);color:#fff}
.chips input:focus-visible+span{outline:3px solid var(--lime);outline-offset:2px}
.sum{background:var(--ink);color:#fff;border-radius:26px;padding:28px;box-shadow:0 30px 40px -24px rgba(11,51,18,.6)}
.sum dl{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;margin:18px 0}
.sum dt{opacity:.7}.sum dd{margin:0;text-align:right}
.sum .btn{width:100%;background:var(--lime);color:var(--ink)!important;box-shadow:0 5px 0 #4d760a}
#done{margin-top:14px;color:#d9f5a6}
footer{border-top:1px solid var(--line);padding-block:32px;color:var(--muted);font-size:.9rem}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}

.disc{position:relative}
#hv{position:absolute;left:50%;top:0;height:clamp(300px,40vw,440px);aspect-ratio:1;transform:translateX(-50%);border-radius:50%;object-fit:cover;z-index:2;opacity:0;pointer-events:none;transition:opacity .35s;border:6px solid #fff;box-shadow:0 18px 40px -18px rgba(15,61,23,.45);background:#eff9e1}
#hv.on{opacity:1}
.disc::before{content:"";position:absolute;left:50%;top:46%;width:min(100%,440px);aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle at 35% 30%,#f8fdf0,#dcf3b8 75%)}
#stage{z-index:1;height:clamp(300px,40vw,440px)}
#dish{position:relative;text-align:center;font:700 1.2rem var(--d);min-height:1.6em}
.picks{position:relative;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:10px}
.pick{border:1.5px solid var(--line);background:#fff;color:var(--ink);border-radius:30px;padding:6px 12px;font:500 13px var(--b);cursor:pointer}
.pick[aria-pressed=true]{background:var(--lime);border-color:var(--lime);font-weight:700}
.tabs{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:80px 22px;margin-top:90px;perspective:1200px}
.item{background:linear-gradient(#fff,var(--mist));border:1.5px solid var(--line);border-radius:30px;padding:0 20px 22px;text-align:center;transform-style:preserve-3d;transition:transform .2s;box-shadow:0 26px 36px -26px rgba(15,61,23,.35)}
.item img{width:190px;height:190px;object-fit:contain;margin:-64px auto 0;display:block;transform:translateZ(50px)}
img.photo{object-fit:cover;border-radius:50%}
.item p{color:var(--muted);font-size:.95rem}
.soon{display:inline-block;background:var(--lime);color:var(--ink);border-radius:30px;padding:5px 16px;font:700 .85rem var(--b)}
.seven{display:grid;grid-template-columns:repeat(7,1fr);gap:12px;margin-top:36px}
.slot{min-width:0;background:#fff;border:1.5px solid var(--line);border-radius:80px;padding:14px 6px 22px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px;min-height:210px}
.slot:nth-child(even){transform:translateY(22px)}
.slot img{width:100%;max-width:120px;aspect-ratio:1;object-fit:contain}
.slot i{width:80%;max-width:90px;aspect-ratio:1;border-radius:50%;border:2px dashed var(--lime);display:grid;place-items:center;font:800 italic 1.8rem var(--d);color:var(--lime);margin-block:10px}
.slot b{font:700 .85rem/1.3 var(--d)}
@media(max-width:860px){.seven{grid-template-columns:repeat(2,1fr)}.slot:nth-child(even){transform:none}.slot{border-radius:50px}}
.cap{position:relative;text-align:center;min-height:112px}
.cap small{display:inline-block;font:700 .8rem var(--b);color:var(--leaf);letter-spacing:.14em;text-transform:uppercase}
.cap #dish{font:800 italic clamp(1.5rem,3vw,2.1rem)/1.15 var(--d);min-height:0}
.cap p#about{margin:4px auto 0;font-size:1rem}
.cap.in>*{animation:rise .6s cubic-bezier(.2,.8,.2,1) both}
.cap.in>:nth-child(2){animation-delay:.12s}.cap.in>:nth-child(3){animation-delay:.24s}
@keyframes rise{from{opacity:0;transform:translateY(24px);clip-path:inset(0 0 100% 0)}to{opacity:1;transform:none;clip-path:inset(0 0 -10% 0)}}
.player{position:relative;display:flex;align-items:center;gap:10px;margin-top:8px}
.bars{flex:1;display:flex;gap:4px;min-width:0}
.bar{flex:1;min-width:0;height:24px;border:0;padding:9px 0;background:none;cursor:pointer}
.bar span{display:block;height:6px;border-radius:6px;background:#cfe9a8;overflow:hidden}
.bar i{display:block;height:100%;width:100%;background:var(--leaf);transform-origin:left;transform:scaleX(0)}
.disc::before{animation:pulse 4.2s ease-in-out infinite}
@keyframes pulse{50%{transform:translate(-50%,-50%) scale(1.05)}}
@media(prefers-reduced-motion:reduce){.cap.in>*,.disc::before{animation:none}}
</style>

<header><nav class="wrap"><img src="" alt="Jog & Eat. Eat healthy, stay fit">
<div class="links"><a href="#why">Why us</a><a href="#menu">Menu</a><a href="#track">Tracker</a><a href="#seven">7 Bite Ã‚Â· Soon</a><a class="btn" href="#join">Enquire</a></div></nav></header>
<main><div class="bg3d" aria-hidden="true"><i></i><i></i><i></i></div>
<div class="wrap hero">
<div>
<h1>Healthy breakfast that's <em class="l">never boring.</em></h1>
<p>Oats, juices, smoothies and salads on a monthly plan, for Bangalore's morning joggers and apartment communities.</p>
<div class="row"><a class="btn" href="#menu">Explore the menu</a><a class="btn alt" href="#join">Enquire now</a></div>
</div>
<div class="disc"><video id="hv" muted playsinline preload="auto" poster="" src="" aria-label="Chocolate shavings falling on a bowl of chocolate oats with banana"></video><div id="stage" role="img" aria-label="3D view of the selected dish. Drag to spin."></div><div class="cap" id="cap"><small id="kind"></small><div id="dish"></div><p id="about"></p></div><div class="player"><button class="pick" id="play" type="button">Pause</button><div class="bars" id="bars"></div></div></div>
</div>
<section id="why" class="wrap">
<h2>Why <em class="l">choose us</em></h2>
<div class="why-video-showcase" aria-label="Healthy mornings for every lifestyle">
<article class="why-video-row">
<figure class="why-video-frame"><video width="848" height="480" autoplay loop muted playsinline preload="metadata" loading="lazy" aria-hidden="true"><source src="${societiesVp9Url}" type='video/webm; codecs="vp9, opus"'><source src="${societiesVp8Url}" type='video/webm; codecs="vp8"'></video></figure>
<div class="why-video-copy"><span class="why-video-kicker">For communities</span><h3>Better mornings, shared together</h3><p>Bring fresh, balanced breakfasts closer to your community and make nourishing starts easier for neighbors and families.</p></div>
</article>
<article class="why-video-row">
<div class="why-video-copy"><span class="why-video-kicker">For active days</span><h3>Fuel your next milestone</h3><p>Wholesome meals help athletes stay fueled through training and keep a balanced recovery routine within reach.</p></div>
<figure class="why-video-frame"><video width="848" height="480" autoplay loop muted playsinline preload="metadata" loading="lazy" aria-hidden="true"><source src="${athletesVp9Url}" type='video/webm; codecs="vp9, opus"'><source src="${athletesVp8Url}" type='video/webm; codecs="vp8"'></video></figure>
</article>
<article class="why-video-row">
<figure class="why-video-frame"><video width="848" height="480" autoplay loop muted playsinline preload="metadata" loading="lazy" aria-hidden="true"><source src="${gymVp9Url}" type='video/webm; codecs="vp9, opus"'><source src="${gymVp8Url}" type='video/webm; codecs="vp8"'></video></figure>
<div class="why-video-copy"><span class="why-video-kicker">For training routines</span><h3>Nourish every rep</h3><p>Make everyday nutrition simpler with satisfying, protein-conscious choices that fit alongside your gym routine.</p></div>
</article>
<article class="why-video-row">
<div class="why-video-copy"><span class="why-video-kicker">For busy mornings</span><h3>A better start, without the rush</h3><p>A ready-to-enjoy, balanced breakfast keeps good food close and leaves more time for everything else in your day.</p></div>
<figure class="why-video-frame"><video width="848" height="480" autoplay loop muted playsinline preload="metadata" loading="lazy" aria-hidden="true"><source src="${busyPeopleVp9Url}" type='video/webm; codecs="vp9, opus"'><source src="${busyPeopleVp8Url}" type='video/webm; codecs="vp8"'></video></figure>
</article>
</div>
<div class="badges"><span class="soon">Balanced breakfast concept</span><span class="soon">Coconut milk based</span><span class="soon">Monthly subscription</span></div>
</section>
<section id="menu" class="band"><div class="wrap">
<h2>Our <em class="l">menu</em></h2>
<p class="lead">Browse our oats, toasts, smoothies, juices, and salads. The carousel moves automatically—use the arrows to explore.</p>
<div class="cf" id="cf" aria-roledescription="carousel"></div>
<div class="ctl"><button class="pick" id="pv" type="button" aria-label="Previous menu item">&larr;</button><button class="pick" id="pp" type="button" aria-label="Pause menu carousel">Pause</button><button class="pick" id="nx" type="button" aria-label="Next menu item">&rarr;</button></div>
<p style="text-align:center;margin-top:18px"><span class="soon">Complimentary</span> nut-stuffed dates with every order.</p>
</div></section>
<section id="track" class="wrap">
<h2>Calorie &amp; protein <em class="l">tracker</em></h2>
<p class="lead">Set your daily goal, log what you eat and watch the bars fill. Values for our dishes are rough estimates, not medical advice.</p>
<div class="tk r">
<div><h3>Today's goal</h3><div class="row"><label>Calories (kcal)<input id="gk" type="number" min="0" value="2000"></label><label>Protein (g)<input id="gp" type="number" min="0" value="80"></label></div>
<h3>Add from our menu</h3><div class="row"><label style="flex:3">Dish<select id="ti"></select></label><label style="flex:1;min-width:70px">Qty<input id="tq" type="number" min="1" value="1"></label><button class="btn" id="ta" type="button">Add</button></div>
<h3>Or something else</h3><div class="row"><label style="flex:2">Food<input id="cn" placeholder="e.g. Boiled eggs"></label><label>kcal<input id="ck" type="number" min="0"></label><label>Protein g<input id="cp" type="number" min="0"></label><button class="btn alt" id="cb" type="button">Add</button></div></div>
<div><div class="meter"><small>Calories</small><br><b id="tk">0</b> <small id="tks"></small><div class="track"><i id="bk"></i></div></div>
<div class="meter"><small>Protein</small><br><b id="tp">0 g</b> <small id="tps"></small><div class="track"><i id="bp"></i></div></div>
<h3>Logged today</h3><ul id="tl"></ul><button class="btn alt" id="tr" type="button" style="margin-top:14px">Clear day</button></div>
</div>
</section>
<section id="seven" class="poster"><div class="wrap"><div class="cs">
<span class="soon">Coming soon</span>
<h2>7 <em>Bite</em></h2>
<p>Seven new healthy breakfast bites are on the way. Stay hungry.</p>
<div class="dots" aria-hidden="true"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i></div>
<a class="btn" href="#join">Notify me</a>
</div></div></section>
<section id="faq" class="faq-section" aria-labelledby="faq-heading">
<div class="faq-inner">
<h2 id="faq-heading">Frequently Asked <em class="l">Questions</em></h2>
<p class="lead">Everything you need to know about our meals, subscriptions and delivery.</p>
<div class="faq-list" id="faq-list">
<details class="faq-item"><summary>How does the daily subscription model work?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>Our subscription puts your healthy eating routine on autopilot. Once subscribed via the Jog &amp; Eat app, you will receive your selected meals daily without having to place recurring orders manually. You pay for the exact number of days you subscribe for and can choose any duration from 1 to 180 days. Your plan is fully flexible, allowing you to skip or swap meals at any time.</p></div></details>
<details class="faq-item"><summary>What does “No meal repeats” mean?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>To avoid palate fatigue, we run a rotating menu of over 50 fresh, nutrient-rich meals like smoothie bowls, overnight soaked oats, chia puddings, gourmet toasts and many more. This ensures you never have to eat the same meal twice during a standard monthly plan cycle.</p></div></details>
<details class="faq-item"><summary>How do I swap a meal if I don’t want tomorrow’s menu option?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>Swapping is simple and fast. Open the Jog &amp; Eat app, navigate to the “My Meals” tab, tap “Swap” on the order card, and select from the available swap options for that day. Please make swaps before the 11:00 PM cut-off time the night before.</p></div></details>
<details class="faq-item"><summary>How do I skip a delivery?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>If you’re heading out, eating out, or want to skip a day, tap the “Skip” button on your upcoming meal card in the app. Your subscription day rolls over automatically so you don’t lose any money or order. Please submit your skip before the 11:00 PM cut-off time the night before.</p></div></details>
<details class="faq-item"><summary>What is the cut-off time for skips and swaps?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>To ensure freshness and avoid food wastage, the cut-off time for skips and swaps is 11:00 PM on the night before your scheduled delivery.</p></div></details>
<details class="faq-item"><summary>Can I pause my subscription when going on vacation?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>Instead of pausing, you can skip your meals for the days you are away. If you run out of skips, you can request additional skips by reaching out to our support team.</p></div></details>
<details class="faq-item"><summary>Where do you deliver in Bangalore?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>We currently serve the following areas in Bangalore:</p><ul><li>HSR Layout</li><li>Koramangala</li><li>BTM Layout</li><li>JP Nagar &amp; Jayanagar (select parts)</li><li>Bellandur, Kasavanahalli, Kudlu Gate, and Haralur</li></ul><p>We are constantly expanding our micro-kitchen network to cover more sectors in Bangalore.</p></div></details>
<details class="faq-item"><summary>What delivery slots are available?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>We offer multiple preferred 1-hour breakfast delivery slots from 5:00 AM to 10:00 AM. You can choose and update your slot inside the app.</p></div></details>
<details class="faq-item"><summary>Is there a delivery fee?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>All subscription orders come with 100% free delivery inside our service zones. The price you see is the price you pay, with no hidden service fees, delivery charges, or convenience fees.</p></div></details>
<details class="faq-item"><summary>Can I update my delivery address or slot details?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>Yes. You can update your delivery address and slot details directly from the app. Please save any changes before the 11:00 PM cut-off time the night before.</p></div></details>
<details class="faq-item"><summary>Are your meals pre-cooked, frozen, or reheated?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>Never. We do not use frozen meals or central commercial kitchens that pre-package food days in advance. All Jog &amp; Eat breakfast bowls are prepared fresh in our hyperlocal micro-kitchens, serving a tight 2km radius. This ensures maximum nutritional integrity and no compromise on taste.</p></div></details>
<details class="faq-item"><summary>How large are the portion sizes?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>Jog &amp; Eat serves full, generous portions. Our average meal bowl is 500ml+ of nutrition-rich food, designed to keep you satiated and energized through your meetings and commutes without needing mid-morning snacks.</p></div></details>
<details class="faq-item"><summary>How do you guarantee quality and trust?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>Trust is built on clarity and quality. Our full macros and ingredients list shows every ingredient and the exact calorie and macronutrient breakdown in-app before you order, with no hidden junk or chemical preservatives. We use premium, fresh ingredients sourced locally and prepare meals fresh every morning in our local kitchens.</p></div></details>
<details class="faq-item"><summary>Can I customize meals for dietary preferences or allergies?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>You can select lactose-free, dairy-free, and gluten-free options inside the app during setup. If you have specific food allergies or custom requests, mention them in the additional notes section so our kitchen team can review your needs.</p></div></details>
<details class="faq-item"><summary>Do your meals contain artificial preservatives?<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-answer"><p>Because we prepare and deliver meals in real time, we do not use artificial chemical preservatives, artificial colors, or additives. We use fresh ingredients sourced locally.</p></div></details>
</div>
</div>
</section>
<section id="join" class="wrap">
<h2>Send us an <em class="l">enquiry</em></h2>
<p class="lead">Tell us who you are and we will get back with details for your morning.</p>
<form class="enq" id="enq">
<label>Name<input required name="name" autocomplete="name"></label>
<label>Phone<input required name="phone" type="tel" autocomplete="tel"></label>
<label>Email<input name="email" type="email" autocomplete="email"></label>
<label>I am a<select name="who"><option>Society / apartment community</option><option>Athlete</option><option>Gym member</option><option>Busy professional</option></select></label>
<label class="full">Society / area in Bangalore<input name="area"></label>
<label class="full">Message<textarea name="msg" rows="4"></textarea></label>
<div class="full"><button class="btn" type="submit">Send enquiry</button><p id="ok" aria-live="polite" style="margin-top:12px;font-weight:700"></p></div>
</form>
</section>
</main>
<footer class="fl"><div class="wrap"><div class="fg">
<div><h4>Jog &amp; Eat</h4><p>Eat healthy, stay fit.<br>Bangalore</p></div>
<div><h4>Explore</h4><ul><li><a href="#why">Why choose us</a></li><li><a href="#menu">Menu</a></li><li><a href="#seven">7 Bite</a></li><li><a href="#join">Enquiry</a></li></ul></div>
<div><h4>For</h4><ul><li>Societies</li><li>Athletes</li><li>Gym people</li><li>Busy people</li></ul></div>
<div><h4>Menu</h4><ul><li><a href="#menu">Oats &amp; toasts</a></li><li><a href="#menu">Smoothies</a></li><li><a href="#menu">Juices</a></li><li><a href="#menu">Salads</a></li></ul></div>
</div><p class="copy">Ã‚Â© 2026 Jog &amp; Eat. Prototype page: enquiries are not sent anywhere yet.</p></div></footer>


`;
