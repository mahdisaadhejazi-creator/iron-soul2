// PARTICLES
const pc=document.getElementById("pc"),pctx=pc.getContext("2d");
pc.width=window.innerWidth;pc.height=window.innerHeight;
window.addEventListener("resize",()=>{pc.width=window.innerWidth;pc.height=window.innerHeight;});
const parts=[];
for(let i=0;i<50;i++)parts.push({x:Math.random()*pc.width,y:Math.random()*pc.height,size:Math.random()*1.4+.3,sx:(Math.random()-.5)*.2,sy:(Math.random()-.5)*.2,op:Math.random()*.25+.06,col:Math.random()>.5?"rgba(212,175,55,":"rgba(184,134,11,"});
function animP(){pctx.clearRect(0,0,pc.width,pc.height);parts.forEach(p=>{p.x+=p.sx;p.y+=p.sy;if(p.x<0||p.x>pc.width||p.y<0||p.y>pc.height){p.x=Math.random()*pc.width;p.y=Math.random()*pc.height;}pctx.beginPath();pctx.arc(p.x,p.y,p.size,0,Math.PI*2);pctx.fillStyle=p.col+p.op+")";pctx.fill();});requestAnimationFrame(animP);}animP();

// CONFETTI
function fireConfetti(el){const c=el.getContext("2d");const ps=[];const cols=["#d4af37","#f5d06e","#22c55e","#3b82f6","#a855f7","#b8860b"];for(let i=0;i<50;i++)ps.push({x:Math.random()*300,y:Math.random()*380-200,s:Math.random()*5+3,col:cols[Math.floor(Math.random()*cols.length)],sx:(Math.random()-.5)*4,sy:Math.random()*4+2,op:1,rot:Math.random()*360,rs:(Math.random()-.5)*5});let f=0;function d(){if(f>75){c.clearRect(0,0,300,380);return;}c.clearRect(0,0,300,380);ps.forEach(p=>{p.x+=p.sx;p.y+=p.sy;p.sy+=.1;p.op-=.013;p.rot+=p.rs;if(p.op<=0)return;c.save();c.globalAlpha=p.op;c.translate(p.x,p.y);c.rotate(p.rot*Math.PI/180);c.fillStyle=p.col;c.fillRect(-p.s/2,-p.s/2,p.s,p.s);c.restore();});f++;requestAnimationFrame(d);}d();}

// SPLASH — يختفي بعد 3 ثواني
setTimeout(()=>{
  const s=document.getElementById("splash");
  s.classList.add("hidden");
},3000);

// MOBILE SIDEBAR — z-index مضبوط
function toggleSidebar(){const sb=document.getElementById("sidebar"),ov=document.getElementById("sb-overlay");sb.classList.toggle("open");ov.classList.toggle("show");}
function closeSidebar(){document.getElementById("sidebar").classList.remove("open");document.getElementById("sb-overlay").classList.remove("show");}
function setBN(btn){document.querySelectorAll(".bn-btn").forEach(b=>b.classList.remove("active"));if(btn)btn.classList.add("active");}

// ANDROID BACK
window.addEventListener("popstate",()=>{
  const sb=document.getElementById("sidebar"),lvl=document.getElementById("lvlup"),leg=document.getElementById("legendary-popup");
  if(sb.classList.contains("open")){closeSidebar();history.pushState({},"",location.href);return;}
  if(lvl.classList.contains("show")){lvl.classList.remove("show");history.pushState({},"",location.href);return;}
  if(leg.classList.contains("show")){leg.classList.remove("show");history.pushState({},"",location.href);return;}
  const activePage=document.querySelector(".page.active");
  if(activePage&&activePage.id!=="page-dashboard"){G("dashboard",null);history.pushState({},"",location.href);return;}
});
history.pushState({},"",location.href);

// DATA
const SK="fitpro_v62";
const MONTHS_AR=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const DAYS_AR=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const PRESETS=[{name:"شيك التضخيم",cal:720,prot:42,carb:88,fat:22},{name:"رز ودجاج",cal:650,prot:45,carb:75,fat:14},{name:"فطور",cal:520,prot:28,carb:60,fat:18},{name:"ساندويتش",cal:360,prot:14,carb:38,fat:17},{name:"بيض x3",cal:210,prot:18,carb:2,fat:14},{name:"تونة",cal:180,prot:35,carb:0,fat:4}];

const CLASSES=[
  {id:"warrior",name:"Warrior",icon:"⚔️",desc:"الصالة أولاً",color:"rgba(249,115,22,.08)",border:"rgba(249,115,22,.3)",textColor:"#fdba74",emoji:"⚔️",perks:["XP التمارين ×1.3","PR Bonus +50","بروتين +20g"],mods:{xpWorkoutMult:1.3,prBonus:50}},
  {id:"monk",name:"Monk",icon:"🧘",desc:"الانضباط والتركيز",color:"rgba(59,130,246,.08)",border:"rgba(59,130,246,.3)",textColor:"#93c5fd",emoji:"🧘",perks:["Focus XP ×2","Quest +20%"],mods:{focusXpMult:2,questXpMult:1.2}},
  {id:"scholar",name:"Scholar",icon:"📚",desc:"المحارب الذكي",color:"rgba(168,85,247,.08)",border:"rgba(168,85,247,.3)",textColor:"#c084fc",emoji:"📚",perks:["Focus XP ×2.5","Weekly +30%"],mods:{focusXpMult:2.5}},
  {id:"beast",name:"Beast",icon:"🦁",desc:"لا حدود",color:"rgba(239,68,68,.08)",border:"rgba(239,68,68,.3)",textColor:"#fca5a5",emoji:"🦁",perks:["كل XP ×1.2","Boss XP ×2"],mods:{globalXpMult:1.2,bossXpMult:2}},
  {id:"balanced",name:"Balanced",icon:"⚖️",desc:"توازن كامل",color:"rgba(34,197,94,.08)",border:"rgba(34,197,94,.3)",textColor:"#86efac",emoji:"⚖️",perks:["Legendary XP ×1.5"],mods:{legendaryXpMult:1.5}},
];

