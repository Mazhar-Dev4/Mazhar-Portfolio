// CURSOR
    const dot=document.getElementById('cDot'),ring=document.getElementById('cRing');
    let mx=0,my=0,rx=0,ry=0;
    document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
    (function tick(){
      dot.style.left=mx+'px';dot.style.top=my+'px';
      rx+=(mx-rx)*0.1;ry+=(my-ry)*0.1;
      ring.style.left=rx+'px';ring.style.top=ry+'px';
      requestAnimationFrame(tick);
    })();

    // NAV SCROLL
    window.addEventListener('scroll',()=>{
      document.getElementById('mainNav').classList.toggle('scrolled',window.scrollY>60);
    });

    // REVEAL
    const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');}),{threshold:0.1});
    document.querySelectorAll('.reveal,.reveal-left').forEach(el=>obs.observe(el));

    // SKILL BARS
    const skillObs=new IntersectionObserver(es=>{
      es.forEach(e=>{
        if(e.isIntersecting){
          e.target.querySelectorAll('.skill-fill').forEach(bar=>{
            bar.style.transform=`scaleX(${bar.dataset.width})`;
            bar.classList.add('animate');
          });
        }
      });
    },{threshold:0.3});
    document.querySelectorAll('.skills-grid').forEach(el=>skillObs.observe(el));

    // HAMBURGER
    document.querySelector('.hamburger')?.addEventListener('click',function(){
      const links=document.querySelector('.nav-links');
      if(links.style.display==='flex'){
        links.style.display='none';
      } else {
        links.style.cssText='display:flex;flex-direction:column;position:fixed;top:70px;left:0;right:0;background:rgba(9,9,15,0.98);padding:38px;gap:26px;border-bottom:1px solid rgba(201,168,76,0.15);z-index:99;';
      }
    });
    document.querySelectorAll('.nav-links a').forEach(a=>{
      a.addEventListener('click',()=>{
        if(window.innerWidth<=900) document.querySelector('.nav-links').style.display='none';
      });
    });

    // COUNTER
    function animateCounter(el,target,suffix=''){
      let start=0;const dur=2200;
      const step=ts=>{
        if(!start)start=ts;
        const p=Math.min((ts-start)/dur,1);
        const eased=1-Math.pow(1-p,3);
        el.textContent=Math.floor(eased*target)+suffix;
        if(p<1)requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    const statsEl=document.querySelector('.hero-stats');
    if(statsEl){
      const cObs=new IntersectionObserver(es=>{
        es.forEach(e=>{
          if(e.isIntersecting){
            const nums=document.querySelectorAll('.stat-num');
            if(nums[0])animateCounter(nums[0],47,'+');
            cObs.disconnect();
          }
        });
      },{threshold:0.5});
      cObs.observe(statsEl);
    }

    // CONTACT FORM
    document.getElementById('formSubmitBtn')?.addEventListener('click',function(){
      const name=document.getElementById('fname').value.trim();
      const email=document.getElementById('femail').value.trim();
      const msg=document.getElementById('fmsg').value.trim();
      if(!name||!email||!msg){alert('Please fill in name, email, and message.');return;}
      const btn=this;
      btn.innerHTML='<i class="fa fa-spinner fa-spin"></i>&nbsp; Sending...';
      btn.disabled=true;
      setTimeout(()=>{
        btn.innerHTML='<i class="fa fa-check"></i>&nbsp; Sent!';
        document.getElementById('formMsg').style.display='block';
        ['fname','femail','fmsg','fbudget','fservice'].forEach(id=>{document.getElementById(id).value='';});
        setTimeout(()=>{
          btn.innerHTML='<i class="fa fa-paper-plane"></i>&nbsp; Send Message';
          btn.disabled=false;
          document.getElementById('formMsg').style.display='none';
        },4000);
      },1200);
    });
