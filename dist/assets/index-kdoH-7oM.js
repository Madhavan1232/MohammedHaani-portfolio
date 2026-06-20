(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const m={name:"Mohammed Haani H",resumeUrl:"https://drive.google.com/file/d/1tTsjVWzc3BBnwmfbDZgh4BDeAE5exhtI/view?usp=sharing",bio:"A passionate Information Technology student and developer driven by curiosity. I specialize in Java development, Machine Learning architectures, and high-performance modern web experiences. I love bridging the gap between data-driven algorithms and sleek user interfaces.",aboutDetails:[{title:"Education",desc:"Pursuing B.Tech in Information Technology at Sri Krishna College, graduating in 2027. Maintaining an 8.3 CGPA."},{title:"Current Focus",desc:"Deep-diving into Deep Learning, Advanced Machine Learning, and building scalable full-stack applications."},{title:"Interests",desc:"Algorithmic problem solving, Neural Networks, UX/UI Design, Creative Motion Development, and Open Source."},{title:"Career Goal",desc:"Aspiring to become an AI Research Engineer and Software Architect, designing intelligent systems that solve real-world problems."}]},u=["Information Technology Student","Java Developer","Machine Learning Enthusiast","Data Science Learner","Problem Solver"],h=[{institution:"Sri Krishna College of Engineering and Technology",degree:"Bachelor of Technology in Information Technology",duration:"2023 - 2027",cgpa:"8.3 / 10",details:"Coursework covers Data Structures & Algorithms, Database Management Systems, Computer Networks, Software Engineering, Machine Learning, and Object-Oriented Programming (Java)."}],v=[{role:"Open for Opportunities",company:"Internship seeking",duration:"Present",details:"Currently looking for internship opportunities in Machine Learning, Artificial Intelligence, and Software Development. Ready to contribute, learn, and build impact."}],f=[{category:"Programming",skills:[{name:"Java",level:90},{name:"C++",level:85},{name:"Python",level:85},{name:"SQL",level:80}]},{category:"Web Development",skills:[{name:"HTML5",level:95},{name:"CSS3 / Tailwind",level:90},{name:"JavaScript (ES6+)",level:85},{name:"React.js",level:85}]},{category:"Machine Learning",skills:[{name:"NumPy & Pandas",level:85},{name:"Scikit-Learn",level:80},{name:"Data Preprocessing",level:85},{name:"Model Training & Evaluation",level:75}]},{category:"Tools & Utilities",skills:[{name:"Git & GitHub",level:85},{name:"VS Code & Jupyter",level:90},{name:"Linux / Command Line",level:75}]}],y=[{title:"Machine Learning Specialization",issuer:"Stanford University & DeepLearning.AI",date:"2025",link:"#"},{title:"Java Programming Masterclass",issuer:"Udemy Academic Program",date:"2024",link:"#"},{title:"Data Science & Analytics Professional",issuer:"IBM Certification / Coursera",date:"2025",link:"#"},{title:"Git Version Control & Collaboration",issuer:"Atlassian Coursework",date:"2024",link:"#"}],g={repos:15,leetcodeSolved:540,hackathons:2,certifications:6},b=[{title:"NeuroScribe",category:"Machine Learning",description:"Neural network-based handwritten text recognition pipeline built using PyTorch. Achieved 94% accuracy on custom datasets and features a real-time web canvas interface.",tags:["PyTorch","Python","CNN","Flask","Computer Vision"],link:"https://github.com/Haani127"},{title:"J-Volt Async Server",category:"Java Systems",description:"A high-throughput asynchronous TCP server framework written in Java using NIO, custom epoll-like event loops, and optimized thread pooling for minimal thread contention.",tags:["Java","TCP/IP","NIO","Concurrency","Network Programming"],link:"https://github.com/Haani127"},{title:"Pulse-ML Dashboard",category:"Web Development",description:"Real-time dashboard for Machine Learning model monitoring. Renders latency stats, prediction drift, and dataset distribution changes dynamically using React, Tailwind CSS, and Chart.js.",tags:["React.js","Tailwind CSS","Chart.js","WebSockets","REST API"],link:"https://github.com/Haani127"},{title:"BioSort Genomic Classifier",category:"Machine Learning",description:"A genomic sequence classification utility. Implements K-Mer counting, PCA dimensionality reduction, and multi-class classification algorithms to identify genetic strains.",tags:["Python","Scikit-Learn","Pandas","Genomics","Bioinformatics"],link:"https://github.com/Haani127"}];document.addEventListener("DOMContentLoaded",()=>{k(),L(),E(),I(),S(),C(),x(),w(),M(),T(),B(),A(),$(),document.getElementById("current-year").textContent=new Date().getFullYear()});function k(){const n=document.getElementById("theme-toggle"),e=document.body,t=localStorage.getItem("portfolio-theme"),a=window.matchMedia("(prefers-color-scheme: dark)").matches;t==="dark"||!t&&a?(e.classList.remove("light-theme"),e.classList.add("dark-theme")):(e.classList.add("light-theme"),e.classList.remove("dark-theme")),n.addEventListener("click",()=>{e.classList.contains("light-theme")?(e.classList.remove("light-theme"),e.classList.add("dark-theme"),localStorage.setItem("portfolio-theme","dark")):(e.classList.remove("dark-theme"),e.classList.add("light-theme"),localStorage.setItem("portfolio-theme","light"))})}function L(){const n=document.getElementById("mobile-menu-toggle"),e=document.getElementById("nav-menu"),t=document.querySelectorAll(".nav-link");n.addEventListener("click",()=>{n.classList.toggle("open"),e.classList.toggle("open")}),t.forEach(a=>{a.addEventListener("click",()=>{n.classList.remove("open"),e.classList.remove("open")})})}function E(){const n=m.name.split(" ");n.length>2&&n[n.length-1].length===1&&n.pop();const e=n[0].toUpperCase(),t=n.slice(1).join(" ").toUpperCase();document.getElementById("hero-firstname").textContent=e||"MOHAMMED",document.getElementById("hero-lastname").textContent=t||"HAANI",document.getElementById("hero-bio").textContent=m.bio;const a=document.getElementById("resume-btn");a.href=m.resumeUrl}function I(){const n=document.getElementById("role-ticker");if(!u||u.length===0)return;let e=0,t=0,a=!1,i=100;function s(){const o=u[e];a?(n.textContent=o.substring(0,t-1),t--,i=50):(n.textContent=o.substring(0,t+1),t++,i=120),!a&&t===o.length?(a=!0,i=2e3):a&&t===0&&(a=!1,e=(e+1)%u.length,i=500),setTimeout(s,i)}s()}function S(){const n=document.getElementById("about-details-container");m.aboutDetails&&(n.innerHTML=m.aboutDetails.map(e=>`
    <div class="about-block-card reveal">
      <h4 class="about-block-title">${e.title}</h4>
      <p class="about-block-desc">${e.desc}</p>
    </div>
  `).join(""))}function C(){const n=document.getElementById("skills-container");f&&(n.innerHTML=f.map(e=>`
    <div class="skills-category-card reveal">
      <h3 class="skills-category-title">${e.category}</h3>
      <div class="skills-list">
        ${e.skills.map(t=>`
          <span class="skill-tag">${t.name}</span>
        `).join("")}
      </div>
    </div>
  `).join(""))}function x(){const n=document.getElementById("projects-container");if(!b)return;function e(o){const l=o.split("").reduce((d,p)=>d+p.charCodeAt(0),0),r=l%360,c=l*37%360;return`background: linear-gradient(${r}deg, hsla(${c}, 80%, 60%, 0.15), hsla(${(c+180)%360}, 80%, 40%, 0.05)), var(--tag-bg);`}function t(o){return`
      <div class="project-image-container" style="${e(o.title)}">
        <div style="position: absolute; inset: 20px; border: 1px dashed var(--border-color); border-radius: 8px; display: flex; flex-direction: column; justify-content: space-between; padding: 15px; opacity: 0.85;">
          <div style="display: flex; justify-content: space-between; font-size: 10px; font-family: var(--font-accent); color: var(--text-tertiary); letter-spacing: 0.1em;">
            <span>SYSTEM BLOCK // v0.27</span>
            <span>OK</span>
          </div>
          <div style="text-align: center; margin: auto;">
            <h4 style="font-family: var(--font-accent); font-size: 1.4rem; font-weight: 800; color: var(--text-color); margin-bottom: 5px;">${o.title}</h4>
            <span style="font-size: 10px; font-family: var(--font-accent); color: var(--text-secondary); background: var(--card-bg); padding: 3px 8px; border-radius: 20px; border: 1px solid var(--border-color);">${o.category}</span>
          </div>
          <div style="display: flex; gap: 8px; align-items: center;">
            <div style="width: 6px; height: 6px; border-radius: 50%; background: var(--text-color);"></div>
            <div style="height: 1px; flex-grow: 1; background: var(--border-color); border-style: dashed;"></div>
            <span style="font-size: 8px; font-family: monospace; color: var(--text-tertiary);">HASH#${Math.floor(Math.random()*1e5)}</span>
          </div>
        </div>
      </div>
    `}function a(o){n.innerHTML="",b.filter(r=>o==="all"||r.category===o).forEach((r,c)=>{const d=document.createElement("div");d.className="project-card reveal",d.innerHTML=`
        ${t(r)}
        <div class="project-details">
          <div class="project-meta">
            <span class="project-category">${r.category}</span>
            <a href="${r.link}" target="_blank" rel="noopener" class="project-arrow" aria-label="View Source on GitHub">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
          <a href="${r.link}" target="_blank" rel="noopener" class="project-title">${r.title}</a>
          <p class="project-desc">${r.description}</p>
          <div class="project-tags">
            ${r.tags.map(p=>`<span class="project-tag">${p}</span>`).join("")}
          </div>
        </div>
      `,n.appendChild(d),setTimeout(()=>{d.classList.add("active")},c*100)})}const s=document.getElementById("project-filters").querySelectorAll(".filter-btn");s.forEach(o=>{o.addEventListener("click",l=>{s.forEach(r=>r.classList.remove("active")),l.target.classList.add("active"),a(l.target.getAttribute("data-filter"))})}),a("all")}function w(){const n=document.getElementById("education-container"),e=document.getElementById("experience-container");h&&(n.innerHTML=h.map(t=>`
      <div class="timeline-item reveal">
        <div class="timeline-dot"></div>
        <span class="timeline-duration">${t.duration}</span>
        <h3 class="timeline-title">${t.degree}</h3>
        <span class="timeline-org">${t.institution}</span>
        <p class="timeline-desc">${t.details} (${t.cgpa?"CGPA: "+t.cgpa:""})</p>
      </div>
    `).join("")),v&&(e.innerHTML=v.map(t=>`
      <div class="timeline-item reveal">
        <div class="timeline-dot"></div>
        <span class="timeline-duration">${t.duration}</span>
        <h3 class="timeline-title">${t.role}</h3>
        <span class="timeline-org">${t.company}</span>
        <p class="timeline-desc">${t.details}</p>
      </div>
    `).join(""))}function M(){const n=document.getElementById("certificates-container");y&&(n.innerHTML=y.map(e=>`
    <a href="${e.link}" target="_blank" rel="noopener" class="cert-card reveal">
      <div class="cert-info">
        <h3 class="cert-title">${e.title}</h3>
        <span class="cert-issuer">${e.issuer}</span>
      </div>
      <div style="display: flex; align-items: center; gap: 1rem;">
        <span class="cert-date">${e.date}</span>
        <span class="project-arrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </span>
      </div>
    </a>
  `).join(""))}function T(){const n=document.getElementById("achievements-container"),e=n.querySelectorAll(".ach-number");document.getElementById("stat-repos").setAttribute("data-target",g.repos),document.getElementById("stat-leetcode").setAttribute("data-target",g.leetcodeSolved),document.getElementById("stat-hackathons").setAttribute("data-target",g.hackathons),document.getElementById("stat-certs").setAttribute("data-target",g.certifications);const t=new IntersectionObserver(a=>{a.forEach(i=>{i.isIntersecting&&(e.forEach(s=>{const o=parseInt(s.getAttribute("data-target"),10),r=Math.max(Math.floor(1800/o),12);let c=0;const d=setInterval(()=>{c+=Math.ceil(o/100),c>=o?(s.textContent=o,clearInterval(d)):s.textContent=c},r)}),t.unobserve(i.target))})},{threshold:.2});t.observe(n)}function B(){const n=()=>{document.querySelectorAll(".reveal").forEach(a=>{const i=window.innerHeight;a.getBoundingClientRect().top<i-100&&a.classList.add("active")})};window.addEventListener("scroll",n),setTimeout(n,300);const e=document.querySelector(".header");window.addEventListener("scroll",()=>{window.scrollY>50?e.classList.add("scrolled"):e.classList.remove("scrolled")})}function A(){const n=document.getElementById("grid-bg");window.addEventListener("mousemove",e=>{const t=(e.clientX/window.innerWidth-.5)*15,a=(e.clientY/window.innerHeight-.5)*15;n.style.transform=`translate(${t}px, ${a}px)`})}function $(){const n=document.getElementById("contact-form"),e=document.getElementById("form-status-msg"),t=document.getElementById("submit-btn");n.addEventListener("submit",a=>{a.preventDefault(),t.disabled=!0,t.textContent="SENDING...";const i=document.getElementById("name").value,s=document.getElementById("email-field").value,o=document.getElementById("subject").value,l=document.getElementById("message").value;console.log("Sending message:",{nameVal:i,emailVal:s,subjVal:o,msgVal:l}),setTimeout(()=>{e.className="form-status success",e.textContent=`Thank you, ${i}! Your message has been sent successfully.`,t.textContent="MESSAGE SENT!",n.reset(),setTimeout(()=>{e.textContent="",t.disabled=!1,t.textContent="SEND MESSAGE →"},5e3)},1500)})}