const ACHIEVEMENTS=[
  {id:"a1",name:"أول خطوة",desc:"افتح التطبيق",icon:"👣",rarity:"common",secret:false,check:s=>true},
  {id:"a2",name:"أول وجبة",desc:"سجّل أول وجبة",icon:"🍽️",rarity:"common",secret:false,check:s=>s.meals.length>=1},
  {id:"a3",name:"أول تمرين",desc:"سجّل أول تمرين",icon:"🏋️",rarity:"common",secret:false,check:s=>s.workouts.length>=1},
  {id:"a4",name:"أول وزن",desc:"سجّل وزنك",icon:"⚖️",rarity:"common",secret:false,check:s=>s.wLogs.length>=1},
  {id:"a5",name:"ترطيب",desc:"اشرب 2 لتر",icon:"💧",rarity:"common",secret:false,check:s=>s.water>=2},
  {id:"a6",name:"100 XP",desc:"اكسب 100 XP",icon:"⚡",rarity:"common",secret:false,check:s=>s.lxp>=100},
  {id:"a7",name:"أول نوم",desc:"سجّل نومك",icon:"😴",rarity:"common",secret:false,check:s=>s.sLogs.length>=1},
  {id:"a8",name:"أول مزاج",desc:"سجّل مزاجك",icon:"😊",rarity:"common",secret:false,check:s=>s.moodLogs.length>=1},
  {id:"n1",name:"محارب البروتين",desc:"حقق هدف البروتين",icon:"💪",rarity:"rare",secret:false,check:s=>s.protein>=s.cfg.prot},
  {id:"n2",name:"5 وجبات",desc:"5 وجبات في يوم",icon:"🥗",rarity:"rare",secret:false,check:s=>s.meals.length>=5},
  {id:"n3",name:"90% سعرات",desc:"بلغ 90% السعرات",icon:"🔥",rarity:"rare",secret:false,check:s=>s.calories>=s.cfg.cal*.9},
  {id:"n4",name:"4 لتر ماء",desc:"اشرب 4 لتر",icon:"🌊",rarity:"rare",secret:false,check:s=>s.water>=4},
  {id:"n5",name:"ملك الكارب",desc:"كارب 300g+",icon:"🍚",rarity:"rare",secret:false,check:s=>s.carbs>=300},
  {id:"n6",name:"50 وجبة",desc:"سجّل 50 وجبة",icon:"🍱",rarity:"epic",secret:false,check:s=>s.totalMeals>=50},
  {id:"n7",name:"200 وجبة",desc:"سجّل 200 وجبة",icon:"👨‍🍳",rarity:"epic",secret:false,check:s=>s.totalMeals>=200},
  {id:"n8",name:"5 لتر",desc:"5 لتر في يوم",icon:"💦",rarity:"epic",secret:false,check:s=>s.water>=5},
  {id:"n9",name:"ألف وجبة",desc:"1000 وجبة",icon:"🏆",rarity:"legendary",secret:false,check:s=>s.totalMeals>=1000},
  {id:"n10",name:"بروتين ×2",desc:"ضعف هدف البروتين",icon:"💎",rarity:"legendary",secret:false,check:s=>s.protein>=s.cfg.prot*2},
  {id:"w1",name:"أول PR",desc:"رقم قياسي أول",icon:"🏆",rarity:"rare",secret:false,check:s=>Object.keys(s.prs).length>=1},
  {id:"w2",name:"5 PRs",desc:"5 أرقام قياسية",icon:"🔥",rarity:"epic",secret:false,check:s=>Object.keys(s.prs).length>=5},
  {id:"w3",name:"10 PRs",desc:"10 أرقام قياسية",icon:"💎",rarity:"legendary",secret:false,check:s=>Object.keys(s.prs).length>=10},
  {id:"w4",name:"ألف كيلو",desc:"1000 كجم حجم",icon:"🦾",rarity:"epic",secret:false,check:s=>s.totalVol>=1000},
  {id:"w5",name:"10k كيلو",desc:"10,000 كجم حجم",icon:"🏋️",rarity:"legendary",secret:false,check:s=>s.totalVol>=10000},
  {id:"w6",name:"10 تمارين",desc:"10 تمارين إجمالي",icon:"💪",rarity:"rare",secret:false,check:s=>s.totalWorkouts>=10},
  {id:"w7",name:"50 تمرين",desc:"50 تمرين",icon:"⚔️",rarity:"epic",secret:false,check:s=>s.totalWorkouts>=50},
  {id:"w8",name:"100 تمرين",desc:"100 تمرين",icon:"🌟",rarity:"legendary",secret:false,check:s=>s.totalWorkouts>=100},
  {id:"w9",name:"500 تمرين",desc:"500 تمرين",icon:"👑",rarity:"legendary",secret:false,check:s=>s.totalWorkouts>=500},
  {id:"w10",name:"5 عضلات",desc:"تمارين لـ 5 عضلات",icon:"🔱",rarity:"epic",secret:false,check:s=>{const ms=new Set(s.workouts.map(w=>w.m).filter(Boolean));return ms.size>=5;}},
  {id:"l1",name:"Level 5",desc:"وصل Level 5",icon:"🚀",rarity:"rare",secret:false,check:s=>getLevel(s.lxp).level>=5},
  {id:"l2",name:"Level 10",desc:"وصل Level 10",icon:"🔥",rarity:"epic",secret:false,check:s=>getLevel(s.lxp).level>=10},
  {id:"l3",name:"Level 25",desc:"وصل Level 25",icon:"⚔️",rarity:"epic",secret:false,check:s=>getLevel(s.lxp).level>=25},
  {id:"l4",name:"Level 50",desc:"وصل Level 50",icon:"👑",rarity:"legendary",secret:false,check:s=>getLevel(s.lxp).level>=50},
  {id:"l5",name:"Level 100",desc:"وصل Level 100",icon:"💎",rarity:"legendary",secret:false,check:s=>getLevel(s.lxp).level>=100},
  {id:"l6",name:"Level 200",desc:"وصل Level 200",icon:"🌌",rarity:"legendary",secret:false,check:s=>getLevel(s.lxp).level>=200},
  {id:"l7",name:"500 XP",desc:"اكسب 500 XP",icon:"💫",rarity:"rare",secret:false,check:s=>s.lxp>=500},
  {id:"l8",name:"1,000 XP",desc:"اكسب 1,000 XP",icon:"💎",rarity:"legendary",secret:false,check:s=>s.lxp>=1000},
  {id:"l9",name:"5,000 XP",desc:"اكسب 5,000 XP",icon:"🌟",rarity:"legendary",secret:false,check:s=>s.lxp>=5000},
  {id:"l10",name:"10,000 XP",desc:"اكسب 10,000 XP",icon:"♾️",rarity:"legendary",secret:false,check:s=>s.lxp>=10000},
  {id:"st1",name:"يومان",desc:"Streak يومان",icon:"✌️",rarity:"common",secret:false,check:s=>s.streak>=2},
  {id:"st2",name:"3 أيام",desc:"3 أيام Streak",icon:"🔥",rarity:"rare",secret:false,check:s=>s.streak>=3},
  {id:"st3",name:"أسبوع نار",desc:"7 أيام Streak",icon:"🌋",rarity:"legendary",secret:false,check:s=>s.streak>=7},
  {id:"st4",name:"أسبوعان",desc:"14 يوم",icon:"💪",rarity:"legendary",secret:false,check:s=>s.streak>=14},
  {id:"st5",name:"شهر كامل",desc:"30 يوم",icon:"🏆",rarity:"legendary",secret:false,check:s=>s.streak>=30},
  {id:"sl1",name:"نوم ممتاز",desc:"8+ ساعات",icon:"😴",rarity:"rare",secret:false,check:s=>s.sLogs.some(l=>l.h>=8)},
  {id:"sl2",name:"Recovery ممتاز",desc:"جودة 5/5",icon:"💤",rarity:"rare",secret:false,check:s=>s.sLogs.some(l=>l.q>=5)},
  {id:"sl3",name:"7 أيام نوم",desc:"سجّل نومك 7 أيام",icon:"🌙",rarity:"epic",secret:false,check:s=>s.sLogs.length>=7},
  {id:"sl4",name:"30 يوم نوم",desc:"سجّل نومك 30 يوم",icon:"⭐",rarity:"legendary",secret:false,check:s=>s.sLogs.length>=30},
  {id:"f1",name:"أول تركيز",desc:"أكمل جلسة أولى",icon:"🎯",rarity:"common",secret:false,check:s=>s.focusSessions>=1},
  {id:"f2",name:"3 جلسات",desc:"3 جلسات تركيز",icon:"🧠",rarity:"rare",secret:false,check:s=>s.focusSessions>=3},
  {id:"f3",name:"Deep Worker",desc:"10 جلسات",icon:"💡",rarity:"epic",secret:false,check:s=>s.focusSessions>=10},
  {id:"f4",name:"ساعة تركيز",desc:"60 دقيقة تركيز",icon:"⏱️",rarity:"epic",secret:false,check:s=>s.focusMins>=60},
  {id:"f5",name:"50 جلسة",desc:"50 جلسة إجمالي",icon:"🍅",rarity:"legendary",secret:false,check:s=>s.totalFocusSessions>=50},
  {id:"ld1",name:"Legendary Day",desc:"أول Legendary Day",icon:"🌟",rarity:"legendary",secret:false,check:s=>(s.legendaryDays||0)>=1},
  {id:"ld2",name:"3 Legendary",desc:"3 Legendary Days",icon:"🔮",rarity:"legendary",secret:false,check:s=>(s.legendaryDays||0)>=3},
  {id:"ld3",name:"7 Legendary",desc:"7 Legendary Days",icon:"💎",rarity:"legendary",secret:false,check:s=>(s.legendaryDays||0)>=7},
  {id:"m1",name:"مزاج أسطوري",desc:"🔥 5 مرات",icon:"🔥",rarity:"rare",secret:false,check:s=>s.moodLogs.filter(m=>m.mood===5).length>=5},
  {id:"m2",name:"7 أيام مزاج",desc:"سجّل مزاجك 7 أيام",icon:"📊",rarity:"rare",secret:false,check:s=>s.moodLogs.length>=7},
  {id:"c1",name:"Warrior Path",desc:"العب كـ Warrior",icon:"⚔️",rarity:"rare",secret:false,check:s=>s.cfg.selectedClass==="warrior"},
  {id:"c2",name:"Monk Path",desc:"العب كـ Monk",icon:"🧘",rarity:"rare",secret:false,check:s=>s.cfg.selectedClass==="monk"},
  {id:"c3",name:"Scholar Path",desc:"العب كـ Scholar",icon:"📚",rarity:"rare",secret:false,check:s=>s.cfg.selectedClass==="scholar"},
  {id:"c4",name:"Beast Path",desc:"العب كـ Beast",icon:"🦁",rarity:"rare",secret:false,check:s=>s.cfg.selectedClass==="beast"},
  {id:"c5",name:"Class Changer",desc:"غيّر الـ Class 3 مرات",icon:"🔄",rarity:"epic",secret:false,check:s=>(s.classChanges||0)>=3},
  {id:"x1",name:"وزن منتظم",desc:"سجّل وزنك 7 أيام",icon:"📈",rarity:"rare",secret:false,check:s=>s.wLogs.length>=7},
  {id:"x2",name:"وزن شهري",desc:"سجّل وزنك 30 يوم",icon:"📊",rarity:"epic",secret:false,check:s=>s.wLogs.length>=30},
  {id:"x3",name:"Boss Hunter",desc:"هزم Boss",icon:"👹",rarity:"epic",secret:false,check:s=>Object.values(s.bossProgress||{}).some(v=>v>=5)},
  {id:"x4",name:"Skill Master",desc:"افتح 5 مهارات",icon:"🌳",rarity:"epic",secret:false,check:s=>s.unlockedSkills.length>=5},
  {id:"x5",name:"اليوم المثالي",desc:"حقق هدف XP اليومي",icon:"🎯",rarity:"epic",secret:false,check:s=>s.txp>=(s.cfg.xpd||200)},
  {id:"x6",name:"نشاط متنوع",desc:"كل الأنشطة في يوم",icon:"🎭",rarity:"epic",secret:false,check:s=>s.meals.length>=1&&s.workouts.length>=1&&s.sLogs.length>=1&&s.moodLogs.length>=1},
  {id:"x7",name:"Memory Maker",desc:"5 ذكريات",icon:"💫",rarity:"rare",secret:false,check:s=>s.memories.length>=5},
  {id:"x8",name:"Iron Will",desc:"Streak 30 يوم",icon:"🔱",rarity:"legendary",secret:false,check:s=>s.streak>=30},
  {id:"x9",name:"أسبوع مثالي",desc:"هدف XP الأسبوعي",icon:"🌟",rarity:"legendary",secret:false,check:s=>s.wxp>=(s.cfg.xpw||1300)},
  {id:"x10",name:"Comeback",desc:"عودة بعد انقطاع",icon:"🔄",rarity:"rare",secret:false,check:s=>(s.comebackUsed||0)>=1},
  // SECRET (18)
  {id:"s1",name:"???",desc:"اكتشف السر",icon:"🌙",rarity:"secret",secret:true,realName:"ليلة المحارب",realDesc:"تمرين بعد منتصف الليل",check:s=>s.workouts.some(w=>w.lateNight)},
  {id:"s2",name:"???",desc:"اكتشف السر",icon:"💎",rarity:"secret",secret:true,realName:"عاشق البروتين",realDesc:"بروتين 200g+",check:s=>s.protein>=200},
  {id:"s3",name:"???",desc:"اكتشف السر",icon:"⚡",rarity:"secret",secret:true,realName:"الطاقة الخارقة",realDesc:"500 XP في يوم",check:s=>s.txp>=500},
  {id:"s4",name:"???",desc:"اكتشف السر",icon:"🌊",rarity:"secret",secret:true,realName:"محارب النوم",realDesc:"9+ ساعات نوم",check:s=>s.sLogs.some(l=>l.h>=9)},
  {id:"s5",name:"???",desc:"اكتشف السر",icon:"🦅",rarity:"secret",secret:true,realName:"الصقر",realDesc:"Streak 14 يوم",check:s=>s.streak>=14},
  {id:"s6",name:"???",desc:"اكتشف السر",icon:"🔮",rarity:"secret",secret:true,realName:"Pomodoro Master",realDesc:"5 Pomodoro متتالية",check:s=>s.maxConsecPomodoro>=5},
  {id:"s7",name:"???",desc:"اكتشف السر",icon:"🌺",rarity:"secret",secret:true,realName:"يوم الكمال",realDesc:"Legendary Day + مزاج أسطوري",check:s=>s._moodAndLegendary},
  {id:"s8",name:"???",desc:"اكتشف السر",icon:"🎭",rarity:"secret",secret:true,realName:"التوازن",realDesc:"كل الأنشطة + تركيز",check:s=>s.meals.length>=1&&s.workouts.length>=1&&s.sLogs.length>=1&&s.moodLogs.length>=1&&s.focusSessions>=1},
  {id:"s9",name:"???",desc:"اكتشف السر",icon:"🏔️",rarity:"secret",secret:true,realName:"قمة الجبل",realDesc:"Level 50 + Streak 30",check:s=>getLevel(s.lxp).level>=50&&s.streak>=30},
  {id:"s10",name:"???",desc:"اكتشف السر",icon:"🌑",rarity:"secret",secret:true,realName:"ساعة الصفر",realDesc:"3 تمارين في يوم",check:s=>s.workouts.length>=3},
  {id:"s11",name:"???",desc:"اكتشف السر",icon:"🧊",rarity:"secret",secret:true,realName:"الجليد",realDesc:"5 لتر ماء",check:s=>s.water>=5},
  {id:"s12",name:"???",desc:"اكتشف السر",icon:"🔱",rarity:"secret",secret:true,realName:"Titan",realDesc:"Level 100",check:s=>getLevel(s.lxp).level>=100},
  {id:"s13",name:"???",desc:"اكتشف السر",icon:"👁️",rarity:"secret",secret:true,realName:"الشاهد",realDesc:"1000 XP في يوم",check:s=>s.txp>=1000},
  {id:"s14",name:"???",desc:"اكتشف السر",icon:"🌀",rarity:"secret",secret:true,realName:"الدوامة",realDesc:"10 وجبات في يوم",check:s=>s.meals.length>=10},
  {id:"s15",name:"???",desc:"اكتشف السر",icon:"🦋",rarity:"secret",secret:true,realName:"التحول",realDesc:"غيّر Build مرتين",check:s=>(s.classChanges||0)>=2},
  {id:"s16",name:"???",desc:"اكتشف السر",icon:"⚗️",rarity:"secret",secret:true,realName:"الكيمياء",realDesc:"كل الـ macros في يوم",check:s=>s.protein>=s.cfg.prot&&s.calories>=s.cfg.cal*.95&&s.fats>=s.cfg.fat*.9&&s.carbs>=s.cfg.carb*.9},
  {id:"s17",name:"???",desc:"اكتشف السر",icon:"🌙",rarity:"secret",secret:true,realName:"رسالة للمستقبل",realDesc:"Streak 100 يوم",check:s=>s.streak>=100},
  {id:"s18",name:"???",desc:"اكتشف السر",icon:"👼",rarity:"secret",secret:true,realName:"المحارب الكامل",realDesc:"أكمل كل الإنجازات",check:s=>ACHIEVEMENTS.filter(a=>!a.secret).every(a=>s.unlockedAch.includes(a.id))},
];

