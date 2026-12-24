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
  return reply({studies:ok?[{id:STUDY_UID,StudyInstanceUID:STUDY_UID,PatientName:"SYNTHETIC",PatientID:DEMO_ID,StudyDate:"2026-12-14",StudyDescription:"合成測試影像 · 2 組 / 4 張",viewerUrl:"./viewer.html?view=1"}]:[],total:ok?1:0,limit:10,offset:0});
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
