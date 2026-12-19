/* Al-Fateh private admin panel. RLS in Supabase is the security boundary. */
(() => {
 const $=id=>document.getElementById(id); let db=null, user=null, suppliers=[], products=[];
 const msg=(id,text,bad=false)=>{const el=$(id);el.textContent=text;el.classList.toggle('danger',bad)};
 const DEFAULT_SUPABASE_URL='https://cbbmwisiggxgjwjdmxdx.supabase.co';
 const DEFAULT_SUPABASE_KEY='sb_publishable_FJnkGd8Wks87qXgOtPR-4A_r60qFi4G';
 const cfg=()=>({url:localStorage.getItem('alfath_supabase_url')||DEFAULT_SUPABASE_URL,key:localStorage.getItem('alfath_supabase_anon')||DEFAULT_SUPABASE_KEY});
 function init(){const c=cfg();$('projectUrl').value=c.url;$('anonKey').value=c.key;
  if(c.url&&c.key&&window.supabase){db=window.supabase.createClient(c.url,c.key);$('setupMsg').textContent='بيانات الاتصال محفوظة. سجّل دخولك بالأسفل.';$('authCard').classList.remove('hidden');}}
 $('saveConfig').onclick=()=>{const url=$('projectUrl').value.trim().replace(/\/$/,'');const key=$('anonKey').value.trim();if(!/^https:\/\/[\w.-]+\.supabase\.co$/.test(url)||!key){msg('setupMsg','تحقق من Project URL و anon key.',true);return;}localStorage.setItem('alfath_supabase_url',url);localStorage.setItem('alfath_supabase_anon',key);init();};
 $('loginBtn').onclick=async()=>{try{const {data,error}=await db.auth.signInWithPassword({email:$('email').value.trim(),password:$('password').value});if(error)throw error;user=data.user;await load();}catch(e){msg('authMsg',e.message,true)}};
 $('logoutBtn').onclick=async()=>{await db.auth.signOut();location.reload()};
 async function load(){try{const {data:{user:u}}=await db.auth.getUser();if(!u)throw Error('انتهت الجلسة. سجّل الدخول مجددًا.');user=u;
  const {data:profile,error:pe}=await db.from('profiles').select('role').eq('user_id',u.id).single();if(pe)throw pe;if(profile.role!=='admin')throw Error('هذا الحساب ليس مديرًا مصرحًا له.');
  $('setupCard').classList.add('hidden');$('authCard').classList.add('hidden');$('appArea').classList.remove('hidden');$('logoutBtn').classList.remove('hidden');await refresh();
 }catch(e){msg('authMsg',e.message,true);$('authCard').classList.remove('hidden')}}
 async function refresh(){const [s,p,v]=await Promise.all([db.from('suppliers').select('id,name,phone').order('name'),db.from('products').select('id,name,model,category,is_published').order('name'),db.from('supplier_prices').select('id,purchase_price,currency,valid_from,products(name),suppliers(name)').order('created_at',{ascending:false})]);for(const x of [s,p,v])if(x.error)throw x.error;suppliers=s.data;products=p.data;
 $('suppliersRows').innerHTML=suppliers.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+esc(x.phone||'—')+'</td></tr>').join('');
 $('productsRows').innerHTML=products.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+esc(x.model||'—')+'</td><td>'+esc(x.category)+'</td><td>'+(x.is_published?'نعم':'لا')+'</td></tr>').join('');
 $('pricesRows').innerHTML=v.data.map(x=>'<tr><td>'+esc(x.products?.name||'')+'</td><td>'+esc(x.suppliers?.name||'')+'</td><td>'+Number(x.purchase_price).toLocaleString('en-US')+'</td><td>'+esc(x.currency)+'</td><td>'+esc(x.valid_from)+'</td></tr>').join('');
 $('priceSupplier').innerHTML=suppliers.map(x=>'<option value="'+x.id+'">'+esc(x.name)+'</option>').join('');$('priceProduct').innerHTML=products.map(x=>'<option value="'+x.id+'">'+esc(x.name+' '+(x.model||''))+'</option>').join('');msg('statusMsg','تم تحميل الموردين والمنتجات وأسعار الشراء.')}
 $('addSupplier').onclick=async()=>{try{const {error}=await db.from('suppliers').insert({name:$('supplierName').value.trim(),contact_name:$('supplierContact').value.trim(),phone:$('supplierPhone').value.trim(),email:$('supplierEmail').value.trim()});if(error)throw error;$('supplierName').value='';await refresh()}catch(e){msg('statusMsg',e.message,true)}};
 $('addProduct').onclick=async()=>{try{const {error}=await db.from('products').insert({name:$('productName').value.trim(),brand:$('productBrand').value.trim(),model:$('productModel').value.trim(),category:$('productCategory').value,description:$('productDescription').value.trim(),is_published:$('publishProduct').checked});if(error)throw error;$('productName').value='';await refresh()}catch(e){msg('statusMsg',e.message,true)}};
 function calc(){const p=Number($('purchasePrice').value),m=Number($('markup').value);$('salePrice').value=Number.isFinite(p)&&Number.isFinite(m)?(p*(1+m/100)).toFixed(2):''}
 $('purchasePrice').oninput=calc;$('markup').oninput=calc;
 $('addPrice').onclick=async()=>{try{const p=Number($('purchasePrice').value);if(!suppliers.length||!products.length||!Number.isFinite(p)||p<0)throw Error('أدخل موردًا ومنتجًا وسعر شراء صحيحًا.');const {error}=await db.from('supplier_prices').insert({supplier_id:$('priceSupplier').value,product_id:$('priceProduct').value,purchase_price:p,currency:$('priceCurrency').value,valid_from:$('priceDate').value||new Date().toISOString().slice(0,10),source_file:$('sourceFile').value.trim()||null});if(error)throw error;await refresh();msg('statusMsg','تم حفظ سعر المورد. سعر البيع المقترح بالهامش الحالي: '+$('salePrice').value+' '+$('priceCurrency').value)}catch(e){msg('statusMsg',e.message,true)}};
 $('refreshData').onclick=()=>refresh().catch(e=>msg('statusMsg',e.message,true));
 function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
 init();
})();