const en=document.documentElement.lang==='en';
const t=(ko,enText)=>en?enText:ko;
const dialog=document.querySelector('#search-dialog'), input=document.querySelector('#search-input'), status=document.querySelector('#search-status'), results=document.querySelector('#search-results');let index=null;let loading=null;
async function search(){const query=input.value.trim().toLocaleLowerCase();results.replaceChildren();if(!query){status.textContent=t('제목 또는 본문을 검색하세요.','Search titles or document text.');return;}try{if(!index){loading??=fetch(en?'/en/search.json':'/search.json').then(r=>{if(!r.ok)throw Error('search');return r.json()}).catch(e=>{loading=null;throw e});index=await loading;}if(query!==input.value.trim().toLocaleLowerCase())return;const words=query.split(/\s+/);const matches=index.filter(p=>words.every(w=>(p.title+' '+p.text).toLocaleLowerCase().includes(w)));status.textContent=matches.length?matches.length+t('개 문서를 찾았습니다.',' documents found.'):t('결과가 없습니다. 다른 용어로 검색해 주세요.','No results. Try another term.');for(const p of matches){const li=document.createElement('li'),a=document.createElement('a');a.href=p.url;a.textContent=p.title;li.append(a);results.append(li);}}catch{status.textContent=t('검색을 불러오지 못했습니다. 문서 메뉴를 이용하거나 다시 검색해 주세요.','Search could not load. Use the document menu or try again.');}}
function open(){if(!dialog.open)dialog.showModal();input.focus();search();}
document.querySelector('#search-open').addEventListener('click',open);document.querySelector('#search-close').addEventListener('click',()=>dialog.close());input.addEventListener('input',search);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dialog.open){e.preventDefault();dialog.close();return;}if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();open();}});
for(const button of document.querySelectorAll('.code-wrap:not([data-copied]) .copy-code'))button.addEventListener('click',async()=>{const box=button.closest('.code-wrap');try{await navigator.clipboard.writeText(box.querySelector('code').textContent);box.querySelector('.copy-status').textContent=t('코드를 복사했습니다.','Code copied.');}catch{box.querySelector('.copy-status').textContent=t('복사할 수 없습니다. 코드를 선택하여 직접 복사해 주세요.','Copy failed. Select the code and copy it manually.');}});

// The quick start prompt tells what to do next. When the browser refuses to copy, the prompt is selected for a manual copy.
const quickStart=document.querySelector('.code-wrap[data-copied]');
if(quickStart){
  const prompt=quickStart.querySelector('pre'),text=prompt.querySelector('code'),message=quickStart.querySelector('.copy-status');
  let timer;
  const copyPrompt=async()=>{
    clearTimeout(timer);
    const repeated=message.textContent!=='';
    message.textContent='';
    let state='copied';
    try{await navigator.clipboard.writeText(text.textContent);}catch{state='failed';}
    quickStart.dataset.state=state;
    const tell=()=>{message.textContent=quickStart.dataset[state];};
    // A short pause makes screen readers announce the same message again.
    if(repeated)setTimeout(tell,100);else tell();
    if(state==='copied'){timer=setTimeout(()=>delete quickStart.dataset.state,2500);return;}
    prompt.focus({preventScroll:true});
    getSelection().selectAllChildren(text);
    // Bring the message and the start of the selection back into view.
    if(message.parentElement.getBoundingClientRect().top<0||prompt.getBoundingClientRect().top>innerHeight-160)quickStart.scrollIntoView({block:'start'});
  };
  for(const button of quickStart.querySelectorAll('.copy-code'))button.addEventListener('click',copyPrompt);
}


const paper=document.querySelector('#paper-animation'),paperToggle=document.querySelector('#paper-toggle'),paperStatus=document.querySelector('#paper-status');
if(paper&&paperToggle&&paperStatus){const reduced=matchMedia('(prefers-reduced-motion: reduce)');let playing=false;function stopPaper(message=t('정지 이미지','Static image')){playing=false;paper.src='/assets/fluxgate-paper.webp';paperToggle.textContent=t('애니메이션 재생','Play animation');paperToggle.setAttribute('aria-pressed','false');paperStatus.textContent=message;}function playPaper(){playing=true;paper.src='/assets/fluxgate-paper.gif';paperToggle.textContent=t('애니메이션 정지','Stop animation');paperToggle.setAttribute('aria-pressed','true');paperStatus.textContent=t('재생 중 · 12초 반복 · 언제든 정지할 수 있습니다.','Playing · 12-second loop · stop at any time.');}paperToggle.addEventListener('click',()=>{if(playing)stopPaper();else playPaper();});reduced.addEventListener('change',()=>{if(reduced.matches)stopPaper(t('모션 감소 설정에 따라 정지했습니다.','Stopped because reduced motion is enabled.'));});paper.addEventListener('error',()=>{if(playing)stopPaper(t('애니메이션을 불러오지 못했습니다. 텍스트 설명을 이용하세요.','Animation could not load. Use the text explanation.'));});if(reduced.matches)paperStatus.textContent=t('모션 감소 설정: 기본 정지. 원할 때만 재생하세요.','Reduced motion: static by default. Play only if you choose.');else playPaper();}

// Explicit selection is persisted; System follows the OS without storing a forced theme.
const themeSelect=document.querySelector('#theme-select');
const systemTheme=matchMedia('(prefers-color-scheme: dark)');
let preference='system';
try{const stored=localStorage.getItem('fluxgate-theme');if(['system','light','dark'].includes(stored))preference=stored;}catch{}
function applyTheme(){document.documentElement.dataset.theme=preference==='system'?(systemTheme.matches?'dark':'light'):preference;if(themeSelect)themeSelect.value=preference;}
if(themeSelect)themeSelect.addEventListener('change',()=>{preference=themeSelect.value;try{localStorage.setItem('fluxgate-theme',preference);}catch{}applyTheme();});
systemTheme.addEventListener('change',()=>{if(preference==='system')applyTheme();});
window.addEventListener('storage',event=>{if(event.key==='fluxgate-theme'){preference=['system','light','dark'].includes(event.newValue)?event.newValue:'system';applyTheme();}});
applyTheme();