const DAILY_Q=[
  {id:"dq1",title:"3 وجبات",icon:"🍗",xp:30,trigger:"meal",check:s=>s.meals.length>=3},
  {id:"dq2",title:"هدف البروتين",icon:"💪",xp:40,trigger:"meal",check:s=>s.protein>=s.cfg.prot},
  {id:"dq3",title:"هدف الماء",icon:"💧",xp:25,trigger:"water",check:s=>s.water>=s.cfg.water},
  {id:"dq4",title:"سجّل تمرين",icon:"🏋️",xp:50,trigger:"workout",check:s=>s.workouts.length>=1},
  {id:"dq5",title:"سجّل وزنك",icon:"⚖️",xp:10,trigger:"weight",check:s=>s.wLogs.length>=1},
  {id:"dq6",title:"90% سعرات",icon:"🔥",xp:35,trigger:"meal",check:s=>s.calories>=s.cfg.cal*.9},
  {id:"dq7",title:"سجّل نومك",icon:"😴",xp:20,trigger:"sleep",check:s=>s.sLogs.length>0},
];
const RQ_POOL=[
  {id:"rq1",title:"3 لتر ماء",icon:"💧",xp:45,trigger:"water",check:s=>s.water>=3},
  {id:"rq2",title:"5 وجبات",icon:"🍽️",xp:55,trigger:"meal",check:s=>s.meals.length>=5},
  {id:"rq3",title:"بروتين 150g+",icon:"💪",xp:65,trigger:"meal",check:s=>s.protein>=150},
  {id:"rq4",title:"جلسة تركيز",icon:"🎯",xp:40,trigger:"focus",check:s=>s.focusSessions>=1},
  {id:"rq5",title:"سجّل مزاجك",icon:"😊",xp:20,trigger:"mood",check:s=>s.moodLogs.length>0},
  {id:"rq6",title:"تمرينان اليوم",icon:"🏋️",xp:70,trigger:"workout",check:s=>s.workouts.length>=2},
  {id:"rq7",title:"نوم 8+",icon:"😴",xp:50,trigger:"sleep",check:s=>s.sLogs.length>0&&s.sLogs[s.sLogs.length-1].h>=8},
  {id:"rq8",title:"سجّل PR",icon:"🏆",xp:90,trigger:"workout",check:s=>s.workouts.some(w=>w.isPR)},
  {id:"rq9",title:"4 لتر ماء",icon:"🌊",xp:55,trigger:"water",check:s=>s.water>=4},
  {id:"rq10",title:"جلستان تركيز",icon:"🧠",xp:60,trigger:"focus",check:s=>s.focusSessions>=2},
  {id:"rq11",title:"سجّل وزنك",icon:"⚖️",xp:25,trigger:"weight",check:s=>s.wLogs.length>=1},
  {id:"rq12",title:"وجبة 40g بروتين",icon:"🥩",xp:35,trigger:"meal",check:s=>s.meals.some(m=>m.p>=40)},
];
const WEEKLY_Q=[
  {id:"wq1",title:"5 تمارين",icon:"💪",xp:150,progress:s=>Math.min(5,s.wkWorkouts||0),target:5,trigger:"workout"},
  {id:"wq2",title:"Streak 7 أيام",icon:"🔥",xp:200,progress:s=>Math.min(7,s.streak),target:7,trigger:"any"},
  {id:"wq3",title:"Legendary Day",icon:"👑",xp:100,progress:s=>Math.min(1,s.legendaryDays||0),target:1,trigger:"any"},
  {id:"wq4",title:"5 جلسات تركيز",icon:"🎯",xp:120,progress:s=>Math.min(5,s.focusSessions||0),target:5,trigger:"focus"},
];
const SKILL_TREES=[
  {id:"disc",name:"Discipline",icon:"🧠",color:"#a855f7",skills:[{id:"sk1",name:"Iron Will",desc:"+10% XP",cost:1,requires:null},{id:"sk2",name:"Habit Lock",desc:"حماية Streak",cost:2,requires:"sk1"},{id:"sk3",name:"Mind of Steel",desc:"XP ×1.2",cost:3,requires:"sk2"}]},
  {id:"str",name:"Strength",icon:"💪",color:"#f97316",skills:[{id:"sk4",name:"Power Up",desc:"+25 XP لكل PR",cost:1,requires:null},{id:"sk5",name:"Volume King",desc:"XP الحجم",cost:2,requires:"sk4"},{id:"sk6",name:"Iron Beast",desc:"XP ×1.5",cost:4,requires:"sk5"}]},
  {id:"rec",name:"Recovery",icon:"💙",color:"#3b82f6",skills:[{id:"sk7",name:"Deep Sleep",desc:"XP ×1.3 نوم 8+",cost:1,requires:null},{id:"sk8",name:"Fast Recovery",desc:"تقليل Penalty",cost:2,requires:"sk7"},{id:"sk9",name:"Elite Recovery",desc:"Recovery +20",cost:3,requires:"sk8"}]},
  {id:"foc",name:"Focus",icon:"⚡",color:"#d4af37",skills:[{id:"sk10",name:"Laser Focus",desc:"+20 XP المهام",cost:1,requires:null},{id:"sk11",name:"Flow State",desc:"Focus XP ×1.5",cost:2,requires:"sk10"},{id:"sk12",name:"Legendary Mind",desc:"Legendary XP ×2",cost:4,requires:"sk11"}]},
];
const BOSSES=[
  {id:"b1",name:"😈 Dopamine Demon",desc:"تجنّب السكر 7 أيام",days:7,xp:500,badge:"🛡️ Sugar Slayer",maxProgress:7},
  {id:"b2",name:"💤 The Sleepless One",desc:"نَم 7+ ساعات 5 أيام",days:7,xp:400,badge:"😴 Sleep Master",maxProgress:5},
  {id:"b3",name:"🏋️ Discipline Crusher",desc:"10 تمارين في 14 يوم",days:14,xp:800,badge:"⚔️ Iron Warrior",maxProgress:10},
  {id:"b4",name:"👑 The Ascended",desc:"Legendary Day ×7",days:30,xp:2000,badge:"👑 Ascended One",maxProgress:7},
];
const ZONES=[
  {id:"z1",name:"Beginner Valley",icon:"🌱",desc:"بداية الرحلة",req:0,color:"rgba(34,197,94,.08)",border:"rgba(34,197,94,.25)"},
  {id:"z2",name:"Iron Arena",icon:"⚔️",desc:"منطقة المحاربين",req:10,color:"rgba(212,175,55,.08)",border:"rgba(212,175,55,.25)"},
  {id:"z3",name:"Titan Realm",icon:"🔱",desc:"للأقوياء فقط",req:25,color:"rgba(168,85,247,.08)",border:"rgba(168,85,247,.25)"},
  {id:"z4",name:"Mythic Dimension",icon:"🌌",desc:"الأسطوريون فقط",req:50,color:"rgba(212,175,55,.08)",border:"rgba(212,175,55,.38)"},
];
const EVO=[
  {name:"Beginner",icon:"🌱",minLevel:1,desc:"كل خطوة تبني الأساس",perks:["XP من كل نشاط"]},
  {name:"Survivor",icon:"🔦",minLevel:11,desc:"نجوت من التحديات الأولى",perks:["+10% XP المهام"]},
  {name:"Warrior",icon:"⚔️",minLevel:26,desc:"التدريب صار هويتك",perks:["+15% XP التمارين"]},
  {name:"Elite",icon:"🏆",minLevel:51,desc:"قلة يصلون هنا",perks:["+20% كل XP"]},
  {name:"Beast",icon:"🦁",minLevel:101,desc:"الوحش أُطلق",perks:["Boss XP ×1.5"]},
  {name:"Titan",icon:"🔱",minLevel:201,desc:"تجسيد الانضباط",perks:["XP ×1.3"]},
  {name:"Legend",icon:"⭐",minLevel:351,desc:"أسطورة حية",perks:["XP ×1.5"]},
  {name:"Mythic",icon:"🌌",minLevel:501,desc:"ما وراء الأسطورة",perks:["Boss XP ×2"]},
  {name:"Immortal",icon:"♾️",minLevel:751,desc:"لا نهاية للتطور",perks:["كل المزايا"]},
];
const AURAS=[
  {id:"normal",name:"Normal",icon:"😐",desc:"الوضع الافتراضي",color:"rgba(96,96,120,.18)",border:"rgba(96,96,120,.28)"},
  {id:"focused",name:"Focused",icon:"🎯",desc:"مركّز ومنتج",color:"rgba(59,130,246,.08)",border:"rgba(59,130,246,.28)"},
  {id:"locked_in",name:"Locked In",icon:"🔒",desc:"لا شيء يشتتك",color:"rgba(168,85,247,.08)",border:"rgba(168,85,247,.28)"},
  {id:"beast_mode",name:"Beast Mode",icon:"🦁",desc:"وحش الصالة",color:"rgba(212,175,55,.1)",border:"rgba(212,175,55,.38)"},
  {id:"ascended",name:"Ascended",icon:"✨",desc:"تجاوزت الحدود",color:"rgba(212,175,55,.08)",border:"rgba(212,175,55,.5)"},
  {id:"burned_out",name:"Burned Out",icon:"💀",desc:"تحتاج راحة",color:"rgba(239,68,68,.07)",border:"rgba(239,68,68,.28)"},
];
const SEASONS=[
  {id:"s1",name:"موسم الحديد 🔥",desc:"الشتاء — وقت بناء الكتلة",color:"rgba(212,175,55,.08)",border:"#d4af37",textColor:"#d4af37",active:true,icon:"❄️🔥",challenges:[{title:"100 تمرين في الموسم",reward:"500 XP"},{title:"Streak 30 يوم",reward:"1000 XP"},{title:"زيادة 2 كجم",reward:"Badge نادر"}]},
  {id:"s2",name:"موسم الحرق ☀️",desc:"الصيف — وقت الحرق",color:"rgba(249,115,22,.06)",border:"#f97316",textColor:"#fdba74",active:false,icon:"☀️",challenges:[{title:"حرق 3 كجم",reward:"750 XP"},{title:"30 يوم تغذية",reward:"1000 XP"}]},
];
const COMEBACK_STAGES=[
  {icon:"🌱",title:"الخطوة الأولى",desc:"أي نشاط اليوم",xp:50},
  {icon:"💧",title:"إعادة الترطيب",desc:"هدفك من الماء",xp:75},
  {icon:"🍗",title:"التغذية أولاً",desc:"3 وجبات",xp:100},
  {icon:"🏃",title:"عودة التمارين",desc:"أول تمرين",xp:150},
  {icon:"🔥",title:"استعادة الـ Streak",desc:"3 أيام نشاط",xp:200},
  {icon:"⚔️",title:"العودة الكاملة",desc:"أسبوع كامل",xp:500},
];

