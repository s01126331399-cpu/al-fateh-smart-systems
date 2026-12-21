(() => {
  'use strict';
  const WA='201011050361';
  const services={
    smart:{title:'المنزل الذكي',desc:'تحكم في الإضاءة والأجهزة والسيناريوهات من الموبايل',keywords:'مفاتيح Tuya، حساسات، بوابة Zigbee، تحكم ستائر'},
    cctv:{title:'كاميرات المراقبة',desc:'مراقبة وتسجيل ومشاهدة عن بعد',keywords:'كاميرات داخلية أو خارجية، DVR/NVR، تخزين'},
    lock:{title:'الأقفال الذكية',desc:'دخول آمن وسهل بدون مفتاح تقليدي فقط',keywords:'قفل ببصمة أو وجه أو رمز أو تطبيق'},
    intercom:{title:'الإنتركم والجرس الذكي',desc:'اعرف مين على الباب وتواصل معاه بأمان',keywords:'إنتركم صوتي أو مرئي، جرس فيديو'},
    network:{title:'الشبكات والواي فاي',desc:'اتصال ثابت وتغطية مناسبة لكل المساحات',keywords:'راوتر، Access Point، Mesh، تأسيس كابلات'},
    access:{title:'التحكم في الدخول',desc:'إدارة دخول الأفراد والصلاحيات',keywords:'بصمة، كروت، أقفال وأنظمة دخول'},
    sound:{title:'أنظمة الصوت',desc:'حلول صوتية للمؤسسات والمساجد والقاعات',keywords:'سماعات، ميكروفونات، مضخمات صوت'},
    other:{title:'حل تقني مخصص',desc:'نحدد النظام المناسب بعد فهم احتياجك',keywords:'استشارة هندسية وتحديد نطاق العمل'}
  };
  const wizard=[
    {key:'need',title:'إيه اللي حابب تطوره؟',hint:'اختار احتياجك الأساسي',options:[['smart','بيت ذكي وتحكم بالموبايل'],['cctv','أمان ومراقبة كاميرات'],['lock','قفل باب ذكي'],['intercom','إنتركم أو جرس فيديو'],['network','شبكة وواي فاي قوي'],['access','تنظيم الدخول للمنشأة'],['sound','أنظمة صوت للمنشآت'],['other','حل أو مشروع متكامل']]},
    {key:'place',title:'المكان فين؟',hint:'عشان نرشح حل يناسب طبيعة الاستخدام',options:[['villa','فيلا أو منزل'],['apartment','شقة'],['business','شركة أو محل'],['facility','منشأة / مسجد / عيادة / مدرسة'],['construction','مشروع تحت التشطيب']]},
    {key:'priority',title:'أهم حاجة عندك إيه؟',hint:'ممكن نراعي أكتر من هدف في التصميم النهائي',options:[['security','الأمان والحماية'],['comfort','الراحة والتحكم الذكي'],['coverage','ثبات الشبكة والتغطية'],['budget','حل عملي بميزانية مناسبة'],['integration','ربط الأنظمة كلها ببعض'] ]}
  ];
  let step=0,answers={};
  const root=document.createElement('div');root.id='alfatehSmartGuide';root.innerHTML='<button class="asg-launch" type="button" aria-expanded="false"><span class="asg-pulse" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></svg></span><span><b>مساعد الفتح الذكي</b><small>ساعدني أختار الحل المناسب</small></span><span class="asg-launch-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg></span></button><section class="asg-panel" hidden role="dialog" aria-modal="false" aria-labelledby="asgTitle"><header class="asg-head"><div><small>AL-FATEH SMART GUIDE</small><h2 id="asgTitle">خلينا نفهم احتياجك</h2></div><button class="asg-close" type="button" aria-label="إغلاق">×</button></header><div class="asg-progress"><span></span></div><div class="asg-content"></div><footer class="asg-foot"><button class="asg-back" type="button" hidden>رجوع</button><span>توجيه مبدئي مجاني • التواصل النهائي مع مهندس</span></footer></section>';
  document.body.appendChild(root);
  const launch=root.querySelector('.asg-launch'),panel=root.querySelector('.asg-panel'),content=root.querySelector('.asg-content'),bar=root.querySelector('.asg-progress span'),back=root.querySelector('.asg-back');
  panel.inert=true;
  panel.setAttribute('aria-hidden','true');
  function open(){
    panel.hidden=false;
    panel.inert=false;
    panel.setAttribute('aria-hidden','false');
    document.body.classList.add('smart-guide-open');
    launch.setAttribute('aria-expanded','true');
    launch.classList.add('is-open');
    render();
  }
  function close(){
    panel.hidden=true;
    panel.inert=true;
    panel.setAttribute('aria-hidden','true');
    document.body.classList.remove('smart-guide-open');
    launch.setAttribute('aria-expanded','false');
    launch.classList.remove('is-open');
  }
  function render(){bar.style.width=((step+1)/(wizard.length+1)*100)+'%';back.hidden=step===0;if(step<wizard.length){const q=wizard[step];content.innerHTML='<div class="asg-step"><span class="asg-step-count">خطوة '+(step+1)+' من '+wizard.length+'</span><h3>'+q.title+'</h3><p>'+q.hint+'</p><div class="asg-options">'+q.options.map(([v,t])=>'<button type="button" class="asg-option" data-value="'+v+'">'+t+'<span>←</span></button>').join('')+'</div></div>';content.querySelectorAll('.asg-option').forEach(b=>b.addEventListener('click',()=>{answers[q.key]=b.dataset.value;step++;render();}));}else{bar.style.width='100%';const s=services[answers.need]||services.other;const place={villa:'فيلا أو منزل',apartment:'شقة',business:'شركة أو محل',facility:'منشأة',construction:'مشروع تحت التشطيب'}[answers.place]||'مكانك';const priority={security:'الأمان والحماية',comfort:'الراحة والتحكم',coverage:'ثبات الشبكة',budget:'ميزانية مناسبة',integration:'تكامل الأنظمة'}[answers.priority]||'حل متكامل';content.innerHTML='<div class="asg-result"><div class="asg-result-icon">✓</div><span class="asg-step-count">ترشيح مبدئي</span><h3>'+s.title+'</h3><p>'+s.desc+'</p><div class="asg-summary"><span>المكان</span><b>'+place+'</b><span>الأولوية</span><b>'+priority+'</b></div><div class="asg-recommend"><strong>ممكن نبدأ بدراسة:</strong><p>'+s.keywords+'</p><small>الاختيار النهائي بيتحدد حسب المعاينة والمواصفات والتوافق.</small></div><button class="asg-send" type="button">ابعث الترشيح لمهندس الفتح عبر واتساب ↗</button><button class="asg-restart" type="button">ابدأ من جديد</button></div>';content.querySelector('.asg-send').addEventListener('click',()=>{const msg='السلام عليكم، استخدمت مساعد الفتح الذكي وعاوز استشارة.\\nالخدمة: '+s.title+'\\nالمكان: '+place+'\\nالأولوية: '+priority+'\\nالترشيح: '+s.keywords+'\\nمحتاج أعرف الحل والتكلفة والخطوات.';window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank','noopener');});content.querySelector('.asg-restart').addEventListener('click',()=>{step=0;answers={};render();});}}
  launch.addEventListener('click',()=>{if(panel.hidden)open();else close();});
  root.querySelector('.asg-close').addEventListener('click',close);
  back.addEventListener('click',()=>{if(step>0)step--;render();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)close();});
  // Lightweight progressive reveal; never hides content if motion is disabled or JS fails.
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduced&&'IntersectionObserver'in window){document.querySelectorAll('.service-card,.product-card,.project-copy,.about-copy,.quote-form,.tracking-form').forEach(el=>{el.classList.add('asg-reveal');const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('asg-visible');io.unobserve(entry.target);}}),{threshold:.12});io.observe(el);});}
  const progress=document.createElement('div');progress.className='asg-scroll-progress';progress.setAttribute('aria-hidden','true');document.body.appendChild(progress);let ticking=false;window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.transform='scaleX('+(max>0?window.scrollY/max:0)+')';ticking=false;});ticking=true;}},{passive:true});
})();