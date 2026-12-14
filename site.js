/* Guitar Atlas 2.1: language navigation and deep links */
(function(){
const en=document.documentElement.lang==='en';
const base=new URL('.',document.currentScript.src);
const entry=path=>new URL(path+(base.protocol==='file:'?'index.html':''),base);
const header=document.querySelector('main>header');
if(!header)return;
const lang=document.createElement('div');
lang.style.cssText='display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:0 0 12px;color:#59677c;font-size:13px';
const label=document.createElement('span');label.textContent='GUITAR ATLAS / 2.2';
const links=document.createElement('div');links.style.cssText='display:flex;gap:6px;align-items:center';
for(const [locale,txt] of [['ru','Русский'],['en','English']]){
const a=document.createElement('a');a.textContent=txt;a.lang=locale;a.hreflang=locale;a.href=entry(locale==='en'?'en/':'').href+location.hash;a.style.cssText='padding:6px 12px;border-radius:8px;border:1px solid #dce4ef;text-decoration:none;color:#17243a;background:white';
if((en?'en':'ru')===locale){a.setAttribute('aria-current','page');a.style.cssText+=';background:#255bc2;color:white';}
a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();const url=entry(locale==='en'?'en/':'');url.hash=location.hash;const q=document.getElementById('query');if(q&&q.value)url.searchParams.set('chord',q.value);location.href=url.href});
links.append(a);}
lang.append(label,links);header.prepend(lang);
const query=new URLSearchParams(location.search).get('chord');if(query&&query.length<=32){load(query);}
const footer=document.querySelector('main>footer');const p=document.createElement('p');p.style.cssText='margin-top:14px;line-height:1.9';
const pages=[["chords/",atlasText("nav.guitar_chord_library")],["circle-of-fifths/",atlasText("tools.circle_of_fifths")],["fretboard/",atlasText("nav.fretboard_notes")],["intervals/",atlasText("nav.musical_intervals")],["scales/",atlasText("nav.guitar_scales")],["ear-training/",atlasText("tools.ear_training")],["harmony/",atlasText("nav.chord_progressions")]];
pages.forEach(([path,title],i)=>{if(i)p.append(' · ');const a=document.createElement('a');a.href=entry((en?'en/':'')+path).href;a.textContent=title;p.append(a)});p.append(' · ');const sm=document.createElement('a');sm.href=new URL('sitemap.xml',base).href;sm.textContent=atlasText("nav.sitemap");p.append(sm);footer.append(p);
})();
