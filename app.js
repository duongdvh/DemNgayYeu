/* ================== LOVE_CONFIG — CHỈNH SỬA TẠI ĐÂY ==================
 * Nội dung công khai: không nhập thông tin bí mật vào website GitHub Pages.
 * Có thể dùng {{boy}}, {{girl}}, {{date}} trong các câu chữ bên dưới.
 * Everything personal can be edited in this object. No other logic changes needed.
 */
const LOVE_CONFIG = {
  title: 'Đếm ngày yêu',
  startDate: '2026-01-01T00:00:00+07:00',
  allowQuickOpen: true,
  defaultTheme: 'dreamy', // dreamy | skyblue | galaxy | sunset
  boy: { name: 'Người 1' },
  girl: { name: 'Người 2' },
  texts: {
    lockLabel: 'NHẬT KÝ HAI NGƯỜI', lockHint: 'Mở khóa để bắt đầu hành trình yêu thương và bật nhạc.', heroLabel: 'NHẬT KÝ HAI NGƯỜI',
    wishHint: 'Rút một ngôi sao để nhận điều ước bí mật.', hugHint: 'Khi nhớ người ấy, hãy gửi một cái ôm thật ấm áp.',
    footer: '💕 {{boy}} & {{girl}} • Cảm ơn vì đã luôn bên nhau!'
  },
  music: { autoplay: true, loop: true, shuffle: false, volume: 70, files: [] },
  // music.files ví dụ: ['music (1).mp3', 'music (2).mp3'].
  // GitHub Actions tạo playlist.json tự động từ thư mục music/ khi triển khai.
  loveQuotes: ['Giữa hàng tỷ người, thật may mắn vì {{boy}} gặp được {{girl}}. 💕','Cùng nhau đi thật nhiều nơi, trải qua thật nhiều niềm vui.','Mỗi ngày bên nhau là một trang mới của câu chuyện tình yêu.','Hãy luôn lắng nghe, tôn trọng và trân trọng nhau.'],
  wishStars: ['Mong hai ta luôn có thời gian dành cho nhau.','Một buổi hẹn thật vui đang chờ hai ta!','Hãy nói cảm ơn người ấy vì một điều nhỏ bé hôm nay.','Mong nụ cười của hai bạn luôn rạng rỡ.','Thêm thật nhiều bức ảnh và những kỷ niệm đáng nhớ.'],
  coupons: [
    {id:'walk', icon:'🛵', title:'Một buổi đi dạo', desc:'Cùng nhau dạo phố và ngắm hoàng hôn.'},
    {id:'hug', icon:'🫂', title:'100 cái ôm', desc:'Nạp đầy năng lượng yêu thương.'},
    {id:'movie', icon:'🍿', title:'Một buổi xem phim', desc:'Chọn bộ phim yêu thích của hai người.'},
    {id:'meal', icon:'🍽️', title:'Một bữa ăn ngon', desc:'Cùng chọn món và thưởng thức.'}
  ],
  bucketList: ['Đi dạo và tâm sự cùng nhau','Chụp ảnh photobooth','Đón sinh nhật cùng nhau','Đi du lịch và ngắm biển','Mặc đồ đôi đi chơi','Chạm mốc 1.000 ngày yêu'],
  wheelOptions: {food:['BBQ nướng','Lẩu nóng hổi','Trà sữa & bánh ngọt','Pizza','Phở hoặc bún bò','Kem hoặc chè'],place:['Đi dạo công viên','Xem phim','Cà phê nhạc mộc','Chụp photobooth','Nấu ăn cùng nhau','Ngắm hoàng hôn']},
  polaroids: [
    {caption:'Ngày đầu bên nhau',date:'{{date}}',img:'',emoji:'💑'}, {caption:'Một buổi hẹn ngọt ngào',date:'Kỷ niệm',img:'',emoji:'🌷'},
    {caption:'Cái ôm ấm áp',date:'Kỷ niệm',img:'',emoji:'🫂'}, {caption:'Những nụ cười',date:'Kỷ niệm',img:'',emoji:'☀️'}
  ],
  letters: [
    {icon:'💌',title:'Gửi người thương',days:0,body:'Gửi {{girl}},\n\nCảm ơn vì đã ở bên nhau. Hãy cùng nhau tạo nên những kỷ niệm đẹp, lắng nghe và sẻ chia, cả trong những ngày nắng lẫn mưa.\n\n— {{boy}} ❤️'},
    {icon:'🌱',title:'Viên nang 100 ngày',days:100,body:'Chúc mừng {{boy}} và {{girl}} đã đi cùng nhau 100 ngày! Mong chúng ta luôn trân trọng từng khoảnh khắc.'},
    {icon:'🎂',title:'Kỷ niệm 365 ngày',days:365,body:'Chúc mừng 365 ngày bên nhau! Cảm ơn vì đã đồng hành và dành cho nhau thật nhiều yêu thương.'}
  ],
  milestones: [{days:100,icon:'🌱',title:'100 ngày'},{days:200,icon:'🌸',title:'200 ngày'},{days:365,icon:'🎂',title:'365 ngày'},{days:500,icon:'💎',title:'500 ngày'},{days:1000,icon:'👑',title:'1.000 ngày'},{days:2000,icon:'🏰',title:'2.000 ngày'}],
  quiz: ['Ai hay mỉm cười trước?','Ai thích chụp ảnh hơn?','Ai thường chọn món ăn?','Ai là người đề xuất đi chơi?','Ai thường nhắn tin trước?']
};

/* ================== ỨNG DỤNG / APPLICATION ================== */
'use strict';
const $ = id => document.getElementById(id);
const demoMode = new URLSearchParams(location.search).get('demo') === '1';
const demoData = new Map();
if (demoMode) {
  LOVE_CONFIG.music.autoplay = false;
  LOVE_CONFIG.startDate = '2025-02-14T00:00:00+07:00';
  demoData.set('hearts', 28);
}
const DAY = 864e5;
const VN_OFFSET = 7 * 60 * 60 * 1000;
let date = new Date(LOVE_CONFIG.startDate);
let validDate = Number.isFinite(date.getTime());
let dateText = validDate ? new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',day:'2-digit',month:'2-digit',year:'numeric'}).format(date) : 'Chưa đặt ngày';
const tpl = text => String(text ?? '').replace(/\{\{(boy|girl|date)\}\}/g,(_,key)=>({boy:LOVE_CONFIG.boy.name,girl:LOVE_CONFIG.girl.name,date:dateText}[key]));
const get = (key, fallback) => {if(demoMode)return demoData.has(key)?structuredClone(demoData.get(key)):fallback;try{const v=localStorage.getItem('demngayyeu:'+key);return v===null?fallback:JSON.parse(v);}catch{return fallback;}};
const set = (key, value) => {if(demoMode){demoData.set(key,structuredClone(value));return true;}try{localStorage.setItem('demngayyeu:'+key,JSON.stringify(value));return true;}catch{return false;}};
const contentDefaults = {quotes:structuredClone(LOVE_CONFIG.loveQuotes), milestones:structuredClone(LOVE_CONFIG.milestones), plans:structuredClone(LOVE_CONFIG.bucketList)};
function validContentSettings(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).every(key => ['quotes','milestones'].includes(key))
    && Array.isArray(value.quotes) && value.quotes.length > 0 && value.quotes.length <= 50
    && value.quotes.every(x => typeof x === 'string' && x.trim().length > 0 && x.length <= 300)
    && Array.isArray(value.milestones) && value.milestones.length > 0 && value.milestones.length <= 50
    && value.milestones.every(x => x && typeof x === 'object' && Number.isSafeInteger(x.days) && x.days > 0 && x.days <= 100000
      && typeof x.title === 'string' && x.title.trim().length > 0 && x.title.length <= 100
      && typeof x.icon === 'string' && x.icon.length > 0 && x.icon.length <= 20)
    && new Set(value.milestones.map(x => x.days)).size === value.milestones.length;
}
const savedContent = get('content-settings', null);
if (validContentSettings(savedContent)) {
  LOVE_CONFIG.loveQuotes = structuredClone(savedContent.quotes);
  LOVE_CONFIG.milestones = structuredClone(savedContent.milestones);
}
const savedCouple = get('couple', null);
function applyCouple(value) {
  LOVE_CONFIG.boy.name = value.boy;
  LOVE_CONFIG.girl.name = value.girl;
  LOVE_CONFIG.startDate = value.startDate + 'T00:00:00+07:00';
  date = new Date(LOVE_CONFIG.startDate);
  validDate = Number.isFinite(date.getTime());
  dateText = new Intl.DateTimeFormat('vi-VN', {timeZone:'Asia/Ho_Chi_Minh', day:'2-digit', month:'2-digit', year:'numeric'}).format(date);
}
if (savedCouple && typeof savedCouple.boy === 'string' && typeof savedCouple.girl === 'string'
    && /^\d{4}-\d{2}-\d{2}$/.test(savedCouple.startDate)
    && Number.isFinite(new Date(savedCouple.startDate + 'T00:00:00+07:00').getTime())) applyCouple(savedCouple);
