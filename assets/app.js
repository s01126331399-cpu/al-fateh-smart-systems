const PRODUCTS=[
{id:1,name:"DNAKE A3-B",model:"2964",brand:"DNAKE",cat:"lock",label:"قفل ذكي",price:9660,base:6900,desc:"قفل ذكي ببصمة الإصبع وكلمة المرور والبطاقة والمفتاح. بدون تطبيق.",specs:["بصمة إصبع","كلمة مرور","بطاقة ومفتاح طوارئ"],symbol:"▤"},
{id:2,name:"DNAKE S5-FV",model:"2849",brand:"DNAKE",cat:"lock",label:"قفل ذكي بكاميرا",price:30660,base:21900,desc:"قفل ذكي بكاميرا وتطبيق ومكالمة جرس وتنبيهات وأكواد مؤقتة.",specs:["كاميرا ومشاهدة عبر التطبيق","بصمة ووجه وكلمة مرور","جرس مدمج وسجل دخول"],symbol:"▤"},
{id:3,name:"DNAKE H7-FV",model:"2846",brand:"DNAKE",cat:"lock",label:"قفل ذكي",price:31360,base:22400,desc:"قفل ذكي متقدم يدعم الكاميرا والتطبيق وطرق فتح متعددة.",specs:["التعرف على الوجه","بصمة وكلمة مرور وبطاقة","تنبيهات وسجل دخول"],symbol:"▤"},
{id:4,name:"DNAKE H4-FV",model:"2848",brand:"DNAKE",cat:"lock",label:"قفل ذكي",price:34860,base:24900,desc:"قفل ذكي متقدم بكاميرا وفتح متعدد وميزات أمان.",specs:["كاميرا وتطبيق","بصمة ووجه","كلمة مرور وبطاقة ومفتاح"],symbol:"▤"},
{id:5,name:"DNAKE H5-FV",model:"2847",brand:"DNAKE",cat:"lock",label:"قفل ذكي",price:35560,base:25400,desc:"قفل ذكي بكاميرا وتطبيق وفتح بطرق متعددة.",specs:["كاميرا وتطبيق","بصمة ووجه","تنبيه وإغلاق تلقائي"],symbol:"▤"},
{id:6,name:"Doorkit Mate 30 Face TUYA",model:"Mate 30",brand:"Doorkit",cat:"lock",label:"قفل ذكي بالوجه",price:null,desc:"قفل وجه وبصمة مع كاميرا وتطبيق TUYA وإدارة مستخدمين عن بعد.",specs:["تعرف وجه ثلاثي الأبعاد","بصمة ورمز وبطاقة","كاميرا وتطبيق TUYA"],symbol:"▤"},
{id:7,name:"Doorkit A30 Face TUYA",model:"A30",brand:"Doorkit",cat:"lock",label:"قفل ذكي بشاشة",price:null,desc:"قفل ذكي بشاشة 4.5 بوصة واتصال مرئي ورؤية عين سحرية إلكترونية.",specs:["شاشة IPS 4.5 بوصة","اتصال مرئي ومراقبة مباشرة","التعرف على الوجه وبصمة راحة اليد"],symbol:"▤"},
{id:8,name:"Doorkit A20 TUYA",model:"A20",brand:"Doorkit",cat:"lock",label:"قفل ذكي",price:null,desc:"قفل ذكي بتعرف الوجه وبصمة راحة اليد وتطبيق TUYA.",specs:["تعرف وجه ثلاثي الأبعاد","بصمة وكلمة مرور وبطاقة","اتصال مرئي بالزائر"],symbol:"▤"},
{id:9,name:"Doorkit T100PRO",model:"T100PRO",brand:"Doorkit",cat:"lock",label:"قفل ذكي",price:null,desc:"قفل ذكي بفتح عن بعد واتصال مرئي وإنذار ضد العبث.",specs:["فتح عن بعد بالموبايل","كاميرا واتصال مرئي","تنبيه انخفاض البطارية"],symbol:"▤"},
{id:10,name:"Doorkit K100",model:"K100",brand:"Doorkit",cat:"lock",label:"قفل ببصمة",price:null,desc:"قفل للأبواب الخشبية والمعدنية ببصمة ورمز وبطاقة ومفتاح.",specs:["بصمة ورمز وبطاقة","مفتاح ميكانيكي","تطبيق TT"],symbol:"▤"},
{id:11,name:"Doorkit K28",model:"K28",brand:"Doorkit",cat:"lock",label:"قفل ببصمة",price:null,desc:"قفل باب ذكي بطرق فتح متعددة وتحكم عن بعد.",specs:["بصمة ورمز وبطاقة","مفتاح ميكانيكي","تطبيق TT"],symbol:"▤"},
{id:12,name:"Doorkit DO-300",model:"DO-300",brand:"Doorkit",cat:"lock",label:"قفل ألومنيوم",price:null,desc:"قفل ذكي للأبواب الألومنيوم والسحب مقاوم للماء IP65.",specs:["بصمة ورمز وبطاقة","TUYA أو TTLOCK","مقاومة ماء IP65"],symbol:"▤"},
{id:13,name:"Doorkit DP-393Pro",model:"DP-393Pro",brand:"Doorkit",cat:"lock",label:"قفل ألومنيوم",price:null,desc:"قفل ألومنيوم ذكي مع تصوير وإرسال الصور للتطبيق.",specs:["بصمة ورمز وبطاقة","كاميرا وإرسال صور للتطبيق","مقاومة ماء IP65"],symbol:"▤"},
{id:14,name:"Doorkit Hotel 2036E",model:"2036E",brand:"Doorkit",cat:"lock",label:"قفل فندقي",price:null,desc:"قفل فندقي من الستانلس ستيل 304.",specs:["تصميم فندقي","ستانلس ستيل 304","ألوان متعددة"],symbol:"▤"},
{id:15,name:"قفل ذكي CL-G2",model:"CL-G2",brand:"Smart Home Solutions",cat:"lock",label:"قفل ذكي",price:28000,base:20000,desc:"قفل ذكي للأبواب الخشبية والمصفحة.",specs:["للأبواب الخشبية والمصفحة","ألوان متاحة"],symbol:"▤"},
{id:16,name:"قفل ذكي CL-K2 ثنائي الاتجاه",model:"CL-K2",brand:"Smart Home Solutions",cat:"lock",label:"قفل ذكي",price:21700,base:15500,desc:"قفل ذكي ثنائي الاتجاه للأبواب الخشبية والمصفحة.",specs:["فتح ثنائي الاتجاه","ألوان متاحة"],symbol:"▤"},
{id:17,name:"قفل ذكي STAR",model:"STAR",brand:"Smart Home Solutions",cat:"lock",label:"قفل ذكي",price:27580,base:19700,desc:"قفل ذكي للأبواب الخشبية والمصفحة.",specs:["ألوان متعددة","للأبواب الخشبية والمصفحة"],symbol:"▤"},
{id:18,name:"قفل ذكي SKY",model:"SKY",brand:"Smart Home Solutions",cat:"lock",label:"قفل ذكي",price:24500,base:17500,desc:"قفل ذكي للأبواب الخشبية والمصفحة.",specs:["ألوان متعددة","للأبواب الخشبية والمصفحة"],symbol:"▤"},
{id:19,name:"قفل ذكي CL-21",model:"CL-21",brand:"Smart Home Solutions",cat:"lock",label:"قفل حديد",price:9660,base:6900,desc:"قفل ذكي للأبواب الحديد.",specs:["مخصص للأبواب الحديد","ألوان متاحة"],symbol:"▤"},
{id:20,name:"قفل ذكي CL-15",model:"CL-15",brand:"Smart Home Solutions",cat:"lock",label:"قفل ألومنيوم",price:11620,base:8300,desc:"قفل ذكي للأبواب الألومنيوم.",specs:["مخصص للأبواب الألومنيوم","ألوان متاحة"],symbol:"▤"},
{id:21,name:"قفل زجاج GL-01",model:"GL-01",brand:"Smart Home Solutions",cat:"lock",label:"قفل زجاج",price:16800,base:12000,desc:"قفل ذكي للأبواب الزجاجية.",specs:["للأبواب الزجاجية","ألوان متاحة"],symbol:"▤"},
{id:22,name:"قفل زجاج GL-03",model:"GL-03",brand:"Smart Home Solutions",cat:"lock",label:"قفل زجاج",price:13580,base:9700,desc:"قفل ذكي للأبواب الزجاجية.",specs:["للأبواب الزجاجية","ألوان متاحة"],symbol:"▤"},
{id:23,name:"Hikvision DS-2CE16D0T-EXIPF",model:"DS-2CE16D0T-EXIPF",brand:"Hikvision",cat:"cctv",label:"كاميرا خارجية",price:630,base:450,desc:"كاميرا مراقبة خارجية بدقة 2 ميجابكسل وعدسة 3.6 مم.",specs:["2MP","عدسة 3.6mm","كاميرا خارجية"],symbol:"◉"},
{id:24,name:"Hikvision DS-2CE76D0T-EXIPF",model:"DS-2CE76D0T-EXIPF",brand:"Hikvision",cat:"cctv",label:"كاميرا داخلية",price:630,base:450,desc:"كاميرا مراقبة داخلية بدقة 2 ميجابكسل وعدسة 2.8 مم.",specs:["2MP","عدسة 2.8mm","كاميرا داخلية"],symbol:"◉"},
{id:25,name:"Hikvision DS-2CE16D0T-LPFS",model:"DS-2CE16D0T-LPFS",brand:"Hikvision",cat:"cctv",label:"كاميرا خارجية",price:1155,base:825,desc:"كاميرا مراقبة خارجية 2MP مع ميكروفون وإضاءة هجينة.",specs:["2MP","ميكروفون","Hybrid Light"],symbol:"◉"},
{id:26,name:"Hikvision DS-2CE16K0T-EXLPF",model:"DS-2CE16K0T-EXLPF",brand:"Hikvision",cat:"cctv",label:"كاميرا 3K",price:1169,base:835,desc:"كاميرا خارجية بدقة 3K وعدسة 3.6 مم.",specs:["دقة 3K","عدسة 3.6mm","Hybrid Light"],symbol:"◉"},
{id:27,name:"Hikvision DS-2CE16H0T-ITPF",model:"DS-2CE16H0T-ITPF",brand:"Hikvision",cat:"cctv",label:"كاميرا 5MP",price:1176,base:840,desc:"كاميرا مراقبة خارجية بدقة 5 ميجابكسل.",specs:["5MP","عدسة 3.6mm","كاميرا خارجية"],symbol:"◉"},
{id:28,name:"Hikvision DS-2CD1321G0-I",model:"DS-2CD1321G0-I",brand:"Hikvision",cat:"cctv",label:"كاميرا IP داخلية",price:1666,base:1190,desc:"كاميرا IP داخلية بدقة 2 ميجابكسل وعدسة 2.8 مم.",specs:["IP 2MP","عدسة 2.8mm","داخلية"],symbol:"◉"},
{id:29,name:"Hikvision DS-2CD1021G0-I",model:"DS-2CD1021G0-I",brand:"Hikvision",cat:"cctv",label:"كاميرا IP خارجية",price:1778,base:1270,desc:"كاميرا IP خارجية بدقة 2 ميجابكسل وعدسة 4 مم.",specs:["IP 2MP","عدسة 4mm","خارجية"],symbol:"◉"},
{id:30,name:"Hikvision DS-2CD1063G2-LIU",model:"DS-2CD1063G2-LIU",brand:"Hikvision",cat:"cctv",label:"كاميرا IP 6MP",price:4158,base:2970,desc:"كاميرا IP خارجية بدقة 6 ميجابكسل مع ميكروفون وإضاءة هجينة.",specs:["IP 6MP","ميكروفون","Hybrid Light"],symbol:"◉"},
{id:31,name:"Imou Ranger 2 K2EP",model:"K2EP",brand:"Imou",cat:"cctv",label:"كاميرا Wi-Fi",price:1204,base:860,desc:"كاميرا داخلية Wi-Fi متحركة Pan & Tilt بدقة 3MP.",specs:["3MP","Pan & Tilt","ميكروفون"],symbol:"◉"},
{id:32,name:"Imou Cruiser Triple S7UP",model:"S7UP",brand:"Imou",cat:"cctv",label:"كاميرا خارجية",price:7140,base:5100,desc:"كاميرا خارجية Wi-Fi بثلاث عدسات وتقريب رقمي.",specs:["3MP + 3MP + 5MP","ثلاث عدسات","صوت وFull Color"],symbol:"◉"},
{id:33,name:"Hikvision DS-7104HGHI-M1(C) DVR",model:"DS-7104HGHI-M1(C)",brand:"Hikvision",cat:"recorders",label:"DVR 4 قنوات",price:2219,base:1585,desc:"جهاز تسجيل DVR بدقة FHD لأربع قنوات.",specs:["4 قنوات","FHD DVR"],symbol:"▣"},
{id:34,name:"Hikvision DS-7108HGHI-M1(C) DVR",model:"DS-7108HGHI-M1(C)",brand:"Hikvision",cat:"recorders",label:"DVR 8 قنوات",price:2730,base:1950,desc:"جهاز تسجيل DVR HD لثماني قنوات.",specs:["8 قنوات","HD DVR"],symbol:"▣"},
{id:35,name:"Hikvision DS-7104NI-Q1 NVR",model:"DS-7104NI-Q1",brand:"Hikvision",cat:"recorders",label:"NVR 4 قنوات",price:4585,base:3275,desc:"جهاز تسجيل شبكي NVR بدقة 4K لأربع قنوات.",specs:["4 قنوات","4K NVR"],symbol:"▣"},
{id:36,name:"Hikvision DS-7608NXI-K1 NVR",model:"DS-7608NXI-K1",brand:"Hikvision",cat:"recorders",label:"NVR 8 قنوات",price:7140,base:5100,desc:"جهاز تسجيل شبكي NVR بدقة 4K لثماني قنوات.",specs:["8 قنوات","4K NVR"],symbol:"▣"},
{id:37,name:"Imou DB-3EP Smart Video Doorbell Kit",model:"DB-3EP",brand:"Imou",cat:"intercom",label:"جرس فيديو",price:6650,base:4750,desc:"طقم جرس باب ذكي بكاميرا واتصال مرئي.",specs:["جرس فيديو ذكي","كاميرا","اتصال مرئي"],symbol:"⌂"},
{id:38,name:"Hikvision DS-KIS611-S IP Video Intercom Kit",model:"DS-KIS611-S",brand:"Hikvision",cat:"intercom",label:"إنتركم IP",price:12810,base:9150,desc:"طقم إنتركم فيديو شبكي IP.",specs:["IP Video Intercom","طقم متكامل"],symbol:"⌂"},
{id:39,name:"مفتاح لمس ذكي CL-02G",model:"CL-02G",brand:"Smart Home Solutions",cat:"smart",label:"مفتاح ذكي",price:1820,base:1300,desc:"مفتاح لمس ذكي ثنائي للتحكم في الإضاءة ويدعم Tuya.",specs:["2 Gang","تطبيق Tuya","يدعم Google Assistant"],symbol:"◈"},
{id:40,name:"مفتاح لمس ذكي CL-03G",model:"CL-03G",brand:"Smart Home Solutions",cat:"smart",label:"مفتاح ذكي",price:1820,base:1300,desc:"مفتاح لمس ذكي ثلاثي للتحكم في الإضاءة.",specs:["3 Gang","تطبيق Tuya","يدعم Google Assistant"],symbol:"◈"},
{id:41,name:"مفتاح لمس ذكي CL-04G",model:"CL-04G",brand:"Smart Home Solutions",cat:"smart",label:"مفتاح ذكي",price:2352,base:1680,desc:"مفتاح لمس ذكي رباعي للتحكم في الإضاءة.",specs:["4 Gang","تطبيق Tuya","ألوان متعددة"],symbol:"◈"},
{id:42,name:"CL-1M/A قاطع ذكي Wi-Fi",model:"CL-1M/A",brand:"Smart Home Solutions",cat:"smart",label:"قاطع ذكي",price:875,base:625,desc:"قاطع ذكي Wi-Fi يدعم التحكم بالتطبيق والجدولة والصوت.",specs:["Wi-Fi 2.4G","16A","Tuya وAlexa وGoogle"],symbol:"◈"},
{id:43,name:"CL-1PM مفتاح ذكي بمراقبة الطاقة",model:"CL-1PM",brand:"Smart Home Solutions",cat:"smart",label:"مراقبة الطاقة",price:896,base:640,desc:"مفتاح ذكي مع مراقبة استهلاك الطاقة.",specs:["Wi-Fi","مراقبة الطاقة","16A"],symbol:"◈"},
{id:44,name:"CL-3ZM قاطع Zigbee ثلاثي",model:"CL-3ZM",brand:"Smart Home Solutions",cat:"smart",label:"قاطع Zigbee",price:1470,base:1050,desc:"قاطع ذكي Zigbee ثلاثي يحتاج إلى بوابة Zigbee.",specs:["Zigbee 3.0","3-way","يحتاج Hub"],symbol:"◈"},
{id:45,name:"CL-R3 متحكم ستائر ذكي",model:"CL-R3",brand:"Smart Home Solutions",cat:"smart",label:"تحكم ستائر",price:1330,base:950,desc:"متحكم ذكي لفتح وإغلاق الستائر من الهاتف أو الأوامر الصوتية.",specs:["تحكم عبر التطبيق","يدعم الأوامر الصوتية"],symbol:"◈"},
{id:46,name:"CL-U1 ريموت ذكي شامل IR/RF",model:"CL-U1",brand:"Smart Home Solutions",cat:"accessory",label:"ريموت شامل",price:1288,base:920,desc:"ريموت شامل للتحكم في التلفزيون والتكييف والإضاءة وأجهزة متعددة.",specs:["IR وRF","تحكم بالموبايل","Alexa وGoogle"],symbol:"⌁"},
{id:47,name:"حساس باب Wi-Fi",model:"Door Sensor Wi-Fi",brand:"Smart Home Solutions",cat:"accessory",label:"حساس ذكي",price:1890,base:1350,desc:"حساس فتح وإغلاق الأبواب والنوافذ.",specs:["Wi-Fi","تنبيهات فورية"],symbol:"⌁"},
{id:48,name:"حساس دخان Zigbee",model:"Smoke Sensor",brand:"Smart Home Solutions",cat:"accessory",label:"حساس دخان",price:2765,base:1975,desc:"حساس دخان ذكي يعمل عبر Zigbee.",specs:["Zigbee","تنبيه دخان","يتطلب Hub متوافق"],symbol:"⌁"},
{id:49,name:"بوابة Zigbee لاسلكية",model:"Zigbee Hub Wireless",brand:"Smart Home Solutions",cat:"accessory",label:"بوابة ذكية",price:4928,base:3520,desc:"بوابة Zigbee لتوصيل وإدارة الأجهزة الذكية المتوافقة.",specs:["Zigbee Hub","اتصال لاسلكي"],symbol:"⌁"},
{id:50,name:"لوحة تحكم ذكية 8 بوصة",model:"Smart Control Panel 8",brand:"Smart Home Solutions",cat:"smart",label:"لوحة تحكم",price:31500,base:22500,desc:"لوحة تحكم مركزية للمنزل الذكي.",specs:["شاشة 8 بوصة","تحكم مركزي"],symbol:"▦"}
];
let cart=[];
try{
 const savedCart=JSON.parse(localStorage.getItem("alfateh_cart")||"[]");
 if(Array.isArray(savedCart))cart=savedCart.filter(item=>{
  if(!item||!Number.isFinite(Number(item.id))||!PRODUCTS.some(product=>product.id===Number(item.id)))return false;
  const qty=Number(item.qty);return Number.isFinite(qty)&&qty>0;
 }).map(item=>({...item,id:Number(item.id),qty:Math.floor(Number(item.qty))})).filter(item=>item.qty>0);
}catch{cart=[]}
const DISCOUNT_PERCENT=10;
function salePrice(p){if(!p||p.price==null||!Number.isFinite(Number(p.price)))return null;return Math.round(Number(p.price)*(100-DISCOUNT_PERCENT)/100)}
cart=cart.map(item=>{const product=PRODUCTS.find(p=>p.id===Number(item.id));return product?{...product,...item,price:salePrice(product),originalPrice:product.price,discountPercent:DISCOUNT_PERCENT}:null;}).filter(Boolean);
let activeFilter="all";
const SERVICE_PRODUCT_FILTERS={
 "service-smart-home":["smart","accessory"],
 "service-surveillance":["cctv","recorders"],
 "service-access":["lock"],
 "service-intercom":["intercom"],
 "service-network":[],
 "service-audio":["audio"]
};
function productMatchesActiveFilter(product,filter=activeFilter){
 if(filter==="all")return true;
 const categories=SERVICE_PRODUCT_FILTERS[filter];
 return categories?categories.includes(product.cat):product.cat===filter;
}
let favorites=[];try{favorites=JSON.parse(localStorage.getItem("alfateh_favs")||"[]")}catch{favorites=[]}
const PRODUCT_PHOTO_GROUPS={
 locks:{file:"products/locks-model-sprite.webp",cols:6,rows:4,ids:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]},
 devices:{file:"assets/products/devices-model-sprite.webp",cols:5,rows:5,ids:[23,24,25,26,27,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50]}
};
const PRODUCT_PHOTO_MAP=Object.fromEntries(Object.entries(PRODUCT_PHOTO_GROUPS).flatMap(([group,data])=>data.ids.map((id,index)=>[id,[group,index]])));
const PRODUCT_CATALOG_PHOTO_GROUPS={smart:{file:"products/smart-products-catalog-sprite.webp",cols:4,rows:3,ids:[39,40,41,42,43,44,45,46,47,48,49,50]}};
const PRODUCT_CATALOG_PHOTO_MAP=Object.fromEntries(Object.entries(PRODUCT_CATALOG_PHOTO_GROUPS).flatMap(([group,data])=>data.ids.map((id,index)=>[id,[group,index]])));
const PRODUCT_PHOTO_FILES={28:"hik-ds2cd1321g0-i.webp",29:"hik-ds2cd1021g0-i.webp",30:"hik-ds2cd1063g2-liu.webp"};
const EXACT_CATALOG_PHOTO_IDS=new Set([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,39,40,41,42,43,44,45,46,47,48,49,50]);
const LIMITED_CAMERA_PHOTO_IDS=new Set([23,24,25,26,27,28,29,30,31,32]);
function productPhotoFallback(p,cls="product-photo"){
 const safeName=escapeProductHtml(p.name);
 const safeLabel=escapeProductHtml(p.label||"منتج تقني");
 let icon='<path d="M4 7.5h3l1.7-2h6.6l1.7 2h2.5A1.5 1.5 0 0 1 21 9v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17V9a1.5 1.5 0 0 1 1-1.5Z"/><circle cx="12" cy="13" r="3.3"/>';
 if(p.cat==="lock")icon='<rect x="4.5" y="10" width="15" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2"/>';
 else if(p.cat==="intercom")icon='<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M10 6h4M11 17h2"/>';
 else if(p.cat==="smart"||p.cat==="accessory")icon='<path d="m3 11 9-7 9 7v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9Z"/><path d="M9 21v-6h6v6M7 11h3M14 11h3"/>';
 return '<div class="'+cls+' product-photo-missing" role="img" aria-label="صورة توضيحية بديلة للمنتج '+safeName+'">'+
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+icon+'</svg>'+
  '<b>AL-FATEH</b><small>'+safeLabel+'</small></div>';
}
function productPhoto(p,cls="product-photo"){
 const limitedCameraPhoto=LIMITED_CAMERA_PHOTO_IDS.has(Number(p.id))?" product-photo-limited-resolution":"";
 const safeName=escapeProductHtml(p.name);
 const safeModel=escapeProductHtml(p.model);
 const onError="this.onerror=null;this.src='./assets/product-placeholder.svg';this.classList.add('is-fallback');";
 const eagerImage=/suggestion-thumb|detail-photo|zoom-photo/.test(cls);
 const imageLoading=eagerImage?"eager":"lazy";
 if(EXACT_CATALOG_PHOTO_IDS.has(Number(p.id))){
  const fileId=String(p.id).padStart(2,"0");
  return '<img class="'+cls+' product-photo product-photo-individual'+limitedCameraPhoto+'" src="./products/catalog-images/product-'+fileId+'.webp" alt="صورة المنتج '+safeName+'، موديل '+safeModel+'" loading="'+imageLoading+'" decoding="async" onerror="'+onError+'">';
 }
 const catalogMatch=PRODUCT_CATALOG_PHOTO_MAP[p.id];
 if(catalogMatch){
  const [group,index]=catalogMatch,sprite=PRODUCT_CATALOG_PHOTO_GROUPS[group],col=index%sprite.cols,row=Math.floor(index/sprite.cols);
  const x=sprite.cols>1?col/(sprite.cols-1)*100:0,y=sprite.rows>1?row/(sprite.rows-1)*100:0;
  const style='--photo-image:url(./'+sprite.file+');--photo-size:'+sprite.cols*100+'% '+sprite.rows*100+'%;--photo-x:'+x+'%;--photo-y:'+y+'%';
  return '<div class="'+cls+' product-photo product-photo-sprite'+limitedCameraPhoto+'" role="img" aria-label="صورة الموديل '+safeName+' من كتالوج المورد" style="'+style+'"></div>';
 }
 const individual=PRODUCT_PHOTO_FILES[p.id];
 if(individual) return '<img class="'+cls+' product-photo product-photo-individual'+limitedCameraPhoto+'" src="./assets/products/'+individual+'" alt="صورة الموديل '+safeName+' من كتالوج الشركة المصنعة" loading="'+imageLoading+'" decoding="async" onerror="'+onError+'">';
 const match=PRODUCT_PHOTO_MAP[p.id];
 if(!match)return productPhotoFallback(p,cls);
 const [group,index]=match,sprite=PRODUCT_PHOTO_GROUPS[group],col=index%sprite.cols,row=Math.floor(index/sprite.cols);
 const x=sprite.cols>1?col/(sprite.cols-1)*100:0,y=sprite.rows>1?row/(sprite.rows-1)*100:0;
 const style='--photo-image:url(./'+sprite.file+');--photo-size:'+sprite.cols*100+'% '+sprite.rows*100+'%;--photo-x:'+x+'%;--photo-y:'+y+'%';
 return '<div class="'+cls+' product-photo product-photo-sprite'+limitedCameraPhoto+'" role="img" aria-label="صورة الموديل '+safeName+' من كتالوج المورد" style="'+style+'"></div>';
}
const grid=document.getElementById("productsGrid"),featuredGrid=document.getElementById("featuredDealsGrid");
const allProductGrids=[grid,featuredGrid].filter(Boolean);
function productCardHTML(p,featured=false){
 const currentPrice=salePrice(p);
 const priceHtml=currentPrice!==null?'<div class="product-price-line"><strong class="sale-price">'+money(currentPrice)+'</strong><del>'+money(p.price)+'</del></div>':'<div class="product-price-line"><b class="quote-price">اطلب السعر والتوافر</b></div>';
 return '<article class="product-card amazon-card product-card-clickable '+(featured?'market-featured-card':'')+(p.cat==="cctv"?" camera-product-card":"")+'" data-product-card="'+p.id+'" tabindex="0" aria-label="اضغط لعرض تفاصيل '+p.name+'">'+
 '<div class="product-image-area"><span class="product-tag">'+p.label+'</span>'+(currentPrice!==null?'<span class="discount-badge-card">خصم 10%</span>':'')+
 '<button class="favorite-btn '+(favorites.includes(p.id)?'is-fav':'')+'" data-fav="'+p.id+'" aria-label="إضافة للمفضلة">'+(favorites.includes(p.id)?'♥':'♡')+'</button>'+
 '<button type="button" class="product-image product-image-trigger product-'+p.cat+'" data-detail="'+p.id+'" aria-label="عرض صورة وتفاصيل '+p.name+'">'+productPhoto(p)+'<span class="product-image-zoom-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg><b>تكبير</b></span></button></div>'+
 '<div class="product-info"><small class="product-brand">'+p.brand+' · موديل '+p.model+'</small><h3>'+p.name+'</h3><p>'+p.desc+'</p>'+
 '<div class="product-source-note"><span aria-hidden="true">✓</span><small>صورة ومواصفات الموديل من بيانات المورد المتاحة</small></div>'+priceHtml+
 '<div class="product-actions"><button class="add-btn" data-add="'+p.id+'">أضف للسلة +</button><button class="whatsapp-buy-btn" data-buy="'+p.id+'">اطلب واتساب</button></div></div></article>';
}
function renderMarketCategories(){
 const host=document.getElementById("marketCategoryGrid");if(!host)return;
 const categories=[
  {filter:"service-smart-home",title:"المنزل الذكي",caption:"تحكم في الإضاءة والأجهزة والستائر والسيناريوهات من موبايلك.",art:"smart-home"},
  {filter:"service-surveillance",title:"كاميرات المراقبة والتسجيل",caption:"أنظمة مراقبة للمنازل والشركات مع مشاهدة ومتابعة عن بُعد.",art:"surveillance"},
  {filter:"service-intercom",title:"الإنتركم والجرس المرئي",caption:"تواصل صوتي ومرئي مع الزوار وتحكم أفضل في الدخول.",art:"intercom"},
  {filter:"service-access",title:"الأقفال الذكية والتحكم في الدخول",caption:"أقفال ذكية وأنظمة بصمة وكروت لتنظيم صلاحيات الدخول.",art:"smart-lock"},
  {filter:"service-network",title:"الشبكات والواي فاي",caption:"تصميم شبكات Wi-Fi وMesh وتغطية المساحات وتأسيس الكابلات حسب احتياج المكان.",art:"network-wifi"},
  {filter:"service-audio",title:"أنظمة الصوت والنداء العام",caption:"فلتر قسم أنظمة الصوت والنداء العام، واطلب تنفيذ النظام عند الحاجة.",art:"audio-systems"}
 ];
 host.innerHTML=categories.map(c=>{
  const tag="button";
  const attrs='type="button" data-market-filter="'+c.filter+'" aria-pressed="'+String(activeFilter===c.filter)+'"';
  const actionText="شاهد المنتجات";
  return '<'+tag+' class="market-category-card" '+attrs+' aria-label="تصفّح منتجات '+c.title+'">'+
   '<span class="market-category-art" aria-hidden="true"><svg viewBox="0 0 420 270" focusable="false" aria-hidden="true"><use href="./assets/category-artwork.svg#art-'+c.art+'"></use></svg></span>'+
   '<span class="market-category-card-copy"><strong class="market-category-card-title">'+c.title+'</strong><small class="market-category-card-caption">'+c.caption+'</small></span>'+
   '<span class="market-category-card-action"><b>'+actionText+'</b><i aria-hidden="true">←</i></span>'+
  '</'+tag+'>';
 }).join("");
 if(host.dataset.categoryClickBound!=="true"){
  host.addEventListener("click",e=>{
   const button=e.target.closest("[data-market-filter]");if(!button)return;
   activeFilter=button.dataset.marketFilter;
   resetCatalogueSearch();
   document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));
   document.querySelectorAll(".market-category-card[data-market-filter]").forEach(x=>{
    const selected=x.dataset.marketFilter===activeFilter;
    x.classList.toggle("is-active",selected);
    x.setAttribute("aria-pressed",String(selected));
   });
   renderProducts();
   document.querySelector(".market-collection .store-toolbar")?.scrollIntoView({behavior:window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});
  });
  host.dataset.categoryClickBound="true";
 }
}
function renderFeaturedDeals(){
 if(!featuredGrid)return;
 // Featured cards intentionally use exact-model catalogue photos, not generic category imagery.
 const ids=[2,15,39,47,50,1,3,4,5,12,18,21,26,30,33,36,42,45,49];
 featuredGrid.innerHTML=ids.map(id=>PRODUCTS.find(p=>p.id===id)).filter(p=>p&&salePrice(p)!==null).map(p=>productCardHTML(p,true)).join("");
}
const money=n=>new Intl.NumberFormat("ar-EG").format(n)+" جنيه";
function normalizeSearchText(value){
 return String(value??"").normalize("NFKC")
  .replace(/[\u064B-\u065F\u0670\u0640]/g,"")
  .replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي")
  .replace(/[٠-٩]/g,d=>String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
  .replace(/[۰-۹]/g,d=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
  .toLocaleLowerCase("ar")
  .replace(/[^\p{L}\p{N}\s]/gu," ")
  .replace(/\s+/g," ").trim();
}
const SEARCH_WORD_ALIASES={
 "كامره":"كاميرا","كاميرات":"كاميرا","كاميرات":"كاميرا","مراقبه":"مراقبة","مراقبات":"مراقبة",
 "سي":"cctv","سى":"cctv","سيسيتيڤي":"cctv","سيتيڤي":"cctv",
 "هيكفيجن":"hikvision","هايكفيجن":"hikvision","هايك":"hikvision","هيك":"hikvision","هايك فيجن":"hikvision","hikvison":"hikvision",
 "داهوا":"dahua","داهوة":"dahua","يونيفيو":"uniview","ايمو":"imou","ايزفيز":"ezviz","هايلوك":"hilook","تابو":"tapo","ميركوسيس":"mercusys",
 "دناكي":"dnake","دنكي":"dnake","دي ان ايه كي":"dnake","دي ان اي كي":"dnake",
 "دوركيت":"doorkit","دور كيت":"doorkit","زيجبي":"zigbee","ستارة":"ستائر","سمارت هوم":"smart","زيجبي":"zigbee","زيجبي":"zigbee",
 "انتركوم":"انتركم","انتيركم":"انتركم","انترفون":"انتركم","انتر فون":"انتركم","جرس الباب":"doorbell","فيديو":"video",
 "كالون":"قفل","كالونات":"قفل","كالونين":"قفل","كوالين":"قفل","كالون باب":"قفل باب","اقفال":"قفل","أقفال":"قفل","قفلين":"قفل",
 "بصمه":"بصمة","بصمات":"بصمة","وش":"وجه","وشوش":"وجه","باسورد":"كلمة مرور","كود":"رمز","ذكية":"ذكي","الذكية":"ذكي","الذكي":"ذكي","الذكية":"ذكي","الذكي":"ذكي",
 "تويا":"tuya","ستاره":"ستائر","تاتش":"touch","اكسس":"access","واى":"واي","وايفاي":"wifi","ويفي":"wifi","وايرلس":"wireless","لاسلكي":"wireless","لاسلكية":"wireless",
 "شبكه":"شبكة","شبكات":"شبكة","نت":"انترنت","النت":"انترنت","انترنت":"internet","انترنيت":"internet",
 "سويتش":"switch","سوتش":"switch","راوترات":"راوتر","اكسس بوينت":"access point","اكسس بوينت":"access point",
 "حساسات":"حساس","سنسر":"sensor","سينسور":"sensor","موشن":"motion","حركه":"حركة",
 "دخان":"smoke","تسريب":"leak","سرقه":"سرقة","انذار":"إنذار","إنذارات":"إنذار",
 "ريموتات":"ريموت","كونترول":"controller","كنترول":"controller","بوابه":"بوابة","بوابات":"بوابة",
 "ستاره":"ستارة","ستاير":"ستائر","تكييف":"تكييف","ايركونديشن":"air conditioner",
 "اضاءه":"إضاءة","لمبه":"لمبة","لمبات":"لمبة","نور":"إضاءة","مفاتيح":"مفتاح","سويتشات":"switch",
 "قاطع":"قاطع كهربائي","قواطع":"قاطع كهربائي","بريزه":"مقبس","بريز":"مقبس","فيشه":"مقبس",
 "سنترال":"pbx","سنترالات":"pbx","تليفون":"هاتف","تليفونات":"هاتف","تلفون":"هاتف","اتصالات":"communications",
 "سماعه":"سماعة","سماعات":"سماعة","مايك":"ميكروفون","ميك":"ميكروفون","ميكروفونات":"ميكروفون",
 "مكبر":"مكبر صوت","مكبرات":"مكبر صوت","ساوند":"sound","باور امبليفاير":"amplifier",
 "حضور":"حضور","الحضور":"حضور","انصراف":"انصراف","الانصراف":"انصراف","تايم":"time attendance","تايم كيبر":"time attendance",
 "طاقة شمسيه":"طاقة شمسية","شمسيه":"شمسية","سولار":"solar","انفرتر":"inverter","انفرترات":"inverter",
 "شاحن":"شاحن سيارة كهربائية","شواحن":"شاحن سيارة كهربائية","شاحن كهربائي":"شاحن سيارة كهربائية","اي في":"ev",
 "بوابة جراج":"بوابة","جراج":"موقف سيارات","بارير":"barrier","باريرز":"barrier","حاجز":"حاجز سيارات"
};
const CATEGORY_SEARCH_TERMS={
 cctv:"كاميرا كاميرات كامره مراقبة مراقبه سي سي تي في cctv surveillance security camera cameras cam ip network camera كاميرا شبكية كاميرا نت",
 recorders:"جهاز تسجيل اجهزة تسجيل مسجل مسجلات التسجيل recorder recorders video recorder network video recorder digital video recorder هارد هارديسك هارد ديسك hard disk hdd ssd storage تخزين قنوات channel channels",
 lock:"قفل اقفال أقفال قفل ذكي ابواب أبواب باب كالون كالونات door lock doorlock smart lock digital lock electronic lock",
 smart:"منزل ذكي بيت ذكي تحكم ذكي smart home home automation automation اتمتة",
 intercom:"انتركم انتركوم انترفون intercom interphone video intercom audio intercom door phone video door phone شاشة داخلية indoor monitor indoor station outdoor station وحدة خارجية وحدة داخلية مرئي صوتي",
 network:"شبكات شبكة واي فاي wifi wi fi wireless router راوتر network networking lan wan access point نقطة وصول switch سويتش poe mesh extender repeater تقوية تغطية توزيع إشارة",
 accessory:"اكسسوار اكسسوارات accessory accessories"
};
const BRAND_SEARCH_ALIASES={
 Hikvision:"هيكفيجن هايكفيجن هايك فيجن hik vision hikvison",
 DNAKE:"دناكي دنكي دي ان ايه كي دي ان اي كي",
 Doorkit:"دوركيت دور كيت door kit",
 Imou:"ايمو",
 "Smart Home Solutions":"سمارت هوم سوليوشنز smart home solutions shs",
 Dahua:"داهوا داهوة",
 Uniview:"يونيفيو",
 EZVIZ:"ايزفيز",
 HiLook:"هايلوك",
 Tapo:"تابو",
 Mercusys:"ميركوسيس",
 "TP-Link":"تي بي لينك tp link"
};
const PRODUCT_SEARCH_DATA=PRODUCTS.map(p=>{
 const details=window.PRODUCT_DETAILS?.[p.id]||{};
 const expandedDetails=[
  details.overview,details.application,details.note,
  ...(details.features||[]),...(details.compatibility||[]),
  ...(details.technical||[]).flat()
 ].filter(Boolean).join(" ");
 const fields=[
  normalizeSearchText(p.name),normalizeSearchText(p.model),normalizeSearchText(p.brand),
  normalizeSearchText(p.label),normalizeSearchText(p.desc),normalizeSearchText((p.specs||[]).join(" ")),
  normalizeSearchText(expandedDetails),
  normalizeSearchText(BRAND_SEARCH_ALIASES[p.brand]||""),
  normalizeSearchText(CATEGORY_SEARCH_TERMS[p.cat]||"")
 ].filter(Boolean);
 const words=[...new Set(fields.join(" ").split(" ").filter(Boolean))];
 return {fields,words};
});
const SEARCH_CATEGORY_INTENT={
 cctv:new Set(["كاميرا","كاميرات","كامره","مراقبة","مراقبه","cctv","camera","cameras","surveillance"]),
 recorders:new Set(["مسجل","مسجلات","تسجيل","recorder"]),
 lock:new Set(["قفل","اقفال","أقفال","كالون","كالونات","باب","ابواب","door","lock","smartlock"]),
 smart:new Set(["منزل","بيت","smart","automation"]),
 intercom:new Set(["انتركم","انتركوم","انترفون","intercom"]),
 network:new Set(["شبكة","شبكات","واي","wifi","router","راوتر","network","switch","سويتش"]),
 accessory:new Set(["accessory","accessories","اكسسوار","اكسسوارات"])
};
const SEARCH_STOP_WORDS=new Set([
 "عاوز","عايز","عاوزه","عايزه","عاوزين","عايزين","اريد","أريد","محتاج","محتاجه","محتاجين","ممكن","عايز","نفسي",
 "من","في","على","علي","عند","عندي","لدي","لو","فضلك","سمحت","ابحث","عن","هات","وريني","عاوزلي","عايزلي","محتاجلي","محتاج","جهاز","أجهزة","اجهزة","نظام","أنظمة","انظمة","ل","ال","ب","و","او","أو",
 "the","a","an","for","please","show","find","want","need","looking","to","in","on","with","and","or"
]);
const SEARCH_CONTEXT_WORDS=new Set(["فيلا","فيلات","شقة","شقق","بيت","بيوت","منزل","منازل","شركة","شركات","محل","محلات","مكتب","مكاتب","مصنع","مصانع","مسجد","مستشفى","مستشفي","مدرسة","مدارس","فندق","فنادق","عمارة","عمارات","كمبوند","مشروع","مشاريع"]);
function expandSearchTokens(query){
 const raw=normalizeSearchText(query).split(" ").filter(Boolean),expanded=[];
 raw.forEach(original=>{
  if(SEARCH_STOP_WORDS.has(original)||SEARCH_CONTEXT_WORDS.has(original))return;
  let token=original;
  if(token.startsWith("لل")&&token.length>=5)token=token.slice(2);
  else if(token.startsWith("لل")&&token.length>=5)token=token.slice(2);
  else if(token.startsWith("ال")&&token.length>=5)token=token.slice(2);
  if(SEARCH_CONTEXT_WORDS.has(token))return;
  if(SEARCH_CONTEXT_WORDS.has(token))return;
  const alias=SEARCH_WORD_ALIASES[token]||SEARCH_WORD_ALIASES[original];
  if(alias)expanded.push(...normalizeSearchText(alias).split(" "));
  else expanded.push(token);
 });
 return [...new Set(expanded)];
}
function editDistance(a,b){
 if(Math.abs(a.length-b.length)>1)return 2;
 let prev=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){
  const row=[i];let min=row[0];
  for(let j=1;j<=b.length;j++){
   const v=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
   row[j]=v;if(v<min)min=v;
  }
  if(min>1)return 2;
  prev=row;
 }
 return prev[b.length];
}
function pCategoryMatch(category,productIndex,tokens,terms){
 return PRODUCTS[productIndex].cat===category&&tokens.some(token=>terms.has(token));
}
function searchProductScore(productIndex,query){
 const q=normalizeSearchText(query);if(!q)return 0;
 const data=PRODUCT_SEARCH_DATA[productIndex],tokens=expandSearchTokens(q);
 if(!tokens.length)return 0;
 let score=data.fields.some(field=>field===q)?150:(data.fields.some(field=>field.includes(q))?95:0);
 const matched=tokens.map(token=>{
  let best=0;
  data.fields.forEach((field,index)=>{
   const fieldTokens=field.split(" ");
   if(fieldTokens.includes(token))best=Math.max(best,index===0?72:index===1?78:index===2?68:54);
   else if(fieldTokens.some(word=>word.startsWith(token)))best=Math.max(best,42);
   else if(field.includes(token))best=Math.max(best,32);
   if(token.length>=4&&!/^\d+$/.test(token)){
    fieldTokens.forEach(word=>{if(word.length>=4&&editDistance(token,word)===1)best=Math.max(best,24)});
   }
  });
  return best;
 });
 if(matched.some(v=>v===0))return 0;
 score+=matched.reduce((sum,v)=>sum+v,0);
 const categoryBonus=Object.entries(SEARCH_CATEGORY_INTENT).reduce((best,[category,terms])=>{
  return pCategoryMatch(category,productIndex,tokens,terms)?Math.max(best,72):best;
 },0);
 score+=categoryBonus;
 if(tokens.length>1)score+=12;
 return score;
}
function getSmartSearchResults(query,limit=6){
 const q=normalizeSearchText(query);if(!q)return [];
 const compactQuery=q.replace(/\s/g,"");
 if(compactQuery.length>=7){
  const exactModels=PRODUCTS.filter(p=>{
   const model=normalizeSearchText(p.model).replace(/\s/g,"");
   return model===compactQuery||model.includes(compactQuery);
  }).filter(p=>productMatchesActiveFilter(p));
  if(exactModels.length)return exactModels.slice(0,limit).map(p=>({p,score:1000}));
 }
 return PRODUCTS.map((p,index)=>({p,score:searchProductScore(index,q)}))
  .filter(x=>x.score>0&&productMatchesActiveFilter(x.p))
  .sort((a,b)=>b.score-a.score||a.p.id-b.p.id).slice(0,limit);
}
const SERVICE_SEARCH_GROUPS=[
 {id:"smart-home",title:"المنازل الذكية والأتمتة",option:"منزل ذكي",terms:"منزل ذكي بيت ذكي smart home home automation automation اتمتة تويا tuya smartlife smart life zigbee z wave matter thread alexa google assistant siri homekit سيناريو سيناريوهات مشاهد اضاءة إضاءة مفتاح مفاتيح ستارة ستائر تحكم ذكي تحكم من الموبايل ريموت تكييف تحكم اضاءة انارة لمبات سوكيت فيشة مقبس dimmer relay"},
 {id:"cctv-install",title:"كاميرات المراقبة والتسجيل والتركيب",option:"كاميرات مراقبة",terms:"كاميرا كاميرات كامره مراقبة مراقبه cctv ip camera cameras surveillance security camera hikvision dahua uniview imou ezviz hilook tapo mercusys analog ahd tvi cvi ptz pan tilt zoom speed dome dome bullet turret colorvu acuSense darkfighter smart hybrid light ir infrared night vision ميكروفون mic microphone صوت two way audio عدسة lens varifocal fixed focus ميجا بكسل megapixel 2mp 3mp 4mp 5mp 6mp 8mp 2k 3k 4k poe power over ethernet coaxial bnc تركيب اركب تثبيت توريد تأسيس تمديد مراقبة عن بعد nvr dvr xvr جهاز تسجيل"},
 {id:"smart-locks",title:"الأقفال الذكية والكوالين الرقمية",option:"أقفال ذكية وتحكم دخول",terms:"قفل اقفال كالون كالونات قفل باب كالون باب ذكي smart lock digital lock electronic lock بصمة بصمات بصمه fingerprint وجه تعرف وجه face facial recognition palm كف اليد كلمة مرور باسورد pin رمز بطاقة كارت كروت rfid nfc مفتاح ميكانيكي سلندر اسطوانة عين سحرية peephole video door viewer tuya ttlock فتح عن بعد قفل فندقي تركيب توريد"},
 {id:"intercom",title:"الإنتركم والجرس المرئي",option:"إنتركم",terms:"انتركم انتركوم انترفون intercom interphone video intercom audio intercom door phone video door phone doorbell door bell جرس باب جرس فيديو شاشة داخلية indoor monitor indoor station outdoor station وحدة خارجية وحدة داخلية مرئي فيديو صوتي تركيب تأسيس توريد"},
 {id:"network",title:"الشبكات والواي فاي والكابلات",option:"شبكات وواي فاي",terms:"شبكة شبكات network networking wifi wi fi wireless واي فاي وايرلس انترنت internet lan wan router راوتر routers access point نقطة وصول اكسس بوينت سويتش switch switches poe power over ethernet mesh extender repeater bridge تقوية تغطية توزيع اشارة كابلات كابل cat6 cat 6 cat5e cat 5 utp ftp stp rj45 fiber optic فايبر الياف ضوئية patch panel rack راك mikrotik ubiquiti unifi cisco tp link tenda linksys aruba تركيب اركب تثبيت توريد تأسيس تمديد"},
 {id:"access-control",title:"التحكم في الدخول والبصمة والكروت",option:"التحكم في الدخول والبصمة والكروت",terms:"تحكم دخول access control access management دخول خروج بوابة قارئ reader fingerprint بصمة face recognition تعرف وجه facial biometric biometrics rfid nfc card كارت كارتة كروت بطاقة keypad pin password قفل مغناطيسي magnetic lock maglock electric strike turnstile tripod barrier gate صلاحيات دخول موظفين زوار تركيب توريد"},
 {id:"alarms",title:"أنظمة الإنذار ضد السرقة والحريق",option:"أنظمة الإنذار ضد السرقة والحريق",terms:"إنذار انذار انذارات alarm alarms anti theft anti burglary intrusion سرقة اقتحام ضد السرقة حريق fire smoke دخان غاز gas تسريب leak water leak مياه water flood motion pir حركة حساس sensor sensors باب أبواب door window door sensor window sensor door contact window contact siren صفارة panic emergency طوارئ كاشف كواشف كاشف دخان كاشف حرارة كاشف غاز كسر زجاج tamper تركيب توريد"},
 {id:"pbx",title:"السنترالات والاتصالات الهاتفية",option:"السنترالات والاتصالات",terms:"pbx ip pbx pabx سنترال سنترالات بدالة هاتف تليفون تلفون اتصالات communications voip sip extension extensions تحويلة تحويلات داخلي داخليات كابينة تليفون هاتف ارضي تركيب برمجة"},
 {id:"sound",title:"أنظمة الصوت والنداء العام",option:"أنظمة الصوت والنداء العام",terms:"صوت sound audio pa public address سماعات سماعة speakers speaker مكبر صوت amplifier امبليفاير ميكروفون ميك مايك microphone mixer ميكسر مزج صوتي نداء عام اذاعة داخلية مسجد مساجد مستشفى مستشفيات قاعة اجتماعات conference قاعات مكبرات صوت توزيع صوتي تركيب توريد"},
 {id:"attendance",title:"الحضور والانصراف وأجهزة البصمة",option:"الحضور والانصراف والبصمة",terms:"حضور انصراف attendance time attendance timeclock time clock بصمة بصمات بصمه fingerprint face recognition تعرف وجه موظفين موظف دوام ساعات عمل جهاز حضور جهاز بصمة تسجيل دوام ماكينة حضور جهاز انصراف تركيب توريد"},
 {id:"solar",title:"أنظمة الطاقة الشمسية",option:"الطاقة الشمسية",terms:"طاقة شمسية طاقة شمسيه solar solar energy panel panels الواح شمسية لوح شمسي خلايا كهروضوئية photovoltaic inverter انفرتر بطاريات battery بطارية تخزين طاقة توليد كهرباء مضخات شمسية"},
 {id:"ev",title:"شواحن السيارات الكهربائية",option:"شواحن السيارات الكهربائية",terms:"ev ev charger electric vehicle charging شاحن سيارة كهربائية شواحن سيارات كهربائية شحن سيارة شحن كهربائي wallbox محطة شحن شاحن منزلي شحن السيارات تركيب توريد"},
 {id:"gates",title:"بوابات الجراج والتحكم في المواقف",option:"بوابات الجراج والمواقف",terms:"بوابة بوابات جراج parking gate garage gate barrier boom barrier حاجز سيارات حاجز مواقف parking access بوابة كهربائية بوابات اتوماتيك ريموت جراج ذراع بوابة barrier gate تركيب توريد"},
 {id:"low-current",title:"تأسيس وتنفيذ أنظمة التيار الخفيف",option:"تأسيس التيار الخفيف والكابلات",terms:"تيار خفيف low current low voltage cabling infrastructure تأسيس تمديد كابلات مواسير راك rack patch panel wiring structured cabling انظمة امنية انظمة تقنية تأسيس شبكات تأسيس كاميرات تركيب توريد"}
];
const SERVICE_SEARCH_DATA=SERVICE_SEARCH_GROUPS.map(service=>({service,terms:normalizeSearchText(service.terms).split(" ")}));
function getMatchingServices(query,limit=5){
 const tokens=expandSearchTokens(query);
 if(!tokens.length)return [];
 const normalized=normalizeSearchText(query);
 return SERVICE_SEARCH_DATA.map(({service,terms})=>{
  let score=0,matched=0;
  for(const token of tokens){
   let best=0;
   for(const term of terms){
    if(term===token){best=Math.max(best,24);continue}
    if(term.startsWith(token)&&token.length>=3)best=Math.max(best,14);
    else if(token.startsWith(term)&&term.length>=4)best=Math.max(best,12);
    else if(token.length>=4&&term.length>=4&&editDistance(token,term)===1)best=Math.max(best,7);
   }
   if(best){matched++;score+=best}
  }
  if(matched!==tokens.length)return null;
  if(service.id==="smart-locks"&&tokens.includes("مفتاح")&&(tokens.includes("tuya")||tokens.includes("smart")))return null;
  if(terms.some(term=>normalized.includes(term)))score+=8;
  return {service,score};
 }).filter(Boolean).sort((a,b)=>b.score-a.score).slice(0,limit);
}
function renderSearchSuggestions(){
 const input=document.getElementById("productSearch"),panel=document.getElementById("searchSuggestions"),helper=document.getElementById("searchHelper");
 const query=input.value.trim();searchActiveIndex=-1;
 if(!query){panel.hidden=true;panel.innerHTML="";input.setAttribute("aria-expanded","false");helper.textContent="ابحث باسم الجهاز أو الماركة أو الاستخدام، بالعربي أو الإنجليزي.";return}
 const allResults=getSmartSearchResults(query,PRODUCTS.length),results=allResults.slice(0,6),services=getMatchingServices(query,4);
 helper.textContent=(allResults.length?allResults.length+" نتيجة من المنتجات":"لا توجد منتجات مطابقة")+(services.length?" · "+services.length+" خدمة متعلقة متاحة":"");
 let content="";
 if(results.length){
  content+='<div class="search-panel-heading">منتجات مطابقة</div>';
  content+=results.map(({p})=>{
   return '<button type="button" class="search-suggestion" role="option" aria-selected="false" id="search-option-'+p.id+'" data-search-pick="'+p.id+'">'+productPhoto(p,"suggestion-thumb")+'<span class="suggestion-copy"><strong>'+p.name+'</strong><small>'+p.brand+' · '+p.model+' · '+p.label+'</small></span><span class="suggestion-price">'+(salePrice(p)!==null?money(salePrice(p)):"اطلب السعر")+'</span></button>';
  }).join("");
 }
 if(services.length){
  content+='<div class="search-panel-heading service-heading">خدمات الفتح المرتبطة بالبحث</div>';
  content+=services.map(({service})=>'<button type="button" class="search-service" role="option" aria-selected="false" id="search-service-'+service.id+'" data-service-pick="'+service.id+'"><span class="service-suggestion-icon">↗</span><span><strong>'+service.title+'</strong><small>اطلب معاينة أو عرض سعر للخدمة</small></span><b>استفسر</b></button>').join("");
 }
 if(!results.length&&!services.length){
  const quick=[["service-smart-home","المنزل الذكي"],["service-surveillance","الكاميرات والتسجيل"],["service-access","الأقفال الذكية"],["service-intercom","الإنتركم"]];
  content='<div class="search-no-match">مش لاقيين نتيجة مطابقة — جرّب اسم الماركة أو رقم الموديل أو كلمة أقرب.</div><div class="search-quick-title">تصفح الأقسام</div><div class="search-quick-filters">'+quick.map(x=>'<button type="button" data-search-filter="'+x[0]+'">'+x[1]+'</button>').join("")+'</div>';
 }
 panel.innerHTML=content;panel.hidden=false;input.setAttribute("aria-expanded","true");
}
let searchActiveIndex=-1;
function chooseSearchService(id){
 const service=SERVICE_SEARCH_GROUPS.find(x=>x.id===id);
 if(!service)return;
 const select=document.querySelector('#quoteForm select[name="service"]');
 const details=document.querySelector('#quoteForm textarea[name="details"]');
 if(select)select.value=service.option;
 if(details&&!details.value)details.value="استفسار من البحث عن: "+document.getElementById("productSearch").value.trim();
 const panel=document.getElementById("searchSuggestions"),input=document.getElementById("productSearch");
 panel.hidden=true;input.setAttribute("aria-expanded","false");input.removeAttribute("aria-activedescendant");
 document.getElementById("contact").scrollIntoView({behavior:"smooth",block:"start"});
 if(select)select.focus();
}
function setSearchActive(index){
 const panel=document.getElementById("searchSuggestions"),options=[...panel.querySelectorAll("[data-search-pick],[data-service-pick]")];
 if(!options.length)return;
 searchActiveIndex=(index+options.length)%options.length;
 options.forEach((option,i)=>{const active=i===searchActiveIndex;option.classList.toggle("is-active",active);option.setAttribute("aria-selected",String(active))});
 options[searchActiveIndex].scrollIntoView({block:"nearest"});
 document.getElementById("productSearch").setAttribute("aria-activedescendant",options[searchActiveIndex].id);
}
function chooseSmartSuggestion(id){
 const p=PRODUCTS.find(item=>item.id===Number(id));if(!p)return;
 const input=document.getElementById("productSearch"),panel=document.getElementById("searchSuggestions");
 input.value=p.name;renderProducts();panel.hidden=true;input.setAttribute("aria-expanded","false");input.removeAttribute("aria-activedescendant");
 const detail=grid.querySelector('[data-detail="'+p.id+'"]');if(detail)detail.click();
}
function escapeProductHtml(value){
 return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function renderProductDetail(p){
 const d=window.PRODUCT_DETAILS?.[p.id]||{};
 const e=escapeProductHtml;
 // Prefer the detailed catalogue feature list; fall back to the short card specs.
 // This avoids showing the same feature twice with slightly different wording.
 const rawFeatures=Array.isArray(d.features)&&d.features.length?d.features:(p.specs||[]);
 const seenFeatures=new Set();
 const features=rawFeatures.filter(item=>{
  const key=String(item??"").normalize("NFKC").toLocaleLowerCase("ar").replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/\s+/g," ").trim();
  if(!key||seenFeatures.has(key))return false;
  seenFeatures.add(key);return true;
 });
 const technical=Array.isArray(d.technical)?d.technical.filter(row=>Array.isArray(row)&&row.length>=2&&row[0]!=null&&row[1]!=null):[];
 const compatibility=Array.isArray(d.compatibility)?d.compatibility.filter(Boolean):[];
 const featureHtml=features.length
  ?'<section class="pd-section pd-features-section"><div class="pd-section-heading"><h3>المميزات الرئيسية</h3><span>'+features.length+' مميزات</span></div><div class="pd-feature-grid">'+features.map(item=>'<div class="pd-feature">'+e(item)+'</div>').join("")+'</div></section>'
  :'';
 const technicalHtml=technical.length
  ?'<section class="pd-section pd-technical-section"><div class="pd-section-heading"><h3>المواصفات الفنية</h3><span>'+technical.length+' بيانات</span></div><div class="pd-spec-grid">'+technical.map(row=>'<div class="pd-spec"><small>'+e(row[0])+'</small><strong>'+e(row[1])+'</strong></div>').join("")+'</div></section>'
  :'';
 const application=d.application
  ?'<section class="pd-section pd-application-section"><div class="pd-section-heading"><h3>الاستخدام المناسب</h3></div><p class="pd-section-copy">'+e(d.application)+'</p></section>'
  :'';
 const compatibilityHtml=compatibility.length
  ?'<section class="pd-section pd-compatibility-section"><div class="pd-section-heading"><h3>التوافق والربط</h3></div><div class="pd-tags">'+compatibility.map(item=>'<span class="pd-tag">'+e(item)+'</span>').join("")+'</div></section>'
  :'';
 const note=d.note
  ?'<aside class="pd-note"><span class="pd-note-icon">!</span><div><b>ملاحظات مهمة قبل الشراء</b><p>'+e(d.note)+'</p></div></aside>'
  :'';
 const source=d.source
  ?'<div class="pd-source"><span>مرجع المواصفات</span><strong>'+e(d.source)+'</strong></div>'
  :'';
 const price=salePrice(p)!==null?'<div class="pd-sale-pricing"><strong>'+money(salePrice(p))+'</strong><del>قبل الخصم '+money(p.price)+'</del><span>خصم 10%</span></div>':"اطلب السعر والتوافر";
 return '<div class="pd-detail-layout">'+
  '<aside class="pd-visual-column">'+
   '<div class="pd-visual-top"><span class="pd-visual-label">صورة المنتج</span><button type="button" class="detail-visual detail-image-zoom" data-zoom-photo="'+e(p.id)+'" aria-label="تكبير صورة '+e(p.name)+'">'+productPhoto(p,"detail-photo")+'<span class="zoom-hint">اضغط على الصورة للتكبير <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg></span></button></div>'+
   '<div class="pd-photo-meta">'+
    '<div><small>الماركة</small><strong>'+e(p.brand)+'</strong></div>'+
    '<div><small>الموديل</small><strong dir="auto">'+e(p.model)+'</strong></div>'+
    '<div><small>القسم</small><strong>'+e(p.label)+'</strong></div>'+
   '</div>'+
  '</aside>'+
  '<div class="pd-detail-content">'+
   '<header class="pd-detail-heading"><div class="pd-detail-eyebrow"><span>'+e(p.brand)+'</span><span>موديل '+e(p.model)+'</span><span>'+e(p.label)+'</span></div><h2 id="productDialogTitle">'+e(p.name)+'</h2><p>'+e(d.overview||p.desc)+'</p></header>'+
   application+
   featureHtml+
   technicalHtml+
   compatibilityHtml+
   note+
   source+
   '<footer class="pd-buy-panel"><div class="pd-price-block"><small class="pd-price-label">السعر المعروض</small><div class="detail-price">'+price+'</div><span>السعر والتوافر النهائيان يتم تأكيدهما قبل الطلب</span></div><div class="pd-actions"><button class="btn btn-whatsapp full" id="detailWhatsApp" data-id="'+e(p.id)+'">استفسر عبر واتساب</button><button class="btn btn-primary full" id="detailAdd" data-id="'+e(p.id)+'">أضف للسلة</button></div></footer>'+
  '</div>'+
 '</div>';
}
const PRODUCT_BATCH_SIZE=12;
let currentFilteredProductItems=[];
let visibleProductCount=0;
let currentRecommendationItems=[];
let recommendationCursor=0;
let recommendationsStarted=false;
const productLoadSentinel=document.getElementById("productLoadSentinel");
let productLoadObserver=null;

function mixProductsAcrossCategories(items){
 const buckets=new Map();
 items.forEach(product=>{
  const key=product.cat||"other";
  if(!buckets.has(key))buckets.set(key,[]);
  buckets.get(key).push(product);
 });
 const mixed=[];
 let added=true;
 while(added){
  added=false;
  for(const bucket of buckets.values()){
   const next=bucket.shift();
   if(next){mixed.push(next);added=true;}
  }
 }
 return mixed;
}

function updateProductLoadSentinel(){
 if(!productLoadSentinel)return;
 const hasPrimaryMore=visibleProductCount<currentFilteredProductItems.length;
 const hasRecommendations=currentRecommendationItems.length>0;
 if(!hasPrimaryMore&&!hasRecommendations){
  productLoadSentinel.hidden=true;
  productLoadSentinel.textContent="";
  return;
 }
 productLoadSentinel.hidden=false;
 if(hasPrimaryMore){
  productLoadSentinel.textContent="انزل لأسفل لعرض المزيد من منتجات القسم";
  productLoadSentinel.dataset.state="more";
 }else{
  productLoadSentinel.textContent="منتجات من أقسام أخرى — يستمر عرض المزيد تلقائيًا";
  productLoadSentinel.dataset.state="loop";
 }
}

function appendNextProductBatch(){
 if(!grid)return;
 let remaining=PRODUCT_BATCH_SIZE;
 const parts=[];
 if(visibleProductCount<currentFilteredProductItems.length){
  const next=currentFilteredProductItems.slice(visibleProductCount,visibleProductCount+remaining);
  if(next.length){
   parts.push(next.map(p=>productCardHTML(p,false)).join(""));
   visibleProductCount+=next.length;
   remaining-=next.length;
  }
 }
 if(visibleProductCount>=currentFilteredProductItems.length&&currentRecommendationItems.length&&remaining>0){
  if(!recommendationsStarted){
   const heading=activeFilter==="all"?"استكشف المزيد من منتجات الفتح":"منتجات إضافية من أقسام أخرى";
   const description=activeFilter==="all"?"تستمر المنتجات في الظهور أثناء التصفح.":"انتهت منتجات القسم المختار؛ نعرض لك الآن منتجات متنوعة من باقي الأقسام.";
   parts.push('<div class="product-recommendations-divider" role="separator"><strong>'+heading+'</strong><span>'+description+'</span></div>');
   recommendationsStarted=true;
  }
  const next=[];
  while(remaining>0){
   next.push(currentRecommendationItems[recommendationCursor]);
   recommendationCursor=(recommendationCursor+1)%currentRecommendationItems.length;
   remaining--;
  }
  parts.push(next.map(p=>productCardHTML(p,false)).join(""));
 }
 if(parts.length)grid.insertAdjacentHTML("beforeend",parts.join(""));
 updateProductLoadSentinel();
}

function renderProducts(){
 const query=document.getElementById("productSearch").value.trim(),hasQuery=Boolean(normalizeSearchText(query));
 let ranked=PRODUCTS.map((p,index)=>({p,score:hasQuery?searchProductScore(index,query):0})).filter(x=>productMatchesActiveFilter(x.p)&&(!hasQuery||x.score>0));
 const sort=document.getElementById("productSort").value;
 if(sort==="price-low")ranked.sort((a,b)=>(salePrice(a.p)??Infinity)-(salePrice(b.p)??Infinity)||b.score-a.score);
 else if(sort==="price-high")ranked.sort((a,b)=>(salePrice(b.p)??-1)-(salePrice(a.p)??-1)||b.score-a.score);
 else if(sort==="name")ranked.sort((a,b)=>a.p.name.localeCompare(b.p.name,"ar"));
 else ranked.sort((a,b)=>b.score-a.score||a.p.id-b.p.id);
 currentFilteredProductItems=ranked.map(x=>x.p);
 visibleProductCount=0;
 recommendationCursor=0;
 recommendationsStarted=false;
 const items=currentFilteredProductItems;
 if(hasQuery){
  // Search stays relevant: keep cycling through matches only.
  currentRecommendationItems=items.slice();
 }else if(activeFilter==="all"){
  // The all-products feed loops through the full catalogue after the first pass.
  currentRecommendationItems=mixProductsAcrossCategories(items);
 }else{
  // After the selected section is fully shown, continue with the other sections.
  const otherItems=PRODUCTS.filter(product=>!productMatchesActiveFilter(product));
  let otherRanked=otherItems.slice();
  if(sort==="price-low")otherRanked.sort((a,b)=>(salePrice(a)??Infinity)-(salePrice(b)??Infinity));
  else if(sort==="price-high")otherRanked.sort((a,b)=>(salePrice(b)??-1)-(salePrice(a)??-1));
  else if(sort==="name")otherRanked.sort((a,b)=>a.name.localeCompare(b.name,"ar"));
  currentRecommendationItems=mixProductsAcrossCategories(otherRanked);
 }
 document.getElementById("productCount").textContent=hasQuery?items.length+" نتيجة":items.length+" منتج في القسم";
 if(items.length){
  grid.innerHTML="";
  appendNextProductBatch();
 }else if(activeFilter==="service-network"&&!hasQuery){
  grid.innerHTML='<div class="no-results category-empty-state"><b>لا توجد منتجات شبكات وواي فاي مسجلة في الكتالوج حاليًا.</b><span>ننفذ تصميم الشبكة وتغطية Wi-Fi وMesh وتأسيس الكابلات حسب مساحة المكان.</span><a href="https://wa.me/201011050361?text=%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%B7%D9%84%D8%A8%20%D8%AE%D8%AF%D9%85%D8%A9%20%D8%AA%D8%B5%D9%85%D9%8A%D9%85%20%D9%88%D8%AA%D9%86%D9%81%D9%8A%D8%B0%20%D8%B4%D8%A8%D9%83%D8%A7%D8%AA%20%D9%88%D8%A7%D9%Aي%20%D9%81%D8%A7%D9%8A%20%D9%88%D8%AA%D8%BA%D8%B7%D9%8A%D8%A9%20Mesh" target="_blank" rel="noopener noreferrer">اطلب الخدمة عبر واتساب ←</a></div>';
  currentRecommendationItems=[];
  updateProductLoadSentinel();
 }else if(activeFilter==="service-audio"&&!hasQuery){
  grid.innerHTML='<div class="no-results category-empty-state"><b>لا توجد منتجات صوتية مضافة للكتالوج حاليًا.</b><span>هنعرض لك منتجات متنوعة من باقي أقسام الفتح بالأسفل، ويمكنك طلب تنفيذ نظام الصوت مباشرة.</span><a href="https://wa.me/201011050361?text=%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%B7%D9%84%D8%A8%20%D8%AE%D8%AF%D9%85%D8%A9%20%D8%AA%D8%B5%D9%85%D9%8A%D9%85%20%D9%88%D8%AA%D9%86%D9%81%D9%8A%D8%B0%20%D8%B4%D8%A8%D9%83%D8%A7%D8%AA%20%D9%88%D8%A7%D9%Aي%20%D9%81%D8%A7%D9%8A%20%D9%88%D8%AA%D8%BA%D8%B7%D9%8A%D8%A9%20Mesh" target="_blank" rel="noopener noreferrer">اطلب الخدمة عبر واتساب ←</a></div>';
  appendNextProductBatch();
 }else{
  grid.innerHTML='<div class="no-results">لا توجد منتجات مطابقة. جرّب جزءًا من اسم المنتج أو الموديل، أو اختار أحد الأقسام.</div>';
  currentRecommendationItems=[];
  updateProductLoadSentinel();
 }
}

if(productLoadSentinel&&"IntersectionObserver" in window){
 productLoadObserver=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting))appendNextProductBatch();
 },{root:null,rootMargin:"480px 0px",threshold:0});
 productLoadObserver.observe(productLoadSentinel);
}else if(productLoadSentinel){
 window.addEventListener("scroll",()=>{
  if(productLoadSentinel.hidden)return;
  const bounds=productLoadSentinel.getBoundingClientRect();
  if(bounds.top<window.innerHeight+480)appendNextProductBatch();
 },{passive:true});
}
const searchInput=document.getElementById("productSearch"),searchPanel=document.getElementById("searchSuggestions"),searchWrap=document.querySelector(".smart-search-wrap");
function resetCatalogueSearch(){
 const headerInput=document.getElementById("headerProductSearch"),headerPanel=document.getElementById("headerSearchSuggestions");
 searchInput.value="";searchInput.setAttribute("aria-expanded","false");searchInput.removeAttribute("aria-activedescendant");
 searchPanel.hidden=true;searchPanel.innerHTML="";
 if(headerInput){headerInput.value="";headerInput.setAttribute("aria-expanded","false");}
 if(headerPanel){headerPanel.hidden=true;headerPanel.innerHTML="";}
 renderSearchSuggestions();
}
document.getElementById("filters").addEventListener("click",e=>{
 const b=e.target.closest("[data-filter]");if(!b)return;
 activeFilter=b.dataset.filter;resetCatalogueSearch();
 document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));
 document.querySelectorAll(".market-category-card[data-market-filter]").forEach(x=>{
  const selected=x.dataset.marketFilter===activeFilter;x.classList.toggle("is-active",selected);x.setAttribute("aria-pressed",String(selected));
 });
 renderProducts();
});
document.getElementById("showAllProducts")?.addEventListener("click",()=>{
 activeFilter="all";
 resetCatalogueSearch();
 document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="all"));
 document.querySelectorAll(".market-category-card[data-market-filter]").forEach(x=>{
  x.classList.remove("is-active");
  x.setAttribute("aria-pressed","false");
 });
 renderProducts();
});
searchInput.addEventListener("input",()=>{renderProducts();renderSearchSuggestions()});
searchInput.addEventListener("focus",()=>{if(searchInput.value.trim())renderSearchSuggestions()});
searchInput.addEventListener("keydown",e=>{
 const options=searchPanel.querySelectorAll("[data-search-pick],[data-service-pick]");
 if(e.key==="ArrowDown"&&options.length){e.preventDefault();setSearchActive(searchActiveIndex+1)}
 else if(e.key==="ArrowUp"&&options.length){e.preventDefault();setSearchActive(searchActiveIndex<0?options.length-1:searchActiveIndex-1)}
 else if(e.key==="Enter"&&!searchPanel.hidden){
  const active=searchPanel.querySelector(".search-suggestion.is-active,.search-service.is-active")||options[0];
  if(active){e.preventDefault();if(active.dataset.searchPick)chooseSmartSuggestion(active.dataset.searchPick);else if(active.dataset.servicePick)chooseSearchService(active.dataset.servicePick)}
 }
 else if(e.key==="Escape"&&!searchPanel.hidden){searchPanel.hidden=true;searchInput.setAttribute("aria-expanded","false");searchInput.removeAttribute("aria-activedescendant")}
});
searchPanel.addEventListener("click",e=>{
 const pick=e.target.closest("[data-search-pick]");
 if(pick){chooseSmartSuggestion(pick.dataset.searchPick);return}
 const servicePick=e.target.closest("[data-service-pick]");
 if(servicePick){chooseSearchService(servicePick.dataset.servicePick);return}
 const filter=e.target.closest("[data-search-filter]");
 if(filter){
  activeFilter=filter.dataset.searchFilter;searchInput.value="";
  document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));
  searchPanel.hidden=true;searchInput.setAttribute("aria-expanded","false");renderProducts();
 }
});
document.addEventListener("click",e=>{
 if(searchWrap&&!searchWrap.contains(e.target)){searchPanel.hidden=true;searchInput.setAttribute("aria-expanded","false");searchInput.removeAttribute("aria-activedescendant")}
});
document.getElementById("clearProductSearch").addEventListener("click",()=>{
 searchInput.value="";searchPanel.hidden=true;searchInput.setAttribute("aria-expanded","false");searchInput.removeAttribute("aria-activedescendant");searchInput.focus();renderProducts();renderSearchSuggestions();
});
document.getElementById("productSort").addEventListener("change",renderProducts);
function openProductDetails(p,opener){
 if(!p)return;
 document.getElementById("productDetailContent").innerHTML=renderProductDetail(p);
 productModalOpener=opener||document.activeElement;
 const modal=document.getElementById("productModal");
 modal.classList.add("open");
 modal.setAttribute("aria-hidden","false");
 document.body.classList.add("modal-open");
 document.getElementById("closeProduct").focus();
}

