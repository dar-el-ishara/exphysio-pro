/* c34: confirmed Arabic YouTube video per test. Only tests with a verified, playing, matching video appear. */
(function(){
const V={
 beep:{v:"s4NoKLQJAIc",t:"شرح مبسط لاختبار البيب خطوة بخطوة"},
 jump:{v:"bohRIdA-Z5A",t:"شرح اختبار الوثب العمودي (سارجنت)"},
 agility:{v:"ZpeDorE3t8s",t:"شرح اختبار T للرشاقة"}
};
window.vidHTML=function(id){const x=V[id];if(!x)return"";
 return `<div class="card"><h3>🎥 فيديو الاختبار</h3>
 <a href="https://www.youtube.com/watch?v=${x.v}" target="_blank" rel="noopener" style="display:block;text-align:center;text-decoration:none;background:#ff8a3d;color:#0e1621;font-weight:800;font-size:17px;padding:14px;border-radius:12px;margin:6px 0 10px">▶ شاهد الفيديو على يوتيوب</a>
 <div style="font-size:14px;line-height:1.6;color:#e8eef5">${x.t}</div>
 <div class="src">الفيديو يفتح خارج التطبيق ويحتاج اتصالاً بالإنترنت.</div></div>`};
window.vidCount=Object.keys(V).length;
})();
