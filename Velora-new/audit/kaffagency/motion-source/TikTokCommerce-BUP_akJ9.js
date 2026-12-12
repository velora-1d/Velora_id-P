import{c as s,u as g,a as b,j as t,L as k,P as d,e as x,T as v}from"./index-CBvniE1N.js";import{S as j}from"./ServicePage-CbfyFUXV.js";import{S as C}from"./pageContent-BEHUX7Nv.js";import{Z as L}from"./zap-DTcJdmQ-.js";import{U as S}from"./user-plus-DhoxXwle.js";import{B as T}from"./bar-chart-3-CBsuwbsf.js";import{P as w}from"./percent-Xb45BLxt.js";import"./PageHero-D25C8Sgf.js";import"./CursorGlow-DclbvcQh.js";import"./motion-BsbMllcI.js";import"./chevron-right-B7Xt9U_6.js";import"./SectionHeading-6w7UZXlV.js";import"./SpotlightGroup-D6DQizKe.js";import"./ContentSections-Br0cVsgo.js";import"./FaqAccordion-BpJka11g.js";import"./check-L0rEljEJ.js";/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=s("Package",[["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=s("PlayCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"10 8 16 12 10 16 10 8",key:"1cimsy"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=s("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P=s("ShoppingBag",[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=s("Video",[["path",{d:"m22 8-6 4 6 4V8Z",key:"50v9me"}],["rect",{width:"14",height:"12",x:"2",y:"6",rx:"2",ry:"2",key:"1rqjg6"}]]),n=i=>Array.from({length:i},(m,o)=>o+1),l=x.find(i=>i.path===d.tiktokCommerce),M=C.tiktokCommerce.id.blocks.findIndex(i=>i.heading.startsWith("Jasa live TikTok Shop")),V={id:{creatorsBefore:"Butuh konten jualan dari kreator di luar sesi live? Lihat layanan ",creatorsLink:"agency konten kreator",creatorsAfter:" kami.",adsBefore:"Sesi live dan video yang performanya baik bisa diperkuat dengan TikTok Ads lewat layanan ",adsLink:"digital campaign",adsAfter:"."},en:{creatorsBefore:"Need sales content from creators outside live sessions? See our ",creatorsLink:"content creator agency",creatorsAfter:" service.",adsBefore:"Live sessions and videos that perform well can be boosted with TikTok Ads through our ",adsLink:"digital campaign service",adsAfter:"."}};function Q(){const{t:i,language:m}=g(),o=b(),e=a=>i(`tiktokCommerce.${a}`),r=V[m],p="font-semibold text-primary-dark underline underline-offset-2",h=[["shop",t.jsx(P,{}),6],["content",t.jsx(I,{}),5],["ugc",t.jsx(L,{}),4],["live",t.jsx($,{}),5],["creator",t.jsx(S,{}),4],["analytics",t.jsx(T,{}),4]],u=[t.jsx(v,{}),t.jsx(A,{}),t.jsx(w,{}),t.jsx(B,{})];return t.jsx(j,{service:"tiktokCommerce",icon:"shop",cardIndex:2,trackId:"tiktok_commerce",h1:i("seo.h1.tiktokCommerce"),tagline:e("hero.tagline"),subtitle:e("hero.subtitle"),updated:l==null?void 0:l.updated,cta:e("hero.cta"),ctaSecondary:e("hero.ctaSecondary"),stats:n(4).map(a=>({number:e(`overview.stat${a}.number`),label:e(`overview.stat${a}.label`)})),overview:{title:e("overview.title"),description:e("overview.description")},idealClient:{title:e("idealClient.title"),points:n(6).map(a=>e(`idealClient.point${a}`))},tabs:{title:e("included.title"),subtitle:e("included.subtitle"),items:h.map(([a,c,y])=>({label:e(`tabs.${a}.label`),title:e(`tabs.${a}.title`),icon:c,items:n(y).map(f=>e(`tabs.${a}.item${f}`))}))},metrics:{title:e("metrics.title"),subtitle:e("metrics.subtitle"),items:u.map((a,c)=>({icon:a,label:e(`metrics.metric${c+1}.label`),description:e(`metrics.metric${c+1}.description`)}))},blockExtras:{[M]:t.jsxs("div",{className:"mt-5 grid gap-2 text-[15px] leading-relaxed text-[color:var(--muted)]",children:[t.jsxs("p",{children:[r.creatorsBefore,t.jsx(k,{to:o(d.kontenKreator),className:p,children:r.creatorsLink}),r.creatorsAfter]}),t.jsxs("p",{children:[r.adsBefore,t.jsx(k,{to:o(d.digitalCampaign),className:p,children:r.adsLink}),r.adsAfter]})]})},faqs:n(5).map(a=>({q:e(`faq.q${a}`),a:e(`faq.a${a}`)})),closing:{title:e("cta.title"),body:e("cta.subtitle"),button:e("cta.button")}})}export{Q as default};