function openQuickBuy(p){
 if(!p)return;const current=salePrice(p);
 const msg=["طلب شراء من متجر شركة الفتح للأنظمة الذكية","المنتج: "+p.name,"الموديل: "+p.model,"الماركة: "+p.brand,
 "السعر قبل الخصم: "+(p.price!=null?money(p.price):"السعر عند الطلب"),
 "السعر بعد الخصم: "+(current!==null?money(current):"يرجى إرسال السعر"),
 current!==null?"الخصم: 10%":"السعر والتوافر يحتاجان تأكيدًا","يرجى تأكيد توافر المنتج وتفاصيل التوصيل."].join("\n");
 window.open("https://wa.me/201011050361?text="+encodeURIComponent(msg),"_blank","noopener,noreferrer");
}
function handleProductGridClick(e){
 const f=e.target.closest("[data-fav]");
 if(f){const id=Number(f.dataset.fav);favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];localStorage.setItem("alfateh_favs",JSON.stringify(favorites));renderProducts();renderFeaturedDeals();return;}
 const buy=e.target.closest("[data-buy]");if(buy){openQuickBuy(PRODUCTS.find(x=>x.id===Number(buy.dataset.buy)));return;}
 const b=e.target.closest("[data-add]");
 if(b){const p=PRODUCTS.find(x=>x.id===Number(b.dataset.add));if(!p)return;const found=cart.find(x=>x.id===p.id);if(found){found.qty++;found.price=salePrice(p);found.originalPrice=p.price}else cart.push({...p,price:salePrice(p),originalPrice:p.price,discountPercent:DISCOUNT_PERCENT,qty:1});updateCart();b.textContent="تمت الإضافة ✓";setTimeout(()=>b.textContent="أضف للسلة +",1000);return;}
 const trigger=e.target.closest("[data-detail]"),card=trigger?null:e.target.closest("[data-product-card]");
 if(trigger||(card&&!e.target.closest("button,a,input,select,textarea"))){const id=Number(trigger?trigger.dataset.detail:card.dataset.productCard);const p=PRODUCTS.find(x=>x.id===id);if(p)openProductDetails(p,trigger||card);}
}
function handleProductGridKeydown(e){
 if(e.key!=="Enter"&&e.key!==" ")return;const card=e.target.closest("[data-product-card]");if(!card||e.target!==card)return;e.preventDefault();const p=PRODUCTS.find(x=>x.id===Number(card.dataset.productCard));if(p)openProductDetails(p,card);
}
allProductGrids.forEach(g=>{g.addEventListener("click",handleProductGridClick);g.addEventListener("keydown",handleProductGridKeydown);});
document.getElementById("productDetailContent").addEventListener("click",e=>{
 const zoom=e.target.closest("[data-zoom-photo]");
 if(zoom){
  const p=PRODUCTS.find(x=>x.id===Number(zoom.dataset.zoomPhoto));if(!p)return;
  imageZoomOpener=zoom;
  document.getElementById("imageZoomContent").innerHTML=productPhoto(p,"zoom-photo");
  document.getElementById("imageZoomCaption").textContent=p.name+" · "+p.brand+" · "+p.model;
  imageZoomModal.classList.add("open");imageZoomModal.setAttribute("aria-hidden","false");
  document.getElementById("closeImageZoom").focus();
  return;
 }
 const wa=e.target.closest("#detailWhatsApp");
 if(wa){
  const p=PRODUCTS.find(x=>x.id===Number(wa.dataset.id));
  if(!p)return;
  const info=window.PRODUCT_DETAILS?.[p.id]||{};
  const features=(info.features||p.specs||[]).slice(0,7).join("، ");
  const technical=(info.technical||[]).slice(0,6).map(row=>row[0]+": "+row[1]).join(" | ");
  const msg=["استفسار عن منتج من موقع شركة الفتح","المنتج: "+p.name,"الموديل: "+p.model,"الماركة: "+p.brand,"السعر قبل الخصم: "+(p.price?money(p.price):"يرجى إرسال السعر"),"السعر بعد الخصم: "+(salePrice(p)!==null?money(salePrice(p)):"يرجى إرسال السعر"),"الخصم: "+(salePrice(p)!==null?"10%":"غير متاح لهذا الصنف"),features?"المميزات: "+features:"",technical?"المواصفات: "+technical:"","يرجى تأكيد التوفر والسعر النهائي والتفاصيل."].filter(Boolean).join("\n");
  window.open("https://wa.me/201011050361?text="+encodeURIComponent(msg),"_blank","noopener,noreferrer");
  return;
 }
 const b=e.target.closest("#detailAdd");if(!b)return;const p=PRODUCTS.find(x=>x.id===Number(b.dataset.id));const found=cart.find(x=>x.id===p.id);if(found){found.qty++;found.price=salePrice(p);found.originalPrice=p.price}else cart.push({...p,price:salePrice(p),originalPrice:p.price,discountPercent:DISCOUNT_PERCENT,qty:1});updateCart();document.getElementById("productModal").classList.remove("open");document.getElementById("productModal").setAttribute("aria-hidden","true")});