const el = (tag, cls, content) => {const node=document.createElement(tag);if(cls)node.className=cls;if(content!==undefined)node.textContent=tpl(content);return node;};
const btn = (title, action, cls='')=>{const b=el('button',cls,title);b.type='button';b.addEventListener('click',action);return b;};
const rand = arr => arr.length ? arr[Math.floor(Math.random()*arr.length)] : '';
const pad = n=>String(n).padStart(2,'0');
let toastTimer;
function toast(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3000);}
function showDialog(title,content){$('dialog-title').textContent=tpl(title);const body=$('dialog-body');body.replaceChildren();if(typeof content==='string')body.textContent=tpl(content);else body.append(content);if(!$('dialog').open)$('dialog').showModal();}
function safeImage(src){if(!src)return null;try{const url=new URL(src,document.baseURI);if(!['http:','https:','file:','data:','blob:'].includes(url.protocol))return null;if(url.protocol==='data:'&&!/^data:image\/(png|jpeg|webp|gif);base64,/i.test(src))return null;return url.href;}catch{return null;}}
function photo(container,src,fallback){const url=safeImage(src);if(!url){container.textContent=fallback;return;}const img=el('img');img.alt='';img.loading='lazy';img.addEventListener('error',()=>{container.replaceChildren();container.textContent=fallback;},{once:true});img.src=url;container.append(img);}
const avatarMimeTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const avatarMaxBytes = 12 * 1024 * 1024;
const avatarSize = 320;

function avatarData(key) {
  const source = get(key, null);
  const embeddedImage = /^data:image\/(webp|png|jpeg);base64,/i;
  return typeof source === 'string' && embeddedImage.test(source) ? source : null;
}

async function prepareAvatar(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
      image.src = url;
    });
    const side = Math.min(image.naturalWidth, image.naturalHeight);
    if (!side) throw new Error('Ảnh trống');
    const canvas = document.createElement('canvas');
    const size = Math.min(side, avatarSize);
    canvas.width = canvas.height = size;
    const context = canvas.getContext('2d');
    context.drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2,
      side, side, 0, 0, size, size);
    return canvas.toDataURL('image/webp', .84);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function openAvatarEditor({key, name, portrait, original}) {
  const form = el('form', 'avatar-form');
  const title = `Đổi ảnh đại diện ${name}`;
  const hint = el('p', 'muted small', demoMode
    ? 'Bản mẫu chỉ giữ ảnh đến khi bạn tải lại trang.'
    : 'Ảnh chỉ lưu trong trình duyệt này. Trang web không tải ảnh lên mạng.');
  const label = el('label', '', 'Chọn ảnh JPG, PNG, WebP hoặc GIF');
  const file = el('input');
  file.type = 'file';
  file.accept = avatarMimeTypes.join(',');
  file.required = true;
  file.id = 'avatar-file';
  label.htmlFor = file.id;
  const status = el('p', 'muted small');
  status.setAttribute('role', 'status');
  const save = el('button', 'primary', 'Lưu ảnh đại diện');
  save.type = 'submit';
  const actions = el('div', 'avatar-actions');
  actions.append(save);
  const reset = btn('Dùng lại ảnh minh họa', () => {
    if (!set(key, null)) {
      status.textContent = 'Trình duyệt không cho phép lưu thay đổi.';
      return;
    }
    portrait.src = original;
    $('dialog').close();
    toast('Đã dùng lại ảnh minh họa.');
  });
  if (avatarData(key)) actions.append(reset);

  form.append(hint, label, file, actions, status);
  form.onsubmit = async event => {
    event.preventDefault();
    const selected = file.files[0];
    if (!selected || !avatarMimeTypes.includes(selected.type)) {
      status.textContent = 'Hãy chọn ảnh JPG, PNG, WebP hoặc GIF.';
      return;
    }
    if (selected.size > avatarMaxBytes) {
      status.textContent = 'Hãy chọn ảnh không lớn hơn 12 MB.';
      return;
    }
    save.disabled = reset.disabled = file.disabled = true;
    status.textContent = 'Đang xử lý ảnh…';
    try {
      const source = await prepareAvatar(selected);
      if (!form.isConnected || !$('dialog').open) return;
      if (!set(key, source)) {
        status.textContent = 'Không lưu được ảnh. Bộ nhớ trình duyệt có thể đã đầy.';
        return;
      }
      portrait.src = source;
      $('dialog').close();
      toast('Đã lưu ảnh đại diện.');
    } catch {
      status.textContent = 'Không đọc được ảnh. Hãy chọn một tệp ảnh khác.';
    } finally {
      save.disabled = reset.disabled = file.disabled = false;
    }
  };
  showDialog(title, form);
}

function setupAvatars() {
  for (const trigger of document.querySelectorAll('[data-avatar]')) {
    const person = trigger.dataset.avatar;
    const name = LOVE_CONFIG[person].name;
    const key = `avatar-${person}`;
    const portrait = trigger.querySelector('img');
    const original = portrait.getAttribute('src');
    trigger.setAttribute('aria-label', `Đổi ảnh đại diện ${name}`);
    portrait.addEventListener('error', () => {
      if (portrait.getAttribute('src') !== original) portrait.src = original;
    });
    portrait.src = avatarData(key) || original;
    trigger.onclick = () => openAvatarEditor({key, name, portrait, original});
  }
}
function elapsedDays(){return validDate?Math.max(0,Math.floor((Date.now()-date.getTime())/DAY)):0;}
function tick(){const total=validDate?Math.max(0,Math.floor((Date.now()-date.getTime())/1000)):0;const days=Math.floor(total/86400);$('days').textContent=days.toLocaleString('vi-VN');$('hours').textContent=pad(Math.floor(total/3600)%24);$('minutes').textContent=pad(Math.floor(total/60)%60);$('seconds').textContent=pad(total%60);$('clock-detail').textContent=validDate?(Date.now()<date.getTime()?'Ngày bắt đầu đang ở tương lai.':`${Math.floor(days/7).toLocaleString('vi-VN')} tuần · ${Math.floor(total/3600).toLocaleString('vi-VN')} giờ · ${Math.floor(total/60).toLocaleString('vi-VN')} phút`):'Hãy kiểm tra LOVE_CONFIG.startDate.';renderMilestones();renderAnniversary();renderToday();}
function applyTheme(theme){const themes=['dreamy','skyblue','galaxy','sunset'];const current=themes.includes(theme)?theme:'dreamy';document.documentElement.dataset.theme=current;$('theme').value=current;set('theme',current);}
let lastQuote=-1;
function updateQuote(){const list=LOVE_CONFIG.loveQuotes;if(!list.length){$('quote').textContent='';return;}lastQuote=(lastQuote+1)%list.length;$('quote').textContent=tpl(list[lastQuote]);}
let hearts=Number(get('hearts',0))||0;
const reduceHeartMotion = matchMedia('(prefers-reduced-motion: reduce)');
const heartTrajectories = [
  ['-14px', '42px', '-14deg', '0ms'],
  ['0px', '60px', '5deg', '36ms'],
  ['15px', '47px', '14deg', '72ms']
];

