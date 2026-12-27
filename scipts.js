const $=s=>document.querySelector(s), main=$('main'),lang=$('#language'),dialog=$('dialog')
lang.selectedIndex=Number(localStorage.vtLang||0)
const t=s=>s.split('|')[lang.selectedIndex]||s.split('|')[0]
const cities=['Taipei|ไทเป|Đài Bắc|台北','Taichung|ไถจง|Đài Trung|台中','Tainan|ไถหนาน|Đài Nam|台南','Kaohsiung|เกาสง|Cao Hùng|高雄']
const names=['Home|หน้าแรก|Trang chủ|首頁','About us|เกี่ยวกับเรา|Giới thiệu|關於我們','Places|สถานที่|Địa điểm|景點','Perspective|มุมมอง|Góc nhìn|旅行觀點','Contact|ติดต่อ|Liên hệ|聯絡我們']
const routes=['home','about','places','perspective','contact']
const vibes=['All|ทั้งหมด|Tất cả|全部','Nature|ธรรมชาติ|Thiên nhiên|自然','Food|อาหาร|Ẩm thực|美食','Culture|วัฒนธรรม|Văn hóa|文化']
const spots=[
["Da’an Forest Park","大安森林公園"],["Yongkang Street","永康街"],["Huashan 1914 Creative Park","華山1914文化創意產業園區"],
["Calligraphy Greenway","草悟道"],["Feng Chia Night Market","逢甲夜市"],["National Taichung Theater","臺中國家歌劇院"],
["Sicao Green Tunnel","四草綠色隧道"],["Guohua Street","國華街"],["Anping Tree House","安平樹屋"],
["Lotus Pond","蓮池潭"],["Liuhe Night Market","六合夜市"],["Pier-2 Art Center","駁二藝術特區"]]
let vibe=Number(localStorage.vtVibe||0),city=Number(localStorage.vtCity??-1),query=''
function art(i,hero=false){
const [sky,sun,far,mid,front]=[['#f5d6a2','#e67e50','#b3af87','#617f70','#204940'],['#c7dbd1','#fff2c6','#91aaa1','#527f79','#214b4b'],['#f6c197','#fff1bc','#d58c62','#a25538','#5d3830'],['#f0ceb0','#f59761','#96aaa0','#45767a','#214552']][i]
const repeat=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('')
const tower= i===0?'<g fill="'+front+'"><path d="M497 340l9-104h36l11 104zM515 132v-24h6l3-44 3 44h6v24z"/>'+repeat(8,k=>'<path transform="translate(524 '+(126+k*16)+')" d="M-23 0H23L18 16H-18Z" stroke="'+mid+'" stroke-width="2"/>')+'</g>':
i===1?'<g stroke="'+front+'" fill="none" stroke-width="4"><circle cx="506" cy="221" r="93"/>'+repeat(12,k=>'<path transform="rotate('+k*30+' 506 221)" d="M506 221V128m-6 0h12v10h-12z"/>')+'</g>':
i===2?repeat(4,k=>'<g transform="translate(505 '+(158+k*43)+') scale('+(0.7+k*.13)+')"><path fill="'+mid+'" d="M-51 0h102v53H-51z"/><path fill="'+front+'" d="M-98 0Q-60 4 0-47Q60 4 98 0L64 15H-64Z"/></g>'):
'<path stroke="'+front+'" stroke-width="6" fill="none" d="M310 324H760M499 324V126L535 324M499 126L312 324M499 126L691 324M499 161L366 324M499 161L640 324"/>'
return `<svg class="art" aria-hidden="true" viewBox="${hero?'0 0 800 470':'235 38 526 340'}" preserveAspectRatio="xMidYMid slice">
<rect width="800" height="470" fill="${sky}"/><circle cx="391" cy="153" r="86" fill="${sun}"/>
<path fill="#fff4d9" opacity=".7" d="M135 151q70-5 85-20q40-52 89 0q35-9 53 8l93 12ZM560 96l64-10q26-34 57-18q30-51 78-2l41 9v21Z"/>
<path fill="${far}" d="M0 240L239 175 275 210 325 197 433 268 599 203 652 175 680 187 800 117V470H0Z"/>
<path fill="${mid}" d="M0 315L217 213 344 282 429 302 558 252 622 270 800 180V470H0Z"/>
${repeat(46,k=>'<rect fill="'+front+'" opacity=".45" x="'+(123+k*15)+'" y="'+(266+k*37%60)+'" width="14" height="90"/>')}${tower}
<path fill="${sky}" d="M0 342H800V470H0Z"/>
${repeat(30,k=>'<rect fill="'+mid+'" opacity=".55" x="'+(k*137%800)+'" y="'+(345+k*19%110)+'" width="'+(12+k*33%110)+'" height="2"/>')}
<path fill="${front}" d="M0 267Q230 270 330 366L485 407 325 425 580 470H0ZM800 237L699 301 636 354 530 382 670 405 467 470H800Z"/>
${repeat(45,k=>'<circle fill="'+front+'" cx="'+(593+k*5)+'" cy="'+(370-k*2.5-k*19%25)+'" r="'+(10+k%15)+'"/>')}
<path stroke="${front}" stroke-width="3" fill="none" d="M309 87q11-1 17 7q3-10 17-13m16 26q9 0 13 5q5-8 13-8m213 53q10 0 14 6q4-9 15-10"/>
</svg>`}
const quizText='Find my vibe|ค้นหาสไตล์ของฉัน|Tìm gu của tôi|找到我的風格'
const all='All cities|ทุกเมือง|Mọi thành phố|所有城市'
const search='Search places|ค้นหาสถานที่|Tìm địa điểm|搜尋景點'
function render(){
const [route,n]=location.hash.slice(1).split('/')
const page=Math.max(0,routes.indexOf(route))
document.documentElement.lang=['en','th','vi','zh-Hant'][lang.selectedIndex]
document.body.classList.toggle('dark',localStorage.vtDark==='1')
$('#mode').textContent=localStorage.vtDark==='1'?'☀':'☾'
$('#mode').ariaLabel=t('Switch theme|เปลี่ยนธีม|Đổi giao diện|切換主題')
$('nav').innerHTML=names.map((name,k)=>`<a class="${page===k?'active':''}" href="#${routes[k]}">${t(name)}</a>`).join('')
const quiz=`<button class="btn primary" onclick="startQuiz()">${t(quizText)}　↗</button>`
const link=k=>'#places/'+k
if(!page){
main.innerHTML=`<div class="hero">${art(0,true)}<div class="copy">
<small>✦　${t('Taiwan travel guide|คู่มือเที่ยวไต้หวัน|Cẩm nang Đài Loan|台灣旅行指南')}</small>
<h1>${t('Explore Taiwan,|เที่ยวไต้หวัน|Khám phá Đài Loan|探索台灣，')}<br><em>${t('your way.|ในแบบของคุณ|theo cách của bạn.|隨心出發。')}</em></h1>
<p>${t('From night markets to quiet parks, find local hangouts that fit your vibe and speak your language.|จากตลาดกลางคืนถึงสวนเงียบสงบ ค้นหาที่เที่ยวที่ใช่ในภาษาของคุณ|Từ chợ đêm đến công viên yên tĩnh, tìm điểm hẹn hợp gu bằng ngôn ngữ của bạn.|從熱鬧夜市到靜謐公園，用熟悉的語言找到喜歡的去處。')}</p>
<div class="actions">${quiz}<div class="menu"><a class="btn" href="#places">⌕　${t(search)}　⌄</a><div class="pop">${cities.map((c,k)=>`<a href="${link(k)}">${t(c)}</a>`).join('')}</div></div></div></div></div>
<section><div class="row"><h2>${t('Explore by city|สำรวจตามเมือง|Khám phá theo thành phố|探索城市')}</h2><a class="link" href="#places">${t(all)} →</a></div>
<div class="cards">${cities.map((c,k)=>`<a class="card" href="${link(k)}">${art(k)}<div class="row"><h3>${t(c)}</h3><span class="arrow">↗</span></div></a>`).join('')}</div></section>`
}else if(page===2){
let current=cities[n]?Number(n):-1
main.innerHTML=`<section><small>VibeTraveller</small><h2>${t(cities[current]||names[2])}</h2><div class="actions"><input type="search" placeholder="${t(search)}" aria-label="${t(search)}"><select id="cities" aria-label="${t(all)}">${[all,...cities].map((c,k)=>`<option value="${k-1}" ${k-1===current?'selected':''}>${t(c)}</option>`).join('')}</select>${quiz}</div><br><div class="actions">${vibes.map((v,k)=>`<button class="btn ${vibe===k?'selected':''}" onclick="choose(${k})">${t(v)}</button>`).join('')}</div><div class="cards results" aria-live="polite"></div></section>`
$('#cities').onchange=e=>location.hash=e.target.value==='-1'?'places':link(e.target.value)
const field=$('input')
field.value=query
field.oninput=()=>{
query=field.value
$('.results').innerHTML=spots.map(([en,zh],k)=>{
let j=Math.floor(k/3),v=k%3+1
if(current>=0&&current!==j||vibe&&vibe!==v||!(en+zh+cities[j]+vibes[v]).toLowerCase().replace('’',"'").includes(query.trim().toLowerCase().replace('’',"'")))return ''
return `<a class="card" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cities[j].split('|')[3]+zh)}">${art(j)}<article><small>${t(cities[j])} · ${t(vibes[v])}</small><h3>${en}</h3><p>${zh}</p><span class="link">${t('Open map|เปิดแผนที่|Mở bản đồ|開啟地圖')} ↗</span></article></a>`
}).join('')||'<p>'+t('No matches. Try another city or clear a filter.|ไม่พบ ลองเมืองอื่นหรือล้างตัวกรอง|Không tìm thấy. Hãy thử thành phố khác hoặc bỏ bộ lọc.|找不到結果，請更換城市或清除篩選條件。')+'</p>'
}
field.oninput()
}else{
const info={1:'We help new graduates find places to meet friends in Taiwan. Pick a city and an interest to plan your next day out.|เราช่วยบัณฑิตใหม่หาที่พบเพื่อนในไต้หวัน เลือกเมืองและความสนใจเพื่อวางแผนเที่ยว|Chúng tôi giúp sinh viên mới tốt nghiệp tìm nơi gặp bạn bè ở Đài Loan. Chọn thành phố và sở thích để lên kế hoạch.|我們幫助新鮮人在台灣尋找聚會地點。選擇城市和興趣，安排下一次出遊。',3:'Show someone this question with the Chinese name of your destination.|แสดงคำถามนี้พร้อมชื่อสถานที่ภาษาจีน|Hãy cho người địa phương xem câu này cùng tên địa điểm bằng tiếng Trung.|向路人出示這句話和景點的中文名稱。',4:'Contact details coming soon.|จะเพิ่มข้อมูลติดต่อเร็ว ๆ นี้|Sắp cập nhật thông tin liên hệ.|聯絡資訊即將公布。'}
main.innerHTML=`<section><h2>${t(names[page])}</h2><p>${t(info[page])}</p>${page===3?'<h3>請問，這個地方怎麼走？</h3><p>'+t('Excuse me, how do I get here?|ขอโทษค่ะ ไปที่นี่อย่างไรคะ|Xin hỏi, đi đến đây bằng cách nào?|')+'</p>':''}${quiz}</section>`
if(page===4) $('section p').innerHTML='<a class="link" href="https://github.com/DylanZ54" target="_blank" rel="noopener">GitHub · @DylanZ54 ↗</a>'
}}
function choose(k){localStorage.vtVibe=vibe=k;render()}
function startQuiz(){
$('form').innerHTML=[['What sounds fun today?|วันนี้อยากทำอะไร|Hôm nay bạn thích gì?|今天想做什麼？',vibes,vibe],['Where would you go?|อยากไปเมืองไหน|Bạn muốn đi đâu?|想去哪裡？',[all,...cities],city+1]].map(([title,items,value],j)=>`<h3>${t(title)}</h3>${items.map((x,k)=>`<label><input type="radio" name="q${j}" value="${k}" ${value===k?'checked':''}>${t(x)}</label>`).join('')}`).join('')+'<button class="btn primary">'+t('Show my places|แสดงสถานที่|Xem địa điểm|查看推薦')+' →</button>'
dialog.showModal()
}
$('form').onsubmit=e=>{
e.preventDefault()
let data=new FormData(e.target)
localStorage.vtCity=city=Number(data.get('q1'))-1
localStorage.vtVibe=vibe=Number(data.get('q0'))
dialog.close()
query=''
location.hash=city<0?'places':'places/'+city
render()
}
$('#closeQuiz').onclick=()=>dialog.close()
lang.onchange=()=>{localStorage.vtLang=lang.selectedIndex;render()}
$('#mode').onclick=()=>{localStorage.vtDark=localStorage.vtDark==='1'?'0':'1';render()}
window.onhashchange=()=>{query='';render();window.scrollTo(0,0)}
render()