let productModalOpener=null;
let imageZoomOpener=null;
const imageZoomModal=document.getElementById("imageZoomModal");
function closeImageZoom(){
 imageZoomModal.classList.remove("open");imageZoomModal.setAttribute("aria-hidden","true");
 document.getElementById("imageZoomContent").innerHTML="";
 if(imageZoomOpener&&typeof imageZoomOpener.focus==="function")imageZoomOpener.focus();
 imageZoomOpener=null;
}
document.getElementById("closeImageZoom").addEventListener("click",closeImageZoom);
imageZoomModal.addEventListener("click",e=>{if(e.target===imageZoomModal)closeImageZoom()});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"&&imageZoomModal.classList.contains("open")){e.preventDefault();closeImageZoom()}
});
const pmodal=document.getElementById("productModal");
function closeProduct(){pmodal.classList.remove("open");pmodal.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");if(productModalOpener&&typeof productModalOpener.focus==="function")productModalOpener.focus();}document.getElementById("closeProduct").onclick=closeProduct;pmodal.addEventListener("click",e=>{if(e.target===pmodal)closeProduct()});
function updateCart(){
 try{localStorage.setItem("alfateh_cart",JSON.stringify(cart))}catch{}
 const cartQty=cart.reduce((s,x)=>s+x.qty,0);document.getElementById("cartCount").textContent=cartQty;const headerCount=document.getElementById("headerCartCount");if(headerCount)headerCount.textContent=cartQty;
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>{
  const price=x.price!=null&&Number.isFinite(Number(x.price))?Number(x.price):null;
  const original=Number.isFinite(Number(x.originalPrice))?Number(x.originalPrice):null;
  return `<div class="cart-row"><div class="cart-row-info"><b>${x.name}</b><small>${price!==null?money(price):"السعر عند الطلب"}${price!==null&&original!==null&&original>price?` <del>${money(original)}</del> · خصم 10%`:""}</small><div class="qty-control"><button type="button" data-qty="-1" data-id="${x.id}" aria-label="تقليل كمية ${x.name}">−</button><span>${x.qty}</span><button type="button" data-qty="1" data-id="${x.id}" aria-label="زيادة كمية ${x.name}">+</button></div></div><div class="cart-row-end">${price!==null?`<b>${money(price*x.qty)}</b>`:"<small>يحدد السعر عند الطلب</small>"}<button class="remove-item" data-remove="${x.id}" aria-label="حذف ${x.name} من السلة">حذف</button></div></div>`;
 }).join(""):'<div class="empty-cart">السلة فارغة حاليًا.</div>';
 const priced=cart.filter(x=>x.price!=null&&Number.isFinite(Number(x.price)));
 const unpriced=cart.filter(x=>x.price==null||!Number.isFinite(Number(x.price)));
 const estimate=priced.reduce((sum,x)=>sum+Number(x.price)*x.qty,0);const savings=priced.reduce((sum,x)=>sum+Math.max(0,Number(x.originalPrice??x.price)-Number(x.price))*x.qty,0);
 const summary=document.getElementById("cartSummary");
 summary.innerHTML=cart.length?`<div class="cart-summary-line"><span>إجمالي المنتجات بعد الخصم</span><strong>${priced.length?money(estimate):"لا يوجد"}</strong></div>${savings>0?`<div class="cart-summary-line cart-savings"><span>وفرت مع عروض الفتح</span><strong>${money(savings)}</strong></div>`:""}${unpriced.length?`<small>يوجد ${unpriced.length} منتج بسعر عند الطلب؛ سيتم تأكيد السعر والتوفر قبل اعتماد الطلب.</small>`:"<small>الإجمالي تقديري ويخضع لتأكيد التوفر وتفاصيل الطلب.</small>"}`:"";
}
const paymentTransferPanel=document.querySelector("#checkoutForm .payment-transfer");
const paymentRadios=Array.from(document.querySelectorAll('#checkoutForm input[name="payment"]'));
function syncPaymentTransfer(){
 const selected=paymentRadios.find(radio=>radio.checked);
 if(paymentTransferPanel)paymentTransferPanel.hidden=!(selected&&/instapay/i.test(selected.value));
}
paymentRadios.forEach(radio=>radio.addEventListener("change",syncPaymentTransfer));syncPaymentTransfer();
document.getElementById("cartModal").addEventListener("click",async e=>{const cp=e.target.closest(".copy-transfer");if(cp){try{await navigator.clipboard.writeText("01011050361");cp.textContent="تم النسخ ✓"}catch{alert("رقم التحويل: 01011050361")}return}});
document.getElementById("cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]");if(q){const item=cart.find(x=>x.id===Number(q.dataset.id));if(item){item.qty+=Number(q.dataset.qty);if(item.qty<1)cart=cart.filter(x=>x.id!==item.id);updateCart()}return}const b=e.target.closest("[data-remove]");if(b){cart=cart.filter(x=>x.id!==Number(b.dataset.remove));updateCart()}});
const modal=document.getElementById("cartModal");let cartModalOpener=null;
function openCartModal(opener){
 if(pmodal.classList.contains("open"))closeProduct();
 cartModalOpener=opener||document.activeElement;
 modal.classList.add("open");
 modal.setAttribute("aria-hidden","false");
 document.body.classList.add("modal-open");
 document.getElementById("closeCart").focus();
}
document.getElementById("openCart").addEventListener("click",event=>openCartModal(event.currentTarget));
document.querySelectorAll("[data-market-open-cart]").forEach(button=>{
 button.addEventListener("click",()=>openCartModal(button));
});
function closeCart(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");if(cartModalOpener&&typeof cartModalOpener.focus==="function")cartModalOpener.focus()}document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();closeProduct()}});document.getElementById("closeCart").onclick=closeCart;modal.addEventListener("click",e=>{if(e.target===modal)closeCart()});
const ORDER_SUPABASE_URL="https://cbbmwisiggxgjwjdmxdx.supabase.co";
const ORDER_SUPABASE_KEY="sb_publishable_FJnkGd8Wks87qXgOtPR-4A_r60qFi4G";
const orderDb=window.supabase?.createClient?window.supabase.createClient(ORDER_SUPABASE_URL,ORDER_SUPABASE_KEY):null;
function createOrderNumber(){
 const bytes=new Uint8Array(4);crypto.getRandomValues(bytes);
 const suffix=Array.from(bytes,x=>x.toString(16).padStart(2,"0")).join("").toUpperCase();
 return "AF-"+new Date().toISOString().slice(0,10).replace(/-/g,"")+"-"+suffix;
}
document.getElementById("checkoutForm").addEventListener("submit",async e=>{
 e.preventDefault();
 if(!cart.length){alert("أضف منتجًا واحدًا على الأقل.");return}
 const form=e.currentTarget,d=new FormData(form),orderNumber=createOrderNumber();
 const lines=cart.map(x=>"- "+x.name+" | الموديل: "+(x.model||"—")+" | الكمية: "+x.qty+" | سعر الوحدة: "+(x.price!=null?money(x.price):"السعر عند الطلب")+" | الإجمالي: "+(x.price!=null?money(x.price*x.qty):"عند الطلب")).join("\n");
 const estimate=cart.filter(x=>x.price!=null).reduce((sum,x)=>sum+Number(x.price)*x.qty,0);
 const hasUnpriced=cart.some(x=>x.price==null);
 const payload={
  order_number:orderNumber,
  customer_name:String(d.get("customer")||"").trim(),
  phone:String(d.get("phone")||"").trim(),
  area:String(d.get("area")||"").trim(),
  address:String(d.get("address")||"").trim(),
  payment_method:String(d.get("payment")||"").trim(),
  notes:String(d.get("notes")||"").trim(),
  items:cart.map(x=>({product_id:x.id,name:x.name,model:x.model||"",brand:x.brand||"",quantity:x.qty,unit_price:x.price==null?null:Number(x.price)})),
  estimated_total:Number(estimate.toFixed(2))
 };
 const popup=window.open("about:blank","_blank");
 let saved=false;
 if(orderDb){
  try{const {error}=await orderDb.from("orders").insert(payload);if(error)throw error;saved=true}
  catch(err){console.warn("Order database save failed; WhatsApp fallback remains available.",err)}
 }
 const msg="طلب شراء من موقع شركة الفتح للأنظمة الذكية"+
  (saved?"\nرقم الطلب: "+orderNumber:"\nتنبيه: لم يتم تسجيل رقم طلب آلي؛ يرجى تأكيد استلام الطلب مع خدمة العملاء.")+
  "\n\n"+lines+
  "\n\nإجمالي المنتجات ذات السعر المعلن بعد الخصم: "+money(estimate)+
  (hasUnpriced?"\nتوجد منتجات أخرى بسعر عند الطلب.":"")+
  "\nالإجمالي تقديري ويحتاج تأكيد الشركة."+
  "\n\nالاسم: "+payload.customer_name+"\nالهاتف: "+payload.phone+
  "\nالمنطقة: "+payload.area+"\nالعنوان: "+payload.address+
  "\nطريقة الدفع: "+payload.payment_method+"\nملاحظات: "+(payload.notes||"لا توجد")+
  (saved?"\n\nتم تسجيل الطلب مبدئيًا، وسيتم تأكيد التوفر والسعر النهائي من الشركة.":"\n\nيرجى تسجيل الطلب يدويًا وتأكيد استلامه.");
 const waUrl="https://wa.me/201011050361?text="+encodeURIComponent(msg);
 if(popup&&!popup.closed)popup.location.href=waUrl;else window.location.href=waUrl;
 if(saved)console.info("Al-Fateh order saved:",orderNumber);
});
document.getElementById("quoteForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.currentTarget);const msg=`طلب عرض سعر جديد من الموقع\nالاسم: ${d.get("name")}\nالموبايل: ${d.get("phone")}\nالخدمة: ${d.get("service")}\nالتفاصيل: ${d.get("details")||"لا توجد"}`;window.open("https://wa.me/201011050361?text="+encodeURIComponent(msg),"_blank")});
document.getElementById("trackingForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.currentTarget);const msg="استعلام عن حالة طلب من موقع الفتح\nرقم الطلب: "+d.get("orderId")+"\nرقم الموبايل: "+d.get("phone")+"\nيرجى إفادتي بآخر حالة للطلب.";window.open("https://wa.me/201011050361?text="+encodeURIComponent(msg),"_blank","noopener")});
const menuToggle=document.getElementById("menuToggle"),mainNav=document.getElementById("mainNav");
function setMenuOpen(open){mainNav.classList.toggle("open",open);menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"إغلاق القائمة":"فتح القائمة")}
menuToggle.onclick=()=>setMenuOpen(!mainNav.classList.contains("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.onclick=()=>setMenuOpen(false));
document.addEventListener("click",e=>{if(!mainNav.contains(e.target)&&!menuToggle.contains(e.target)&&mainNav.classList.contains("open"))setMenuOpen(false)});document.getElementById("year").textContent=new Date().getFullYear();renderMarketCategories();renderFeaturedDeals();renderProducts();updateCart();


/* Optional support contribution via InstaPay */
const supportModal=document.getElementById("supportModal");
const supportOpen=document.getElementById("supportFloat");
function closeSupport(){supportModal.classList.remove("open");supportModal.setAttribute("aria-hidden","true")}
supportOpen.addEventListener("click",()=>{supportModal.classList.add("open");supportModal.setAttribute("aria-hidden","false");document.getElementById("supportAmount").focus()});
document.getElementById("closeSupport").addEventListener("click",closeSupport);
supportModal.addEventListener("click",e=>{if(e.target===supportModal)closeSupport()});
document.getElementById("copyInsta").addEventListener("click",async()=>{try{await navigator.clipboard.writeText("01011050361");document.getElementById("copyInsta").textContent="تم النسخ ✓"}catch{alert("رقم إنستاباي: 01011050361")}});
document.getElementById("supportForm").addEventListener("submit",e=>{e.preventDefault();const amount=Number(document.getElementById("supportAmount").value);if(!Number.isFinite(amount)||amount<1){alert("من فضلك اكتب مبلغًا صحيحًا.");return}const msg="إبلاغ بخصوص مساهمة اختيارية لدعم تطوير موقع الفتح%0Aالمبلغ: "+encodeURIComponent(amount+" جنيه")+"%0Aرقم التحويل عبر InstaPay: 01011050361%0Aيرجى مراجعة وصول التحويل وتأكيده.";window.open("https://wa.me/201011050361?text="+msg,"_blank","noopener")});