function sendHeart() {
  hearts++;
  $('heart-count').textContent = String(hearts);
  set('hearts', hearts);

  const effects = $('heart-effects');
  if (reduceHeartMotion.matches || effects.childElementCount >= 9) return;

  const burst = document.createDocumentFragment();
  heartTrajectories.forEach(([x, y, rotation, delay], index) => {
    const particle = el('span', 'flying-heart', '♥');
    particle.style.setProperty('--heart-x', x);
    particle.style.setProperty('--heart-y', y);
    particle.style.setProperty('--heart-rotation', rotation);
    particle.style.setProperty('--heart-delay', delay);
    particle.style.setProperty('--heart-color', `var(--heart-color-${index + 1})`);
    particle.addEventListener('animationend', () => particle.remove(), {once:true});
    particle.addEventListener('animationcancel', () => particle.remove(), {once:true});
    burst.append(particle);
  });
  effects.append(burst);
}
function currentPasscode() {
  if (!validDate) return '';
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit'
  }).formatToParts(date);
  return parts.find(part => part.type === 'day').value + parts.find(part => part.type === 'month').value;
}

function unlock(){if($('lock').hidden)return;$('lock').hidden=true;$('home').inert=false;document.querySelector('.topbar').inert=false;document.querySelector('.bottom-nav').inert=false;window.scrollTo({top:0});if(!demoMode)$('share').focus({preventScroll:true});if(LOVE_CONFIG.music.autoplay){wantAutoplay=true;if(tracks.length)playCurrent();}}
// MUSIC: the manifest contains URL-safe relative file paths. Local File objects never upload anywhere.
const audio=$('audio');let tracks=[],trackIndex=0,trackLoaded=-1,shuffle=Boolean(LOVE_CONFIG.music.shuffle),wantAutoplay=false,playToken=0,failCount=0,blobURLs=[];
const acceptedAudio=/\.(mp3|m4a|ogg|wav|flac|aac|opus)$/i;
function durationText(sec){return Number.isFinite(sec)?`${Math.floor(sec/60)}:${pad(Math.floor(sec%60))}`:'0:00';}
function renderPlaylist(){const select=$('track-select');select.replaceChildren();tracks.forEach((track,i)=>{const o=el('option','',`${i+1}. ${track.title}`);o.value=String(i);select.append(o);});select.disabled=!tracks.length;for(const id of ['prev','next','play','shuffle','seek'])$(id).disabled=!tracks.length;renderTrack();}
function renderTrack(){const t=tracks[trackIndex];$('track-counter').textContent=t?`${trackIndex+1} / ${tracks.length}`:'0 / 0';$('track-title').textContent=t?t.title:'Chưa có nhạc';$('track-select').value=String(trackIndex);$('shuffle').setAttribute('aria-pressed',String(shuffle));}
function playerStatus(msg){$('music-status').textContent=msg;}
function playUI(playing){$('record').classList.toggle('playing',playing);$('play').textContent=playing?'⏸ Tạm dừng':'▶ Phát';}
function updateProgress(){const d=audio.duration;const t=audio.currentTime;$('duration').textContent=durationText(d);$('elapsed').textContent=durationText(t);$('seek').value=Number.isFinite(d)&&d>0?String(100*t/d):'0';}
function nextIndex(direction=1){if(!tracks.length)return 0;if(shuffle&&tracks.length>1&&direction===1){const offset=1+Math.floor(Math.random()*(tracks.length-1));return (trackIndex+offset)%tracks.length;}return (trackIndex+direction+tracks.length)%tracks.length;}
async function playCurrent(reset=false){if(!tracks.length){playerStatus('Hãy thêm các tệp nhạc hoặc chọn thư mục nhạc.');return;}const token=++playToken;if(reset||trackLoaded!==trackIndex){audio.pause();audio.src=tracks[trackIndex].src;trackLoaded=trackIndex;audio.load();updateProgress();}renderTrack();try{await audio.play();if(token!==playToken)return;failCount=0;playerStatus(`Đang phát: ${tracks[trackIndex].title}`);playUI(true);}catch(error){if(token!==playToken)return;playUI(false);if(error.name==='NotAllowedError'){playerStatus('Trình duyệt chặn phát tự động. Hãy bấm Phát.');return;}if(error.name==='AbortError')return;handleAudioFailure();}}
function handleAudioFailure(){if(!tracks.length)return;failCount++;if(failCount>=tracks.length){playerStatus('Không thể phát các bài trong danh sách. Kiểm tra tệp hoặc chọn MP3 khác.');playUI(false);trackLoaded=-1;return;}trackIndex=(trackIndex+1)%tracks.length;playCurrent(true);}
function selectTrack(i){if(!tracks.length)return;trackIndex=Math.max(0,Math.min(tracks.length-1,i));failCount=0;playCurrent(true);}
function safeFileName(name){if(typeof name!=='string'||!acceptedAudio.test(name)||name.includes('\\'))return null;const parts=name.split('/');if(parts.some(p=>!p||p==='.'||p==='..'))return null;return parts.map(encodeURIComponent).join('/');}
async function loadPlaylist(){let files=LOVE_CONFIG.music.files||[];try{const resp=await fetch('music/playlist.json',{cache:'no-cache'});if(resp.ok){const m=await resp.json();if(Array.isArray(m.files)&&m.files.length)files=m.files;}}catch{/* file:// may block fetch; use app.js fallback */}if(tracks.some(t=>t.local))return;tracks=files.filter(f=>safeFileName(f)).map(f=>({title:f.split('/').pop().replace(/\.[^.]+$/,''),src:'music/'+safeFileName(f)}));trackIndex=0;renderPlaylist();if(tracks.length){playerStatus('Danh sách đã sẵn sàng.');if(wantAutoplay)playCurrent();}else playerStatus('Chưa có nhạc trong thư mục. Chọn các tệp nhạc hoặc thêm vào music/.');}
function importMusic(fileList){const files=Array.from(fileList||[]).filter(f=>acceptedAudio.test(f.name)).sort((a,b)=>(a.webkitRelativePath||a.name).localeCompare(b.webkitRelativePath||b.name,undefined,{numeric:true}));if(!files.length){toast('Không tìm thấy tệp nhạc phù hợp.');return;}++playToken;audio.pause();audio.removeAttribute('src');audio.load();for(const url of blobURLs)URL.revokeObjectURL(url);blobURLs=[];tracks=files.map(f=>{const src=URL.createObjectURL(f);blobURLs.push(src);return {title:f.name.replace(/\.[^.]+$/,''),src,local:true};});trackIndex=0;trackLoaded=-1;failCount=0;renderPlaylist();playCurrent(true);}
function setupMusic(){audio.volume=Math.max(0,Math.min(1,Number(LOVE_CONFIG.music.volume)/100||0));$('volume').value=String(audio.volume*100);$('play').onclick=()=>{if(audio.paused){failCount=0;playCurrent();}else{++playToken;audio.pause();playerStatus('Đã tạm dừng.');}};$('prev').onclick=()=>selectTrack(nextIndex(-1));$('next').onclick=()=>selectTrack(nextIndex());$('shuffle').onclick=()=>{shuffle=!shuffle;renderTrack();};$('track-select').onchange=e=>selectTrack(Number(e.target.value));$('volume').oninput=e=>audio.volume=Number(e.target.value)/100;$('seek').oninput=e=>{if(Number.isFinite(audio.duration))audio.currentTime=audio.duration*Number(e.target.value)/100;};$('pick-files').onchange=e=>{importMusic(e.target.files);e.target.value='';};$('pick-folder').onchange=e=>{importMusic(e.target.files);e.target.value='';};audio.addEventListener('play',()=>playUI(true));audio.addEventListener('pause',()=>playUI(false));for(const event of ['timeupdate','loadedmetadata','durationchange'])audio.addEventListener(event,updateProgress);audio.addEventListener('ended',()=>{if(!tracks.length)return;if(!LOVE_CONFIG.music.loop&&!shuffle&&trackIndex===tracks.length-1){playerStatus('Đã phát hết danh sách.');return;}selectTrack(nextIndex());});renderPlaylist();loadPlaylist();}
// WHEEL
const colors=['#b92957','#176b9b','#a7402c','#694583','#1a7256','#a5681e'];
let wheelData=get('wheel',structuredClone(LOVE_CONFIG.wheelOptions));let wheelAngle=0,spinning=false;
const wheelList=()=>wheelData[$('wheel-category').value]||[];
function drawWheel(){const canvas=$('wheel'),ctx=canvas.getContext('2d'),items=wheelList(),r=canvas.width/2-5;ctx.clearRect(0,0,canvas.width,canvas.height);if(!items.length)return;const arc=2*Math.PI/items.length;ctx.save();ctx.translate(canvas.width/2,canvas.height/2);for(let i=0;i<items.length;i++){const start=wheelAngle+i*arc;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r,start,start+arc);ctx.closePath();ctx.fillStyle=colors[i%colors.length];ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();ctx.save();ctx.rotate(start+arc/2);ctx.font='bold 12px system-ui';ctx.fillStyle='#fff';ctx.textAlign='right';const label=items[i];ctx.fillText(label.length>24?label.slice(0,22)+'…':label,r-10,4,125);ctx.restore();}ctx.beginPath();ctx.arc(0,0,20,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();ctx.restore();}
function renderWheel(){const root=$('wheel-chips'),items=wheelList();root.replaceChildren();items.forEach((item,i)=>{const chip=el('span','chip',item+' ');const remove=btn('×',()=>{if(spinning)return;if(items.length<=2)return toast('Cần ít nhất 2 lựa chọn.');items.splice(i,1);set('wheel',wheelData);renderWheel();});remove.setAttribute('aria-label',`Xóa ${item}`);chip.append(remove);root.append(chip);});drawWheel();}
function spinWheel(){const items=wheelList();if(spinning||items.length<2)return;spinning=true;$('spin').disabled=true;$('wheel-category').disabled=true;const i=Math.floor(Math.random()*items.length),arc=2*Math.PI/items.length,target=-Math.PI/2-(i+.5)*arc;const from=wheelAngle,to=from+Math.PI*10+((target-from)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);const begin=performance.now(),duration=matchMedia('(prefers-reduced-motion: reduce)').matches?1:2300;function frame(now){const t=Math.min(1,(now-begin)/duration);wheelAngle=from+(to-from)*(1-(1-t)**3);drawWheel();if(t<1)requestAnimationFrame(frame);else{spinning=false;$('spin').disabled=false;$('wheel-category').disabled=false;$('wheel-result').textContent=`Kết quả: ${items[i]}`;showDialog('Chốt cuộc hẹn!','💗 '+items[i]);}}requestAnimationFrame(frame);}
// PLANS, VOUCHERS, MEMORIES
let bucket=get('bucket',LOVE_CONFIG.bucketList.map(text=>({text,done:false})));let used=get('coupons',[]);let memories=get('memories',LOVE_CONFIG.polaroids.map(p=>({...p})));let wishIndex=-1;
function addPlan(text) {
  const next = [...bucket, {text, done:false}];
  if (!set('bucket', next)) {
    toast('Không lưu được kế hoạch trên trình duyệt.');
    return false;
  }
  bucket = next;
  renderBucket();
  return true;
}
function renderBucket(){const root=$('bucket-list');root.replaceChildren();bucket.forEach((item,i)=>{const li=el('li'),label=el('label'),check=el('input');check.type='checkbox';check.checked=Boolean(item.done);check.onchange=()=>{item.done=check.checked;set('bucket',bucket);renderBucket();};label.append(check,document.createTextNode(item.text));const remove=btn('✕',()=>{bucket.splice(i,1);set('bucket',bucket);renderBucket();});remove.setAttribute('aria-label','Xóa '+item.text);li.append(label,remove);root.append(li);});const done=bucket.filter(t=>t.done).length;$('bucket-progress').textContent=`${done}/${bucket.length}`;$('bucket-bar').max=Math.max(1,bucket.length);$('bucket-bar').value=done;}
function renderCoupons(){const root=$('coupons');root.replaceChildren();for(const item of LOVE_CONFIG.coupons){const card=el('article','coupon'),info=el('div');info.append(el('h3','',item.title),el('p','',item.desc));const use=btn(used.includes(item.id)?'Đã dùng':'Sử dụng',()=>{used.push(item.id);set('coupons',used);renderCoupons();toast('Voucher đã được sử dụng!');});use.disabled=used.includes(item.id);card.append(el('span','coupon-icon',item.icon),info,use);root.append(card);}}
function renderMemories(){const root=$('memories-grid');root.replaceChildren();memories.forEach((item,i)=>{const card=btn('',()=>editMemory(i),'memory');const pic=el('div','memory-photo');photo(pic,item.img,item.emoji||'💞');card.append(pic,el('strong','',item.caption),el('small','',item.date));root.append(card);});}
function editMemory(index){const item=index===-1?{caption:'',date:'',img:'',emoji:'💕'}:memories[index];const wrap=el('div'),form=el('form'),caption=el('input'),dateInput=el('input'),url=el('input'),file=el('input');caption.placeholder='Chú thích ảnh';caption.setAttribute('aria-label','Chú thích ảnh');caption.value=item.caption;caption.required=true;caption.maxLength=100;dateInput.value=item.date;dateInput.placeholder='Ngày kỷ niệm';dateInput.setAttribute('aria-label','Ngày kỷ niệm');url.placeholder='Đường dẫn ảnh, ví dụ img/anh.jpg';url.setAttribute('aria-label','Đường dẫn ảnh');url.value=item.img?.startsWith('data:')?'':item.img||'';file.type='file';file.accept='image/png,image/jpeg,image/webp,image/gif';file.setAttribute('aria-label','Chọn ảnh');const save=el('button','primary','Lưu kỷ niệm'),status=el('p','muted small');status.setAttribute('role','status');save.type='submit';form.append(caption,dateInput,url,file,save,status);form.onsubmit=async e=>{e.preventDefault();status.textContent='';let src=url.value.trim()||(item.img?.startsWith('data:')?item.img:'');if(file.files[0]){const chosen=file.files[0];if(chosen.size>700000){status.textContent='Ảnh cần nhỏ hơn 700 KB để lưu trên trình duyệt.';return;}src=await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>resolve('');reader.readAsDataURL(chosen);});}if((file.files[0]||src)&&!safeImage(src)){status.textContent='Không đọc được ảnh. Hãy chọn tệp hoặc đường dẫn ảnh hợp lệ.';return;}const updated={caption:caption.value.trim(),date:dateInput.value.trim(),img:src,emoji:item.emoji};if(index===-1)memories.push(updated);else memories[index]=updated;if(!set('memories',memories))toast('Ảnh chỉ lưu trong phiên này vì bộ nhớ trình duyệt đã đầy.');renderMemories();$('dialog').close();};if(index!==-1){const img=el('div','memory-photo');photo(img,item.img,item.emoji);wrap.append(img);}wrap.append(form);if(index!==-1)wrap.append(btn('Xóa ảnh',()=>{memories.splice(index,1);set('memories',memories);renderMemories();$('dialog').close();}));showDialog(index===-1?'Thêm kỷ niệm':'Chỉnh sửa kỷ niệm',wrap);}
function milestoneDate(days){return validDate?new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}).format(new Date(date.getTime()+days*DAY)):'—';}
function renderLetters(){const root=$('letters');root.replaceChildren();LOVE_CONFIG.letters.forEach(letter=>{const card=btn('',()=>{if(elapsedDays()<letter.days)showDialog(letter.title,`Còn ${letter.days-elapsedDays()} ngày. Mở khóa vào ${milestoneDate(letter.days)}.`);else showDialog(letter.title,letter.body);},'letter');card.append(el('span','',letter.icon),el('h3','',letter.title),el('p','',elapsedDays()>=letter.days?'Đã mở khóa':`Mở ngày ${milestoneDate(letter.days)}`));root.append(card);});}
let renderedDay=-1;
function renderMilestones(){const days=elapsedDays();if(days===renderedDay)return;renderedDay=days;const sorted=[...LOVE_CONFIG.milestones].sort((a,b)=>a.days-b.days);const next=sorted.find(m=>m.days>days);const prev=sorted.filter(m=>m.days<=days).at(-1)?.days||0;$('next-milestone').textContent=next?`Còn ${next.days-days} ngày tới ${next.title}.`:'Đã đạt tất cả cột mốc!';$('milestone-progress').value=next?100*(days-prev)/(next.days-prev):100;const root=$('milestones');root.replaceChildren();for(const item of sorted){const node=el('article','milestone'+(days>=item.days?' done':''));node.append(el('span','',item.icon),el('h3','',item.title),el('p','',milestoneDate(item.days)),el('p','',days>=item.days?'✓ Đã đạt':`Còn ${item.days-days} ngày`));root.append(node);}renderLetters();}
// MINI-GAMES
let gameTimer=null,gameTimeout=null,gameKind='catch';
function cleanGame(){clearInterval(gameTimer);clearTimeout(gameTimeout);gameTimer=null;gameTimeout=null;}
function startGame(kind){cleanGame();gameKind=kind;document.querySelectorAll('[data-game]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.game===kind)));const root=$('game');root.replaceChildren();if(kind==='catch'){root.append(el('p','muted','Chạm thật nhanh vào trái tim trong 15 giây!'),btn('Bắt đầu',runCatch,'primary'));}else if(kind==='memory'){runMemory();}else{runQuiz();}}
function runCatch(){const root=$('game'),stats=el('p'),field=el('div','catch-field');root.replaceChildren(stats,field);let score=0,time=15;const high=Number(get('catch-high',0))||0;const target=btn('♥',()=>{score++;move();update();},'catch-target');target.setAttribute('aria-label','Bắt trái tim');function move(){target.style.left=(Math.random()*78)+'%';target.style.top=(Math.random()*72)+'%';}function update(){stats.textContent=`Điểm: ${score} · Kỷ lục: ${Math.max(score,high)} · Còn ${time}s`;}field.append(target);move();update();gameTimer=setInterval(()=>{time--;update();if(time<=0){cleanGame();set('catch-high',Math.max(score,high));field.replaceChildren(el('p','center message',`Hoàn thành! ${score} điểm.`));root.append(btn('Chơi lại',runCatch));}else move();},1000);}
function runMemory(){const root=$('game'),board=el('div','game-board'),stats=el('p','muted');let tries=0,matched=0,first=null,busy=false;const symbols=['🌷','💞','🫂','💌','🌙','🍰','🎀','⭐'];const deck=[...symbols,...symbols];for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}const cards=deck.map((symbol,i)=>{const b=btn('?',()=>{if(busy||b.disabled||b===first?.button)return;b.textContent=symbol;if(!first){first={button:b,symbol};return;}tries++;if(first.symbol===symbol){first.button.disabled=true;b.disabled=true;matched++;first=null;update();}else{busy=true;const prev=first.button;first=null;gameTimeout=setTimeout(()=>{prev.textContent='?';b.textContent='?';busy=false;},650);update();}},'');b.setAttribute('aria-label',`Thẻ ${i+1}`);return b;});function update(){stats.textContent=matched===symbols.length?`Bạn đã tìm hết ${matched} cặp trong ${tries} lượt!`:`Lượt lật: ${tries} · ${matched}/${symbols.length} cặp`;};board.append(...cards);root.append(stats,board,btn('Chơi lại',()=>startGame('memory')));update();}
function runQuiz(){const root=$('game');let i=0;function render(){root.replaceChildren();if(i>=LOVE_CONFIG.quiz.length){root.append(el('h3','','Đã hoàn thành!'),el('p','muted','Cùng chia sẻ câu trả lời của hai bạn nhé.'),btn('Chơi lại',()=>startGame('quiz'),'primary'));return;}root.append(el('p','muted',`Câu ${i+1}/${LOVE_CONFIG.quiz.length}`),el('h3','',LOVE_CONFIG.quiz[i]));const options=el('div','quiz-options');for(const name of [LOVE_CONFIG.boy.name,LOVE_CONFIG.girl.name,'Cả hai'])options.append(btn(name,()=>{toast(name+' 💕');i++;render();},'soft'));root.append(options);}render();}
function downloadStory(){const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;const ctx=canvas.getContext('2d');const theme=getComputedStyle(document.documentElement);ctx.fillStyle=theme.getPropertyValue('--hero-bg').trim();ctx.fillRect(0,0,1080,1920);ctx.fillStyle=theme.getPropertyValue('--hero-ink').trim();ctx.textAlign='center';ctx.font='bold 76px sans-serif';ctx.fillText('♥',540,450);ctx.font='60px sans-serif';ctx.fillText(`${LOVE_CONFIG.boy.name}  &  ${LOVE_CONFIG.girl.name}`,540,640,980);ctx.font='bold 220px sans-serif';ctx.fillText(String(elapsedDays()),540,1020,980);ctx.font='48px sans-serif';ctx.fillText('NGÀY BÊN NHAU',540,1120);ctx.fillText(dateText,540,1400);canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download='dem-ngay-yeu-story.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},'image/png');}
function init(){document.title=LOVE_CONFIG.title;document.querySelectorAll('[data-text]').forEach(node=>{node.textContent=tpl(node.dataset.text==='title'?LOVE_CONFIG.title:LOVE_CONFIG.texts[node.dataset.text]);});$('couple-name').textContent=`${LOVE_CONFIG.boy.name} & ${LOVE_CONFIG.girl.name}`;$('start-date').textContent=dateText;if(validDate)$('start-date').dateTime=date.toISOString();$('heart-count').textContent=String(hearts);$('heart').onclick=sendHeart;$('new-quote').onclick=updateQuote;updateQuote();applyTheme(get('theme',LOVE_CONFIG.defaultTheme));$('theme').onchange=e=>applyTheme(e.target.value);document.querySelector('.topbar').inert=true;document.querySelector('.bottom-nav').inert=true;$('quick-open').hidden=!LOVE_CONFIG.allowQuickOpen;$('quick-open').onclick=unlock;$('unlock-form').onsubmit=e=>{e.preventDefault();if(currentPasscode() && $('passcode').value===currentPasscode())unlock();else $('lock-status').textContent='Mật mã không đúng.';};$('share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href.split('#')[0]);toast('Đã sao chép liên kết.');}catch{showDialog('Liên kết chia sẻ',location.href.split('#')[0]);}};setupMusic();tick();setInterval(tick,1000);renderWheel();$('wheel-category').onchange=renderWheel;$('spin').onclick=spinWheel;$('wheel-add').onsubmit=e=>{e.preventDefault();if(spinning)return;const v=$('wheel-input').value.trim();if(!v)return;if(wheelList().length>=18)return toast('Tối đa 18 lựa chọn.');wheelList().push(v);set('wheel',wheelData);$('wheel-input').value='';renderWheel();};$('draw-wish').onclick=()=>{if(!LOVE_CONFIG.wishStars.length)return;wishIndex=(wishIndex+1)%LOVE_CONFIG.wishStars.length;$('wish').textContent=tpl(LOVE_CONFIG.wishStars[wishIndex]);};$('hug').onclick=()=>showDialog('Một chiếc ôm thật ấm áp',`🫂 ${LOVE_CONFIG.boy.name} và ${LOVE_CONFIG.girl.name} — hãy luôn dành cho nhau những cái ôm!`);renderBucket();$('bucket-form').onsubmit=e=>{e.preventDefault();const v=$('bucket-input').value.trim();if(!v)return;if(addPlan(v))$('bucket-input').value='';};renderCoupons();$('reset-coupons').onclick=()=>{used=[];set('coupons',used);renderCoupons();};renderMemories();$('add-memory').onclick=()=>editMemory(-1);document.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>startGame(b.dataset.game));startGame('catch');$('story').onclick=downloadStory;document.addEventListener('visibilitychange',()=>{if(document.hidden&&gameKind==='catch'&&gameTimer)startGame('catch');});}
function vietnamDay(timestamp) {
  return Math.floor((timestamp + VN_OFFSET) / DAY);
}

function nextAnniversary(start, now) {
  const today = vietnamDay(now);
  const firstDay = vietnamDay(start);
  const firstDate = new Date(firstDay * DAY);
  const month = firstDate.getUTCMonth();
  const day = firstDate.getUTCDate();
  const firstYear = firstDate.getUTCFullYear();
  let year = Math.max(firstYear + 1, new Date(today * DAY).getUTCFullYear());
  function anniversaryDay(candidateYear) {
    const lastDay = new Date(Date.UTC(candidateYear, month + 1, 0)).getUTCDate();
    return Date.UTC(candidateYear, month, Math.min(day, lastDay)) / DAY;
  }
  if (anniversaryDay(year) < today) year++;
  const target = anniversaryDay(year);
  return { years: year - firstYear, remaining: target - today, date: new Date(target * DAY) };
}

let renderedAnniversaryDay;
function renderAnniversary() {
  if (!validDate) return;
  const now = Date.now();
  const today = vietnamDay(now);
  const banner = $('anniversary');
  const started = now >= date.getTime();
  if (banner.hidden === !started && today === renderedAnniversaryDay) return;
  renderedAnniversaryDay = today;
  banner.hidden = !started;
  if (!started) return;
  const {years, remaining, date: target} = nextAnniversary(date.getTime(), now);
  const dateLabel = target.toLocaleDateString('vi-VN', {timeZone:'UTC'});
  banner.textContent = remaining === 0
    ? `Hôm nay là kỷ niệm ${years} năm bên nhau! 💕`
    : `Còn ${remaining.toLocaleString('vi-VN')} ngày đến kỷ niệm ${years} năm (${dateLabel}).`;
}

const legacyBackupKeys = ['theme', 'hearts', 'wheel', 'bucket', 'coupons', 'memories', 'catch-high', 'mood'];
const backupKeys = [...legacyBackupKeys, 'couple', 'avatar-boy', 'avatar-girl'];
const backupGroups = {
  identity:{label:'Tên, ngày và ảnh đại diện', keys:['couple','avatar-boy','avatar-girl']},
  memories:{label:'Kỷ niệm', keys:['memories']},
  plans:{label:'Kế hoạch, voucher và vòng quay', keys:['bucket','coupons','wheel']},
  content:{label:'Lời nhắn và cột mốc tùy chỉnh', keys:['content-settings']},
  activity:{label:'Tâm trạng, lượt tim, trò chơi và giao diện', keys:['mood','hearts','catch-high','theme']}
};
const backupKeysV3 = [...backupKeys, 'content-settings'];
const backupLimit = 16 * 1024 * 1024;
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isString = value => typeof value === 'string';
const isCount = value => Number.isSafeInteger(value) && value >= 0;
const stringList = value => Array.isArray(value) && value.every(isString);
const backupValidators = {
  'content-settings': validContentSettings,
  couple: value => isRecord(value) && typeof value.boy === 'string' && value.boy.trim().length > 0 && value.boy.length <= 40
    && typeof value.girl === 'string' && value.girl.trim().length > 0 && value.girl.length <= 40
    && typeof value.startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.startDate)
    && Number.isFinite(new Date(value.startDate + 'T00:00:00+07:00').getTime())
    && new Date(value.startDate + 'T00:00:00Z').toISOString().slice(0,10) === value.startDate,
  'avatar-boy': value => value === null || (typeof value === 'string' && /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/i.test(value)),
  'avatar-girl': value => value === null || (typeof value === 'string' && /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/i.test(value)),
  theme: value => ['dreamy','skyblue','galaxy','sunset'].includes(value),
  hearts: isCount,
  'catch-high': isCount,
  mood: value => isRecord(value) && Number.isInteger(value.day) && moods.some(mood => mood.id === value.id),
  wheel: value => isRecord(value) && ['food','place'].every(key =>
    stringList(value[key]) && value[key].length >= 2 && value[key].length <= 18),
  bucket: value => Array.isArray(value) && value.every(item =>
    isRecord(item) && isString(item.text) && typeof item.done === 'boolean'),
  coupons: stringList,
  memories: value => Array.isArray(value) && value.every(item => isRecord(item)
    && isString(item.caption) && isString(item.date)
    && (item.emoji === undefined || isString(item.emoji))
    && (item.img === '' || (isString(item.img) && !/^blob:/i.test(item.img) && safeImage(item.img))))
};

function parseBackup(contents) {
  const backup = JSON.parse(contents);
  if (!isRecord(backup) || backup.app !== 'DemNgayYeu' || ![1, 2, 3].includes(backup.version)
      || (backup.version === 3 && (!Array.isArray(backup.groups) || !backup.groups.length
        || new Set(backup.groups).size !== backup.groups.length
        || !backup.groups.every(group => Object.hasOwn(backupGroups,group))))
      || !isRecord(backup.data) || !Object.entries(backup.data).every(([key, value]) =>
        (backup.version === 1 ? legacyBackupKeys : backup.version === 2 ? backupKeys : backup.groups.flatMap(group=>backupGroups[group].keys)).includes(key)
        && typeof backupValidators[key] === 'function' && backupValidators[key](value))) {
    throw new Error('Invalid backup');
  }
  return backup;
}

function restoreBackup(backup, selectedGroups) {
  const versionKeys = backup.version === 1 ? legacyBackupKeys : backup.version === 2 ? backupKeys : backupKeysV3;
  const availableGroups = backup.version === 3 ? backup.groups : Object.keys(backupGroups);
  const selected = selectedGroups.filter(group => availableGroups.includes(group) && Object.hasOwn(backupGroups,group));
  const keys = selected.flatMap(group => backupGroups[group].keys).filter(key => versionKeys.includes(key));
  if (!keys.length) return 'Hãy chọn ít nhất một nhóm có trong bản sao lưu.';
  const previous = keys.map(key => [key, localStorage.getItem('demngayyeu:' + key)]);
  const replace = entries => {
    for (const key of keys) localStorage.removeItem('demngayyeu:' + key);
    for (const [key, value] of entries) {
      if (value !== null) localStorage.setItem('demngayyeu:' + key, value);
    }
  };
  try {
    replace(Object.entries(backup.data).filter(([key])=>keys.includes(key)).map(([key, value]) => [key, JSON.stringify(value)]));
  } catch {
    try { replace(previous); }
    catch { return 'Không thể hoàn tác đầy đủ. Hãy giữ tệp sao lưu để thử lại.'; }
    return 'Không đủ dung lượng để khôi phục. Dữ liệu trước đó đã được giữ lại.';
  }
  return '';
}

function setupBackups() {
  const status = $('backup-status');
  const selectedGroups = () => [...document.querySelectorAll('#backup-groups input:checked')].map(input=>input.value);
  $('export-backup').onclick = () => {
    try {
      const data = {};
      const groups = selectedGroups();
      if (!groups.length) { status.textContent = 'Hãy chọn ít nhất một nhóm dữ liệu.'; return; }
      for (const key of groups.flatMap(group=>backupGroups[group].keys)) {
        const value = localStorage.getItem('demngayyeu:' + key);
        if (value !== null) data[key] = JSON.parse(value);
      }
      const contents = JSON.stringify({app:'DemNgayYeu', version:3, groups, data});
      parseBackup(contents);
      if (new Blob([contents]).size > backupLimit) { status.textContent = 'Bản sao lưu vượt quá 16 MB.'; return; }
      const url = URL.createObjectURL(new Blob([contents], {type:'application/json'}));
      const link = el('a');
      link.href = url;
      link.download = 'dem-ngay-yeu-sao-luu.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = 'Đã tạo bản sao lưu.';
    } catch {
      status.textContent = 'Không đọc được dữ liệu đã lưu trên trình duyệt.';
    }
  };
  $('import-backup').onchange = async event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    let data;
    try {
      if (file.size > backupLimit) throw new Error('Backup too large');
      data = parseBackup(await file.text());
    } catch {
      status.textContent = 'Tệp sao lưu không hợp lệ hoặc vượt quá 16 MB.';
      return;
    }
    const chosen = selectedGroups();
    const available = data.version === 3 ? data.groups : Object.keys(backupGroups).filter(group => backupGroups[group].keys.some(key => (data.version === 1 ? legacyBackupKeys : backupKeys).includes(key)));
    const selected = chosen.filter(group=>available.includes(group));
    if (!selected.length) { status.textContent = 'Hãy chọn nhóm có trong bản sao lưu.'; return; }
    const content = el('div');
    content.append(el('p', '', 'Các nhóm sau sẽ được thay thế trên trình duyệt này: ' + selected.map(group=>backupGroups[group].label).join('; ') + '. Mục chưa được lưu trong bản sao lưu sẽ trở về mặc định. Những nhóm không chọn sẽ được giữ nguyên. Hãy sao lưu dữ liệu hiện tại trước khi tiếp tục.'),
      btn('Khôi phục dữ liệu', () => {
        try { status.textContent = restoreBackup(data, selected); }
        catch { status.textContent = 'Trình duyệt không cho phép lưu dữ liệu.'; }
        if (status.textContent) {
          showDialog('Không thể khôi phục', status.textContent);
          return;
        }
        location.reload();
      }, 'primary'));
    showDialog('Khôi phục bản sao lưu', content);
  };
}

const moods = [
  {id:'happy', icon:'😊', label:'Vui'},
  {id:'relaxed', icon:'😌', label:'Thư giãn'},
  {id:'missing', icon:'🥺', label:'Nhớ nhau'},
  {id:'tired', icon:'🫠', label:'Hơi mệt'},
  {id:'hug', icon:'🫂', label:'Cần ôm'}
];
const dailyQuestions = [
  'Khoảnh khắc nào tuần này làm bạn muốn kể cho mình đầu tiên?',
  'Nếu chỉ có một buổi tối rảnh, hai đứa muốn làm gì?',
  'Có bài hát nào bạn nghe gần đây và nghĩ tới hai đứa?',
  'Một lời cảm ơn bạn muốn nói với mình hôm nay là gì?',
  'Nếu hẹn lần đầu lại từ đầu, bạn sẽ rủ mình đi đâu?',
  'Mình có thể làm điều gì để ngày mai của bạn dễ chịu hơn?',
  'Tấm ảnh nào trong máy kể đúng nhất câu chuyện của hai đứa?'
];
const dateIdeas = [
  'Mỗi người chọn một món ăn vặt rồi đổi cho người kia',
  'Hẹn online 20 phút và kể một chuyện vui trong ngày',
  'Đi bộ lúc hoàng hôn và chụp ba tấm ảnh',
  'Dành một tối xem lại ảnh cũ và chọn ảnh yêu thích',
  'Thử một quán nước mới trong ngân sách hai đứa chọn',
  'Ở nhà nấu món lần đầu rồi đặt tên cho món đó'
];
let todayDay;
let currentMood;
let dateIdeaIndex = 0;

function renderMood() {
  const controls = $('moods');
  for (const button of controls.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.mood === currentMood));
  }
  const selected = moods.find(mood => mood.id === currentMood);
  $('mood-status').textContent = selected ? `Tâm trạng hôm nay · ${selected.label}` : 'Chọn tâm trạng của bạn hôm nay.';
}

