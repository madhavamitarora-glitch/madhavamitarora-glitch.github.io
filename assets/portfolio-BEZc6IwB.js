import{a as e,c as t,i as n,l as r,n as i,r as a,t as o,u as s}from"./drawings-CFHIzEWo.js";var c=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),l=e=>String(e).padStart(2,`0`),u=`https://madhavamitarora-glitch.github.io/`,d=r.email.join(`@`),f={rover:`assets/render-rover.webp`,tactile:`assets/render-tactile.webp`,engine:`assets/render-engine.webp`,ftc:`assets/render-ftc.webp`,frc:`assets/render-frc.webp`},p=(e,t,n=``)=>`<figure class="${n}"><img src="${e}" alt="${c(t)}" /></figure>`;function m(e){let t=f[e.id]?{src:f[e.id],alt:`3D model of the ${e.title}`}:e.cover?{src:e.cover,alt:e.coverAlt||e.title}:null,n=(e.images||[]).filter(n=>n.src!==t?.src&&n.src!==e.cover).slice(0,2);return!t&&!n.length?`<div class="pp__media pp__media--draw">${o(e.drawing,e.title)}</div>`:`<div class="pp__media${n.length?``:` pp__media--solo`}">
    ${t?p(t.src,t.alt,`pp__main${f[e.id]?` is-render`:``}`):``}
    ${n.length?`<div class="pp__side">${n.map(e=>`<figure>${`<img src="${e.src}" alt="${c(e.alt)}" />`}<figcaption>${c(e.caption)}</figcaption></figure>`).join(``)}</div>`:``}
  </div>`}function h(e){let t=e.story?.[0];return!t||!t.steps.some(e=>e.img)?``:`<div class="pp__story">
    <h3>${c(t.title)}</h3>
    <ol>${t.steps.map(e=>`<li>${e.img?`<img src="${e.img}" alt="${c(e.alt||e.title)}" />`:``}<p><strong>${c(e.tag)}: ${c(e.title)}</strong> ${c(e.text)}</p></li>`).join(``)}</ol>
  </div>`}function g(e,t){let n=e.story?430:640,r=0,i=e.points.slice(0,e.story?4:6).filter((e,t)=>(r+=e.length)<=n||t===0),a=(e.specs||[]).slice(0,4);return`
  <section class="page pp">
    <header class="pp__head">
      <span class="pp__num">${l(t)}</span>
      <div>
        <h2>${c(e.title)}</h2>
        <p>${c(e.org)}, ${c(e.year)}</p>
      </div>
      <a class="pp__link" href="${u}#${e.id}">See it in 3D online</a>
    </header>
    <dl class="pp__facts">
      <div><dt>My role</dt><dd>${c(e.role)}</dd></div>
      <div><dt>When</dt><dd>${c(e.when)}</dd></div>
      <div><dt>Where</dt><dd>${c(e.where)}</dd></div>
      <div><dt>Status</dt><dd>${c(e.status)}</dd></div>
    </dl>
    ${e.result?`<p class="pp__result">${c(e.result)}</p>`:``}
    ${m(e)}
    <p class="pp__sum">${c(e.summary)}${e.team?` ${c(e.team)}`:``}</p>
    <div class="pp__cols">
      <div>
        <h3>${c(e.pointsTitle||`What I did`)}</h3>
        <ul class="pp__points">${i.map(e=>`<li>${c(e)}</li>`).join(``)}</ul>
      </div>
      <div>
        ${a.length?`<h3>Key numbers</h3><dl class="pp__specs">${a.map(e=>`<div><dt>${c(e.k)}</dt><dd>${c(e.v)}${e.unit?` ${c(e.unit)}`:``}</dd></div>`).join(``)}</dl>`:``}
        <h3>Tools</h3>
        <p class="pp__tags">${e.tags.map(c).join(`, `)}</p>
      </div>
    </div>
    ${h(e)}
  </section>`}function _(){let t=n,i=e.map(e=>a[e]);return`
  <section class="page cover">
    <header class="cover__head">
      <span class="cover__part">${t.part}</span>
      <div>
        <h1>Madhav Arora</h1>
        <p class="cover__role">${c(r.major)}, Purdue University. Graduating May 2029.</p>
      </div>
    </header>
    <p class="cover__contact">
      <a href="mailto:${d}">${d}</a>
      <a href="${r.linkedin}">linkedin.com/in/madhavarora-</a>
      <a href="${u}">madhavamitarora-glitch.github.io</a>
    </p>
    <p class="cover__seek">Looking for a Spring or Summer 2027 internship or co-op in robotics or mechatronics hardware.</p>
    <div class="cover__grid">
      <div>
        <h3>Description</h3>
        <p>${c(t.description)}</p>
        <h3>Features</h3>
        <ul class="cover__features">${t.features.map(e=>`<li>${c(e)}</li>`).join(``)}</ul>
      </div>
      <div>
        <h3>Key specifications</h3>
        <table class="cover__specs"><tbody>${t.specs.map(([e,t,n])=>`<tr><th>${c(e)}</th><td>${c(t)}${n?`<small>${c(n)}</small>`:``}</td></tr>`).join(``)}</tbody></table>
      </div>
    </div>
    <h3 class="cover__toc-title">In this portfolio</h3>
    <ol class="cover__toc">
      ${i.map((e,t)=>`<li>${f[e.id]?`<img src="${f[e.id]}" alt="" />`:e.cover?`<img src="${e.cover}" alt="" />`:``}<span class="cover__toc-n">${l(t+1)}</span><strong>${c(e.short)}</strong><span>${c(e.result||e.org)}</span></li>`).join(``)}
    </ol>
    <p class="cover__note">Every project here has a page on my website with a real-time 3D model you can take apart.</p>
  </section>`}function v(){return`
  <section class="page mb">
    <h2 class="pg-title">More builds</h2>
    <ul class="mb__list">
      ${t.filter(t=>!e.includes(t.id)).map(e=>{let t=e.cover||e.images?.[0]?.src;return`<li>
          <div class="mb__pic">${t?`<img src="${t}" alt="${c(e.coverAlt||e.title)}" />`:o(e.drawing,e.title)}</div>
          <div>
            <h3>${c(e.title)}</h3>
            <p class="mb__meta">${c(e.org)}, ${c(e.year)}. ${c(e.role)}.</p>
            ${e.result?`<p class="pp__result pp__result--small">${c(e.result)}</p>`:``}
            <p>${c(e.summary)}</p>
            <ul>${e.points.slice(0,3).map(e=>`<li>${c(e)}</li>`).join(``)}</ul>
          </div>
        </li>`}).join(``)}
    </ul>
  </section>`}function y(){return`
  <section class="page sk">
    <h2 class="pg-title">Skills, with where I used them</h2>
    <div class="sk__grid">
      ${s.map(e=>`<div><h3>${c(e.group)}</h3><ul>${e.rows.map(([e,t])=>`<li><strong>${c(e)}</strong><span>${t.map(e=>c(a[e].short)).join(`, `)}</span></li>`).join(``)}</ul></div>`).join(``)}
    </div>
    <div class="sk__cols">
      <div>
        <h3>Recognition</h3>
        <ul class="sk__kv">${i.honors.map(([e,t,n])=>`<li><span>${c(e)}</span><span><strong>${c(t)}</strong> ${c(n)}</span></li>`).join(``)}</ul>
      </div>
      <div>
        <h3>Publications</h3>
        <ul class="sk__kv">${i.publications.map(e=>`<li><span>${c(e.year)}</span><span><strong>${c(e.title)}</strong> ${c(e.venue)}</span></li>`).join(``)}</ul>
        <h3>Certifications</h3>
        <ul class="sk__kv">${i.certifications.map(([e,t])=>`<li><span></span><span><strong>${c(e)}</strong> ${c(t)}</span></li>`).join(``)}</ul>
      </div>
    </div>
    <p class="sk__end">Madhav Arora. <a href="mailto:${d}">${d}</a>. <a href="${u}">madhavamitarora-glitch.github.io</a></p>
  </section>`}var b=e.map(e=>a[e]);document.getElementById(`doc`).innerHTML=[_(),...b.map((e,t)=>g(e,t+1)),v(),y()].join(``),Promise.all([...document.images].map(e=>e.complete?0:new Promise(t=>(e.onload=t,e.onerror=t)))).then(()=>document.fonts.ready.then(()=>document.documentElement.setAttribute(`data-ready`,``)));