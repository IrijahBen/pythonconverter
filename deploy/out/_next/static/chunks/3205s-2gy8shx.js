(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,18566,(e,t,n)=>{t.exports=e.r(76562)},99511,e=>{"use strict";var t=e.i(43476),n=e.i(71645),r=e.i(18566),o=e.i(69312),s=e.i(57962),a=e.i(88382),i=e.i(53725),l=e.i(75679),d=e.i(62807),c=e.i(22016),p=e.i(51514);let m={showCode:!0,showOutputs:!0,showPrompts:!1,foldOutputs:!0},x="pythonconverter.guide-seen",h=[{href:"/",label:"PDF"},{href:"/ipynb-to-html",label:"HTML"},{href:"/ipynb-to-py",label:"Python script"}];function u(){return(0,t.jsxs)("div",{className:"mx-auto mb-10 grid max-w-3xl gap-5 text-left sm:grid-cols-2",children:[(0,t.jsxs)("div",{className:"card",children:[(0,t.jsxs)("p",{className:"flex items-center gap-3 text-[17px] font-medium text-ink",children:[(0,t.jsx)("span",{className:"flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-[15px] font-semibold text-white",children:"1"}),"In Colab: File → Download → Download .ipynb"]}),(0,t.jsxs)("div",{className:"mt-4 flex gap-2 font-sans text-[13px]","aria-hidden":"true",children:[(0,t.jsxs)("ul",{className:"w-36 overflow-hidden rounded-lg border border-line bg-surface text-ink-soft",children:[(0,t.jsx)("li",{className:"px-3 py-1.5",children:"New notebook"}),(0,t.jsx)("li",{className:"px-3 py-1.5",children:"Open notebook"}),(0,t.jsx)("li",{className:"px-3 py-1.5",children:"Save"}),(0,t.jsxs)("li",{className:"flex justify-between bg-brand px-3 py-1.5 font-medium text-white",children:["Download ",(0,t.jsx)("span",{children:"▸"})]}),(0,t.jsx)("li",{className:"px-3 py-1.5",children:"Print"})]}),(0,t.jsxs)("ul",{className:"h-fit w-36 overflow-hidden rounded-lg border border-line bg-surface text-ink-soft",children:[(0,t.jsx)("li",{className:"bg-brand px-3 py-1.5 font-medium text-white",children:"Download .ipynb"}),(0,t.jsx)("li",{className:"px-3 py-1.5",children:"Download .py"})]})]}),(0,t.jsx)("p",{className:"mt-3 text-[13px] text-muted",children:"Outputs are saved with the file, so run the cells you want in the PDF first."})]}),(0,t.jsxs)("div",{className:"card flex flex-col justify-center",children:[(0,t.jsxs)("p",{className:"flex items-center gap-3 text-[17px] font-medium text-ink",children:[(0,t.jsx)("span",{className:"flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-[15px] font-semibold text-white",children:"2"}),"Open that file here"]}),(0,t.jsx)("p",{className:"mt-3 text-[14px] leading-relaxed text-muted",children:"Use the button below or drop the file anywhere on the page. It is rendered in your browser and saved as a PDF from there. Nothing is uploaded."})]})]})}function b({onCancel:e,onConfirm:n}){return(0,t.jsx)("div",{role:"dialog","aria-modal":"true","aria-label":"Before the print window opens",className:"print-hide fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-5",onClick:e,children:(0,t.jsxs)("div",{className:"w-full max-w-md rounded-2xl bg-surface p-8 text-center",onClick:e=>e.stopPropagation(),children:[(0,t.jsx)("h2",{className:"text-[24px] font-semibold text-ink",children:"Two settings to check"}),(0,t.jsx)("p",{className:"mt-3 text-[17px] leading-relaxed text-ink-soft",children:"A print window will open. Set these, then click Save."}),(0,t.jsxs)("div",{className:"mt-6 space-y-4 rounded-xl border border-line bg-bg p-5 text-left",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-[14px] text-muted",children:"Destination"}),(0,t.jsxs)("div",{className:"mt-1.5 flex items-center justify-between rounded-lg border-2 border-brand bg-surface px-4 py-3",children:[(0,t.jsx)("span",{className:"text-[16px] text-ink",children:"Save as PDF"}),(0,t.jsx)("span",{className:"text-[13px] text-muted",children:"▾"})]})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-[14px] text-muted",children:"Under “More settings”"}),(0,t.jsxs)("div",{className:"mt-1.5 flex items-center gap-3 rounded-lg border-2 border-brand bg-surface px-4 py-3",children:[(0,t.jsx)("span",{className:"flex size-[18px] items-center justify-center rounded border border-line-soft bg-bg"}),(0,t.jsx)("span",{className:"text-[16px] text-ink",children:"Headers and footers"}),(0,t.jsx)("span",{className:"ml-auto text-[14px] text-muted",children:"off"})]})]})]}),(0,t.jsx)("button",{type:"button",onClick:n,className:"mt-7 w-full rounded-xl bg-brand px-6 py-4 text-[18px] font-medium text-white hover:bg-brand-dark",children:"Got it, open the print window"})]})})}function f({label:e,hint:n,checked:r,onChange:o}){return(0,t.jsxs)("label",{className:"flex cursor-pointer items-start justify-between gap-4 select-none",children:[(0,t.jsxs)("span",{children:[(0,t.jsx)("span",{className:"block text-[15px] font-medium text-ink",children:e}),(0,t.jsx)("span",{className:"block text-[13px] text-muted",children:n})]}),(0,t.jsx)("input",{type:"checkbox",role:"switch",checked:r,onChange:e=>o(e.target.checked),className:"peer sr-only"}),(0,t.jsx)("span",{"aria-hidden":"true",className:"relative mt-0.5 h-6 w-11 shrink-0 rounded-full bg-line transition-colors peer-checked:bg-brand peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40 after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5"})]})}function g(e,t){return`${e} ${t}${1===e?"":"s"}`}function v({title:e,name:n,value:r,onChange:o,choices:s}){return(0,t.jsxs)("fieldset",{className:"px-6 py-5",children:[(0,t.jsx)("legend",{className:"sr-only",children:e}),(0,t.jsx)("p",{className:"text-[15px] font-medium text-ink",children:e}),(0,t.jsx)("div",{className:"mt-3 space-y-2.5",children:s.map(e=>(0,t.jsx)(w,{name:n,value:e.value,label:e.label,hint:e.hint,mono:e.mono,checked:r===e.value,onChange:o},e.value))})]})}function w({name:e,value:n,label:r,hint:o,mono:s,checked:a,onChange:i}){return(0,t.jsxs)("label",{className:"flex cursor-pointer items-start gap-3 select-none",children:[(0,t.jsx)("input",{type:"radio",name:e,value:n,checked:a,onChange:()=>i(n),className:"peer sr-only"}),(0,t.jsx)("span",{"aria-hidden":"true",className:"mt-[3px] flex size-[18px] shrink-0 items-center justify-center rounded-full border-2 border-line peer-checked:border-brand peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40 after:size-2 after:rounded-full after:bg-brand after:opacity-0 peer-checked:after:opacity-100"}),(0,t.jsxs)("span",{children:[(0,t.jsx)("span",{className:s?"block font-mono text-[14px] font-medium text-ink":"block text-[15px] font-medium text-ink",children:r}),(0,t.jsx)("span",{className:"block text-[13px] text-muted",children:o})]})]})}function k(){return(0,t.jsx)("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,t.jsx)("path",{d:"M5 12h14m0 0-6-6m6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}function y({size:e,color:n}){return(0,t.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[(0,t.jsx)("path",{d:"M12 16V4m0 0-5 5m5-5 5 5",stroke:n,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),(0,t.jsx)("path",{d:"M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3",stroke:n,strokeWidth:"2",strokeLinecap:"round"})]})}e.s(["ArrowMark",0,k,"Converter",0,function({mode:j="pdf",variant:N}){let C=(0,r.useRouter)(),S=(0,n.useRef)(null),$=(0,n.useRef)(null),T=(0,n.useRef)(null),L=(0,n.useRef)(null),[E,z]=(0,n.useState)(null),[D,M]=(0,n.useState)(null),[P,F]=(0,n.useState)(""),[O,H]=(0,n.useState)(""),[I,_]=(0,n.useState)(m),[R,B]=(0,n.useState)(!1),[A,U]=(0,n.useState)(""),[W,G]=(0,n.useState)(!1),[K,V]=(0,n.useState)("page"),[q,Y]=(0,n.useState)(s.defaultScriptOptions),[Z,J]=(0,n.useState)(null),[X,Q]=(0,n.useState)(!1),[ee,et]=(0,n.useState)([]),[en,er]=(0,n.useState)(""),[eo,es]=(0,n.useState)(0),ea=(0,n.useCallback)(async t=>{B(!0),U("");try{let n=S.current??=await e.A(30381);"script"===j&&($.current??=await e.A(64617));let r=n.parseNotebook(await t.text());L.current=t,es(t.size),z(r),M(n.notebookStats(r)),F(t.name),_(m),Y(s.defaultScriptOptions),(0,l.track)("Notebook Opened",{tool:j})}catch(e){(0,l.track)("Notebook Failed",{tool:j}),z(null),M(null),H(""),J(null),U(e instanceof SyntaxError?"That file isn't valid JSON, so it can't be read as a notebook.":e instanceof Error?e.message:"Something went wrong reading that file.")}finally{B(!1)}},[j]),ei=(0,d.useFileDrop)(ea);(0,n.useEffect)(()=>{let e=setTimeout(()=>{let e=(0,a.takePendingFile)();e&&ea(e)},0);return()=>clearTimeout(e)},[ea]),(0,n.useEffect)(()=>{let e=S.current;e&&E&&"script"!==j&&H(e.renderNotebook(E,I))},[E,I,j]),(0,n.useEffect)(()=>{let e=T.current;if(!e||"view"!==j)return;let t=e.querySelectorAll(".nb-md h1, .nb-md h2, .nb-md h3"),n=[];t.forEach((e,t)=>{let r=`nb-h-${t}`;e.id=r;let o=e.textContent?.trim()??"";o&&n.push({id:r,level:Number(e.tagName[1]),text:o})}),et(n)},[O,j]),(0,n.useEffect)(()=>{let e=$.current;e&&E&&"script"===j&&J(e.notebookToScript(E,P,q))},[E,P,q,j]),(0,n.useEffect)(()=>{let e=T.current;if(e)for(let t of e.querySelectorAll(".nb-table table")){let e=t.scrollWidth;t.style.setProperty("--nb-zoom",e>688?String(688/e):"1")}},[O]),(0,n.useEffect)(()=>{let e=T.current;if(!e)return;let t=e=>{let t=document.createElement("span");t.className="nb-missing",t.textContent=`Image could not be loaded: ${e.getAttribute("src")??""}`,e.replaceWith(t)},n=e=>{e.target instanceof HTMLImageElement&&t(e.target)};for(let r of(e.addEventListener("error",n,!0),e.querySelectorAll("img")))r.complete&&0===r.naturalWidth&&t(r);return()=>e.removeEventListener("error",n,!0)},[O]);let el=async()=>{let e=await fetch("/sample-notebook.ipynb");ea(new File([await e.blob()],"sample-notebook.ipynb"))},ed=async()=>{B(!0),U("");try{await ea(await (0,i.fetchNotebookFile)(en))}catch(e){U(e instanceof Error?e.message:"That link could not be opened.")}finally{B(!1)}},ec=()=>{let e=document.title;document.title=P.replace(/\.ipynb$/i,"")||"notebook",(0,l.track)("Export",{format:"pdf",tool:j}),window.print(),document.title=e},ep=P.replace(/\.ipynb$/i,"")||"notebook",em=()=>"page"===K?(0,o.standaloneHtml)(ep,O):(0,o.fragmentHtml)(O),ex=async()=>{try{await navigator.clipboard.writeText("script"===j?Z?.code??"":em()),(0,l.track)("Export",{format:"script"===j?"copy-script":"copy-html",tool:j}),Q(!0),setTimeout(()=>Q(!1),1800)}catch{U("The browser refused clipboard access. Download the file instead.")}},eh=()=>{z(null),M(null),H(""),J(null),et([]),F(""),U(""),L.current=null},eu={pdf:"PDF options",html:"HTML options",script:"Script options",view:"Notebook"}[j],eb={pdf:"Download PDF",html:"Download HTML",script:`Download .${Z?.extension??"py"}`,view:""}[j],ef={pdf:()=>{let e=!1;try{e="1"===localStorage.getItem(x)}catch{e=!1}e?ec():G(!0)},html:()=>{(0,l.track)("Export",{format:"html",tool:j}),(0,o.downloadText)(`${ep}.html`,em())},script:()=>{Z&&((0,l.track)("Export",{format:"script",tool:j}),(0,o.downloadText)(`${ep}.${Z.extension}`,Z.code,"text/plain"))},view:eh}[j],eg=E?.metadata?.kernelspec?.display_name??D?.language??"",ev=ei?(0,t.jsx)("div",{className:"print-hide pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-brand/90 text-center text-white",children:(0,t.jsxs)("div",{children:[(0,t.jsx)(y,{size:64,color:"#fff"}),(0,t.jsx)("p",{className:"mt-4 text-[32px] font-semibold",children:"Drop your notebook here"}),(0,t.jsx)("p",{className:"mt-1 text-[17px] opacity-90",children:".ipynb files only"})]})}):null,ew="view"===j||"colab"===N;return E?(0,t.jsxs)("div",{children:[ev,W?(0,t.jsx)(b,{onCancel:()=>G(!1),onConfirm:()=>{try{localStorage.setItem(x,"1")}catch{}G(!1),setTimeout(ec,0)}}):null,(0,t.jsxs)("div",{className:"grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px] print:block",children:[(0,t.jsx)("div",{className:"print-area order-2 rounded-2xl border border-line bg-surface p-8 sm:p-10 lg:order-1",children:"script"===j?(0,t.jsx)("pre",{className:"nb-script",children:(0,t.jsx)("code",{dangerouslySetInnerHTML:{__html:Z?.html??""}})}):(0,t.jsx)("div",{id:"nb-doc",ref:T,className:"nb-doc",dangerouslySetInnerHTML:{__html:O}})}),(0,t.jsxs)("aside",{className:"print-hide order-1 rounded-2xl border border-line bg-surface lg:sticky lg:top-[84px] lg:order-2",children:[(0,t.jsxs)("div",{className:"border-b border-line-soft px-6 py-5",children:[(0,t.jsx)("h2",{className:"text-[20px] font-semibold text-ink",children:eu}),(0,t.jsx)("p",{className:"mt-2 truncate font-mono text-[13px] text-ink-soft",title:P,children:P}),D?(0,t.jsx)("p",{className:"text-[13px] text-muted",children:"script"===j&&Z?`${g(D.codeCells,"code cell")} \xb7 ${Z.languageName} → .${Z.extension}`:"view"===j?`${eg} \xb7 ${g(D.cells,"cell")} \xb7 ${eo<1024?`${eo} B`:eo<1048576?`${Math.round(eo/1024)} KB`:`${(eo/1048576).toFixed(1)} MB`}`:g(D.cells,"cell")}):null]}),"view"===j&&ee.length?(0,t.jsxs)("nav",{"aria-label":"Outline",className:"border-b border-line-soft px-6 py-5",children:[(0,t.jsx)("p",{className:"text-[15px] font-medium text-ink",children:"Outline"}),(0,t.jsx)("ul",{className:"mt-3 max-h-64 space-y-1 overflow-y-auto text-[14px]",children:ee.map(e=>(0,t.jsx)("li",{style:{paddingLeft:`${(e.level-1)*12}px`},children:(0,t.jsx)("button",{type:"button",onClick:()=>{var t;return t=e.id,void document.getElementById(t)?.scrollIntoView({behavior:"smooth",block:"start"})},className:"block w-full truncate text-left text-ink-soft hover:text-brand-dark",title:e.text,children:e.text})},e.id))})]}):null,"script"===j?(0,t.jsxs)("div",{className:"divide-y divide-line-soft",children:[(0,t.jsx)(v,{title:"Cell markers",name:"markers",value:q.markers,onChange:e=>Y(t=>({...t,markers:e})),choices:[{value:"percent",label:"# %%",hint:"VS Code, Spyder and PyCharm run these as cells",mono:!0},{value:"nbconvert",label:"# In[1]:",hint:"What nbconvert --to script writes",mono:!0},{value:"none",label:"None",hint:"Cells run together, nothing between them"}]}),(0,t.jsx)(v,{title:"Markdown cells",name:"markdown",value:q.markdown,onChange:e=>Y(t=>({...t,markdown:e})),choices:[{value:"comment",label:"Keep as comments",hint:"Headings and notes stay in the file"},{value:"drop",label:"Drop",hint:"Code only"}]}),(0,t.jsx)(v,{title:"Magics and !shell lines",name:"magics",value:q.magics,onChange:e=>Y(t=>({...t,magics:e})),choices:[{value:"comment",label:"Comment out",hint:"%matplotlib and !pip stay visible, the script still runs"},{value:"remove",label:"Remove",hint:"Gone from the file"},{value:"keep",label:"Keep as written",hint:"For running inside IPython"}]})]}):(0,t.jsxs)("div",{className:"space-y-4 px-6 py-5",children:[(0,t.jsx)(f,{label:"Code cells",hint:"Off gives a report with only text and results",checked:I.showCode,onChange:e=>_(t=>({...t,showCode:e}))}),(0,t.jsx)(f,{label:"Outputs",hint:"Plots, tables and printed text",checked:I.showOutputs,onChange:e=>_(t=>({...t,showOutputs:e}))}),(0,t.jsx)(f,{label:"Cell numbers",hint:"The In [1] / Out [1] labels",checked:I.showPrompts,onChange:e=>_(t=>({...t,showPrompts:e}))}),(0,t.jsx)(f,{label:"Fold long outputs",hint:"Logs over 40 lines keep their first 25 and last 10",checked:I.foldOutputs,onChange:e=>_(t=>({...t,foldOutputs:e}))})]}),"html"===j?(0,t.jsxs)("fieldset",{className:"border-t border-line-soft px-6 py-5",children:[(0,t.jsx)("legend",{className:"sr-only",children:"What the file contains"}),(0,t.jsx)("p",{className:"text-[15px] font-medium text-ink",children:"Output"}),(0,t.jsxs)("div",{className:"mt-3 space-y-2.5",children:[(0,t.jsx)(w,{name:"export-kind",value:"page",label:"Full page",hint:"A complete .html with styles inside, opens anywhere",checked:"page"===K,onChange:V}),(0,t.jsx)(w,{name:"export-kind",value:"fragment",label:"Body only",hint:"Just the notebook markup, for pasting into a site",checked:"fragment"===K,onChange:V})]})]}):null,"view"===j?(0,t.jsxs)("div",{className:"border-t border-line-soft px-6 py-5",children:[(0,t.jsx)("p",{className:"text-[15px] font-medium text-ink",children:"Save as"}),(0,t.jsx)("div",{className:"mt-3 grid grid-cols-3 gap-2",children:h.map((e,n)=>(0,t.jsx)("button",{type:"button",onClick:()=>{var t;return t=e.href,void(L.current&&(0,a.setPendingFile)(L.current),C.push(t))},className:0===n?"rounded-xl bg-brand px-3 py-3 text-[15px] font-medium text-white hover:bg-brand-dark":"rounded-xl border border-line px-3 py-3 text-[15px] font-medium text-ink hover:border-ink/40",children:e.label},e.href))}),(0,t.jsx)("p",{className:"mt-2 text-[12px] text-muted",children:"Opens the converter with this notebook already loaded."})]}):null,(0,t.jsxs)("div",{className:"border-t border-line-soft px-6 py-5",children:["view"!==j?(0,t.jsxs)("button",{type:"button",onClick:ef,className:"flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-4 text-[20px] font-medium text-white shadow-[0_3px_6px_rgba(0,0,0,0.14)] hover:bg-brand-dark",children:[eb,(0,t.jsx)(k,{})]}):null,"pdf"===j?(0,t.jsxs)("div",{className:"mt-4 rounded-xl bg-page px-4 py-3 text-[13px] leading-relaxed text-muted",children:[(0,t.jsx)("p",{children:"Need another format?"}),(0,t.jsxs)("div",{className:"mt-1 flex flex-wrap gap-x-4 gap-y-1",children:[(0,t.jsx)(c.default,{href:"/ipynb-to-html",onClick:()=>{L.current&&(0,a.setPendingFile)(L.current)},className:"font-medium text-brand underline underline-offset-2 hover:text-brand-dark",children:"Convert to HTML"}),(0,t.jsx)(c.default,{href:"/ipynb-viewer",onClick:()=>{L.current&&(0,a.setPendingFile)(L.current)},className:"font-medium text-brand underline underline-offset-2 hover:text-brand-dark",children:"Open in notebook viewer"})]})]}):null,"pdf"!==j&&"view"!==j?(0,t.jsx)("button",{type:"button",onClick:()=>void ex(),className:"mt-3 w-full rounded-xl border border-line px-5 py-2.5 text-[15px] text-ink-soft hover:border-ink/40",children:X?"Copied":"html"===j?"Copy HTML":"Copy code"}):null,A?(0,t.jsx)("p",{className:"mt-3 text-[13px] leading-snug text-[#9b2c2c]",children:A}):null,(0,t.jsx)("button",{type:"button",onClick:eh,className:`w-full rounded-xl border border-line px-5 py-2.5 text-[15px] text-ink-soft hover:border-ink/40${"view"===j?"":" mt-3"}`,children:"view"===j?"Open another notebook":"Choose another file"})]})]})]})]}):(0,t.jsxs)("div",{className:"print-hide mx-auto max-w-3xl overflow-hidden rounded-2xl border border-line bg-surface text-center shadow-[0_8px_32px_-16px_rgba(32,43,54,0.18)]","aria-busy":R,children:[ev,(0,t.jsxs)("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-line-soft px-5 py-3 text-[12px] sm:px-8",children:[(0,t.jsxs)("span",{className:"font-medium text-ink-soft",children:[".ipynb ",(0,t.jsx)("span",{className:"mx-2 text-muted",children:"→"})," ","pdf"===j?"PDF document":"html"===j?"HTML document":"script"===j?"Python script":"Notebook preview"]}),(0,t.jsxs)("span",{className:"inline-flex items-center gap-1.5 text-[#35644e]",children:[(0,t.jsx)(p.Icon,{name:"shield",size:15})," Local processing"]})]}),(0,t.jsxs)("div",{className:"px-5 py-8 sm:px-8 sm:py-10",children:["colab"===N?(0,t.jsx)(u,{}):null,(0,t.jsx)("p",{className:"mb-2 text-[22px] font-semibold tracking-tight text-ink",children:"Your notebook starts here"}),(0,t.jsx)("p",{className:"mb-6 text-[14px] leading-relaxed text-muted",children:"Open a local file to preview its contents. No account needed."}),(0,t.jsxs)("label",{className:"inline-flex cursor-pointer items-center gap-3 rounded-lg bg-brand px-7 py-3.5 text-[16px] font-semibold text-white transition-colors hover:bg-brand-dark focus-within:outline-3 focus-within:outline-offset-4 focus-within:outline-brand",children:[(0,t.jsx)("input",{type:"file",accept:".ipynb,application/json",className:"sr-only",disabled:R,onChange:e=>{let t=e.target.files?.[0];t&&ea(t),e.target.value=""}}),(0,t.jsx)(y,{size:22,color:"#fff"}),R?"Opening…":"view"===j?"Open .ipynb file":"Select .ipynb file"]}),(0,t.jsx)("p",{className:"mt-4 text-[14px] text-muted",children:"or drop the notebook anywhere on this page"}),ew?(0,t.jsxs)("form",{className:"mx-auto mt-8 flex max-w-xl gap-2",onSubmit:e=>{e.preventDefault(),ed()},children:[(0,t.jsx)("input",{type:"url",value:en,onChange:e=>er(e.target.value),placeholder:"colab"===N?"https://colab.research.google.com/github/user/repo/blob/main/nb.ipynb":"https://github.com/user/repo/blob/main/notebook.ipynb","aria-label":"Link to a notebook",className:"min-w-0 flex-1 rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-muted focus:border-brand focus:outline-none"}),(0,t.jsx)("button",{type:"submit",disabled:R||!en.trim(),className:"shrink-0 rounded-xl border border-line px-5 py-3 text-[15px] font-medium text-ink hover:border-ink/40 disabled:opacity-50",children:"Open link"})]}):null,ew?(0,t.jsx)("p",{className:"mt-3 text-[13px] text-muted",children:"colab"===N?"Works for Colab links that open a GitHub notebook. Drive links need the download step above.":"GitHub, Gist or any public .ipynb address. Your browser fetches it; this site never sees it."}):null,A?(0,t.jsx)("p",{role:"alert",className:"mx-auto mt-6 max-w-md rounded-lg border border-[#f3d0d0] bg-[#fdf2f2] px-4 py-3 text-[15px] text-[#9b2c2c]",children:A}):null,(0,t.jsxs)("p",{className:"mt-6 text-[14px] text-muted",children:["See the result first. "," ",(0,t.jsx)("button",{type:"button",disabled:R,onClick:()=>void el(),className:"font-medium text-brand-dark underline underline-offset-2 hover:text-brand",children:"Try a sample"})]})]}),(0,t.jsxs)("div",{className:"border-t border-line-soft bg-bg/60 px-5 py-3.5 text-[12px] leading-relaxed text-muted",children:["Your file is processed in this browser and is never uploaded."," ",(0,t.jsx)(c.default,{href:"/privacy",className:"font-medium text-ink-soft underline underline-offset-2 hover:text-brand-dark",children:"Privacy details"})]})]})},"RadioGroup",0,v,"UploadMark",0,y])},75679,62807,51514,e=>{"use strict";e.s(["track",0,function(e,t){window.plausible?.(e,t?{props:t}:void 0)}],75679);var t=e.i(71645);e.s(["useFileDrop",0,function(e){let[n,r]=(0,t.useState)(!1);return(0,t.useEffect)(()=>{let t=0,n=e=>{e.dataTransfer?.types.includes("Files")&&(t+=1,r(!0))},o=()=>{0===(t=Math.max(0,t-1))&&r(!1)},s=e=>e.preventDefault(),a=n=>{n.preventDefault(),t=0,r(!1);let o=n.dataTransfer?.files?.[0];o&&e(o)};return window.addEventListener("dragenter",n),window.addEventListener("dragleave",o),window.addEventListener("dragover",s),window.addEventListener("drop",a),()=>{window.removeEventListener("dragenter",n),window.removeEventListener("dragleave",o),window.removeEventListener("dragover",s),window.removeEventListener("drop",a)}},[e]),n}],62807);var n=e.i(43476);let r={markdown:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),(0,n.jsx)("path",{d:"M7 15v-6l2.5 3L12 9v6M16 9v6m0 0-2-2m2 2 2-2"})]}),code:(0,n.jsx)("path",{d:"m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14"}),math:(0,n.jsx)("path",{d:"M5 4h14L11 12l8 8H5l6-8Z"}),plots:(0,n.jsx)("path",{d:"M4 20V4m0 16h16M8 16v-5m4 5V8m4 8v-3"}),shield:(0,n.jsx)("path",{d:"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Zm-3 9 2 2 4-4"}),user:(0,n.jsx)("path",{d:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9a8 8 0 0 1 16 0"}),bolt:(0,n.jsx)("path",{d:"M13 2 4 14h7l-1 8 9-12h-7l1-8Z"})};e.s(["Icon",0,function({name:e,size:t=24}){return(0,n.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:r[e]})}],51514)},69312,88382,e=>{"use strict";let t=`
/* ---- rendered notebook document ---- */

.nb-doc {
  font-size: 14px;
  line-height: 1.65;
  color: var(--ink);
}

.nb-cell + .nb-cell {
  margin-top: 1.25rem;
}

.nb-prompt {
  font-family: var(--font-mono-code), ui-monospace, monospace;
  font-size: 11px;
  color: var(--muted);
  margin-bottom: 4px;
}

.nb-md h1,
.nb-md h2,
.nb-md h3,
.nb-md h4 {
  font-weight: 500;
  line-height: 1.3;
  margin: 1.25em 0 0.5em;
  break-after: avoid;
  scroll-margin-top: 80px;
}

.nb-md h1 {
  font-size: 1.75em;
}
.nb-md h2 {
  font-size: 1.4em;
}
.nb-md h3 {
  font-size: 1.15em;
}
.nb-md h4 {
  font-size: 1em;
}
.nb-md > *:first-child {
  margin-top: 0;
}

.nb-md p {
  margin: 0.75em 0;
}

.nb-md ul,
.nb-md ol {
  margin: 0.75em 0;
  padding-left: 1.5em;
}

.nb-md ul {
  list-style: disc;
}
.nb-md ol {
  list-style: decimal;
}

.nb-md blockquote {
  border-left: 3px solid var(--line);
  padding-left: 0.9em;
  color: var(--muted);
  margin: 0.75em 0;
}

.nb-md a {
  color: var(--brand-dark);
  text-decoration: underline;
}

.nb-md img {
  max-width: 100%;
}

.nb-md code {
  font-family: var(--font-mono-code), ui-monospace, monospace;
  font-size: 0.875em;
  background: var(--code-bg);
  border-radius: 4px;
  padding: 0.1em 0.35em;
}

.nb-md pre code {
  background: none;
  padding: 0;
}

.nb-md table,
.nb-out table {
  border-collapse: collapse;
  font-size: 0.85em;
  margin: 0.5em 0;
}

.nb-md th,
.nb-md td,
.nb-out th,
.nb-out td {
  border: 1px solid var(--line);
  padding: 4px 10px;
  text-align: right;
}

.nb-md th,
.nb-out th {
  background: var(--code-bg);
  font-weight: 500;
}

.nb-code {
  background: var(--code-bg);
  border: 1px solid var(--line-soft);
  border-left: 3px solid var(--brand-line);
  border-radius: 6px;
  padding: 10px 14px;
  overflow-x: auto;
}

.nb-code pre,
.nb-md pre {
  font-family: var(--font-mono-code), ui-monospace, monospace;
  font-size: 12.5px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
  tab-size: 4;
}

.nb-md pre {
  background: var(--code-bg);
  border: 1px solid var(--line-soft);
  border-radius: 6px;
  padding: 10px 14px;
  margin: 0.75em 0;
}

.nb-out {
  margin-top: 8px;
  font-size: 12.5px;
  break-inside: avoid;
}

.nb-out pre {
  font-family: var(--font-mono-code), ui-monospace, monospace;
  font-size: 12.5px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--ink-soft);
  padding: 2px 0;
}

/* KaTeX draws stretchy arrows and wide hats with its own tiny <svg>s, sized in em by its
   stylesheet; forcing height: auto on those collapses them. */
.nb-out img,
.nb-out svg:not(.katex *) {
  max-width: 100%;
  height: auto;
}

/* Wide DataFrames scroll sideways on screen; for paper the Converter measures each one and
   sets --nb-zoom so it shrinks to the page width instead of being cut off. */
.nb-table {
  max-width: 100%;
  overflow-x: auto;
}

@media print {
  .nb-table {
    overflow: visible;
  }
  .nb-table table {
    zoom: var(--nb-zoom, 1);
  }
}

.nb-out-error {
  background: #fdf2f2;
  border: 1px solid #f3d0d0;
  border-radius: 6px;
  padding: 8px 12px;
}

.nb-out-error pre {
  color: #9b2c2c;
}

.nb-fold {
  display: block;
  color: var(--muted);
  font-style: italic;
  padding: 2px 0;
}

.nb-missing {
  display: inline-block;
  border: 1px dashed var(--line);
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 12.5px;
  color: var(--muted);
}

.nb-tex-raw {
  font-family: var(--font-mono-code), ui-monospace, monospace;
  font-size: 0.875em;
  color: var(--muted);
  background: var(--code-bg);
  border-radius: 4px;
  padding: 0.15em 0.4em;
  white-space: pre-wrap;
}

.nb-out-stderr {
  background: #fdf6ee;
  border-radius: 6px;
  padding: 4px 10px;
}

/* The script preview on /ipynb-to-py: one code block standing in for the whole document. */
.nb-script {
  font-family: var(--font-mono-code), ui-monospace, monospace;
  font-size: 12.5px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
  tab-size: 4;
  color: var(--ink);
}

/* highlight.js tokens, tuned warm */
.hljs-comment,
.hljs-quote {
  color: #8a827a;
  font-style: italic;
}
.hljs-keyword,
.hljs-selector-tag,
.hljs-literal,
.hljs-built_in {
  color: #a0522d;
}
.hljs-string,
.hljs-doctag,
.hljs-regexp {
  color: #4c7a3f;
}
.hljs-number,
.hljs-symbol {
  color: #1f6f8b;
}
.hljs-title,
.hljs-title.function_,
.hljs-section {
  color: #2f5fa8;
}
.hljs-attr,
.hljs-attribute,
.hljs-variable,
.hljs-params {
  color: #6b4e9b;
}
.hljs-meta {
  color: #8a827a;
}
`,n=`
:root {
  --bg: #f5f5fa;
  --surface: #ffffff;
  --ink: #33333b;
  --ink-soft: #47474f;
  --muted: #707078;
  --line: #d6d6df;
  --line-soft: #e8e8ef;
  --brand: #f37726;
  --brand-dark: #d8621a;
  --brand-line: #f5a76c;
  --code-bg: #f5f5fa;
  --font-mono-code: ui-monospace, "Cascadia Mono", "SF Mono", Menlo, Consolas, monospace;
}
html {
  background: var(--bg);
}
body {
  margin: 0;
  padding: 40px 20px;
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color: var(--ink-soft);
}
.nb-page {
  max-width: 900px;
  margin: 0 auto;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 40px;
}
@media (max-width: 640px) {
  body { padding: 16px 8px; }
  .nb-page { padding: 20px 16px; }
}
@media print {
  html { background: #fff; }
  body { padding: 0; }
  .nb-page { max-width: none; border: 0; border-radius: 0; padding: 0; }
}
`;function r(e){return`<div class="nb-doc">
${e}
</div>`}e.s(["downloadText",0,function(e,t,n="text/html"){let r=URL.createObjectURL(new Blob([t],{type:`${n};charset=utf-8`})),o=document.createElement("a");o.href=r,o.download=e,document.body.append(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e3)},"fragmentHtml",0,r,"standaloneHtml",0,function(e,o){let s=o.includes('class="katex')?`
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.18.7/dist/katex.min.css">`:"";return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</title>
<meta name="generator" content="pythonconverter.app">${s}
<style>${n}${t}</style>
</head>
<body>
<main class="nb-page">
${r(o)}
</main>
</body>
</html>
`}],69312);let o=null;e.s(["setPendingFile",0,function(e){o=e},"takePendingFile",0,function(){let e=o;return o=null,e}],88382)},53725,e=>{"use strict";let t=/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/(?:blob|raw)\/(.+)$/i,n=/^https?:\/\/gist\.github\.com\/([^/]+)\/([0-9a-f]+)\/?(?:#.*)?$/i,r=/^https?:\/\/colab\.research\.google\.com\/github\/([^/]+)\/([^/]+)\/blob\/(.+)$/i,o=/^https?:\/\/colab\.research\.google\.com\/(?:drive|notebook)/i;async function s(e){let s,a,i;if(!/^https?:\/\//i.test(e.trim()))throw Error("That doesn't look like a link. Paste the full address, starting with https://");if(o.test(e.trim()))throw Error("That notebook is on Google Drive, which only you can read. In Colab choose File → Download → Download .ipynb, then open that file here.");let l=function(e){let o=e.trim(),s=r.exec(o);if(s){let[,e,t,n]=s;return`https://raw.githubusercontent.com/${e}/${t}/${n.split(/[?#]/)[0]}`}let a=t.exec(o);if(a){let[,e,t,n]=a;return`https://raw.githubusercontent.com/${e}/${t}/${n.split("?")[0]}`}let i=n.exec(o);if(i){let[,e,t]=i;return`https://gist.githubusercontent.com/${e}/${t}/raw`}return o}(e);try{s=await fetch(l,{mode:"cors"})}catch{throw Error("That site doesn't let a browser fetch the file directly. Download the .ipynb and open it here instead.")}if(404===s.status)throw Error("Nothing at that address. Private repositories can't be read this way — download the file and open it here.");if(!s.ok)throw Error(`The server answered ${s.status} for that link.`);return new File([await s.blob()],("raw"===(a=l.split("?")[0].split("#")[0].split("/").filter(Boolean)).at(-1)&&a.pop(),i=decodeURIComponent(a.pop()??"notebook"),/\.ipynb$/i.test(i)?i:`${i}.ipynb`),{type:"application/json"})}e.s(["fetchNotebookFile",0,s])},30381,e=>{e.v(t=>Promise.all(["static/chunks/302pp0et84cn8.js"].map(t=>e.l(t))).then(()=>t(52520)))},57962,e=>{"use strict";e.s(["defaultScriptOptions",0,{markers:"percent",markdown:"comment",magics:"comment"}])},64617,e=>{e.v(t=>Promise.all(["static/chunks/3awtg4lz_ifki.js","static/chunks/302pp0et84cn8.js"].map(t=>e.l(t))).then(()=>t(55178)))}]);