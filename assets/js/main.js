(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* branch switcher: chips rewrite the branch card and the next-step strip */
  var BR={
    nasr:{n:'مدينة نصر',a:'١٢٣ ش حسن المأمون، برج الأميرة ديانا، أمام النادي الأهلي',note:'',step:'اتصل بالخط الساخن ١٩٣٤٣، أو ابعت تفاصيل الحالة على واتساب، وفريق الاستشارات بيرتّب الموعد في فرع مدينة نصر.',strip:'فرع مدينة نصر هو الأقرب لك؟'},
    tag:{n:'التجمع الخامس',a:'شارع التسعين، القاهرة الجديدة',note:'',step:'اتصل بالخط الساخن ١٩٣٤٣، أو ابعت تفاصيل الحالة على واتساب، وفريق الاستشارات بيرتّب الموعد في فرع التجمع الخامس.',strip:'فرع التجمع الخامس هو الأقرب لك؟'},
    zayed:{n:'الشيخ زايد',a:'أركان بلازا، مبنى ٢، الدور الخامس',note:'',step:'اتصل بالخط الساخن ١٩٣٤٣، أو ابعت تفاصيل الحالة على واتساب، وفريق الاستشارات بيرتّب الموعد في فرع الشيخ زايد.',strip:'فرع الشيخ زايد هو الأقرب لك؟'},
    moh:{n:'المهندسين',a:'٥٢ ش لبنان، ميت عقبة',note:'',step:'اتصل بالخط الساخن ١٩٣٤٣، أو ابعت تفاصيل الحالة على واتساب، وفريق الاستشارات بيرتّب الموعد في فرع المهندسين.',strip:'فرع المهندسين هو الأقرب لك؟'},
    mad:{n:'مدينتي',a:'العنوان قريبًا',note:'الموقع بيذكر إن عنوان فرع مدينتي هيتعلن قريبًا. اتصل بالخط الساخن للتأكد من العنوان قبل ما تروح.',step:'العنوان لسه معلنش على الموقع، فالخطوة الأولى إنك تتصل بالخط الساخن ١٩٣٤٣ أو تبعت واتساب، وتتأكد من عنوان فرع مدينتي والموعد.',strip:'محتاج تتأكد من عنوان فرع مدينتي؟'},
    alex:{n:'الإسكندرية',a:'١٨ طريق الجيش، كامب شيزار',note:'',step:'اتصل بالخط الساخن ١٩٣٤٣، أو ابعت تفاصيل الحالة على واتساب، وفريق الاستشارات بيرتّب الموعد في فرع الإسكندرية.',strip:'فرع الإسكندرية هو الأقرب لك؟'}
  };
  var chips=$$('.chip'), n=$('#br-n'), a=$('#br-a'), note=$('#br-note'), step=$('#br-step'), st=$('#strip-t');
  function pick(key){
    var d=BR[key]; if(!d) return;
    n.textContent=d.n; a.textContent=d.a;
    step.textContent=d.step; st.textContent=d.strip;
    if(d.note){ note.textContent=d.note; note.hidden=false; } else { note.textContent=''; note.hidden=true; }
    chips.forEach(function(c){ c.setAttribute('aria-pressed', String(c.getAttribute('data-br')===key)); });
  }
  chips.forEach(function(c){
    c.addEventListener('click',function(){ pick(c.getAttribute('data-br')); });
  });
  pick('nasr');

  /* soft reveals */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -6% 0px',threshold:.06});
    $$('.stg__i,.tr__i,.rev__c,.head,.strip__in,.figs,.br__c,.tr__note').forEach(function(e){ e.classList.add('rv'); io.observe(e); });
  }
})();
