(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function n(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(a){if(a.ep)return;a.ep=!0;const o=n(a);fetch(a.href,o)}})();const L="modulepreload",k=function(e,s){return new URL(e,s).href},y={},E=function(s,n,i){let a=Promise.resolve();if(n&&n.length>0){let b=function(c){return Promise.all(c.map(p=>Promise.resolve(p).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const l=document.getElementsByTagName("link"),t=document.querySelector("meta[property=csp-nonce]"),r=t?.nonce||t?.getAttribute("nonce");a=b(n.map(c=>{if(c=k(c,i),c in y)return;y[c]=!0;const p=c.endsWith(".css"),h=p?'[rel="stylesheet"]':"";if(i)for(let g=l.length-1;g>=0;g--){const f=l[g];if(f.href===c&&(!p||f.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${h}`))return;const d=document.createElement("link");if(d.rel=p?"stylesheet":L,p||(d.as="script"),d.crossOrigin="",d.href=c,r&&d.setAttribute("nonce",r),document.head.appendChild(d),p)return new Promise((g,f)=>{d.addEventListener("load",g),d.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(l){const t=new Event("vite:preloadError",{cancelable:!0});if(t.payload=l,window.dispatchEvent(t),!t.defaultPrevented)throw l}return a.then(l=>{for(const t of l||[])t.status==="rejected"&&o(t.reason);return s().catch(o)})},w=[{slug:"work",name:"工作经历",date:"2025.10 — 至今",employer:"两段产品实习",employerNote:"字节跳动 · 百度小度",detailTitle:"字节跳动 · 百度小度",description:"先后在百度小度与字节跳动参与 AI 产品与多语言交互迭代，负责日语 NLU 效果优化、同传产品运营与体验改进。",previews:["AI 产品运营","日语 NLU 迭代"],previewOrgs:["字节跳动 Data","百度小度 NLU"],previewCaptions:["2026.03 — 2026.07","2025.10 — 2026.02"],detail:`
      <p class="detail-lead">两段 AI 产品方向实习，覆盖同传产品运营、多语言 NLU 迭代与体验优化。</p>
      <section><span class="detail-date">2026.03 — 2026.07</span><h3>字节跳动 Data 部门 · AI 产品运营</h3><ul><li>推进同传多语种能力迭代：围绕不同语种、使用场景下的翻译效果，搭建多场景测试集和评测标准，建立问题记录与回归流程；结合灰度测试和多版本效果对比，为版本上线提供评估依据，并设计自动化评测方案提升版本迭代效率。</li><li>C 端产品迭代与体验优化：深度参与豆包 App 同声传译功能多版本迭代，围绕实时翻译准确率、响应时延及复杂场景体验等核心指标，开展竞品模型对比和 Bad Case 分析归因，输出产品优化方案并推动算法、研发团队落地版本迭代。</li><li>改善会议场景下的同传体验：针对硬件在多人会议、环境嘈杂时语音识别和翻译效果下降的问题，结合线上数据和测试结果定位问题环节，推动设计并落地“会议模式”，通过优化收音策略提升复杂环境下的产品可用性。</li></ul></section>
      <section><span class="detail-date">2025.10 — 2026.02</span><h3>百度小度 AI 智能助手部 · 国际化 NLU 迭代（日语）大模型实习生</h3><ul><li>改善用户需求识别效果：针对线上日语交互中用户意图识别不准、需求难以被正确响应的问题，分析用户交互日志并梳理高频业务场景，从 0 到 1 搭建核心数据集和数据校验流程，夯实模型迭代基础。</li><li>通过问题归因提升识别准确率：针对冷启动阶段理解偏差大的痛点，主导 NLU 效果闭环迭代；通过精细化样本策略与多轮 Case 归因，将准确率从 58.2% 提升至 90.1%，关键场景效果提升 60%，显著改善用户体验。</li><li>降低错误识别对用户体验的影响：针对噪声输入和模型判断不确定的情况，设计并推动分层拒识方案上线；协同团队完成线上 A/B 测试，验证效果并保障模型平稳切换。</li></ul></section>
      <p class="missing-note">#此部分缺失内容：可公开的业务截图和项目展示素材。</p>`},{slug:"education",name:"教育经历",date:"2022.09 — 至今",description:"北京大学日语系硕士在读，本科就读于北京科技大学日语系；有日本东北大学、北海道大学交换项目经历。",previews:["北京大学 · 硕士","北京科技大学 · 本科","日本交换项目"],previewCaptions:["2026.09 — 2028.07","2022.09 — 2026.06","TUJP · JLCSP"],detail:`
      <p class="detail-lead">系统的日语语言文学训练，兼具研究方法基础与 AI 产品实践视角。</p>
      <section><span class="detail-date">2026.09 — 2028.07</span><h3>北京大学 · 外国语学院日语系（硕士在读）</h3><ul><li>日语系硕士研究生在读。</li></ul></section>
      <section><span class="detail-date">2022.09 — 2026.06</span><h3>北京科技大学（211）· 外国语学院日语系（本科）</h3><ul><li>日语系本科毕业。</li><li>荣誉：北京市高校优秀毕业生、北科大优秀毕业论文、国家奖学金（2 次）、外研社日语能力大赛国奖。</li></ul></section>
      <section><span class="detail-date">海外交换</span><h3>日本东北大学 TUJP · 北海道大学 JLCSP</h3><ul><li>东北大学 TUJP 项目，获得双 A 优异成绩。</li><li>北海道大学 JLCSP 项目，获得全科 A 级成绩。</li></ul></section>
      <section><span class="detail-date">语言与证书</span><h3>资格证书</h3><ul><li>日语专八（优秀）、JLPT N1、英语六级。</li><li>中国翻译协会会员、BETT 全国商务外语中级笔译、高中教师资格证。</li></ul></section>
      <p class="missing-note">#此部分缺失内容：学校照片、校园项目和可展示的研究成果。</p>`},{slug:"projects",name:"项目经历",date:"个人项目 · 校园实践",description:"从 AI 角色陪伴产品设计、智能硬件配套系统到校园志愿活动运营，覆盖产品设计、商业化与内容运营。",previews:["キズナ Kizuna · AI 角色陪伴","智能观鸟摄像头 App","校团委志愿项目"],previewCaptions:["2026 · 个人项目 · Demo","2025 · 商业化设计","2023 · 策划组组长"],detail:`
      <p class="detail-lead">围绕日本市场 AI 产品、智能硬件配套系统与校园实践，完成从需求梳理、产品设计到商业化与运营的完整环节。</p>
      <section><span class="detail-date">2026 · 产品设计与 Demo 开发 · 个人项目</span><h3>キズナ Kizuna｜面向日本市场的 AI 角色陪伴产品</h3><figure class="detail-figure"><img src="assets/kizuna-demo.jpg" alt="キズナ Kizuna 产品 Demo 界面：左侧产品说明与信息架构，右侧手机端角色对话界面" loading="lazy"><figcaption>キズナ Kizuna Demo 界面（产品界面为日语，说明为中文）</figcaption></figure><ul><li>产品面向日本 18–34 岁女性（乙女／推し文化人群），以“通勤轻互动 + 晚间深剧情”为核心场景，通过章节式剧情对话、稳定人设语体与长期羁绊记忆，为用户提供个性化情绪价值。</li><li>完成信息架构设计、7 个页面高保真原型与可运行、可交互 Demo；设计 Token 体系、状态与异常规则、商业化与合规（APPI / AI 标识）。</li><li>设计订阅、虚拟货币、激励广告三层商业化变现。</li><li>在线 Demo：https://kizuna-demo.app.workbuddy.host/?sharecode=A6VD3DDEZQ</li></ul></section>
      <section><span class="detail-date">2025</span><h3>智能观鸟摄像头 App</h3><ul><li>为面向野外爱鸟人士的海外摄像头厂商制作配套智能系统，支持实时监控、观鸟日记、回看等功能；核心卖点为 AI 鸟类识别、行为检测与自动生成观鸟 Vlog。</li><li>负责订阅定价与商业化设计、核心功能的需求梳理与具体规则定义。</li></ul></section>
      <section><span class="detail-date">2023.03 — 2023.09 · 北京科技大学校团委志愿服务指导中心</span><h3>策划组组长</h3><ul><li>活动策划：主导策划“一起云支教”等 3 项校级志愿活动，整合线上教学、文化交流等模块，制定活动流程执行方案。</li><li>实践项目运营：统筹教育实践活动，负责前期多渠道宣传（公众号推文、班级动员会等）、中期进度跟踪与总结、后期推动成果转化（形成案例集 2 份、实践报告 1 篇）；运营活动专属社群，发布任务指南与进度提醒。</li><li>商家合作：与校内外众多商家建立并维护合作关系，通过市场调研与精准需求分析为学院大型活动争取赞助资源；依托新媒体平台发布合作信息与活动预告，单篇推文最高阅读量达 2000+。</li></ul></section>
      <p class="missing-note">#此部分缺失内容：脱敏产品截图、客户案例、设计稿和可公开项目链接。</p>`}],$=[["2026.03 – 2026.07","字节跳动 · Data","AI 产品运营"],["2025.10 – 2026.02","百度小度 · NLU","大模型实习生"]],A=w.map((e,s)=>{const n=e.employer?`<span class="employer-label"><strong>${e.employer}</strong><span>${e.employerNote||""}</span></span>`:"",i=e.previewOrgs||[],a=e.previews.map((t,r)=>`<div class="project-preview preview-${r} experience-poster theme-${s}"><span>${i[r]||`0${r+1}`}</span><strong>${t}</strong><small>${e.previewCaptions?.[r]||""}</small></div>`).join(""),o=e.previews.map((t,r)=>`<button class="mobile-slide" type="button" data-detail="${s}" aria-label="查看${e.name}·${t}详情"><span class="mobile-poster theme-${s}"><i>${i[r]||`0${r+1}`}</i><strong>${t}</strong><small>${e.previewCaptions?.[r]||""}</small></span></button>`).join(""),l=e.previews.map((t,r)=>`<span class="${r===0?"on":""}"></span>`).join("");return`
    <button type="button" class="project-row" data-project="${s}" data-detail="${s}">
      <div class="project-label">
        <h2>${e.name}</h2>
        ${n}
        <p>${e.description}</p>
        <p class="date">${e.date}</p>
      </div>
      <div class="project-previews ${e.employer?"department-previews":""}" aria-hidden="true">${a}</div>
    </button>
    <article class="mobile-project" aria-labelledby="${e.slug}-title">
      <header><h2 id="${e.slug}-title"><button class="mobile-title" type="button" data-detail="${s}">${e.name}</button></h2><p class="date">${e.date}</p></header>
      ${n}
      <div class="mobile-strip">${o}</div>
      <div class="mobile-dots" aria-hidden="true">${l}</div>
      <p class="mobile-description">${e.description}</p>
      <button type="button" class="read-case" data-detail="${s}">查看经历详情 <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
    </article>`}).join(""),S=$.map(([e,s,n])=>`<li><span class="years">${e}</span><span class="company">${s}</span><span class="role">${n}</span></li>`).join("");document.querySelector("#app").innerHTML=`
  <a class="skip-link" href="#work">Skip to work</a>
  <button type="button" class="theme-toggle" aria-label="切换深浅模式" aria-pressed="false">
    <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/></svg>
    <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
  </button>
  <main>
    <section class="hero" aria-label="Introduction">
      <p class="hero-intro">日语专业背景，做 AI 产品与多语言交互的体验迭代。 <button type="button" class="more" data-open-about aria-haspopup="dialog">[more]</button></p>
      <p class="hero-education">AI 产品运营<br>日语 · 多语言交互</p>
      <h1 aria-label="陈雅馨"><span>陈雅馨</span></h1>
      <div class="badge-stage">
        <div class="badge-rig" role="img" tabindex="0" aria-label="陈雅馨的胸卡。拖动可移动。">
          <span class="badge-shadow" aria-hidden="true"></span>
          <img class="badge-art-light" src="assets/badge-still.webp" alt="" width="704" height="1768" fetchpriority="high" draggable="false">
          <img class="badge-art-dark" src="assets/badge-still-dark.webp" alt="" width="704" height="1768" fetchpriority="high" draggable="false">
          <span class="custom-badge-card"><img class="badge-photo" src="assets/profile-photo.jpg" alt=""><span class="badge-person"><b>陈雅</b><b>馨</b></span><span class="badge-role"><i>陈雅馨</i><strong>AI 产品运营</strong><small>日语 · 多语言交互</small></span></span>
        </div>
      </div>
      <div class="mobile-lanyard">
        <div class="mobile-lanyard-visual"><img class="badge-art-light" src="assets/badge-lanyard.webp" alt="陈雅馨的胸卡" width="900" height="1997" fetchpriority="high" draggable="false"><img class="badge-art-dark" src="assets/badge-lanyard-dark.webp" alt="陈雅馨的胸卡" width="900" height="1997" fetchpriority="high" draggable="false"><span class="custom-badge-card"><img class="badge-photo" src="assets/profile-photo.jpg" alt=""><span class="badge-person"><b>陈雅</b><b>馨</b></span><span class="badge-role"><i>陈雅馨</i><strong>AI 产品运营</strong><small>日语 · 多语言交互</small></span></span></div>
      </div>
      <div class="mobile-hero-copy">
        <p class="lead">日语专业背景，做 AI 产品与多语言交互。</p>
        <p class="meta">AI 产品运营 · 日语 / 多语言交互。 <button type="button" class="more" data-open-about aria-haspopup="dialog">[more]</button></p>
      </div>
    </section>

    <section id="work" class="work" aria-label="Selected work">${A}</section>
  </main>

  <footer class="footer">
    <h2>找我聊聊，<br>欢迎联系。</h2>
    <p>
      <span class="contact-line">邮箱：<a class="social" href="mailto:c1824872891@163.com"><span class="social-pill email">c1824872891@163.com</span></a></span>
      <span class="contact-line">微信：<span class="social-pill black">lalalalaye940412</span></span>
      <span class="contact-line">电话：<a class="social" href="tel:18783838515"><span class="social-pill twitter">18783838515</span></a></span>
      <span class="contact-missing">#此部分缺失内容：小红书 / 其他社交账号主页链接。</span>
    </p>
  </footer>

  <dialog id="about-dialog" class="about-dialog" aria-labelledby="about-title">
    <div class="about-panel">
      <div class="about-drag">
        <div class="about-grab" aria-hidden="true"><span></span></div>
        <header><h2 id="about-title">About</h2><button type="button" class="about-close" aria-label="Close"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></header>
      </div>
      <div class="about-body">
        <div class="bio"><p>我是陈雅馨，北京大学日语系硕士在读，本科毕业于北京科技大学日语系。</p><p>关注 AI 产品与多语言交互，有同传产品运营、日语 NLU 迭代与 AI 角色陪伴产品设计经历。</p></div>
        <div class="headshot"><img class="profile-photo" src="assets/profile-photo.jpg" alt="陈雅馨竖版职业照"></div>
        <section aria-labelledby="experience-title"><h3 id="experience-title">职业经历</h3><ol class="experience">${S}</ol></section>
      </div>
    </div>
  </dialog>

  <dialog id="detail-dialog" class="detail-dialog" aria-labelledby="detail-title">
    <div class="detail-panel">
      <header><div><span id="detail-meta"></span><h2 id="detail-title"></h2></div><button type="button" class="detail-close" aria-label="Close"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></header>
      <div id="detail-content" class="detail-content"></div>
    </div>
  </dialog>
`;const u=window.matchMedia("(prefers-reduced-motion: reduce)"),m=window.matchMedia("(max-width: 700px)"),v=()=>document.documentElement.dataset.theme==="dark"?"dark":"light";function M(){const e=document.documentElement,s=document.querySelector(".theme-toggle"),n=window.matchMedia("(prefers-color-scheme: dark)");function i(a){e.dataset.theme=a,s.setAttribute("aria-pressed",String(a==="dark")),s.setAttribute("aria-label",a==="dark"?"切换到浅色模式":"切换到深色模式"),document.dispatchEvent(new CustomEvent("themechange",{detail:{theme:a}}))}s.addEventListener("click",()=>{const a=v()==="dark"?"light":"dark";try{localStorage.setItem("theme",a)}catch{}i(a)}),n.addEventListener("change",()=>{let a=null;try{a=localStorage.getItem("theme")}catch{}a||i(n.matches?"dark":"light")}),i(v())}function C(){const e=document.querySelector(".badge-stage");let s,n=!1,i=!1;async function a(){if(!(m.matches||s||n||i)){n=!0;try{const{createBadgeScene:l}=await E(async()=>{const{createBadgeScene:t}=await import("./badge-scene-DkONaM19.js");return{createBadgeScene:t}},[],import.meta.url);s=await l(e,{reducedMotion:u,mobileQuery:m,theme:v()})}catch(l){console.error("Could not initialize the interactive badge:",l),e.dataset.renderer="fallback"}finally{n=!1}}}function o(){s&&(s.dispose(),s=null),a()}m.addEventListener("change",a),document.addEventListener("themechange",o),a()}function q(){const e=document.querySelector(".mobile-lanyard-visual");let s=0,n=u.matches?0:-.35,i=window.scrollY,a=performance.now();function o(l){const t=Math.min(2,(l-a)/16.67);a=l,u.matches||(n+=-s*.028*t,n*=Math.pow(.9,t),s+=n*t,s=Math.max(-6,Math.min(6,s)),e.style.transform=`rotate(${s.toFixed(3)}deg)`),requestAnimationFrame(o)}e.addEventListener("pointerdown",()=>{m.matches&&!u.matches&&(n+=7.5)}),window.addEventListener("scroll",()=>{const l=window.scrollY-i;i=window.scrollY,m.matches&&window.scrollY<window.innerHeight&&!u.matches&&(n-=Math.max(-3,Math.min(3,l*.045)))},{passive:!0}),requestAnimationFrame(o)}function I(){const e=document.querySelector(".work"),s=[...document.querySelectorAll(".project-row")],n=a=>{s.forEach(o=>{o.classList.toggle("active",o===a),o.classList.toggle("muted",o!==a)})},i=()=>s.forEach(a=>a.classList.remove("active","muted"));s.forEach(a=>{a.addEventListener("pointerenter",()=>n(a)),a.addEventListener("focus",()=>n(a)),a.addEventListener("blur",i)}),e.addEventListener("pointerleave",i),document.querySelectorAll(".mobile-strip").forEach(a=>{const o=[...a.nextElementSibling.children];a.addEventListener("scroll",()=>{const l=a.firstElementChild,t=Math.round(a.scrollLeft/(l.offsetWidth+8));o.forEach((r,b)=>r.classList.toggle("on",b===t))},{passive:!0})})}function P(){const e=document.querySelector("#detail-dialog"),s=e.querySelector("#detail-title"),n=e.querySelector("#detail-meta"),i=e.querySelector("#detail-content");function a(l){const t=w[l];!t||e.open||(s.textContent=t.detailTitle||t.employer||t.name,n.textContent=`${t.name} · ${t.date}`,i.innerHTML=t.detail,e.showModal(),document.documentElement.classList.add("modal-open"),requestAnimationFrame(()=>e.classList.add("shown")))}function o(){if(!e.open)return;e.classList.remove("shown");const l=()=>{e.close(),document.documentElement.classList.remove("modal-open")};u.matches?l():window.setTimeout(l,420)}document.querySelectorAll("[data-detail]").forEach(l=>l.addEventListener("click",()=>a(Number(l.dataset.detail)))),e.querySelector(".detail-close").addEventListener("click",o),e.addEventListener("click",l=>{l.target===e&&o()}),e.addEventListener("cancel",l=>{l.preventDefault(),o()})}function T(){const e=document.querySelector("#about-dialog"),s=e.querySelector(".about-panel"),n=e.querySelector(".about-drag");let i=null;function a(){e.open||(e.showModal(),document.documentElement.classList.add("modal-open"),requestAnimationFrame(()=>e.classList.add("shown")))}function o(){if(!e.open)return;e.classList.remove("shown"),s.style.transform="",e.style.backgroundColor="";const t=()=>{e.close(),document.documentElement.classList.remove("modal-open")};u.matches?t():window.setTimeout(t,500)}document.querySelectorAll("[data-open-about]").forEach(t=>t.addEventListener("click",a)),e.querySelector(".about-close").addEventListener("click",o),e.addEventListener("click",t=>{t.target===e&&o()}),e.addEventListener("cancel",t=>{t.preventDefault(),o()}),n.addEventListener("pointerdown",t=>{!m.matches||t.button!==0||t.target.closest("button")||(i={id:t.pointerId,y:t.clientY,offset:0,lastY:t.clientY,lastT:t.timeStamp,velocity:0},n.setPointerCapture(t.pointerId),s.classList.add("dragging"))}),n.addEventListener("pointermove",t=>{if(!i||i.id!==t.pointerId)return;const r=t.clientY-i.y;i.offset=r>=0?r:-6*Math.sqrt(-r),i.velocity=(t.clientY-i.lastY)/Math.max(1,t.timeStamp-i.lastT),i.lastY=t.clientY,i.lastT=t.timeStamp,s.style.transform=`translateY(${i.offset}px)`,e.style.backgroundColor=`rgb(0 0 0 / ${Math.max(0,.18*(1-Math.max(0,i.offset)/s.offsetHeight))})`});const l=t=>{if(!i||i.id!==t.pointerId)return;const r=i.offset>s.offsetHeight/4||i.offset>0&&i.velocity>.4;i=null,s.classList.remove("dragging"),s.style.transform="",e.style.backgroundColor="",r&&o()};n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l),e.querySelector(".about-close").addEventListener("pointerdown",t=>t.stopPropagation())}M();C();q();I();T();P();