// FOCUS TIMER — Date.now() based
let timerRunning=false,timerMode="pomodoro",timerLabelTxt="Pomodoro";
let timerTotalMs=25*60*1000,timerStartedAt=null,timerElapsedMs=0,timerRAF=null;
let consecPomodoro=0;
const TMODES={pomodoro:{ms:25*60*1000,label:"Pomodoro",xp:50},short:{ms:5*60*1000,label:"استراحة",xp:10},deep:{ms:50*60*1000,label:"Deep Work",xp:100}};
function setTimerMode(mode,btn){if(timerRunning){toast("أوقف الجلسة أولاً");return;}document.querySelectorAll(".tmode-btn").forEach(b=>b.classList.remove("active"));btn.classList.add("active");timerMode=mode;document.getElementById("custom-time-row").style.display=mode==="custom"?"block":"none";if(mode!=="custom"){const m=TMODES[mode];timerTotalMs=m.ms;timerLabelTxt=m.label;}timerElapsedMs=0;timerStartedAt=null;updateTimerDisplay();}
function getTimerElapsed(){if(!timerRunning||!timerStartedAt)return timerElapsedMs;return timerElapsedMs+(Date.now()-timerStartedAt);}
function updateTimerDisplay(){const elapsed=getTimerElapsed();const remaining=Math.max(0,timerTotalMs-elapsed);const m=Math.floor(remaining/60000),s=Math.floor((remaining%60000)/1000);document.getElementById("timer-time").textContent=String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");document.getElementById("timer-label-txt").textContent=timerLabelTxt;document.getElementById("timer-progress").style.width=(elapsed/timerTotalMs*100)+"%";const circle=document.getElementById("timer-circle");circle.className=timerRunning?(timerMode==="short"?"timer-circle break-mode":"timer-circle running"):"timer-circle";if(timerRunning&&remaining<=0){completeTimer();return;}if(timerRunning)timerRAF=requestAnimationFrame(updateTimerDisplay);}
function toggleTimer(){if(timerMode==="custom"){const mins=+document.getElementById("custom-mins").value;if(mins>0){timerTotalMs=mins*60*1000;timerLabelTxt="مخصص "+mins+"د";}else{toast("أدخل المدة");return;}}if(!timerRunning){timerRunning=true;timerStartedAt=Date.now();}else{timerElapsedMs=getTimerElapsed();timerStartedAt=null;timerRunning=false;if(timerRAF)cancelAnimationFrame(timerRAF);}document.getElementById("timer-start-btn").textContent=timerRunning?"⏸️ إيقاف":"▶️ ابدأ";updateTimerDisplay();}
function completeTimer(){if(timerRAF)cancelAnimationFrame(timerRAF);timerRunning=false;timerStartedAt=null;const topic=document.getElementById("focus-topic").value||"تركيز";const modeData=TMODES[timerMode]||{xp:50};const cls=getActiveClass();const xpMult=cls?.mods?.focusXpMult||1;const earned=Math.round(modeData.xp*xpMult);S.focusSessions=(S.focusSessions||0)+1;S.totalFocusSessions=(S.totalFocusSessions||0)+1;S.focusMins=(S.focusMins||0)+Math.round(timerTotalMs/60000);S.focusXpEarned=(S.focusXpEarned||0)+earned;if(timerMode==="pomodoro"){consecPomodoro++;if(consecPomodoro>(S.maxConsecPomodoro||0))S.maxConsecPomodoro=consecPomodoro;}else consecPomodoro=0;if(!S.sessionLog)S.sessionLog=[];S.sessionLog.unshift({topic,mode:timerLabelTxt,mins:Math.round(timerTotalMs/60000),xp:earned,time:new Date().toLocaleTimeString("ar",{hour:"2-digit",minute:"2-digit"})});document.getElementById("timer-start-btn").textContent="▶️ ابدأ";timerElapsedMs=0;autoCompleteQuestsFor("focus");addXP(earned);save();renderAll();toast("✅ جلسة مكتملة! +"+earned+" XP");updateTimerDisplay();}
function resetTimer(){if(timerRAF)cancelAnimationFrame(timerRAF);timerRunning=false;timerStartedAt=null;timerElapsedMs=0;document.getElementById("timer-start-btn").textContent="▶️ ابدأ";updateTimerDisplay();}

// STATE
function defCfg(){return{name:"المحارب",goal:"bulk",cal:3000,prot:120,carb:300,fat:80,water:2.5,xpd:200,xpw:1300,workDays:[0,2,4,6],lvlup:true,legendary:true,selectedClass:"warrior"};}
function defState(){return{lxp:0,txp:0,wxp:0,mxp:0,streak:0,bestStreak:0,calories:0,protein:0,carbs:0,fats:0,water:0,meals:[],workouts:[],wLogs:[],sLogs:[],moodLogs:[],prs:{},totalVol:0,unlockedAch:[],questsDone:{},randomQDone:{},weeklyQDone:{},todayRQ:[],skillPts:0,unlockedSkills:[],activeBoss:null,bossProgress:{},wkWorkouts:0,legendaryDays:0,totalMeals:0,totalWorkouts:0,bestDayXp:0,memories:[],weeklyXpHistory:[],focusSessions:0,totalFocusSessions:0,focusMins:0,focusXpEarned:0,maxConsecPomodoro:0,sessionLog:[],todayMood:null,classChanges:0,comebackUsed:0,lastDay:new Date().toDateString(),_waterXp:false,_legendaryToday:false,_moodAndLegendary:false,cfg:defCfg()};}
let S;
function load(){try{const keys=["fitpro_v62","fitpro_v61","fitpro_v6","fitpro_v5"];let r=null;for(const k of keys){r=localStorage.getItem(k);if(r)break;}if(r){S=JSON.parse(r);if(!S.cfg)S.cfg=defCfg();['sLogs','weeklyQDone','unlockedSkills','memories','weeklyXpHistory','wLogs','workouts','meals','moodLogs','todayRQ','sessionLog'].forEach(k=>{if(!S[k])S[k]=[];});['skillPts','legendaryDays','totalMeals','totalWorkouts','bestDayXp','focusSessions','totalFocusSessions','focusMins','focusXpEarned','maxConsecPomodoro','classChanges','comebackUsed'].forEach(k=>{if(!S[k])S[k]=0;});if(!S.questsDone)S.questsDone={};if(!S.randomQDone)S.randomQDone={};if(!S.bossProgress)S.bossProgress={};if(!S.cfg.selectedClass)S.cfg.selectedClass="warrior";}else S=defState();}catch(e){S=defState();}}
function save(){try{localStorage.setItem(SK,JSON.stringify(S));}catch(e){}}
function xpForLvl(l){return Math.round(100+l*35+Math.pow(l,1.4)*10);}
function getLevel(xp){let l=1,x=Math.max(0,xp||0);while(x>=xpForLvl(l)&&l<999){x-=xpForLvl(l);l++;}return{level:l,cur:x,next:xpForLvl(l)};}
function getRank(l){if(l>=751)return"IMMORTAL";if(l>=501)return"MYTHIC";if(l>=351)return"LEGEND";if(l>=201)return"TITAN";if(l>=101)return"BEAST";if(l>=51)return"ELITE";if(l>=26)return"WARRIOR";if(l>=11)return"SURVIVOR";return"ROOKIE";}
function pct(v,g){return g?Math.min(100,Math.round(v/g*100)):0;}
function getCurrentZone(){const l=getLevel(S.lxp).level;for(let i=ZONES.length-1;i>=0;i--)if(l>=ZONES[i].req)return ZONES[i];return ZONES[0];}
function getCurrentAura(){const ls=S.sLogs[S.sLogs.length-1];if(ls&&ls.h<5)return AURAS.find(a=>a.id==="burned_out");const cp=pct(S.calories,S.cfg.cal);const isLeg=cp>=90&&S.protein>=S.cfg.prot*.9&&S.water>=S.cfg.water&&S.workouts.length>=1;if(isLeg)return AURAS.find(a=>a.id==="ascended");if(S.workouts.length>=1&&cp>=80)return AURAS.find(a=>a.id==="beast_mode");if(S.streak>=3)return AURAS.find(a=>a.id==="locked_in");if(S.meals.length>=1||S.workouts.length>=1||S.focusSessions>0)return AURAS.find(a=>a.id==="focused");return AURAS[0];}
function getEvoStage(){const l=getLevel(S.lxp).level;let st=EVO[0];for(const e of EVO)if(l>=e.minLevel)st=e;return st;}
function getNextEvo(){const l=getLevel(S.lxp).level;for(const e of EVO)if(l<e.minLevel)return e;return null;}
function getActiveClass(){return CLASSES.find(c=>c.id===S.cfg.selectedClass)||CLASSES[0];}
function genRQ(){const pool=[...RQ_POOL].sort(()=>Math.random()-.5);S.todayRQ=pool.slice(0,3).map(q=>q.id);S.randomQDone={};save();}
function rerollRQ(){genRQ();renderAll();toast("🎲 مهام جديدة!");}
function getTodayRQ(){return S.todayRQ.map(id=>RQ_POOL.find(q=>q.id===id)).filter(Boolean);}
let selectedMood=null;
function selectMood(btn){document.querySelectorAll(".mood-btn").forEach(b=>{b.classList.remove("selected");b.style.borderColor="";});selectedMood=+btn.dataset.mood;const cols={5:"rgba(212,175,55,.5)",4:"rgba(34,197,94,.4)",3:"rgba(212,175,55,.3)",2:"rgba(59,130,246,.4)",1:"rgba(239,68,68,.4)"};btn.classList.add("selected");btn.style.borderColor=cols[selectedMood];}
function logMood(){if(!selectedMood){toast("اختر مزاجك أولاً");return;}const note=document.getElementById("mood-note").value;const labels={5:"🔥 أسطوري",4:"😊 جيد",3:"😐 عادي",2:"😔 تعبان",1:"💀 محطم"};const icons={5:"🔥",4:"😊",3:"😐",2:"😔",1:"💀"};const d=new Date().toLocaleDateString("ar",{day:"numeric",month:"short"});S.moodLogs.push({mood:selectedMood,label:labels[selectedMood],icon:icons[selectedMood],note,date:d});S.todayMood=selectedMood;if(selectedMood===5&&S._legendaryToday)S._moodAndLegendary=true;autoCompleteQuestsFor("mood");addXP(10);save();renderAll();toast("💾 مزاج +10 XP");selectedMood=null;document.getElementById("mood-note").value="";document.querySelectorAll(".mood-btn").forEach(b=>{b.classList.remove("selected");b.style.borderColor="";});}
let toastTimer=null;
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");if(toastTimer)clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2800);}
function xpPop(amt){const el=document.createElement("div");el.className="xp-pop";el.textContent="+"+amt+" XP";el.style.cssText=`top:${25+Math.random()*15}%;left:${35+Math.random()*20}%;position:fixed;`;document.body.appendChild(el);setTimeout(()=>el.remove(),1600);}
let achPopupTimer=null;
function showAchPopup(a){
  const pop=document.getElementById("ach-popup");
  document.getElementById("ap-icon").textContent=a.icon||"🏆";
  document.getElementById("ap-name").textContent=a.secret?a.realName:a.name;
  const r=document.getElementById("ap-rarity");
  r.textContent=a.rarity||"";
  r.className="ap-rarity r-"+(a.rarity||"common");
  pop.classList.remove("show");
  void pop.offsetWidth;
  pop.classList.add("show");
  if(achPopupTimer)clearTimeout(achPopupTimer);
  achPopupTimer=setTimeout(()=>pop.classList.remove("show"),2200);
}
function addMemory(type,title,desc){S.memories.unshift({type,title,desc,date:new Date().toLocaleDateString("ar",{day:"numeric",month:"short",year:"numeric"})});if(S.memories.length>60)S.memories=S.memories.slice(0,60);}
function addXP(amount){const cls=getActiveClass();const mult=cls?.mods?.globalXpMult||1;const final=Math.round(amount*mult);const oldL=getLevel(S.lxp).level;S.lxp+=final;S.txp+=final;S.wxp+=final;S.mxp+=final;if(S.txp>S.bestDayXp)S.bestDayXp=S.txp;xpPop(final);const newL=getLevel(S.lxp).level;if(newL>oldL&&S.cfg.lvlup){setTimeout(()=>{document.getElementById("lu-num").textContent=newL;document.getElementById("lu-rank").textContent=getRank(newL);document.getElementById("lvlup").classList.add("show");history.pushState({},"",location.href);setTimeout(()=>fireConfetti(document.getElementById("lvlup-canvas")),300);addMemory("milestone","Level Up! "+newL,"Level "+newL+" — "+getRank(newL));},400);}checkAch();}
function autoCompleteQuestsFor(trigger){DAILY_Q.forEach(q=>{if(q.trigger!==trigger||S.questsDone[q.id]||!q.check(S))return;S.questsDone[q.id]=true;S.questsDone[q.id+"_ts"]=Date.now();S.lxp+=q.xp;S.txp+=q.xp;S.wxp+=q.xp;S.mxp+=q.xp;setTimeout(()=>{toast("📋 "+q.title+" +"+q.xp+" XP");xpPop(q.xp);},200);});getTodayRQ().forEach(q=>{if(q.trigger!==trigger||S.randomQDone[q.id]||!q.check(S))return;S.randomQDone[q.id]=true;S.randomQDone[q.id+"_ts"]=Date.now();S.lxp+=q.xp;S.txp+=q.xp;S.wxp+=q.xp;S.mxp+=q.xp;setTimeout(()=>{toast("🎲 "+q.title+" +"+q.xp+" XP");xpPop(q.xp);},300);});WEEKLY_Q.forEach(q=>{if(S.weeklyQDone[q.id]||q.progress(S)<q.target)return;const rt=q.trigger;if(rt&&rt!=="any"&&rt!==trigger)return;S.weeklyQDone[q.id]=true;S.lxp+=q.xp;S.txp+=q.xp;S.wxp+=q.xp;S.mxp+=q.xp;setTimeout(()=>{toast("📅 "+q.title+" +"+q.xp+" XP");xpPop(q.xp);},400);});save();}
function checkAch(){ACHIEVEMENTS.forEach(a=>{if(!S.unlockedAch.includes(a.id)&&a.check(S)){S.unlockedAch.push(a.id);S.skillPts+=1;const name=a.secret?a.realName:a.name;setTimeout(()=>{showAchPopup(a);addMemory("milestone",name,a.secret?a.realDesc:a.desc);},400);}});const isLeg=pct(S.calories,S.cfg.cal)>=90&&S.protein>=S.cfg.prot*.9&&S.water>=S.cfg.water&&S.workouts.length>=1;if(isLeg&&!S._legendaryToday){S._legendaryToday=true;S.legendaryDays=(S.legendaryDays||0)+1;const legMult=getActiveClass()?.mods?.legendaryXpMult||1;const legXp=Math.round(300*legMult);S.lxp+=legXp;S.txp+=legXp;addMemory("legendary","LEGENDARY DAY! 👑","كل الأهداف");if(S.cfg.legendary)setTimeout(()=>{document.getElementById("legendary-popup").classList.add("show");history.pushState({},"",location.href);},600);}save();}
function manualCompleteQuest(id,xp,isRandom){if(isRandom?S.randomQDone[id]:S.questsDone[id])return;if(isRandom){S.randomQDone[id]=true;S.randomQDone[id+"_ts"]=Date.now();}else{S.questsDone[id]=true;S.questsDone[id+"_ts"]=Date.now();}addXP(xp);save();renderAll();toast("✅ +"+xp+" XP");}
function undoQuest(id,xp,isRandom){const ts=isRandom?S.randomQDone[id+"_ts"]:S.questsDone[id+"_ts"];if(!ts||(Date.now()-ts)>60000){toast("انتهى وقت التراجع");renderAll();return;}if(isRandom){delete S.randomQDone[id];delete S.randomQDone[id+"_ts"];}else{delete S.questsDone[id];delete S.questsDone[id+"_ts"];}S.lxp=Math.max(0,S.lxp-xp);S.txp=Math.max(0,S.txp-xp);S.wxp=Math.max(0,S.wxp-xp);S.mxp=Math.max(0,S.mxp-xp);save();renderAll();toast("↩️ تم الإلغاء");}
function manualCompleteWeekly(id,xp){if(S.weeklyQDone[id])return;const q=WEEKLY_Q.find(w=>w.id===id);if(!q||q.progress(S)<q.target)return;S.weeklyQDone[id]=true;addXP(xp);save();renderAll();toast("📅 +"+xp+" XP");}
function addMeal(){const n=document.getElementById("mn").value||"وجبة";const c=+document.getElementById("mc").value||0;const p=+document.getElementById("mp").value||0;const cr=+document.getElementById("mcr").value||0;const f=+document.getElementById("mf").value||0;if(!c){toast("أدخل السعرات");return;}const t=new Date().toLocaleTimeString("ar",{hour:"2-digit",minute:"2-digit"});S.meals.push({n,c,p,cr,f,t,id:Date.now()});S.calories+=c;S.protein+=p;S.carbs+=cr;S.fats+=f;S.totalMeals++;["mn","mc","mp","mcr","mf"].forEach(id=>document.getElementById(id).value="");autoCompleteQuestsFor("meal");addXP(15);save();renderAll();toast("✅ وجبة +15 XP");}
function delMeal(i){const m=S.meals[i];S.calories-=m.c;S.protein-=m.p;S.carbs-=m.cr;S.fats-=m.f;S.meals.splice(i,1);save();renderAll();}
function addPresetMeal(i){const m=PRESETS[i];document.getElementById("mn").value=m.name;document.getElementById("mc").value=m.cal;document.getElementById("mp").value=m.prot;document.getElementById("mcr").value=m.carb;document.getElementById("mf").value=m.fat;}
function addWater(l){S.water=Math.min(10,+(S.water+l).toFixed(2));if(S.water>=2&&!S._waterXp){S._waterXp=true;S.lxp+=25;S.txp+=25;S.wxp+=25;S.mxp+=25;xpPop(25);}autoCompleteQuestsFor("water");checkAch();save();renderAll();}
function resetWater(){S.water=0;S._waterXp=false;save();renderAll();}
function addWorkout(){const n=document.getElementById("en").value||"تمرين";const w=+document.getElementById("ew").value||0;const r=+document.getElementById("er").value||0;const sets=+document.getElementById("es").value||1;const m=document.getElementById("em").value||"";if(!w&&!r){toast("أدخل الوزن أو العدات");return;}const vol=w*r*sets;S.totalVol+=vol;const now=new Date();const isLateNight=now.getHours()>=0&&now.getHours()<5;let isPR=false;if(w>0&&(!S.prs[n]||w>S.prs[n])){S.prs[n]=w;isPR=true;addMemory("pr","PR جديد! 🔥",n+" — "+w+"kg");}const t=now.toLocaleTimeString("ar",{hour:"2-digit",minute:"2-digit"});S.workouts.push({n,w,r,sets,m,vol,isPR,t,lateNight:isLateNight,id:Date.now()});S.wkWorkouts=(S.wkWorkouts||0)+1;S.totalWorkouts++;["en","ew","er","es"].forEach(id=>document.getElementById(id).value="");document.getElementById("em").value="";const cls=getActiveClass();const wMult=cls?.mods?.xpWorkoutMult||1;const prBonus=isPR?(cls?.mods?.prBonus||30):0;const xp=Math.round((20+(isPR?30:0))*wMult)+prBonus;autoCompleteQuestsFor("workout");addXP(xp);save();renderAll();toast(isPR?"🔥 PR! +"+xp+" XP":"✅ تمرين +"+xp+" XP");}
function addWeight(){const w=+document.getElementById("wi").value;if(!w){toast("أدخل وزنك");return;}const note=document.getElementById("wn").value;const d=new Date().toLocaleDateString("ar",{day:"numeric",month:"short"});S.wLogs.push({d,w,note});S.currentWeight=w;document.getElementById("wi").value="";document.getElementById("wn").value="";autoCompleteQuestsFor("weight");addXP(10);save();renderAll();toast("⚖️ +10 XP");}
function addSleep(){const h=+document.getElementById("sh").value;if(!h){toast("أدخل ساعات النوم");return;}const q=+document.getElementById("sq").value;const d=new Date().toLocaleDateString("ar",{day:"numeric",month:"short"});S.sLogs.push({d,h,q});autoCompleteQuestsFor("sleep");const xp=h>=8?30:h>=7?20:h>=6?10:5;addXP(xp);save();renderAll();toast("😴 +"+xp+" XP");}
function unlockSkill(id){const all=SKILL_TREES.flatMap(t=>t.skills);const sk=all.find(s=>s.id===id);if(!sk)return;if(S.unlockedSkills.includes(id)){toast("مفعّلة");return;}if(sk.requires&&!S.unlockedSkills.includes(sk.requires)){toast("افتح السابقة أولاً");return;}if(S.skillPts<sk.cost){toast("نقاط غير كافية");return;}S.skillPts-=sk.cost;S.unlockedSkills.push(id);save();renderAll();toast("🌳 "+sk.name);}
function startBoss(id){if(S.activeBoss){toast("لديك Boss نشط");return;}S.activeBoss=id;if(!S.bossProgress[id])S.bossProgress[id]=0;save();renderAll();toast("👹 Boss بدأ!");}
function progressBoss(){if(!S.activeBoss)return;const boss=BOSSES.find(b=>b.id===S.activeBoss);if(!boss)return;S.bossProgress[S.activeBoss]=(S.bossProgress[S.activeBoss]||0)+1;const cls=getActiveClass();const bMult=cls?.mods?.bossXpMult||1;if(S.bossProgress[S.activeBoss]>=boss.maxProgress){const xp=Math.round(boss.xp*bMult);addXP(xp);addMemory("legendary","Boss! 👹",boss.name);toast("🎉 +"+xp+" XP");S.activeBoss=null;}else{addXP(50);toast("⚔️ +50 XP");}save();renderAll();}
function selectClass(id){const prev=S.cfg.selectedClass;if(prev!==id)S.classChanges=(S.classChanges||0)+1;S.cfg.selectedClass=id;save();renderAll();toast("✅ "+CLASSES.find(c=>c.id===id)?.name);}
function toggleDay(btn){const d=+btn.dataset.day;const i=S.cfg.workDays.indexOf(d);if(i>=0)S.cfg.workDays.splice(i,1);else S.cfg.workDays.push(d);btn.classList.toggle("active");}
function saveSettings(){S.cfg.name=document.getElementById("set-name").value||S.cfg.name;S.cfg.goal=document.getElementById("set-goal").value;['cal','prot','carb','fat','water','xpd','xpw'].forEach(k=>{const el=document.getElementById("set-"+k);if(el&&+el.value)S.cfg[k]=+el.value;});['lvlup','legendary'].forEach(k=>{const el=document.getElementById("set-"+k);if(el)S.cfg[k]=el.checked;});save();renderAll();toast("💾 تم الحفظ!");}
function resetAll(){S=defState();save();renderAll();toast("🗑️ تم");}
function filterAch(type,btn){document.querySelectorAll("#page-achievements .btn-secondary").forEach(b=>b.style.background="");btn.style.background="rgba(212,175,55,.1)";renderAchGrid(type);}
function renderAchGrid(f="all"){const list=f==="unlocked"?ACHIEVEMENTS.filter(a=>S.unlockedAch.includes(a.id)):f==="locked"?ACHIEVEMENTS.filter(a=>!S.unlockedAch.includes(a.id)):f==="secret"?ACHIEVEMENTS.filter(a=>a.secret):ACHIEVEMENTS;document.getElementById("ach-grid").innerHTML=list.map(a=>{const u=S.unlockedAch.includes(a.id);const n=a.secret&&!u?"???":u&&a.secret?a.realName:a.name;const d=a.secret&&!u?"اكتشف السر":u&&a.secret?a.realDesc:a.desc;return`<div class="ach-card ${u?"unlocked":"locked"} ${a.secret?"secret":""}"><div class="ach-icon">${a.icon}</div><div class="ach-name">${n}</div><div class="ach-desc">${d}</div><div class="rarity r-${a.rarity}">${a.rarity}</div></div>`;}).join("");}
function switchRT(tab,btn){document.querySelectorAll("#page-reports .tab").forEach(b=>b.classList.remove("active"));btn.classList.add("active");["weekly","monthly","charts"].forEach(t=>{const el=document.getElementById("report-"+t);if(el)el.style.display=t===tab?"block":"none";});if(tab==="charts")drawCharts();}
function drawCharts(){const str=Math.min(100,Math.round(S.totalVol/50)),disc=Math.min(100,Math.round(S.streak*8+Object.keys(S.questsDone).filter(k=>!k.endsWith("_ts")).length*3)),nutr=pct(S.calories,S.cfg.cal),foc=Math.min(100,Math.round((S.focusSessions||0)*10+S.txp/3)),ls=S.sLogs[S.sLogs.length-1],rec=ls?Math.min(100,Math.round((ls.h/8)*60+(ls.q/5)*40)):50;const stats=[str,disc,nutr,rec,foc,Math.min(100,S.streak*7)],labels=["Strength","Discipline","Nutrition","Recovery","Focus","Consistency"];const cv=document.getElementById("radar-canvas");if(!cv)return;const ctx=cv.getContext("2d");ctx.clearRect(0,0,200,200);const cx=100,cy=100,r=72,n=6;for(let ring=1;ring<=4;ring++){ctx.beginPath();for(let i=0;i<n;i++){const ang=-Math.PI/2+(i/n)*Math.PI*2,x=cx+r*(ring/4)*Math.cos(ang),y=cy+r*(ring/4)*Math.sin(ang);i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.closePath();ctx.strokeStyle="rgba(255,255,255,0.06)";ctx.stroke();}for(let i=0;i<n;i++){const ang=-Math.PI/2+(i/n)*Math.PI*2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+r*Math.cos(ang),cy+r*Math.sin(ang));ctx.strokeStyle="rgba(255,255,255,0.06)";ctx.stroke();}ctx.beginPath();for(let i=0;i<n;i++){const ang=-Math.PI/2+(i/n)*Math.PI*2,val=(stats[i]||0)/100,x=cx+r*val*Math.cos(ang),y=cy+r*val*Math.sin(ang);i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.closePath();ctx.fillStyle="rgba(212,175,55,0.16)";ctx.fill();ctx.strokeStyle="#d4af37";ctx.lineWidth=2;ctx.stroke();for(let i=0;i<n;i++){const ang=-Math.PI/2+(i/n)*Math.PI*2,lx=cx+(r+15)*Math.cos(ang),ly=cy+(r+15)*Math.sin(ang);ctx.fillStyle="#8888a8";ctx.font="10px Tajawal";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(labels[i],lx,ly);}const hm=document.getElementById("heatmap");if(hm){let c="";for(let i=0;i<28;i++)c+=`<div class="hm-cell hm-${Math.floor(Math.random()*5)}"></div>`;hm.innerHTML=c;}const bc=document.getElementById("xp-chart");if(bc){const weeks=["أسبوع 1","أسبوع 2","أسبوع 3","أسبوع 4","هذا"],vals=[...S.weeklyXpHistory.slice(-4),S.wxp],maxV=Math.max(...vals,100);bc.innerHTML=weeks.map((w,i)=>{const v=vals[i]||0,h=Math.max(4,(v/maxV)*100);return`<div class="bc-col"><div class="bc-bar" style="height:${h}%;background:${i===4?"linear-gradient(180deg,#d4af37,#b8860b)":"rgba(212,175,55,0.25)"}"></div><div class="bc-val">${v}</div><div class="bc-label">${w}</div></div>`;}).join("");}}
function renderQuestList(el,questList,isDoneFn,isRandom){if(!el)return;const now=Date.now();el.innerHTML=questList.map(q=>{const done=isDoneFn(q.id);const ts=isRandom?S.randomQDone[q.id+"_ts"]:S.questsDone[q.id+"_ts"];const canUndo=done&&ts&&(now-ts)<60000;const secsLeft=canUndo?Math.ceil((60000-(now-ts))/1000):0;return`<div class="quest-item${done?" q-done":""}${isRandom?" q-random":""}"><div class="qi-left"><div class="qi-icon${done?" done":""}">${q.icon}</div><div><div class="qi-title">${q.title}${isRandom?' <span style="color:var(--purple);font-size:10px">🎲</span>':""}</div><div class="qi-xp">+${q.xp} XP${canUndo?` · <span style="color:#fca5a5">↩️ ${secsLeft}ث</span>`:""}</div></div></div><div class="qi-btns">${done?`<span class="qi-done-badge">✅</span>`:`<button class="qi-complete-btn" onclick="manualCompleteQuest('${q.id}',${q.xp},${isRandom})">إنجاز</button>`}${canUndo?`<button class="qi-undo-btn" onclick="undoQuest('${q.id}',${q.xp},${isRandom})">↩️</button>`:""}</div></div>`;}).join("");if(!el._undoScheduled&&questList.some(q=>{const done=isDoneFn(q.id);const ts=isRandom?S.randomQDone[q.id+"_ts"]:S.questsDone[q.id+"_ts"];return done&&ts&&(now-ts)<60000;})){el._undoScheduled=true;const minRem=questList.reduce((min,q)=>{const done=isDoneFn(q.id);const ts=isRandom?S.randomQDone[q.id+"_ts"]:S.questsDone[q.id+"_ts"];if(!done||!ts)return min;const rem=60000-(now-ts);return rem>0?Math.min(min,rem):min;},Infinity);if(minRem<Infinity)setTimeout(()=>{el._undoScheduled=false;renderAll();},Math.min(minRem+100,10000));}}
function G(page,btn){document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));document.querySelectorAll(".nb").forEach(b=>b.classList.remove("active"));document.getElementById("page-"+page).classList.add("active");if(btn)btn.classList.add("active");closeSidebar();if(page==="reports"){const at=document.querySelector("#page-reports .tab.active");if(at&&at.textContent.includes("الرسوم"))drawCharts();}renderAll();}

