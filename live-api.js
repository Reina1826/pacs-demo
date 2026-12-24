/* Public classroom snapshot. No backend calls and no uploading. */
try { localStorage.setItem("medical-image-theme","dark"); } catch {}
const DEMO_ID="COURSEUI32854671";
const STUDY_UID="2.25.337709497957629324769577800604082348142";
const reply=(body,status=200)=>Promise.resolve(new Response(JSON.stringify(body),{status,headers:{"Content-Type":"application/json"}}));
const nativeFetch=window.fetch.bind(window);
window.fetch=(input,init)=>{
 const url=new URL(typeof input==="string"?input:input.url,location.href);
 const method=(init?.method||input?.method||"GET").toUpperCase();
 if (url.pathname==="/studies" && method==="GET"){
  const ok=url.searchParams.get("PatientID")===DEMO_ID && [...url.searchParams.keys()].every(k=>k==="PatientID");
  if(!ok) return reply({studies:[],total:0});
  return nativeFetch("https://reina-macbook.tailb36bfd.ts.net/studies?PatientID="+encodeURIComponent(DEMO_ID),{method:"GET",mode:"cors",cache:"no-store"}).catch(()=>reply({error:"即時服務連線失敗。請使用靜態備援。"},503));
 }
 if(url.pathname==="/convert"||url.pathname==="/study-series"||method!=="GET") return reply({error:"課堂展示版僅提供測試 ID 的唯讀查詢。"},405);
 if(url.origin===location.origin && url.pathname.startsWith("/pacs-demo/assets/")) return nativeFetch(input,init);
 return reply({error:"此展示版不連接任何後端。"},403);
};
document.addEventListener("DOMContentLoaded",()=>{
 const observer=new MutationObserver(()=>{
  const upload=document.querySelector("#upload-section");
  if(upload && !upload.inert){upload.inert=true;upload.setAttribute("aria-disabled","true");}
  for(const selector of ["#search-section [name=PatientName]","#search-section [name=fromDate]","#search-section [name=endDate]",".select-study-button"]){
   document.querySelectorAll(selector).forEach(el=>{if(!el.disabled)el.disabled=true;});
  }
 });
 observer.observe(document.getElementById("root"),{subtree:true,childList:true});
});
