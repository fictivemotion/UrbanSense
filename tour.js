'use strict';
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => Array.from(el.querySelectorAll(s));
const img = key => 'assets/' + key + '.webp';
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const num = n => String(n).padStart(2,'0');
const time = n => num(Math.floor(Math.round(n)/60))+':'+num(Math.round(n)%60);
const cities = [['hangzhou','杭州 · 建筑用途推断'],['chengdu','成都 · 城区建筑形态'],['zhoushan','舟山 · 定海街区'],['linzhi','林芝 · 网格估高']];
const atlasCredit = '地图画面 © OpenStreetMap contributors、Overture Maps、Natural Earth。高度来源包括 CBMF、GBA、CNBH 与 GHSL。';
const features = [
 {id:'atlas',group:'城市地图',title:'三维城市与建筑',views:cities,
 intro:'用建筑体量和用途分色表达街区结构，比较城市之间的空间差异。',
 steps:['分开读懂颜色和高度','杭州画面用颜色区分推断用途。切到素色视图，可以更清楚地比较楼栋间距和街区轮廓。','识别估高的边界','有逐栋信息时优先保留，缺测地区再用网格估计。林芝的中心样本展示了网格估高，不能据此判断单栋楼的实测高度。'],
 credit:'Atlas 引擎核验截图。树木与外墙细节由程序生成。'+atlasCredit},
 {id:'aoi',group:'城市地图',title:'公园与广场边界',views:[['nanjing','南京 · 清凉山公园'],['hefei','合肥 · 人民广场'],['legend','图例']],
 intro:'点选兴趣区域（AOI），把公园边界和周围建筑放在同一视野核对。',
 steps:['从地点名称到空间范围','南京画面用高亮轮廓标出清凉山公园。地图标签保留在原位，便于辨认相邻道路、河道和建筑。','核对面积与分类','合肥的夜间视图选中了人民广场。右侧详情列出面积、原始分类与来源编号，底部图例解释建筑配色。'],
 credit:'回放已缓存的地图瓦片。这里选中的是地图要素，不代表微博记录。'+atlasCredit,film:16},
 {id:'observatory',group:'数据观测',title:'爬虫观测中心',views:[['observatory','模拟遥测']],
 intro:'让研究团队了解观测资料的来路，分辨城市变化与数据采集异常。',
 steps:['先看整体，再查阶段','先看活跃进程和队列变化，再按发现、抓取、浏览器、解析、媒体及存储逐段核对。','区分延迟和受限','采集源矩阵保留最近状态。结合响应耗时、受限比例和异常轨迹，可以判断该从哪个环节排查。'],
 credit:'画面启用系统自带的模拟模式，吞吐量与成功率均为示例。',film:9},
 {id:'chain',group:'数据观测',title:'新能源产业链图谱',views:[['chain','充换电设施']],
 intro:'沿产业环节追踪到企业、活动与政策记录，查看一条关系的依据。',
 steps:['展开产业环节','从新能源汽车产业链选中“充换电设施”，查看相关主体和资源如何连接到活动与证据。','返回原始线索','右侧按时间排列该分支的记录。用户可逐条查看来源，避免把一次活动直接解读为长期合作。'],
 credit:'图中 184 条记录为演示数据，企业关系未经实证核对。',film:35},
 {id:'parks',group:'成果与 GIS',title:'公园多维感知评估',views:[['park','城市样本与距离梯度']],
 intro:'在专题地图选择城市样本，比较不同时间段的感知评分与距离梯度。',
 steps:['选择指标与时期','六边形代表城市样本，颜色对应图例分级。选中后，右侧显示该样本的分期得分。','查看空间梯度','折线对比不同阶段随距市中心距离变化的均值，误差线提示区间范围。读图时可将局部得分放回整体分布。'],
 credit:'分值与置信区间均为模拟结果。六边形仅作符号，不代表行政边界。',film:40},
 {id:'gis',group:'成果与 GIS',title:'RustGIS 空间工作台',views:[['gis','图层与地图'],['sources','共享资料入口']],
 intro:'将共享资料接入 GIS 工程，结合水体、道路与建筑分析现场观测。',
 steps:['读一张滨水步行地图','左侧列出 8 个图层。沿橙色样线可以找到 14 个观测点，对照桥梁、绿地与建筑的位置。','接入团队资料','切到数据源视图查看共享资料入口。地图编辑能力来自 RustGIS，UrbanSense 负责接入项目、资料与助手。'],
 credit:'示例工程完全由合成几何构成。截图展示原生助手界面，未调用在线模型。',film:64.52},
 {id:'today',group:'研究协同',title:'今日任务与专注',views:[['today','今日工作台']],
 intro:'把团队计划转为个人可以继续执行的工作，保留当天的任务进度。',
 steps:['安排外业准备','根据日期查看当天事项，从列表找到要准备的样线、记录表或核验任务。','为当前工作计时','右侧番茄钟可以关联当前任务。准备、记录与整理阶段都可以独立计时。'],
 credit:'匿名示例工作区，任务和统计只用于展示交互。',film:45},
 {id:'calendar',group:'研究协同',title:'团队日历',views:[['calendar','月度视图']],
 intro:'统筹外业、资料整理与分析安排，让协作者了解各阶段的衔接。',
 steps:['按周安排样线','在同一月视图里比较不同日期的任务密度，用颜色分辨日程，保留对周末和当天的提示。','回到日常执行','从日历切换至今日清单、时间线或看板，继续查看同一工作空间内的事项。'],
 credit:'示例日程不包含真实成员安排。',film:48},
 {id:'notes',group:'研究协同',title:'阅读与研究笔记',views:[['notes','街道观察笔记']],
 intro:'保留研究问题、观察方法与判断依据，让下一位协作者能沿着原文继续分析。',
 steps:['从问题开始','示例笔记比较两条步行路线。提示块提醒观察者控制出发时间与天气，避免把时段差异误判为路线差异。','把方法写成记录表','在正文中整理遮阴时长、路口等待与绕行距离。目录和检索可以帮助团队回到原文核对方法。'],
 credit:'内容为专门编写的示范笔记。',film:52},
 {id:'harness',group:'研究协同',title:'Harness 研究助手',views:[['harness','研究对话']],
 intro:'结合项目资料拆解问题，讨论指标选择，让团队能从回答回到原始材料。',
 steps:['把观察转成可计算指标','示例回答同时列出遮阴比例和暴晒时长，说明相同比例下，走得更久仍可能多晒几分钟。','延续同一研究问题','侧栏保留历史对话，输入区可以引用项目资料。研究者可沿用上下文继续追问，核对假设和计算口径。'],
 credit:'使用预置问答展示页面，未向模型发送真实研究内容。',film:59},
 {id:'library',group:'研究协同',title:'共享资料库',views:[['library','项目文件夹']],
 intro:'按主题归档观察手册、地图与分析资料，按创建人和文件名检索。',
 steps:['按项目进入资料','文件夹同时展示资料数量和共享范围。多人合作时，可以先根据项目和创建人缩小检索范围。','在研究中复用','团队成员可以在工作空间查找资料，也能在 RustGIS 数据源中找到可用于分析的共享文件。'],
 credit:'文件夹与数量均为示例，未公开课题组文件。',film:64.52},
 {id:'entrance',group:'研究协同',title:'昼夜场景与成员入口',views:[['morning','白昼'],['dusk','黄昏'],['night','夜间']],
 intro:'让场景光影随时间变化，在不同光线下保留熟悉的操作位置。',
 steps:['让环境变化可见','画面始终保留树木、露营车和远处的城市轮廓，随着光照改变，页面背景从白昼转入夜色。','保留稳定的操作位置','登录控件和品牌标识在三种光照下保持相同的空间关系。半透明面板让文字在变化的背景上清晰可读。'],
 credit:'产品登录界面实录。公开导览不接入成员账户系统。',film:0}
];
let city=0;
$$('#cities button').forEach((b,i)=>b.onclick=async()=>{
 city=i;
 const next=new Image();
 next.src=img(cities[i][0]);next.alt='';
 try {await next.decode()} catch {return}
 if(city!==i)return;
 $('.scape').replaceChildren(next);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)next.animate([{opacity:.65},{opacity:1}],{duration:350});
 $('#place').textContent=cities[i][1];
 $$('#cities button').forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j));
});
const designButtons = $$('.angles button');
for (const button of designButtons) button.addEventListener('click', () => {
 const {feature,image,caption,alt}=button.dataset;
 const picture=$('#design-image img');
 picture.src=img(image);
 picture.alt=alt;
 $('#design-caption').textContent=caption;
 for (const link of $$('#design-figure a')) link.href='#view-'+feature;
 for (const other of designButtons) other.setAttribute('aria-pressed',String(other===button));
});
const groups=['全部',...new Set(features.map(f=>f.group))];
let group=groups[0];
const cards=features.map((f,i)=>{
 const a=document.createElement('a');
 a.className='card';a.href='#view-'+f.id;
 const note=f.group==='城市地图'?'地图实景':f.id==='entrance'?'界面实录':f.id==='gis'?'合成街区':f.id==='observatory'?'模拟遥测':'示例数据';
 a.innerHTML='<div class="cardImage"><span class="badge">'+note+'</span><img loading="lazy" decoding="async" src="'+img(f.views[0][0])+'" alt="'+f.views[0][1]+'"></div><div class="cardTitle"><span>'+num(i+1)+'</span><h3>'+f.title+'</h3><svg class="external"><use href="#go"/></svg></div><p class="desc">'+f.intro+'</p>';
 $('.cards').append(a);
 return a;
});
function filter(g) {
 group=g;
 $$('.filter button').forEach((btn,j)=>btn.setAttribute('aria-pressed',groups[j]===group));
 cards.forEach((a,k)=>a.hidden=group!==groups[0]&&features[k].group!==group);
}
groups.forEach(g=>{
 const button=document.createElement('button');
 const short=['全部','地图','观测','成果与 GIS','协同'][groups.indexOf(g)];
 button.setAttribute('aria-label',g);
 button.innerHTML='<span class="long">'+g+'</span><span class="short">'+short+'</span>'+'<small>'+features.filter(f=>g===groups[0]||f.group===g).length+'</small>';
 button.onclick=()=>filter(g);
 $('.filter').append(button);
});
filter(group);
const viewer=$('#viewer'),movie=$('#movie'),full=$('#full'),video=$('video');
let current=0;
function selectView(f,index) {
 $('#shot').src=img(f.views[index][0]);
 $('#shot').alt=f.title+' · '+f.views[index][1];
 $$('#alternatives button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
}
function showFeature(index) {
 const f=features[index];current=index;
 if(cards[index].hidden)filter(groups[0]);
 $('#counter').textContent=num(index+1)+' / '+num(features.length)+'　'+f.group;
 $('#name').textContent=f.title;
 $('#summary').textContent=f.intro;
 $('#steps').innerHTML='<b>'+f.steps[0]+'</b><p>'+f.steps[1]+'</p><b>'+f.steps[2]+'</b><p>'+f.steps[3]+'</p>';
 $('#credit').textContent=f.credit;
 $('#alternatives').replaceChildren();
 if(f.views.length>1)f.views.forEach((row,k)=>{
  const b=document.createElement('button');b.textContent=row[1];b.onclick=()=>selectView(f,k);$('#alternatives').append(b);
 });
 selectView(f,0);
 $('#related').innerHTML=f.film!=null?'<a href="#film-'+f.film+'">'+icon('play')+'观看片段　'+time(f.film)+'</a>':'<a href="#view-aoi">查看区域交互 →</a>';
 if(!viewer.open)viewer.showModal();
 viewer.scrollTop=0;
}
function move(delta) {
 const available=features.filter((f,i)=>!cards[i].hidden);
 const next=(available.indexOf(features[current])+delta+available.length)%available.length;
 history.replaceState(history.state,'','#view-'+available[next].id);showFeature(features.indexOf(available[next]));
}
$('.prev').onclick=()=>move(-1);$('.next').onclick=()=>move(1);
$('.zoom').onclick=()=>{
 const image=$('img',full);
 image.src=$('#shot').src;image.alt=$('#shot').alt;image.className='';full.showModal();
};
$('img',full).onclick=e=>{
 const rect=e.target.getBoundingClientRect(),x=(e.clientX-rect.x)/rect.width,y=(e.clientY-rect.y)/rect.height;
 if(e.target.classList.toggle('actual'))full.scrollTo(full.scrollWidth*x-full.clientWidth/2,full.scrollHeight*y-full.clientHeight/2);
};
$('div',full).onclick=e=>{if(e.target.tagName!=='IMG')full.close()};
document.addEventListener('keydown',e=>{
 if(!viewer.open||full.open||movie.open||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
});
const chapters=[[0,'城市入口'],[9,'采集观测'],[16,'南京 · 清凉山公园'],[27,'合肥 · 人民广场'],[35,'产业链图谱'],[40,'公园感知评估'],[45,'日程与笔记'],[59,'Harness'],[64.52,'共享资料库']];
function playAt(t){
 video.onloadedmetadata=null;
 if(video.readyState>0)video.currentTime=t;
 else video.onloadedmetadata=()=>{video.currentTime=t};
 video.play().catch(()=>{ /* Some browsers require the native play control. */ });
}
chapters.forEach(([t,label])=>{
 const b=document.createElement('button');b.innerHTML='<small>'+time(t)+'</small>'+label;
 b.onclick=()=>{history.replaceState(history.state,'','#film-'+t);playAt(t)};
 $('#chapters').append(b);
});
video.ontimeupdate=()=>$$('#chapters button').forEach((b,i)=>b.setAttribute('aria-current',video.currentTime>=chapters[i][0]&&(!chapters[i+1]||video.currentTime<chapters[i+1][0])));
function renderRoute() {
 const id=location.hash.slice(1);
 const film=id.match(/^film(?:-(\d+(?:\.\d+)?))?$/);
 const feature=features.findIndex(f=>id==='view-'+f.id);
 if(full.open)full.close();
 if(!film&&movie.open){video.pause();movie.close()}
 if(feature<0&&viewer.open)viewer.close();
 if(feature>=0)showFeature(feature);
 if(film){if(!movie.open)movie.showModal();playAt(Math.min(71,Number(film[1])||0))}
}
function dismiss(d) {
 if(d===full){full.close();return}
 if(history.state?.showcase){history.back();return}
 history.replaceState(null,'',location.pathname+location.search);
 renderRoute();
}
for(const d of [movie,viewer,full]){
 $('.exit',d).onclick=()=>dismiss(d);
 d.oncancel=e=>{e.preventDefault();dismiss(d)};
 d.addEventListener('click',e=>{
  const r=d.getBoundingClientRect();
  if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dismiss(d);
 });
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#view-"],a[href^="#film"]');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();history.pushState({showcase:true},'',a.hash);renderRoute();
});
window.addEventListener('popstate',renderRoute);

renderRoute();