function renderAll(){
  const{level,cur,next}=getLevel(S.lxp);const rank=getRank(level);const xpP=pct(cur,next);
  const zone=getCurrentZone();const aura=getCurrentAura();const evo=getEvoStage();const cls=getActiveClass();
  const str=Math.min(100,Math.round(S.totalVol/50)),disc=Math.min(100,Math.round(S.streak*8+Object.keys(S.questsDone).filter(k=>!k.endsWith("_ts")).length*3)),nutr=pct(S.calories,S.cfg.cal),foc=Math.min(100,Math.round((S.focusSessions||0)*10+S.txp/3)),ls=S.sLogs[S.sLogs.length-1],rec=ls?Math.min(100,Math.round((ls.h/8)*60+(ls.q/5)*40)):50;
  const moodIcons={5:"🔥",4:"😊",3:"😐",2:"😔",1:"💀"};
  document.getElementById("sb-name").textContent=S.cfg.name;document.getElementById("sb-rank").textContent=rank+" · Lv"+level;document.getElementById("sb-bar").style.width=xpP+"%";document.getElementById("sb-xp").textContent=cur+" / "+next+" XP";const mhL=document.getElementById("mh-level");if(mhL)mhL.textContent="Lv "+level;
  document.getElementById("hero-name").textContent=S.cfg.name;document.getElementById("rank-badge").textContent="⚔️ "+rank;document.getElementById("hero-emoji").textContent=cls?.emoji||"⚔️";
  const ap=document.getElementById("aura-pill");ap.textContent=aura.icon+" "+aura.name;ap.style.cssText=`display:inline-flex;align-items:center;gap:3px;border:1px solid ${aura.border};background:${aura.color};color:var(--text);padding:3px 8px;border-radius:6px;font-size:11px;font-weight:900;margin-top:3px;transition:all .5s`;
  document.getElementById("pill-level").textContent="Lv "+level;document.getElementById("pill-streak").textContent="🔥 "+S.streak;document.getElementById("pill-xp").textContent=S.txp+" XP";document.getElementById("pill-class").textContent=cls?.icon+" "+cls?.name;document.getElementById("xp-vals").textContent=cur+" / "+next+" XP";document.getElementById("xp-fill").style.width=xpP+"%";
  [{id:"d-str",v:str},{id:"s-str",v:str},{id:"d-disc",v:disc},{id:"s-disc",v:disc},{id:"d-nutr",v:nutr},{id:"s-nutr",v:nutr},{id:"d-rec",v:rec},{id:"s-rec",v:rec},{id:"d-foc",v:foc},{id:"s-foc",v:foc}].forEach(({id,v})=>{const e=document.getElementById(id);if(e)e.textContent=v;});
  const scE=document.getElementById("s-cons");if(scE)scE.textContent=S.streak;const dmE=document.getElementById("d-mood");if(dmE)dmE.textContent=S.todayMood?moodIcons[S.todayMood]:"--";
  document.getElementById("xp-d").textContent=S.txp;document.getElementById("xp-w").textContent=S.wxp;document.getElementById("xp-m").textContent=S.mxp;document.getElementById("xp-t").textContent=S.lxp;
  document.getElementById("dd-cal").textContent=S.calories+"/"+S.cfg.cal;document.getElementById("dd-cal-f").style.width=pct(S.calories,S.cfg.cal)+"%";document.getElementById("dd-prot").textContent=S.protein+"/"+S.cfg.prot+"g";document.getElementById("dd-prot-f").style.width=pct(S.protein,S.cfg.prot)+"%";document.getElementById("dd-water").textContent=S.water.toFixed(1)+"/"+S.cfg.water+"L";document.getElementById("dd-water-f").style.width=pct(S.water,S.cfg.water)+"%";
  const isLeg=pct(S.calories,S.cfg.cal)>=90&&S.protein>=S.cfg.prot*.9&&S.water>=S.cfg.water&&S.workouts.length>=1;document.getElementById("legendary-card").style.display=isLeg&&S.cfg.legendary?"block":"none";
  const ac=document.getElementById("adaptive-card");if(ls&&ls.h<6){ac.style.display="block";ac.innerHTML=`<div class="flex-center"><span style="font-size:20px">😴</span><div><div style="font-size:12px;font-weight:900">جسمك يحتاج راحة</div><div class="muted">نوم أقل من 6 ساعات</div></div></div>`;}else if(S.streak===0&&S.lxp>0){ac.style.display="block";ac.innerHTML=`<div class="flex-center"><span style="font-size:20px">🔄</span><div><div style="font-size:12px;font-weight:900">وقت العودة</div><div class="muted">Comeback 💪</div></div></div>`;}else ac.style.display="none";
  const cg=document.getElementById("classes-grid");if(cg){document.getElementById("cc-icon").textContent=cls?.icon||"⚔️";document.getElementById("cc-name").textContent=cls?.name||"—";document.getElementById("cc-desc").textContent=cls?.desc||"";cg.innerHTML=CLASSES.map(c=>{const sel=c.id===S.cfg.selectedClass;return`<div class="class-card${sel?" selected-class":""}" style="background:${c.color};border-color:${c.border}" onclick="selectClass('${c.id}')">${sel?'<div class="class-selected-badge">✅ نشط</div>':""}<div class="class-icon">${c.icon}</div><div class="class-name" style="color:${c.textColor}">${c.name}</div><div class="class-desc">${c.desc}</div><div class="class-perks" style="color:${c.textColor}">${c.perks.map(p=>"✓ "+p).join("<br>")}</div></div>`;}).join("");}
  document.getElementById("n-cal").textContent=S.calories;document.getElementById("cal-goal-lbl").textContent=S.cfg.cal;document.getElementById("water-goal-lbl").textContent=S.cfg.water;
  ["n-cal-lbl","n-prot-lbl","n-carb-lbl","n-fat-lbl"].forEach((id,i)=>{const e=document.getElementById(id);const v=[S.calories+"/"+S.cfg.cal,S.protein+"/"+S.cfg.prot+"g",S.carbs+"/"+S.cfg.carb+"g",S.fats+"/"+S.cfg.fat+"g"];if(e)e.textContent=v[i];});
  ["n-cal-b","n-prot-b","n-carb-b","n-fat-b"].forEach((id,i)=>{const e=document.getElementById(id);const ps=[pct(S.calories,S.cfg.cal),pct(S.protein,S.cfg.prot),pct(S.carbs,S.cfg.carb),pct(S.fats,S.cfg.fat)];if(e)e.style.width=ps[i]+"%";});
  const ns=pct(S.calories,S.cfg.cal);document.getElementById("nutr-score").textContent=ns+"%";document.getElementById("nutr-ring").className="sleep-ring "+(ns>=80?"sleep-good":ns>=50?"sleep-ok":"sleep-bad");document.getElementById("meal-count").textContent=S.meals.length;document.getElementById("water-val").textContent=S.water.toFixed(1);const wp=pct(S.water,S.cfg.water);document.getElementById("water-pct").textContent=wp+"%";document.getElementById("water-bar").style.width=wp+"%";document.getElementById("water-ring").className="sleep-ring "+(wp>=100?"sleep-good":wp>=60?"sleep-ok":"sleep-bad");
  document.getElementById("meals-list").innerHTML=S.meals.length?S.meals.map((m,i)=>`<div class="meal-item"><div><div class="meal-name">${m.n}</div><div class="meal-macros">🥩${m.p}g·🍞${m.cr}g·🫒${m.f}g·${m.t}</div></div><div style="display:flex;align-items:center;gap:5px"><span class="meal-cal">${m.c}</span><button class="del-btn" onclick="delMeal(${i})">✕</button></div></div>`).join(""):'<div class="empty-state">لا وجبات</div>';
  document.getElementById("tot-vol").textContent=Math.round(S.totalVol);document.getElementById("ex-count").textContent=S.workouts.length;document.getElementById("pr-count").textContent=S.workouts.filter(w=>w.isPR).length;document.getElementById("workout-count").textContent=S.workouts.length;
  document.getElementById("workout-list").innerHTML=S.workouts.length?S.workouts.map(w=>`<div class="workout-item${w.isPR?" pr-item":""}"><div class="wi-header"><div class="wi-name">${w.n}${w.m?" · "+w.m:""}${w.lateNight?" 🌙":""}</div>${w.isPR?'<div class="pr-badge">🏆 PR</div>':""}</div><div class="sets-row"><div class="set-chip">${w.w}kg</div><div class="set-chip">${w.r}عدة</div><div class="set-chip">${w.sets}x</div><div class="set-chip">${Math.round(w.vol)}كجم</div></div></div>`).join(""):'<div class="empty-state">لا تمارين</div>';
  const wl=S.wLogs;document.getElementById("w-count").textContent=wl.length;if(wl.length){const curr=wl[wl.length-1].w,start=wl[0].w,ch=+(curr-start).toFixed(1);document.getElementById("curr-w").textContent=curr;document.getElementById("start-w").textContent=start;const ce=document.getElementById("w-change");ce.textContent=(ch>=0?"+":"")+ch;ce.style.color=ch>=0?"var(--green)":"#fca5a5";}
  const wChart=document.getElementById("weight-chart");if(wl.length){const ws=wl.map(l=>l.w),mn=Math.min(...ws)-1,mx=Math.max(...ws)+1;wChart.innerHTML=wl.slice(-12).map(l=>{const h=mx===mn?50:((l.w-mn)/(mx-mn))*100;return`<div class="wc-col"><div class="wc-bar" style="height:${Math.max(3,h)}%"></div><div class="wc-v">${l.w}</div></div>`;}).join("");}else wChart.innerHTML='<div class="empty-state" style="margin:auto">لا بيانات</div>';
  document.getElementById("weight-log").innerHTML=wl.length?[...wl].reverse().slice(0,8).map(l=>`<div class="meal-item"><div class="meal-name">${l.d}</div><div class="meal-cal">${l.w} كجم</div></div>`).join(""):'<div class="empty-state">لا بيانات</div>';
  if(ls){const hs=ls.h,rs=Math.min(100,Math.round((hs/8)*60+(ls.q/5)*40));document.getElementById("sleep-score").textContent=rs+"%";document.getElementById("sleep-hrs").textContent=hs;document.getElementById("rec-lbl").textContent=rs+"%";document.getElementById("rec-bar").style.width=rs+"%";document.getElementById("sleep-ring").className="sleep-ring "+(hs>=8?"sleep-good":hs>=6?"sleep-ok":"sleep-bad");document.getElementById("sleep-status").textContent=hs>=8?"ممتاز ✅":hs>=6?"جيد 🟡":"قليل ❌";}
  document.getElementById("sleep-log").innerHTML=S.sLogs.length?[...S.sLogs].reverse().slice(0,5).map(l=>`<div class="meal-item"><div><div class="meal-name">${l.d}</div><div class="meal-macros">${"⭐".repeat(l.q)}</div></div><div class="meal-cal">${l.h}h</div></div>`).join(""):'<div class="empty-state">لم تسجل</div>';
  const todayML=S.moodLogs[S.moodLogs.length-1];document.getElementById("mood-today-icon").textContent=todayML?todayML.icon:"--";document.getElementById("mood-today-label").textContent=todayML?todayML.label:"لم تسجل";document.getElementById("mood-today-note").textContent=todayML?.note||"";
  document.getElementById("mood-history-list").innerHTML=S.moodLogs.length?[...S.moodLogs].reverse().slice(0,6).map(m=>`<div class="meal-item"><div><div class="meal-name">${m.icon} ${m.label}</div><div class="meal-macros">${m.date}${m.note?" · "+m.note:""}</div></div></div>`).join(""):'<div class="empty-state">لم تسجل</div>';
  document.getElementById("focus-sessions").textContent=S.focusSessions||0;document.getElementById("focus-xp").textContent=S.focusXpEarned||0;document.getElementById("focus-mins").textContent=S.focusMins||0;document.getElementById("focus-total").textContent=S.totalFocusSessions||0;
  const sl=document.getElementById("session-log");if(sl)sl.innerHTML=(S.sessionLog||[]).length?S.sessionLog.slice(0,6).map(s=>`<div class="session-item"><div><div style="font-weight:700">${s.topic}</div><div class="muted">${s.mode} · ${s.mins}د · ${s.time}</div></div><div class="session-xp">+${s.xp} XP</div></div>`).join(""):'<div class="empty-state">لا جلسات</div>';
  const todayRQ=getTodayRQ();const dDone=DAILY_Q.filter(q=>S.questsDone[q.id]).length,rDone=todayRQ.filter(q=>S.randomQDone[q.id]).length,wDone=WEEKLY_Q.filter(q=>S.weeklyQDone[q.id]).length;
  document.getElementById("q-daily-prog").textContent=dDone+"/"+DAILY_Q.length;document.getElementById("q-daily-bar").style.width=pct(dDone,DAILY_Q.length)+"%";document.getElementById("q-random-prog").textContent=rDone+"/"+todayRQ.length;document.getElementById("q-random-bar").style.width=pct(rDone,todayRQ.length)+"%";document.getElementById("q-weekly-prog").textContent=wDone+"/"+WEEKLY_Q.length;document.getElementById("q-weekly-bar").style.width=pct(wDone,WEEKLY_Q.length)+"%";
  renderQuestList(document.getElementById("dash-quests"),DAILY_Q,id=>S.questsDone[id],false);renderQuestList(document.getElementById("daily-quests-full"),DAILY_Q,id=>S.questsDone[id],false);renderQuestList(document.getElementById("random-quests"),todayRQ,id=>S.randomQDone[id],true);
  const wqEl=document.getElementById("weekly-quests");if(wqEl)wqEl.innerHTML=WEEKLY_Q.map(q=>{const d=S.weeklyQDone[q.id];const prog=q.progress(S);const p=pct(prog,q.target);return`<div class="quest-item${d?" q-done":""}"><div style="display:flex;justify-content:space-between;width:100%;align-items:center"><div class="qi-left"><div class="qi-icon${d?" done":""}">${q.icon}</div><div><div class="qi-title">${q.title}</div><div class="qi-xp">+${q.xp} XP · ${prog}/${q.target}</div></div></div><button class="${d?"qi-done-badge":"qi-complete-btn"}" onclick="manualCompleteWeekly('${q.id}',${q.xp})" ${d||prog<q.target?"disabled":""}>${d?"✅":prog>=q.target?"إنجاز":"⏳"}</button></div><div class="pb" style="width:100%;height:5px;margin-top:6px"><div class="pb-fill pb-gold" style="width:${p}%"></div></div></div>`;}).join("");
  const stEl=document.getElementById("skill-tree-container");if(stEl){document.getElementById("skill-pts-display").textContent=S.skillPts+" نقطة";stEl.innerHTML=SKILL_TREES.map(tree=>`<div class="st-branch"><div class="st-branch-title" style="color:${tree.color}">${tree.icon} ${tree.name}</div>${tree.skills.map(sk=>{const u=S.unlockedSkills.includes(sk.id),canU=!sk.requires||S.unlockedSkills.includes(sk.requires);return`<div class="skill-node ${u?"unlocked":canU?"active":"locked"}" onclick="${u?"":"unlockSkill('"+sk.id+"')"}"><div class="sn-header"><div class="sn-name">${sk.name}</div><div style="display:flex;gap:3px"><span class="sn-cost">${sk.cost}⭐</span><span class="sn-badge ${u?"sn-unlocked":"sn-locked-b"}">${u?"✅":"🔒"}</span></div></div><div class="sn-desc">${sk.desc}</div></div>`;}).join("")}</div>`).join("");}
  const abs=document.getElementById("active-boss-section");if(S.activeBoss){abs.style.display="block";const boss=BOSSES.find(b=>b.id===S.activeBoss),prog=S.bossProgress[S.activeBoss]||0,p=pct(prog,boss.maxProgress);abs.innerHTML=`<div class="card" style="border-color:rgba(239,68,68,.3);background:rgba(239,68,68,.04)"><div class="card-title" style="color:#fca5a5">👹 Boss نشط</div><div style="font-size:14px;font-weight:900;margin-bottom:7px">${boss.name}</div><div class="boss-hp"><div class="boss-hp-fill" style="width:${p}%"></div></div><div style="font-size:11px;color:var(--text3);margin:5px 0">${prog}/${boss.maxProgress}</div><div class="boss-rewards"><span class="boss-reward">${boss.xp} XP</span><span class="boss-reward">${boss.badge}</span></div><button class="btn btn-primary" style="margin-top:8px" onclick="progressBoss()">✅ سجّل يوم (+50 XP)</button></div>`;}else abs.style.display="none";
  document.getElementById("boss-list").innerHTML=BOSSES.map(boss=>{const done=(S.bossProgress[boss.id]||0)>=boss.maxProgress,active=S.activeBoss===boss.id,prog=S.bossProgress[boss.id]||0,p=pct(prog,boss.maxProgress);return`<div class="boss-card ${active?"active-boss":done?"completed":""}"><div class="boss-name">${boss.name}${done?" ✅":active?" ⚔️":""}</div><div style="font-size:10px;color:var(--text3);margin-bottom:5px">${boss.days} يوم</div><div class="boss-desc">${boss.desc}</div>${prog>0?`<div style="font-size:10px;color:var(--text3);margin:5px 0">${prog}/${boss.maxProgress}</div><div class="boss-hp"><div class="boss-hp-fill" style="width:${p}%"></div></div>`:""}<div class="boss-rewards"><span class="boss-reward">${boss.xp} XP</span><span class="boss-reward">${boss.badge}</span></div>${!S.activeBoss&&!done?`<button class="btn btn-secondary btn-sm" style="margin-top:6px" onclick="startBoss('${boss.id}')">⚔️ ابدأ</button>`:""}</div>`;}).join("");
  const zg=document.getElementById("zone-grid");if(zg){const lv=getLevel(S.lxp).level;zg.innerHTML=ZONES.map(z=>{const u=lv>=z.req,curr=zone.id===z.id;return`<div class="zone-card" style="background:${u?z.color:"var(--bg4)"};border:${curr?"2px":"1px"} solid ${u?z.border:"var(--border)"}">${!u?`<div class="zone-locked-overlay">🔒</div>`:""}<div class="zone-icon">${z.icon}</div><div class="zone-name">${z.name}${curr?" 📍":""}</div><div style="font-size:10px;color:var(--text3)">Level ${z.req}+</div></div>`;}).join("");document.getElementById("zone-detail-title").textContent="📍 "+zone.name;document.getElementById("zone-detail-content").innerHTML=`<div class="muted">${zone.desc}</div>`;}
  const ag=document.getElementById("aura-grid");if(ag){document.getElementById("cur-aura-icon").textContent=aura.icon;document.getElementById("cur-aura-name").textContent=aura.name;document.getElementById("cur-aura-desc").textContent=aura.desc;ag.innerHTML=AURAS.map(a=>`<div class="aura-card${aura.id===a.id?" active":""}" style="background:${a.color};border-color:${a.border}${aura.id===a.id?";border-width:2px":""}"><div class="aura-icon">${a.icon}</div><div class="aura-name">${a.name}</div><div class="aura-desc">${a.desc}</div></div>`).join("");}
  const et=document.getElementById("evo-timeline");if(et){const lv=getLevel(S.lxp).level;et.innerHTML=EVO.map(st=>{const reached=lv>=st.minLevel,curr=evo.name===st.name;return`<div class="evo-step ${curr?"current":reached?"reached":""}"><div class="evo-node">${st.icon}</div><div class="evo-name">${st.name}</div><div class="evo-lvl">Lv${st.minLevel}</div></div>`;}).join("");document.getElementById("evo-stage-title").textContent=evo.icon+" "+evo.name;document.getElementById("evo-stage-desc").textContent=evo.desc;const ne=getNextEvo();const ep=ne?pct(lv-evo.minLevel,ne.minLevel-evo.minLevel):100;document.getElementById("evo-prog-lbl").textContent=ne?"Lv"+lv+"→"+ne.minLevel:"MAX!";document.getElementById("evo-prog-bar").style.width=ep+"%";document.getElementById("evo-perks").innerHTML=evo.perks.map(p=>`<div class="quest-item" style="margin-bottom:5px"><div class="qi-left"><div class="qi-icon done">✅</div><div class="qi-title">${p}</div></div></div>`).join("");}
  const wrc=document.getElementById("wrc");if(wrc){const calP=pct(S.calories,S.cfg.cal);wrc.innerHTML=`<div class="report-hero" style="background:linear-gradient(135deg,rgba(212,175,55,.07),var(--bg3));border:1px solid rgba(212,175,55,.15)"><div style="font-size:11px;color:var(--text3);margin-bottom:3px">XP هذا الأسبوع</div><div style="font-size:32px;font-weight:900;color:#d4af37">${S.wxp}</div><div class="muted">من ${S.cfg.xpw} — ${pct(S.wxp,S.cfg.xpw)}%</div></div><div class="report-grid"><div class="report-stat"><div class="rs-icon">🍗</div><div class="rs-label">سعرات</div><div class="rs-val orange">${calP}%</div></div><div class="report-stat"><div class="rs-icon">💪</div><div class="rs-label">بروتين</div><div class="rs-val green">${pct(S.protein,S.cfg.prot)}%</div></div><div class="report-stat"><div class="rs-icon">💧</div><div class="rs-label">ماء</div><div class="rs-val blue">${pct(S.water,S.cfg.water)}%</div></div><div class="report-stat"><div class="rs-icon">🏋️</div><div class="rs-label">تمارين</div><div class="rs-val orange">${S.workouts.length}</div></div><div class="report-stat"><div class="rs-icon">🎯</div><div class="rs-label">تركيز</div><div class="rs-val purple">${S.focusSessions||0}</div></div><div class="report-stat"><div class="rs-icon">🔥</div><div class="rs-label">Streak</div><div class="rs-val red">${S.streak}</div></div></div>${calP>=80?'<div class="insight"><span class="insight-icon">✅</span><span class="insight-text">سعراتك في النطاق</span></div>':'<div class="insight"><span class="insight-icon">⚠️</span><span class="insight-text">السعرات أقل من الهدف</span></div>'}`;}
  const mrc=document.getElementById("mrc");if(mrc){mrc.innerHTML=`<div class="report-hero" style="background:linear-gradient(135deg,rgba(168,85,247,.07),var(--bg3));border:1px solid rgba(168,85,247,.15)"><div style="font-size:11px;color:var(--text3);margin-bottom:3px">XP هذا الشهر</div><div style="font-size:32px;font-weight:900;color:var(--purple)">${S.mxp}</div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div class="best-badge"><div class="bb-icon">🔥</div><div class="bb-label">أعلى Streak</div><div class="bb-val">${S.bestStreak}</div></div><div class="best-badge"><div class="bb-icon">👑</div><div class="bb-label">Legendary Days</div><div class="bb-val">${S.legendaryDays||0}</div></div><div class="best-badge"><div class="bb-icon">⚡</div><div class="bb-label">أعلى XP يومي</div><div class="bb-val">${S.bestDayXp}</div></div><div class="best-badge"><div class="bb-icon">🎯</div><div class="bb-label">جلسات تركيز</div><div class="bb-val">${S.totalFocusSessions||0}</div></div></div>`;}
  const ml=document.getElementById("memories-list");if(ml)ml.innerHTML=S.memories.length?S.memories.map(m=>`<div class="memory-card ${m.type}"><div class="memory-icon">${m.type==="legendary"?"👑":m.type==="pr"?"🔥":m.type==="streak"?"🔥":"🏆"}</div><div class="memory-title">${m.title}</div><div class="memory-desc">${m.desc}</div><div class="memory-date">${m.date}</div></div>`).join(""):'<div class="card"><div class="empty-state" style="padding:24px">لم تصنع ذكريات بعد 🌟</div></div>';
  document.getElementById("pr-best-streak").textContent=S.bestStreak;document.getElementById("pr-cur-streak").textContent=S.streak;document.getElementById("pr-best-xp").textContent=S.bestDayXp;document.getElementById("pr-total-xp").textContent=S.lxp;document.getElementById("pr-total-meals").textContent=S.totalMeals;document.getElementById("pr-total-workouts").textContent=S.totalWorkouts;document.getElementById("pr-legendary-days").textContent=S.legendaryDays||0;document.getElementById("pr-focus-sessions").textContent=S.totalFocusSessions||0;
  const pw=document.getElementById("pr-wall");if(pw){const keys=Object.keys(S.prs);pw.innerHTML=keys.length?keys.map(k=>`<div class="pr-card"><div class="pr-icon">🏋️</div><div class="pr-name">${k}</div><div class="pr-val">${S.prs[k]}</div><div class="pr-unit">kg</div></div>`).join(""):'<div class="empty-state" style="grid-column:1/-1">سجّل تمارين</div>';}
  const sce=document.getElementById("seasonal-content");if(sce)sce.innerHTML=SEASONS.map(s=>`<div class="season-card ${s.active?"active-s":"inactive-s"}" style="${s.active?`background:${s.color};border-color:${s.border}`:""}"><div class="season-icon">${s.icon}</div><div class="season-name" style="${s.active?`color:${s.textColor}`:""}">${s.name}${s.active?' <span style="font-size:10px;padding:2px 6px;border-radius:4px;background:rgba(255,255,255,.08)">نشط</span>':""}</div><div class="season-desc">${s.desc}</div><div>${s.challenges.map(c=>`<div class="sc-item"><div class="sc-title">${c.title}</div><div class="sc-reward">${c.reward}</div></div>`).join("")}</div></div>`).join("");
  const cbS=document.getElementById("comeback-status"),cbSt=document.getElementById("comeback-stages");if(cbS)cbS.innerHTML=S.streak===0&&S.lxp>0?`<div style="background:rgba(239,68,68,.07);border:1px solid rgba(239,68,68,.17);border-radius:8px;padding:10px;font-size:12px;color:#fca5a5">⚠️ Streak مكسور</div>`:S.streak>=1?`<div style="background:rgba(34,197,94,.07);border:1px solid rgba(34,197,94,.17);border-radius:8px;padding:10px;font-size:12px;color:var(--green)">✅ Streak: ${S.streak} يوم</div>`:`<div style="background:var(--bg4);border:1px solid var(--border);border-radius:8px;padding:10px;font-size:12px;color:var(--text2)">ابدأ رحلتك 💪</div>`;
  if(cbSt)cbSt.innerHTML=COMEBACK_STAGES.map(cs=>`<div class="comeback-stage" onclick="S.comebackUsed++;addXP(${cs.xp});save();toast('💪 ${cs.title} +${cs.xp} XP')"><div class="cs-icon">${cs.icon}</div><div><div class="cs-title">${cs.title}</div><div class="cs-desc">${cs.desc}</div></div><div class="cs-xp">+${cs.xp} XP</div></div>`).join("");
  document.getElementById("ach-count").textContent=S.unlockedAch.length;document.getElementById("ach-total").textContent=ACHIEVEMENTS.length;renderAchGrid();
  const sxpd=document.getElementById("s-xpd");if(sxpd)sxpd.textContent=S.txp+"/"+S.cfg.xpd;const sxpdb=document.getElementById("s-xpd-b");if(sxpdb)sxpdb.style.width=pct(S.txp,S.cfg.xpd)+"%";const sxpw=document.getElementById("s-xpw");if(sxpw)sxpw.textContent=S.wxp+"/"+S.cfg.xpw;const sxpwb=document.getElementById("s-xpw-b");if(sxpwb)sxpwb.style.width=pct(S.wxp,S.cfg.xpw)+"%";
  const prl=document.getElementById("prs-list");if(prl){const keys=Object.keys(S.prs);prl.innerHTML=keys.length?keys.map(k=>`<div class="meal-item"><div class="meal-name">${k}</div><div class="meal-cal">${S.prs[k]} kg</div></div>`).join(""):'<div class="empty-state">سجّل تمارين</div>';}
  const sn=document.getElementById("set-name");if(sn&&document.activeElement!==sn)sn.value=S.cfg.name;const sg=document.getElementById("set-goal");if(sg)sg.value=S.cfg.goal;['cal','prot','carb','fat','water','xpd','xpw'].forEach(k=>{const el=document.getElementById("set-"+k);if(el&&document.activeElement!==el)el.value=S.cfg[k];});['lvlup','legendary'].forEach(k=>{const el=document.getElementById("set-"+k);if(el)el.checked=S.cfg[k];});document.querySelectorAll(".day-btn").forEach(btn=>{btn.classList.toggle("active",S.cfg.workDays.includes(+btn.dataset.day));});
}