function renderDateIdea() {
  $('date-idea').textContent = dateIdeas[dateIdeaIndex];
  $('idea-status').textContent = '';
}

function renderToday() {
  const day = vietnamDay(Date.now());
  if (day === todayDay) return;
  todayDay = day;
  const stored = get('mood', null);
  currentMood = stored?.day === day ? stored.id : undefined;
  renderMood();
  $('daily-question').textContent = dailyQuestions[day % dailyQuestions.length];
  dateIdeaIndex = day % dateIdeas.length;
  renderDateIdea();
}

function setupToday() {
  for (const {id, icon, label} of moods) {
    const button = btn('', () => {
      if (!set('mood', {day: todayDay, id})) {
        $('mood-status').textContent = 'Không lưu được tâm trạng trên trình duyệt.';
        return;
      }
      currentMood = id;
      renderMood();
    });
    button.dataset.mood = id;
    const emoji = el('span', 'mood-emoji', icon);
    emoji.setAttribute('aria-hidden', 'true');
    button.append(emoji, el('span', '', label));
    $('moods').append(button);
  }
  $('next-idea').onclick = () => {
    dateIdeaIndex = (dateIdeaIndex + 1) % dateIdeas.length;
    renderDateIdea();
  };
  $('save-idea').onclick = () => {
    const idea = dateIdeas[dateIdeaIndex];
    if (bucket.some(item => item.text === idea)) {
      $('idea-status').textContent = 'Ý tưởng này đã có trong kế hoạch.';
      return;
    }
    if (addPlan(idea)) $('idea-status').textContent = 'Đã thêm vào Kế hoạch cùng nhau.';
  };
}