function init(){
  load();
  document.getElementById("preset-grid").innerHTML=PRESETS.map((m,i)=>`<button class="preset-btn" onclick="addPresetMeal(${i})">${m.name}</button>`).join("");
  if(!S.todayRQ||S.todayRQ.length===0)genRQ();
  const now=new Date();
  document.getElementById("date-str").textContent=DAYS_AR[now.getDay()]+" "+now.getDate()+" "+MONTHS_AR[now.getMonth()]+" "+now.getFullYear();
  const h=now.getHours();
  document.getElementById("greeting").textContent=(h<12?"صباح الخير ☀️":h<17?"مساء الخير 🌤️":"مساء النور 🌙")+", "+S.cfg.name;
  const today=now.toDateString();
  if(S.lastDay!==today){const hadAct=S.meals.length>0||S.workouts.length>0;if(hadAct){S.streak++;if(S.streak>S.bestStreak)S.bestStreak=S.streak;if(S.streak>=7&&S.streak%7===0)addMemory("streak","Streak "+S.streak+"! 🔥","");}else{if(S.streak>0)S.comebackUsed=(S.comebackUsed||0)+1;S.streak=0;}if(S.wxp>0)S.weeklyXpHistory.push(S.wxp);S.calories=0;S.protein=0;S.carbs=0;S.fats=0;S.water=0;S.meals=[];S.workouts=[];S.txp=0;S.questsDone={};S.randomQDone={};S._waterXp=false;S._legendaryToday=false;S._moodAndLegendary=false;S.wkWorkouts=0;S.focusSessions=0;S.focusMins=0;S.focusXpEarned=0;S.todayMood=null;S.todayRQ=[];genRQ();S.lastDay=today;save();}
  updateTimerDisplay();renderAll();
}
init();