function editCouple() {
  const form = el('form');
  const fields = [
    ['Tên người 1', 'boy', LOVE_CONFIG.boy.name],
    ['Tên người 2', 'girl', LOVE_CONFIG.girl.name],
    ['Ngày bắt đầu yêu', 'startDate', new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).format(date)]
  ];
  const inputs = {};
  for (const [labelText, key, value] of fields) {
    const label = el('label', '', labelText);
    const input = el('input');
    input.type = key === 'startDate' ? 'date' : 'text';
    input.value = value;
    input.required = true;
    if (key !== 'startDate') input.maxLength = 40;
    label.append(input);
    form.append(label);
    inputs[key] = input;
  }
  const status = el('p', 'muted small');
  status.setAttribute('role', 'status');
  const save = el('button', 'primary', 'Lưu thay đổi');
  save.type = 'submit';
  form.append(status, save);
  form.onsubmit = event => {
    event.preventDefault();
    const value = {boy:inputs.boy.value.trim(), girl:inputs.girl.value.trim(), startDate:inputs.startDate.value};
    if (!value.boy || !value.girl || !/^\d{4}-\d{2}-\d{2}$/.test(value.startDate)
        || !Number.isFinite(new Date(value.startDate + 'T00:00:00+07:00').getTime())) {
      status.textContent = 'Hãy nhập tên và ngày hợp lệ.';
      return;
    }
    if (!set('couple', value)) {
      status.textContent = 'Không lưu được thông tin trên trình duyệt.';
      return;
    }
    applyCouple(value);
    $('couple-name').textContent = `${value.boy} & ${value.girl}`;
    $('start-date').textContent = dateText;
    $('start-date').dateTime = date.toISOString();
    document.querySelectorAll('[data-avatar]').forEach(button => button.setAttribute('aria-label', 'Đổi ảnh đại diện ' + LOVE_CONFIG[button.dataset.avatar].name));
    document.querySelectorAll('[data-text]').forEach(node => { node.textContent = tpl(node.dataset.text === 'title' ? LOVE_CONFIG.title : LOVE_CONFIG.texts[node.dataset.text]); });
    lastQuote = -1;
    updateQuote();
    renderedDay = -1;
    renderedAnniversaryDay = undefined;
    tick();
    renderMemories();
    startGame(gameKind);
    $('dialog').close();
    toast('Đã lưu thông tin.');
  };
  showDialog('Chỉnh thông tin hai người', form);
}

function openContentSettings() {
  const form = el('form', 'content-settings-form');
  const intro = el('p','muted small','Mỗi dòng là một mục. Các thay đổi chỉ được áp dụng sau khi bấm Lưu.');
  const status = el('p','muted small'); status.setAttribute('role','status');
  const preview = el('div','settings-preview');
  preview.setAttribute('aria-live','polite');
  const fields = {};
  const startingPlans = bucket.map(item=>item.text);
  const definitions = [
    {key:'quotes', label:'Lời nhắn (mỗi dòng một câu)', value:LOVE_CONFIG.loveQuotes.join('\n'), fallback:()=>contentDefaults.quotes.join('\n')},
    {key:'plans', label:'Kế hoạch cùng nhau (mỗi dòng một mục)', value:startingPlans.join('\n'), fallback:()=>contentDefaults.plans.join('\n')},
    {key:'milestones', label:'Cột mốc (số ngày | tên | biểu tượng)', value:LOVE_CONFIG.milestones.map(m=>`${m.days} | ${m.title} | ${m.icon}`).join('\n'), fallback:()=>contentDefaults.milestones.map(m=>`${m.days} | ${m.title} | ${m.icon}`).join('\n')}
  ];
  form.append(intro);
  for (const entry of definitions) {
    const group = el('div','settings-field');
    const label = el('label','',entry.label);
    const area = el('textarea'); area.rows=4; area.value=entry.value; area.maxLength=16000;
    label.append(area); fields[entry.key]=area;
    const reset = btn('Khôi phục mục này về mặc định',()=>{
      area.value=entry.fallback();
      updatePreview();
      status.textContent='Đã đưa giá trị mặc định vào bản nháp. Bấm Lưu để áp dụng.';
    },'ghost');
    area.addEventListener('input',updatePreview);
    group.append(label,reset); form.append(group);
  }
  function readDraft() {
    const lines = value=>value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
    const quotes = lines(fields.quotes.value), plans = lines(fields.plans.value);
    const milestones = lines(fields.milestones.value).map(line=>{
      const parts=line.split('|').map(part=>part.trim());
      return {days:parts.length===3 && /^\d+$/.test(parts[0]) ? Number(parts[0]) : NaN,title:parts[1]||'',icon:parts[2]||''};
    });
    if (!validContentSettings({quotes,milestones})) throw Error('Mỗi lời nhắn tối đa 300 ký tự; cột mốc phải có số ngày khác nhau, tên và biểu tượng, theo mẫu: 100 | 100 ngày | 🌱. Tối đa 50 mục mỗi nhóm.');
    if (plans.length > 100 || plans.some(item=>item.length>100)) throw Error('Kế hoạch tối đa 100 mục, mỗi mục tối đa 100 ký tự.');
    return {quotes,plans,milestones};
  }
  function updatePreview() {
    try {
      const draft=readDraft();
      preview.replaceChildren(el('strong','','Xem trước'),el('p','',tpl(draft.quotes[0])),el('p','',`Kế hoạch: ${draft.plans.length} mục${draft.plans.length ? ' · '+draft.plans[0] : ''}`),el('p','',`Cột mốc: ${draft.milestones.map(m=>`${m.icon} ${m.title} (${m.days} ngày)`).join(' · ')}`));
      status.textContent='';
    } catch(error) { preview.replaceChildren(el('strong','','Xem trước'),el('p','muted small','Kiểm tra nội dung để xem trước.')); status.textContent=error.message; }
  }
  const save=el('button','primary','Lưu thay đổi'); save.type='submit';
  form.append(preview,status,save);
  form.onsubmit=event=>{
    event.preventDefault();
    let draft; try { draft=readDraft(); } catch(error) { status.textContent=error.message; return; }
    const existing=new Map(bucket.map(item=>[item.text,item.done]));
    const plansChanged=JSON.stringify(startingPlans)!==JSON.stringify(draft.plans);
    const updates=[['content-settings',{quotes:draft.quotes,milestones:draft.milestones}]];
    if(plansChanged) updates.push(['bucket',draft.plans.map(text=>({text,done:existing.get(text)||false}))]);
    let previous;
    try { previous=updates.map(([key])=>[key,localStorage.getItem('demngayyeu:'+key)]); }
    catch { status.textContent='Trình duyệt không cho phép đọc dữ liệu để lưu an toàn.'; return; }
    try { for(const [key,value] of updates) localStorage.setItem('demngayyeu:'+key,JSON.stringify(value)); }
    catch { try { for(const [key,value] of previous) value===null?localStorage.removeItem('demngayyeu:'+key):localStorage.setItem('demngayyeu:'+key,value); } catch { status.textContent='Không lưu được và không thể khôi phục đầy đủ. Hãy giữ bản sao lưu của bạn.'; return; } status.textContent='Không lưu được. Thay đổi trước đó đã được giữ lại.'; return; }
    location.reload();
  };
  updatePreview();
  showDialog('Cài đặt nội dung',form);
}
function setupPointerEffects() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(pointer: fine)');
  const layer = $('pointer-effects');
  let follower;
  let previous = 0;
  let frame = 0;
  let targetX = 0;
  let targetY = 0;

  function clearEffects() {
    cancelAnimationFrame(frame);
    frame = 0;
    follower = null;
    layer.replaceChildren();
  }

  function moveFollower() {
    frame = 0;
    if (follower) follower.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
  }

  reduced.addEventListener('change', () => { if (reduced.matches) clearEffects(); });
  finePointer.addEventListener('change', () => { if (!finePointer.matches) clearEffects(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearEffects(); });
  document.addEventListener('pointerout', event => { if (!event.relatedTarget) clearEffects(); });

  document.addEventListener('pointermove', event => {
    if (reduced.matches || !finePointer.matches || event.pointerType !== 'mouse' || document.hidden) return;
    if (!follower) {
      follower = el('span', 'pointer-follower', '♥');
      layer.append(follower);
    }
    targetX = event.clientX + 14;
    targetY = event.clientY + 12;
    if (!frame) frame = requestAnimationFrame(moveFollower);

    if (event.timeStamp - previous < 90 || layer.childElementCount >= 9) return;
    previous = event.timeStamp;
    const spark = el('span', 'pointer-spark', '♥');
    spark.style.left = event.clientX + 'px';
    spark.style.top = event.clientY + 'px';
    spark.addEventListener('animationend', () => spark.remove(), {once:true});
    spark.addEventListener('animationcancel', () => spark.remove(), {once:true});
    layer.append(spark);
  }, {passive:true});
}

setupPointerEffects();
setupToday();
setupAvatars();
init();
$('edit-couple').onclick = editCouple;
$('open-settings').onclick = openContentSettings;
if (demoMode) {
  $('demo-banner').hidden = false;
  $('backup-panel').hidden = true;
  $('settings-panel').hidden = true;
  unlock();
  if (location.hash === '#today') $('today').scrollIntoView();
} else {
  setupBackups();
}
