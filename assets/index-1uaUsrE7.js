(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))i(h);new MutationObserver(h=>{for(const c of h)if(c.type==="childList")for(const a of c.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(h){const c={};return h.integrity&&(c.integrity=h.integrity),h.referrerPolicy&&(c.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?c.credentials="include":h.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function i(h){if(h.ep)return;h.ep=!0;const c=n(h);fetch(h.href,c)}})();const Un=new Set(["battery","capacityMah","energyMj"]);function $n(t,e){return Un.has(t)?void 0:e}const Rn={"battery depleted":"Nút mất nguồn","battery depleted / reset required":"Nút mất nguồn · cần đặt lại mô phỏng","statistics and battery":"Đặt lại mô phỏng"};function dn(t){return Object.hasOwn(Rn,t)?Rn[t]:t}const xn=3,Sn=["Lưới 3×3 có vật cản","Lưới 4×3","Hẻm núi cổ chai","Lưới 3×3"],Kt=[162,29,420,162];function At(t,e,n,i,h=" dB",c=.5,a=0){return`<label class="lab-slider" for="${t}"><span>${e}</span><output id="${t}-value" for="${t}">${i}${h}</output><input id="${t}" type="range" min="${a}" max="${n}" step="${c}" value="${i}"></label>`}const zn=`
<div class="experiment-settings">
  <details class="panel settings-group" open>
    <summary>Bản đồ &amp; vật lý</summary>
    <div class="settings-body">
      <label>Bản đồ<select id="preset">${Sn.map((t,e)=>`<option value="${e}"${e===xn?" selected":""}>${t}</option>`).join("")}</select></label>
      <label class="toggle"><input id="walls" type="checkbox" checked> Tính suy hao vật cản</label>
      <label class="toggle"><input id="snap-grid" type="checkbox"> Bắt lưới 100 m</label>
      <button id="reset-map" type="button">Khôi phục bản đồ mẫu</button>
    </div>
  </details>
  <details class="panel settings-group">
    <summary>Kênh truyền &amp; nhiễu</summary>
    <div class="settings-body">
      <div class="settings-pair">
        <label>Hệ số trải phổ<select id="sf"><option value="8">SF8</option><option value="9">SF9</option></select></label>
        <label title="MAC gốc dùng cơ chế của từng giao thức. MAC chuẩn hóa dùng cùng công thức lùi ngẫu nhiên khi phát lan để so sánh định tuyến.">Chế độ MAC<select id="mac-mode"><option value="native">MAC gốc</option><option value="normalized">MAC chuẩn hóa</option></select></label>
      </div>
      <label class="toggle"><input id="scheduled-mac" type="checkbox"> Chia khe phát (TDMA)</label>
      <div class="rf-presets" aria-label="Cài đặt nhiễu nhanh"><button type="button" data-rf="clear">Trời quang</button><button type="button" data-rf="storm">Mưa bão</button><button type="button" data-rf="heavy">Nhiễu nặng</button></div>
      ${At("environment","Suy hao môi trường",15,0)}
      ${At("impulse","Xác suất nhiễu xung",30,0,"%",1)}
      ${At("sigma","Độ lệch che khuất σ",15,3)}
      ${At("asymmetry","Bất đối xứng kênh",15,0)}
      <div class="settings-pair seed-row"><label>Seed<input id="seed" type="number" min="0" max="4294967295" step="1" value="${Kt[xn]}"></label><button id="random-seed" type="button">Seed ngẫu nhiên</button></div>
      <button id="reset-rf" type="button">Khôi phục kênh truyền</button>
    </div>
  </details>
  <details class="panel settings-group" id="protocol-settings">
    <summary id="protocol-settings-title">Cấu hình giao thức</summary>
    <div class="settings-body">
      <div class="protocol-setting" data-protocol-settings="proposed">
        <p>Tính tuyến đi và tuyến về riêng. Mỗi chặng đã đo được chấm theo số lần truyền kỳ vọng × thời gian phát gói.</p>
      </div>
      <div class="protocol-setting" data-protocol-settings="meshcore" hidden>
        ${At("meshcore-rx-delay","Hệ số chờ xử lý khi thu",20,0,"")}
        <label class="toggle" title="Mặc định tắt theo firmware. Nút vẫn hoãn phát khi đang thu gói."><input id="meshcore-cad" type="checkbox"> Dò kênh chủ động (CAD)</label>
      </div>
      <div class="protocol-setting" data-protocol-settings="meshtastic" hidden>${At("hop-limit","Giới hạn chặng",7,3," chặng",1,3)}</div>
      <p class="protocol-setting" data-protocol-settings="aodv" hidden>Tuyến được thiết lập theo yêu cầu và cập nhật tại từng nút.</p>
    </div>
  </details>
  
</div>`,Qn=`
<div class="dock-playback" aria-label="Điều khiển phát lại">
  <div class="playback-buttons">
    <button id="play" class="primary" type="button">Phát</button>
    <button id="step-prev" type="button" title="Về sự kiện trước">← Bước lùi</button>
    <button id="step" type="button" title="Tới sự kiện kế tiếp">Bước tiếp →</button>
    <button id="reset-playback" type="button" title="Về đầu dòng thời gian">Về đầu</button>
  </div>
  <div class="playback-options">
    <div class="toggle">
      <label for="speed">Tốc độ</label>
      <input id="speed" type="range" min="0.1" max="1" step="0.1" value="1" aria-valuetext="1×">
      <output id="speed-value" for="speed" aria-hidden="true">1×</output>
    </div>
    <label class="toggle"><input id="step-mode" type="checkbox"> Từng bước</label>
    <label class="toggle"><input id="skip-idle" type="checkbox"> Tua khoảng trống</label>
  </div>
  <div class="scrub"><input id="timeline" type="range" min="0" max="0" value="0" step="1" aria-label="Tua thời gian ảo"><output id="clock" for="timeline">0.000 ms</output></div>
</div>`,Nn=new Set(["LINKS","TRANSACTION","BACKOFF","WATCH","WATCH_CLEAR","WATCH_EXPIRE","STATE_VIEW"]),st=t=>t.route_type==="FLOOD"||t.route_type==="MANAGED_FLOODING"||t.kind?.startsWith("FLOOD")||t.kind==="AODV_RREQ",Ct=(t,e,n)=>Math.max(0,Math.min(1,(t-e)/Math.max(1,n-e))),Dn=t=>`${t.attempt}/${t.kind}/${!!t.syncBackup}/${t.failed??""}${t.kind==="LINK_ACK"?`/${t.node}/${t.peer}`:""}`,Tn=t=>t.pathId===1||t.syncBackup?"Backup":t.pathId===2?"Cứu hộ":"Primary";function Wn(t,e){const n=e?.events??[],i=new Map,h=new Map,c=new Map,a=new Map,d=new Map,r=[],s=[],m=o=>`${o.node}/${o.attempt}/${o.kind}/${o.path?.join(",")}`;for(const o of n){const{at:R,node:x,transmissionId:f,waitId:C}=o;if(o.event==="BACKOFF"&&o.until!=null){const b={event:o,ends:o.until};h.set(m(o),b),s.push(b)}if(o.event==="TX"&&o.until!=null&&f!=null){const b=h.get(m(o));b&&(b.ends=R);const A=Dn(o);let S=d.get(A)??[];if(o.route_type==="NEXT_HOP"&&o.peer!=null)S=[x,o.peer];else if(!st(o)&&!S.length&&o.peer!=null){const P=o.kind==="AT_RESP"||o.kind==="RERR"||o.kind==="ROUTE_SYNC"||o.kind==="AODV_RREP"||o.kind==="AODV_LL_ACK"||o.kind==="ROUTE_ACK";S=[x,...o.path??[],o.kind==="LINK_ACK"?o.peer:P?0:t.nodes.length-1],d.set(A,S)}i.set(f,{tx:o,ends:o.until,decoded:[],branch:b?.event.branchIndex??1,route:S,hop:Math.max(1,S.indexOf(x)+1),hops:Math.max(1,S.length-1)})}if(f!=null){const b=i.get(f);b&&o.event==="RX"&&b.decoded.push(o),b&&o.event==="ABORT"&&(b.ends=R)}if(o.event==="WATCH"&&o.until!=null&&C!=null){const b={event:o,ends:o.until};r.push(b),c.set(C,b)}if(o.event==="COLLECT"&&o.until!=null){const b={event:o,ends:o.until};a.set(x,b),s.push(b)}if((o.event==="OVERHEARD"||o.event==="WATCH_EXPIRE")&&C!=null){const b=c.get(C);b&&(b.ends=R,b.outcome=o,c.delete(C))}if(o.event==="WATCH_CLEAR"||o.event==="NODE"&&o.down)for(const[b,A]of c)(o.event==="WATCH_CLEAR"||A.event.node===x)&&(A.ends=Math.min(R,A.ends),c.delete(b));if(o.event==="COLLECT"&&o.primary){const b=a.get(x);b&&(b.ends=R),a.delete(x)}}const u=[...i.values()];return{origin:t,events:n,transmissions:u,rings:s,waits:r,routes:d,protocol:e?.protocol,activity:[...u.map(o=>({start:o.tx.at,end:o.ends})),...r.map(o=>({start:o.event.at,end:o.ends})),...s.filter(o=>o.event.event==="BACKOFF").map(o=>({start:o.event.at,end:o.ends}))]}}function Zn(t,e){const n=Math.round(e*1e3),i=t.origin.nodes.map(l=>({...l})),h=[...t.origin.walls],c=new Map,a=new Map,d=new Map,r=new Map,s=new Map,m=new Map,u=new Map,o=new Map;let R,x,f=0,C,b,A,S,P,N,v;for(const l of t.events){if(l.at>n)break;if(l.event==="TRANSACTION"&&(v=l.transactionTag,N=l.at,P=void 0,b=void 0,A=void 0,R=void 0,d.clear()),(l.event==="DONE"||l.event==="FAILED")&&(P=l),l.event==="LINKS"&&(S=l),l.nodeUpdates)for(const[V,Y]of l.nodeUpdates)m.set(V,Y);if(l.batteryLevels)for(const[V,Y]of l.batteryLevels.entries())i[V].battery=Y;if(l.directRetries!=null&&(f=l.directRetries),l.routeCosts&&(x=l),l.halmrSample&&n-l.at<=6e8){const{link:V,sf:Y,cr:g}=l.halmrSample;o.set(`${V.join("/")}/${Y}/${g}`,l)}if(l.event==="RERR_ACCEPT"&&l.halmrFailedLink&&(R=l),l.kind&&(l.event==="RX"||l.event==="TX")&&u.set(l.node,l),["CANCEL_REBROADCAST","NEXT_HOP_FALLBACK","CAD_BUSY","CAD_TIMEOUT"].includes(l.event)&&(s.set(l.node,l),n-l.at<7e5&&r.set(l.node,l)),l.event==="ROUTE"&&((l.detail==="using promoted backup route"||l.detail==="HALMR using validated standby route")&&C?.primary&&C.backup&&(A=C),C=l),l.event==="COLLECT"&&l.primary&&(b=l),l.wall&&h.push(l.wall),l.event==="NODE"){const V=i[l.node];l.point&&(V.point=l.point),l.battery!=null&&(V.battery=l.battery),l.down!=null&&(V.down=l.down),!l.down&&l.detail==="manual restore"&&d.delete(l.node)}l.event==="COLLISION"&&n-l.at<4e5&&c.set(l.node,l),l.event==="DROP"&&n-l.at<45e4&&(!l.detail.startsWith("outside")||!a.has(l.node))&&a.set(l.node,l),l.event==="WATCH_EXPIRE"&&l.cr===4&&l.peer!=null&&d.set(l.peer,l),l.event==="SUSPECT_NODE"&&l.suspectNodeId!=null&&!d.has(l.suspectNodeId)&&d.set(l.suspectNodeId,l)}const I=t.protocol==="meshtastic"?[0]:void 0;if(I){const l=i.length-1;for(;I.at(-1)!==l;){const V=I.at(-1),Y=m.get(V)?.meshtasticNextHops?.find(([g])=>g===l)?.[1];if(Y==null||Y===0||!i[Y]||I.includes(Y))break;I.push(Y)}}const F=t.protocol!=="proposed"||!P,D=t.transmissions.filter(l=>F&&l.tx.at<=n&&n<l.ends),K=t.transmissions.filter(l=>!st(l.tx)&&l.tx.tag===v&&l.decoded.some(V=>V.node===l.tx.peer&&V.at<=n&&n-V.at<12e5)),W=[...t.rings,...t.waits].filter(l=>F&&l.event.at>=(N??0)&&!i[l.event.node].down&&l.event.at<=n&&(n<l.ends||l.outcome!=null&&n-l.ends<25e4&&(l.outcome.event==="OVERHEARD"||l.event.cr===1))),mt=D.filter(l=>!st(l.tx)),wt=W.filter(l=>l.event.event==="WATCH"),it=new Set([...mt.flatMap(l=>l.route),...wt.flatMap(l=>t.routes.get(Dn(l.event))??[l.event.node,l.event.peer])]),J=b&&n-b.at<3e5&&!P?b:void 0;return{at:n,nodes:i,walls:h,links:S?.links??[],rangeM:S?.rangeM??3e3,routes:C,flashing:J,lastSwitch:A,flights:D,trails:K,rings:W,corridor:it,collisions:c,drops:a,suspects:d,done:P,tag:v,transactionAt:N,halmrSamples:o,halmrFailure:R,linkDetails:S?.linkDetails??[],nodeStates:m,nodePackets:u,notices:r,lastNotices:s,scores:x,directRetries:f,meshtasticPath:I,protocol:t.protocol}}function Jn(t){const n=`[${((t.at-(t.transactionAt??0))/1e6).toFixed(2)}s]`;if(t.done&&!t.flights.length){const s=t.done.at-(t.done.transactionStarted??t.transactionAt??0);return`${t.done.event==="DONE"?"Hoàn tất":"Giao dịch thất bại"} (${(s/1e6).toFixed(2)} s)`}if(t.tag==null)return"Sẵn sàng";const i=s=>s.slice(0,4).map(m=>t.nodes[m].id).join(", ")+(s.length>4?` +${s.length-4}`:""),h=t.flights.find(s=>!st(s.tx))??t.flights[0],c=t.rings.filter(s=>s.event.event==="BACKOFF"),a=t.rings.find(s=>s.event.event==="COLLECT"),d=t.rings.filter(s=>s.event.event==="WATCH"&&t.at<s.ends),r=[];if(h){const s=h.tx,m=s.kind?.replace(/^AODV_/,"");if(st(s)){const u=`Phát lan · ${m}`;r.push(`${u} · ${i(t.flights.filter(o=>st(o.tx)).map(o=>o.tx.node))} đang phát`)}else{const u=s.peer==null?"":` → ${t.nodes[s.peer].id}`,o=t.protocol==="proposed"?` (${Tn(s)})`:"",R=t.protocol==="meshcore"?"Theo tuyến":s.route_type==="NEXT_HOP"?"Chỉ định chặng":"Direct";r.push(`${R}${o} · ${m} ${t.nodes[s.node].id}${u}${s.cr===4?" · Thử lại CR 4/8":""}`)}}return c.length&&r.push(`${h?"":`${c[0].event.kind} · `}${i([...new Set(c.map(s=>s.event.node))])} chờ backoff`),a&&r.push(`${a.event.node===0?"Đập":"Trạm"} gom nhánh ${((a.ends-t.at)/1e6).toFixed(2)} s`),d.length&&r.push(`${h?"":`DIRECT (${Tn(d[0].event)}) · `}${d[0].event.detail.includes("explicit")?"Chờ xác nhận chặng":"Nghe lỏm"} · ${i([...new Set(d.map(s=>s.event.node))])}`),t.flashing&&r.push("Trạm đã chọn tuyến đi"),t.collisions.size&&r.unshift(`Va chạm vô tuyến tại ${i([...t.collisions.keys()])}`),`${n} ${r.length?r.join(" | "):"Đang chờ sự kiện tiếp theo"}`}function te(t){const e=[];for(const n of[...t].sort((i,h)=>i.start-h.start)){const i=e.at(-1);i&&n.start<=i.end?i.end=Math.max(i.end,n.end):e.push({...n})}return e}function ne(t,e,n,i){const h=n.find(a=>a.end>t);if(h&&h.start<=t)return Math.min(i,t+e);const c=h?.start??i;return c-t<=1e5?Math.min(i,t+e):Math.min(c-1e5,t+5*e)}const L={direct:"#2456d5",flood:"#7546d8",branch:"#317bb7",retry:"#b74700",error:"#be123c",reply:"#15803d",primary:"#047857",backup:"#a47600",returnRoute:"#2563eb"},dt={x:12e3,y:8e3},Vt=2e5,en=[100,200,500,1e3,2e3,5e3,1e4,2e4,5e4,1e5],$t=Math.PI*2;function An(t,e){return en.find(n=>n*t>=e)??en[en.length-1]}function Gt(t){if(Math.abs(t)>=1e3){const e=t/1e3;return Number.isInteger(e)?`${e} km`:`${e.toFixed(1)} km`}return`${Math.round(t)} m`}function ee(t,e,n){const i=n.x-e.x,h=n.y-e.y,c=i*i+h*h,a=c===0?0:Math.max(0,Math.min(1,((t.x-e.x)*i+(t.y-e.y)*h)/c));return Math.hypot(t.x-(e.x+a*i),t.y-(e.y+a*h))}function jt(t,e=1){return t.cr===4?L.retry:t.kind==="RERR"?L.error:t.requestId!=null?L.reply:st(t)?e===2?L.branch:L.flood:t.kind==="AODV_LL_ACK"?"#087e93":t.kind==="AT_RESP"||t.kind==="AODV_RREP"?L.reply:L.direct}function Cn(t,e,n){return t.hopLimit!=null?`${t.requestId!=null?"ACK":"Gói yêu cầu"} · Còn ${t.hopLimit} chặng`:t.cr===4?"CR 4/8":t.kind==="AT_REQ"?`REQ ${e}/${n}`:t.kind==="AT_RESP"?`RESP ${e}/${n}`:t.kind==="AODV_RREQ"?"RREQ":t.kind==="AODV_RREP"?`RREP ${e}/${n}`:t.kind==="AODV_DATA"?`DATA ${e}/${n}`:t.kind==="AODV_LL_ACK"?"LL ACK":t.kind==="ROUTE_SYNC"?"SYNC":t.kind??"DIRECT"}class ie{constructor(e,n,i){this.canvas=e,this.banner=n,this.handlers=i;const h=e.getContext("2d");if(!h)throw new Error("Trình duyệt không hỗ trợ Canvas 2D.");this.ctx=h,new ResizeObserver(()=>this.paint()).observe(e),e.addEventListener("pointerdown",c=>{if(c.button!==0)return;const a=this.project(c,this.tool==="wall");if(this.tool==="wall"&&this.trace){this.wallDrag={start:a,end:a,initial:a};const r=this.project(c);for(const[s,m]of(this.frame?.walls??[]).entries()){const u=o=>Math.hypot(r.x-o.x,r.y-o.y)*this.transform.scale<11;if(u(m.start)){this.wallDrag={start:m.end,end:a,initial:a,index:s};break}if(u(m.end)){this.wallDrag={start:m.start,end:a,initial:a,index:s};break}}e.setPointerCapture(c.pointerId),this.paint();return}if(!this.trace)return;const d=this.nodeAt(a);if(this.tool==="outage"){d>0&&d<this.trace.origin.nodes.length-1&&this.handlers.dispatch({kind:"toggle",node:d});return}if(this.tool==="add"){d<0&&this.handlers.edit({kind:"add",point:this.project(c,!0)});return}if(this.tool==="erase"){let r=12,s=-1;for(const[m,u]of(this.frame?.walls??[]).entries()){const o=ee(a,u.start,u.end)*this.transform.scale;o<r&&(r=o,s=m)}s!==-1&&this.handlers.edit({kind:"remove-wall",index:s});return}d>=0?this.drag={node:d,clientX:c.clientX,clientY:c.clientY,point:this.frame.nodes[d].point}:(this.pan={x:c.clientX,y:c.clientY,panX:this.view.panX,panY:this.view.panY,moved:!1},e.style.cursor="grabbing"),e.setPointerCapture(c.pointerId)}),e.addEventListener("pointermove",c=>{if(this.cursor=this.project(c,!!(this.drag||this.wallDrag)),this.wallDrag)this.wallDrag.end=this.project(c,!0),this.paint();else if(this.drag)this.drag.point=this.project(c,!0),this.paint();else if(this.pan){const a=c.clientX-this.pan.x,d=c.clientY-this.pan.y;if(Math.hypot(a,d)>5&&(this.pan.moved=!0),!this.pan.moved)return;this.view.panX=this.pan.panX+a,this.view.panY=this.pan.panY+d,this.paint()}else this.paint()}),e.addEventListener("pointerup",c=>{const{drag:a,pan:d,wallDrag:r}=this;if(this.drag=void 0,this.pan=void 0,this.wallDrag=void 0,e.style.cursor="",r){const u=this.project(c,!0);if(Math.hypot(u.x-r.start.x,u.y-r.start.y)*this.transform.scale>=5&&(r.index==null||Math.hypot(u.x-r.initial.x,u.y-r.initial.y)*this.transform.scale>=3)){const o={start:r.start,end:u};this.handlers.edit({kind:"wall",wall:o,index:r.index})}this.paint();return}if(d||!a)return;const s=this.project(c,!0),m=Math.hypot(c.clientX-a.clientX,c.clientY-a.clientY)>5;this.handlers.select(a.node),m&&this.handlers.edit({kind:"move",node:a.node,point:s}),this.paint()}),e.addEventListener("pointercancel",()=>{this.drag=void 0,this.pan=void 0,this.wallDrag=void 0,e.style.cursor="",this.paint()}),e.addEventListener("pointerleave",()=>{!this.drag&&!this.pan&&!this.wallDrag&&(this.cursor=void 0,this.paint())}),e.addEventListener("contextmenu",c=>{if(!this.trace)return;const a=this.project(c),d=this.nodeAt(a);d<0||(c.preventDefault(),d>0&&d<this.trace.origin.nodes.length-1&&this.handlers.dispatch({kind:"toggle",node:d}))}),e.addEventListener("dblclick",()=>this.fit())}canvas;banner;handlers;ctx;playheadMs=0;obstacles=!0;trace;showDrop=!1;showSnr=!1;drag;pan;wallDrag;cursor;tool="select";showCoverage=!1;selected;frame;snapToGrid=!1;view={zoom:1,panX:0,panY:0};transform={scale:1,offsetX:0,offsetY:0};setTool(e){this.tool=e,this.drag=void 0,this.pan=void 0,this.wallDrag=void 0,this.canvas.dataset.tool=e,this.paint()}setSnap(e){this.snapToGrid=e,this.paint()}fit(){const e=this.canvas.clientWidth,n=this.canvas.clientHeight;if(!this.trace||!e||!n){this.view={zoom:1,panX:0,panY:0},this.paint();return}const i=this.frame,h=i.nodes.map(N=>N.point);for(const N of i.walls)h.push(N.start,N.end);if(h.length===0){this.view={zoom:1,panX:0,panY:0},this.paint();return}let c=1/0,a=-1/0,d=1/0,r=-1/0;for(const N of h)N.x<c&&(c=N.x),N.x>a&&(a=N.x),N.y<d&&(d=N.y),N.y>r&&(r=N.y);const s=Math.max(1e3,a-c),m=Math.max(1e3,r-d),u=Math.max(400,s*.14),o=Math.max(400,m*.14),R=Math.min((e-42)/dt.x,(n-34)/dt.y),x=Math.min((e-42)/(s+u*2),(n-44)/(m+o*2)),f=Math.max(.05,Math.min(20,x/R)),C=R*f,b=(c+a)/2,A=(d+r)/2,S=(e-dt.x*R)/2,P=(n-dt.y*R)/2;this.view={zoom:f,panX:e/2-b*C-S,panY:n/2-A*C-P},this.paint()}zoomBy(e){this.zoomAt(this.canvas.clientWidth/2,this.canvas.clientHeight/2,e)}zoomAt(e,n,i){const h=Math.max(.05,Math.min(20,this.view.zoom*i)),c=h/this.view.zoom,{offsetX:a,offsetY:d}=this.transform;this.view={zoom:h,panX:this.view.panX+(e-a)*(1-c),panY:this.view.panY+(n-d)*(1-c)},this.paint()}nodeAt(e){if(!this.trace)return-1;const{nodes:n}=this.frame;return n.findIndex(i=>Math.hypot(i.point.x-e.x,i.point.y-e.y)*this.transform.scale<16)}render(e,n,i){(this.trace!==e||this.playheadMs!==n)&&(this.frame=Zn(e,n)),this.trace=e,this.playheadMs=n,this.obstacles=i.walls,this.showDrop=i.drop,this.showSnr=i.snr,this.showCoverage=i.coverage,this.selected=i.selected,this.paint()}project(e,n=!1){const i=this.canvas.getBoundingClientRect(),{scale:h,offsetX:c,offsetY:a}=this.transform;let d=(e.clientX-i.left-c)/h,r=(e.clientY-i.top-a)/h;return n&&this.snapToGrid&&(d=Math.round(d/100)*100,r=Math.round(r/100)*100),{x:Math.max(-Vt,Math.min(Vt,d)),y:Math.max(-Vt,Math.min(Vt,r))}}drawGrid(e,n){const{ctx:i}=this,{scale:h,offsetX:c,offsetY:a}=this.transform,d=An(h,64),r=-c/h,s=(e-c)/h,m=-a/h,u=(n-a)/h,o=Math.floor(r/d)*d,R=Math.floor(m/d)*d;i.save(),i.lineWidth=1,i.font="9px ui-monospace, monospace",i.fillStyle="#8fa3b8";for(let x=o;x<=s;x+=d){const f=Math.round(c+x*h)+.5;i.beginPath(),i.moveTo(f,0),i.lineTo(f,n),i.strokeStyle=x===0?"#cddae7":"#edf2f7",i.stroke(),f>28&&f<e-78&&(i.textAlign="center",i.textBaseline="top",i.fillText(Gt(x),f,4))}for(let x=R;x<=u;x+=d){const f=Math.round(a+x*h)+.5;i.beginPath(),i.moveTo(0,f),i.lineTo(e,f),i.strokeStyle=x===0?"#cddae7":"#edf2f7",i.stroke(),f>18&&f<n-42&&(i.textAlign="left",i.textBaseline="middle",i.fillText(Gt(x),5,f-6))}i.restore()}paint(){if(!this.trace)return;const{canvas:e,ctx:n}=this,i=e.clientWidth,h=e.clientHeight;if(!i||!h)return;const c=Math.min(2,window.devicePixelRatio||1);e.width!==Math.round(i*c)&&(e.width=Math.round(i*c)),e.height!==Math.round(h*c)&&(e.height=Math.round(h*c)),n.setTransform(c,0,0,c,0,0),n.clearRect(0,0,i,h);const a=Math.min((i-42)/dt.x,(h-34)/dt.y),d=a*this.view.zoom,r=(i-dt.x*a)/2+this.view.panX,s=(h-dt.y*a)/2+this.view.panY;this.transform={scale:d,offsetX:r,offsetY:s};const m=g=>({x:r+g.x*d,y:s+g.y*d}),u=this.frame,{at:o,walls:R,corridor:x}=u,f=u.nodes.map((g,p)=>p===this.drag?.node?{...g,point:this.drag.point}:g),C=Jn(u);this.banner.textContent!==C&&(this.banner.textContent=C,this.banner.title=C),this.banner.dataset.phase=u.done?.event??(u.flights.length?"TX":"WAIT");const b=f.map(g=>m(g.point)),A=g=>x.size===0||x.has(g),S=(g,p)=>{n.save(),n.globalAlpha=g,p(),n.restore()};this.drawGrid(i,h);const P=(g,p,y,k=[])=>{n.beginPath();for(const[O,{x:B,y:w}]of g.entries())O===0?n.moveTo(B,w):n.lineTo(B,w);n.strokeStyle=p,n.lineWidth=y,n.setLineDash(k),n.stroke(),n.setLineDash([])};for(const[g,p]of R.entries()){if(g===this.wallDrag?.index)continue;const y=[m(p.start),m(p.end)];if(P(y,"#e6edf4",12),P(y,this.obstacles?"#63778e":"#aab7c6",3,[3,7]),this.tool==="wall")for(const k of y)n.beginPath(),n.arc(k.x,k.y,4,0,$t),n.fillStyle="#63778e",n.fill()}if(this.wallDrag){const g=m(this.wallDrag.start),p=m(this.wallDrag.end);P([g,p],"#f6e7c1",10),P([g,p],L.backup,2.5,[6,4]);const y=Math.hypot(this.wallDrag.end.x-this.wallDrag.start.x,this.wallDrag.end.y-this.wallDrag.start.y);n.save(),n.font="600 10px ui-monospace, monospace",n.fillStyle=L.backup,n.textAlign="center",n.textBaseline="bottom",n.fillText(Gt(y),(g.x+p.x)/2,(g.y+p.y)/2-6),n.restore()}const N=this.drag?.point??(this.selected==null?void 0:f[this.selected]?.point);if(N&&(this.drag||this.showCoverage)){const g=m(N);n.save(),n.beginPath(),n.arc(g.x,g.y,u.rangeM*d,0,$t),n.fillStyle="rgba(36, 86, 213, 0.05)",n.strokeStyle="rgba(36, 86, 213, 0.45)",n.lineWidth=1.25,n.setLineDash([5,5]),n.fill(),n.stroke(),n.setLineDash([]),n.restore()}const v=An(d,56),I=v*d;P([{x:16,y:h-18},{x:16+I,y:h-18}],"#63778e",1.5),P([{x:16,y:h-22},{x:16,y:h-14}],"#63778e",1.2),P([{x:16+I,y:h-22},{x:16+I,y:h-14}],"#63778e",1.2),n.font="10px system-ui",n.textAlign="left",n.textBaseline="middle",n.fillStyle="#46586e";const F=this.cursor?`  ·  Con trỏ: (${(this.cursor.x/1e3).toFixed(2)}, ${(this.cursor.y/1e3).toFixed(2)}) km${this.snapToGrid?" · Lưới 100m":""}`:"";n.fillText(`${Gt(v)}${F}`,16,h-30),n.textAlign="right",n.fillText(`Tầm phủ danh định ≤ ${(u.rangeM/1e3).toFixed(2)} km`,i-12,h-18);const D=[],K=(g,p)=>({x:(b[g].x+b[p].x)/2,y:(b[g].y+b[p].y)/2});for(const g of u.linkDetails){const{from:p,to:y,wallLossDb:k,rssiForward:O,snrForward:B,rssiReverse:w,snrReverse:_,reachable:U}=g;if(f[p].down||f[y].down||!U&&!k)continue;const G=k>0;if(S(A(p)&&A(y)?1:.3,()=>P([b[p],b[y]],G?"#bd7956":"#c4d4e3",G?1.25:.9,G?[4,5]:[])),!(this.drag?.node===p||this.drag?.node===y)&&(this.showSnr||G&&(this.selected===p||this.selected===y))){const Xt=(B??-1/0)>=(_??-1/0),tt=Xt?B:_,bt=Xt?O:w,Tt=this.showSnr&&tt!=null&&bt!=null?`${bt.toFixed(0)} dBm / ${tt.toFixed(1)} dB`:"",yt=G?`−${k} dB`:"";D.push({point:K(p,y),text:[Tt,yt].filter(Boolean).join(" · "),color:G?"#9a431d":"#536b84",link:!0})}}const W=(g,p,y,k,O=1,B=!1)=>{for(let w=1;w<g.length;w++){const _=g[w-1],U=g[w],G=b[_],lt=b[U],Xt=u.linkDetails.some(tt=>tt.wallLossDb&&(tt.from===_&&tt.to===U||tt.from===U&&tt.to===_));S(O*(A(_)&&A(U)?1:.25),()=>{P([G,lt],p,y,k||f[_].down||f[U].down||Xt?[6,5]:[]);const tt=Math.hypot(lt.x-G.x,lt.y-G.y);if(!B||tt<28)return;const bt=(lt.x-G.x)/tt,Tt=(lt.y-G.y)/tt,yt={x:G.x+.63*(lt.x-G.x),y:G.y+.63*(lt.y-G.y)};P([{x:yt.x-7*bt+3*Tt,y:yt.y-7*Tt-3*bt},yt,{x:yt.x-7*bt-3*Tt,y:yt.y-7*Tt+3*bt}],p,y)})}},mt=(g,p,y,k,O=1)=>{g&&W([0,...g,f.length-1],p,y,k,O)};u.meshtasticPath&&W(u.meshtasticPath,L.primary,3,!1);const wt=u.routes?.detail==="using promoted backup route";u.lastSwitch&&mt(u.lastSwitch.primary,L.primary,1.5,!1,.24);const it=u.routes?.halmrRoutes;if(it?(it.outbound&&W(it.outbound.nodes,L.primary,2.4,!1,1,!0),it.outboundBackup&&W(it.outboundBackup.nodes,L.backup,1.6,!0),it.inbound&&W(it.inbound.nodes,L.returnRoute,2.2,!0,1,!0),it.inboundBackup&&W(it.inboundBackup.nodes,L.returnRoute,1.4,!0,.4)):(mt(u.routes?.primary,wt?L.backup:L.primary,wt?3.2:1.8,wt),mt(u.routes?.backup,L.backup,1.6,!0)),u.flashing){const g=.45+.5*(1-Ct(o,u.flashing.at,u.flashing.at+3e5));mt(u.flashing.primary,L.primary,4,!1,g),mt(u.flashing.backup,L.backup,3.5,!0,g)}const J=(g,p,y,k,O,B=[])=>{n.beginPath(),n.arc(g.x,g.y,p,-Math.PI/2,-Math.PI/2+$t*y),n.setLineDash(B),n.lineWidth=O,n.strokeStyle=k,n.stroke(),n.setLineDash([])};for(const{tx:g,branch:p,decoded:y}of u.flights.filter(k=>st(k.tx))){const k=Ct(o,g.at,g.until),O=b[g.node],B=jt(g,p);D.push({point:O,text:Cn(g,0,0),color:B}),S(.68*(1-k),()=>J(O,Math.max(1,u.rangeM*d*k),1,B,1.45)),S(.36*(1-k),()=>{for(const w of y)P([O,b[w.node]],B,1)})}for(const{tx:g,decoded:p}of u.trails){const y=p.find(O=>O.node===g.peer),k=1-(o-y.at)/12e5;S(.52*k,()=>P([b[g.node],b[y.node]],jt(g),3.4))}for(const g of u.flights.filter(p=>!st(p.tx))){const{tx:p}=g;if(p.peer==null)continue;const y=b[p.node],k=b[p.peer],O=Ct(o,p.at,p.until),B={x:y.x+(k.x-y.x)*O,y:y.y+(k.y-y.y)*O},w=jt(p);n.save(),n.translate(B.x,B.y),n.rotate(Math.atan2(k.y-y.y,k.x-y.x)),n.shadowBlur=9,n.shadowColor=w,n.fillStyle=w,n.beginPath(),typeof n.roundRect=="function"?n.roundRect(-7,-3.5,14,7,3.5):n.rect(-7,-3.5,14,7),n.fill(),n.shadowBlur=0,n.strokeStyle="#fff",n.lineWidth=1,n.stroke(),n.restore(),D.push({point:B,text:Cn(p,g.hop,g.hops),color:w})}const l=new Map;for(const g of u.rings){const{event:p,outcome:y}=g,k=b[p.node],O=y&&o>=g.ends?y.event:void 0,B=Ct(o,p.at,p.until);if(p.event==="COLLECT")J(k,17,1,"#e3eafb",3),J(k,17,1-B,L.direct,2.7),D.push({point:{x:k.x,y:k.y-12},text:`Gom tuyến ${((g.ends-o)/1e6).toFixed(2)}s`,color:L.direct});else if(p.event==="BACKOFF"){const w=p.branchIndex===2?18:13,_=jt(p,p.branchIndex);J(k,w,1,"#e4dfef",1,[2.5,3]),J(k,w,Ct(o,p.at,g.ends),_,1.9,[2.5,3])}else if(O){const w=O==="OVERHEARD"?L.reply:L.retry;S(1-.55*Ct(o,g.ends,g.ends+25e4),()=>J(k,15,1,w,2.2)),O==="OVERHEARD"&&D.push({point:k,text:"✓ OK",color:w})}else{const w=`${p.node}/${p.event}`,_=l.get(w)??0;l.set(w,_+1),J(k,14+4*_,1-B,p.cr===4?L.retry:L.direct,1.9)}}f.forEach((g,p)=>{n.save(),n.globalAlpha=A(p)?1:.25;const{x:y,y:k}=b[p],O=p===0||p===f.length-1,B=g.down?L.error:O?L.primary:"#385c81";this.selected===p&&J({x:y,y:k},13,1,"#2456d5",2),n.beginPath(),n.arc(y,k,O?10:7,0,$t),n.fillStyle=g.down?"#ffe8ef":O?"#e3f5ed":"#eef5ff",n.strokeStyle=B,n.lineWidth=1.7,n.fill(),n.stroke(),n.beginPath(),n.arc(y,k,O?3.5:2.5,0,$t),n.fillStyle=B,n.fill(),n.font="600 11px system-ui",n.textBaseline="middle",n.textAlign="left";const w=O?p===0?"Src · Đập":"Dest · Trạm":`${g.id}${g.down?" · OFFLINE":""}`;n.fillStyle="#132338";const _=y+15+Math.max(n.measureText(w).width,0)<i-6;n.textAlign=_?"left":"right",n.fillText(w,y+(_?15:-15),k-0),!O&&g.down&&(P([{x:y-5,y:k-5},{x:y+5,y:k+5}],L.error,2),P([{x:y-5,y:k+5},{x:y+5,y:k-5}],L.error,2)),n.restore()});const V=({x:g,y:p})=>{P([{x:g-5,y:p-5},{x:g+5,y:p+5}],L.error,2.6),P([{x:g+5,y:p-5},{x:g-5,y:p+5}],L.error,2.6)};for(const[g,p]of u.nodeStates){if(p.cooldownUntilTag==null||u.suspects.has(g))continue;const y=b[g];J(y,12,1,L.error,1.3),D.push({point:y,text:`Nghi hỏng · ${Math.max(0,p.cooldownUntilTag-(u.tag??0))} lượt`,color:L.error})}for(const[g,p]of u.suspects){const y=b[g];J(y,12,1,L.error,1.3),D.push({point:y,text:"Nghi hỏng",color:L.error});const k=o-p.at;k<26e4&&(k<1e5||k>17e4)&&V({x:y.x-11,y:y.y-11})}for(const[g,p]of u.collisions){const y=Math.floor((o-p.at)/1e5)%2?.28:1;S(y,()=>V(b[g]))}if(this.showDrop)for(const[g,p]of u.drops){const y=p.detail.split(" / ")[0],k=y.startsWith("SNR")?"SNR thấp":y.startsWith("outside")?"Ngoài tầm phủ":y;D.push({point:b[g],text:k,color:L.error})}for(const[g,p]of u.notices){const y=p.event==="CANCEL_REBROADCAST"?"Đã hủy phát lặp":p.event==="NEXT_HOP_FALLBACK"?"Quay về phát lan":"CAD · Kênh bận";D.push({point:b[g],text:y,color:L.retry})}const Y=b.map(({x:g,y:p},y)=>({x:g-12,y:p-13,width:y===0||y===b.length-1?90:76,height:28}));n.textAlign="center",n.textBaseline="middle";for(const g of D){n.font=g.link?"9px system-ui":"600 10px system-ui";const p=n.measureText(g.text).width+10,y=15,k=g.link?[[0,0],[0,-12],[0,12],[-20,0],[20,0]]:[[0,-19],[0,19],[-38,0],[38,0],[0,-34],[-38,-19],[38,19]];for(const[O,B]of k){const w=Math.max(3,Math.min(i-p-3,g.point.x+O-p/2)),_=Math.max(3,Math.min(h-y-3,g.point.y+B-y/2));if(!Y.some(U=>w<U.x+U.width&&w+p>U.x&&_<U.y+U.height&&_+y>U.y)){n.fillStyle=g.link?"#ffffffdf":"#fffffff4",n.fillRect(w,_,p,y),n.fillStyle=g.color,n.fillText(g.text,w+p/2,_+y/2),Y.push({x:w,y:_,width:p,height:y});break}}}}}const rt=[{id:"proposed",name:"HALMR V0",shortName:"HALMR V0",subtitle:"Tuyến đi và về riêng · chấm theo số lần truyền và thời gian phát"},{id:"meshcore",name:"MeshCore (75b04ef0)",routingReference:"75b04ef0",shortName:"MeshCore",subtitle:"Học tuyến hai chiều · phát lan rồi gửi theo tuyến"},{id:"meshtastic",name:"Meshtastic (2.8.4)",routingReference:"2.8.4 / 4dc5fee25",shortName:"Meshtastic",subtitle:"Phát lan có kiểm soát · học chặng tại từng nút"},{id:"aodv",name:"AODV-LoRa (RREQ · RREP · RERR)",shortName:"AODV-LoRa",subtitle:"Dò tuyến theo yêu cầu · L2 ACK · RERR · không HELLO"}],he="proposed";function ot(t){return rt.find(e=>e.id===t)??rt[0]}const oe={"collision / capture < 6 dB":"Va chạm do phát chồng. Công suất gói không cao hơn tổng công suất các gói gây nhiễu ít nhất 6 dB",Dedup:"Dedup · Đã xử lý bản sao của lần phát này","SNR below demodulation floor":"SNR dưới ngưỡng giải điều chế","outside radio range":"Ngoài giới hạn tầm phủ","half-duplex / offline":"Nút thu đang phát hoặc mất nguồn","impulse noise":"Nhiễu xung","MeshCore waits before processing a flood frame":"MeshCore giữ gói phát lan trước khi xử lý","MeshCore waits for radio activity":"MeshCore hoãn vì radio đang thu hoặc dò thấy kênh bận","MeshCore forced TX after 4 s of busy channel":"MeshCore chờ quá 4 giây và phát gói","Meshtastic redrew its contention window":"Meshtastic bốc lại thời gian chờ vì kênh bận"},ae=`
<section class="timeline-log" aria-label="Nhật ký sự kiện">
  <div class="log-tools flex flex-wrap items-center justify-between"><h3>Nhật ký sự kiện</h3><select id="filter" aria-label="Lọc nhật ký"><option value="all">Tất cả giao thức đang chạy</option>${rt.map(t=>`<option value="${t.id}">${t.name}</option>`).join("")}<option value="drop">Va chạm / gói rớt</option><option value="collision">Chỉ va chạm vô tuyến</option><option value="dedup">Chỉ Dedup</option></select></div>
  <div class="table-wrap event-table"><table><thead><tr><th>ms</th><th>Giao thức</th><th>Nút</th><th>Sự kiện</th><th>Gói / CR</th><th>Hop / Path</th><th title="Tỷ số tín hiệu trên nhiễu nền, chưa tính các gói phát chồng">SNR nền</th><th>Chi tiết</th></tr></thead><tbody id="events"></tbody></table></div>
</section>`;function ce(t,e,n,i,h,c){const a=document.createDocumentFragment(),d=[];for(let r=e.length-1;r>=0&&d.length<90;r--){const s=e[r];s.event.at>n||Nn.has(s.event.event)||(i==="all"||s.protocol===i||i==="drop"&&["DROP","COLLISION"].includes(s.event.event)||i==="collision"&&s.event.event==="COLLISION"||i==="dedup"&&s.event.event==="DROP"&&(s.event.detail.startsWith("Dedup")||s.event.detail.startsWith("HALMR seen")))&&d.push(s)}for(const{protocol:r,event:s}of d){const m=document.createElement("tr"),u=document.createElement("button");u.textContent=(s.at/1e3).toFixed(3),u.className="time-link",u.addEventListener("click",()=>c(s.at)),m.insertCell().append(u);const o=r==="meshtastic",R=o?s.hopLimit==null?"—":`${s.hopLimit}/${s.hopStart} còn lại`:s.path?`${s.hop} / ${s.path.map(v=>h[v]).join(" → ")||"∅"}`:"—",f={FLOOD:"lan truyền",DIRECT:"theo tuyến",NEXT_HOP:"chỉ định chặng",MANAGED_FLOODING:"phát lan có kiểm soát"}[s.route_type],C=s.kind?o?` · Mã gói ${s.packet_id}${s.requestId==null?"":` · Xác nhận gói ${s.requestId}`} · ${s.bytes} B PHY`:` · Tag ${s.tag} · Time ID ${s.attempt} · Path_ID ${s.pathId} · ${s.bytes} B PHY`:"",b=[s.halmrFailedLink?`cạnh lỗi ${s.halmrFailedLink.map(v=>h[v]).join(" → ")}`:s.failed!=null?`chặng lỗi → ${h[s.failed]}`:"",s.minSnr!=null?`SNR min ${s.minSnr.toFixed(1)} dB`:"","",s.timeouts?`timeout chính/dự phòng ${s.timeouts.map(v=>v==null?"—":`${(v/1e3).toFixed(3)} ms`).join(" / ")}`:"",s.duty!=null?`duty đỉnh ${s.duty.toFixed(3)}%`:"",""].filter(Boolean).join(" · "),A=s.snr==null?"—":`${s.snr.toFixed(1)} dB`,S=["RX","COLLISION","DROP"].includes(s.event),P=s.peer==null?h[s.node]:S?`${h[s.peer]} → ${h[s.node]}`:`${h[s.node]} · ${h[s.peer]}`,N=oe[s.detail]??dn(s.detail);for(const v of[ot(r).shortName,P,s.event,s.kind?[o?s.requestId!=null?"ACK":"Gói yêu cầu":s.kind,f,`4/${4+(s.cr??1)}`].filter(Boolean).join(" · "):"—",R,A,N+C+(b?` · ${b}`:"")])m.insertCell().textContent=v;m.dataset.event=s.event,a.append(m)}if(!d.length){const r=document.createElement("tr"),s=r.insertCell();s.colSpan=8,s.textContent="Chưa có sự kiện tại mốc thời gian này.",a.append(r)}t.replaceChildren(a)}const se=["Tổng hợp","Hỏng một repeater","Sạt lở cùng sườn","+10 dB · 20% nhiễu xung"],re=[{key:"latencyMean",name:"Đến đích · Trung bình",unit:"ms"},{key:"latencyP95",name:"Đến đích · P95",unit:"ms"},{key:"recoveryMean",name:"Phục hồi · Trung bình",unit:"ms"},{key:"recoveryP95",name:"Phục hồi · P95",unit:"ms"},{key:"pdr",name:"Tỷ lệ đến đích",unit:"%"},{key:"confirmedRate",name:"Tỷ lệ xác nhận (AT_RESP)",unit:"%"},{key:"transmissions",name:"Tổng lượt phát",unit:"gói"},{key:"floodTransmissions",name:"Riêng FLOOD",unit:"gói"},{key:"controlTransmissions",name:"Gói điều khiển",unit:"gói"},{key:"initialAirtimeMs",name:"Chiếm kênh khi khởi tạo",unit:"ms"},{key:"initialControlTransmissions",name:"Gói điều khiển khi khởi tạo",unit:"gói"},{key:"airtimeMs",name:"Chiếm kênh khi gửi và phục hồi",unit:"ms"},{key:"sharedRelaysMean",name:"Nút chung giữa hai tuyến đi",unit:"nút"},{key:"maxDuty",name:"Duty cycle cao nhất",unit:"%"}],le='<dialog id="benchmark-dialog"><header class="section-head flex items-center justify-between"><div><h2>Monte Carlo</h2><p>100 lượt ghép cặp · cùng seed, cùng biến cố</p></div><button id="close-benchmark" aria-label="Đóng" type="button">Đóng</button></header><div id="benchmark-body" aria-live="polite"></div></dialog>',an=(t,e)=>t==null?"N/A":new Intl.NumberFormat("vi-VN",{maximumFractionDigits:e}).format(t);function cn(t,e,n){const i=URL.createObjectURL(new Blob([e],{type:n})),h=document.createElement("a");h.href=i,h.download=t,h.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function de(t){const e=t==null?"":String(t),n=/^[=+\-@]/.test(e)?`'${e}`:e;return/[",\r\n]/.test(n)?`"${n.replaceAll('"','""')}"`:n}function On(t){if(t.protocols?.length)return t.protocols;const e=["proposed","meshcore","meshtastic","aodv"],n=new Set;for(const h of t.trials)for(const c of h.outcomes??[])n.add(c.protocol);for(const h of t.groups)for(const c of h.metrics??[])n.add(c.protocol);const i=e.filter(h=>n.has(h));return i.length?i:["proposed"]}function ge(t,e){return t.metrics?.find(n=>n.protocol===e)??(e==="proposed"?t.proposed:void 0)}function ue(t,e){return t.outcomes?.length?t.outcomes.map(n=>({protocol:n.protocol,item:n})):e.flatMap(n=>{const i=n==="proposed"?t.proposed:void 0;return i?[{protocol:n,item:i}]:[]})}function pe(t){const e=On(t),n=["scenario","seed","protocol","reference_repeaters","outages","environment_db","impulse_probability","normalized_mac","meshcore_rx_delay_base","meshcore_cad_enabled","scheduled_mac","halmr_version","warmup_ms","asymmetry_db","initial_route","latency_ms","recovery_ms","confirmed","observed_ms","transmissions","flood_transmissions","control_transmissions","airtime_ms","initial_airtime_ms","initial_control_transmissions","shared_relays","max_duty_percent","routing_reference","protocol_name"],i=t.trials.flatMap(h=>ue(h,e).map(({protocol:c,item:a})=>[h.scenario,h.seed,c,h.reference.join("|"),h.outages.join("|"),h.environment,h.impulse,t.config.normalizedMac,t.config.meshcoreRxDelayBase??0,t.config.meshcoreCadEnabled??!1,t.config.scheduledMac,t.halmr_version,t.warmup_ms,t.config.asymmetryDb,a.initialRoute,a.latencyMs,a.recoveryMs,a.confirmed,a.observedMs,a.stats.transmissions,a.stats.floodTransmissions,a.stats.controlTransmissions,a.airtimeMs,a.initialAirtimeMs,a.initialControlTransmissions,a.sharedRelays,a.stats.maxDuty,ot(c).routingReference,ot(c).shortName].map(de).join(",")));return[n.join(","),...i].join(`\r
`)}function me(t,e,n){const i=n.map(s=>{const m=ot(s);return{label:m.shortName,reference:m.routingReference,data:ge(e,s)}}).filter(s=>s.data!=null),h=re.map(({key:s,name:m,unit:u})=>{const o=i.map(C=>C.data[s]),R=Math.max(...o.map(C=>C??0),.001),x=o.map(C=>`<td>${an(C,3)}</td>`).join(""),f=o.map(C=>`<i style="height:${(C??0)/R*100}%"></i>`).join("");return`<tr><th scope="row">${m} <small>${u}</small></th>${x}<td><div class="bars" aria-hidden="true">${f}</div></td></tr>`}).join(""),c=i.map(s=>`${s.data.latencySamples}`).join("/"),a=i.map(s=>`${s.data.recoverySamples}`).join("/"),d=i.map(s=>s.label).join("/"),r=i.map(s=>`<th>${s.label}${s.reference?` <small>${s.reference}</small>`:""}</th>`).join("");t.innerHTML=`<p class="benchmark-note">${e.count} lượt · Mẫu đến đích ${c} · Mẫu phục hồi ${a} (${d})</p>
  <div class="table-wrap"><table><thead><tr><th>KPI</th>${r}<th>So sánh theo KPI</th></tr></thead><tbody>${h}</tbody></table></div>`}function be(t,e){const n=On(e);t.innerHTML=`<div class="benchmark-tools flex flex-wrap items-center justify-between"><select aria-label="Kịch bản">${se.map((s,m)=>`<option value="${m}">${s}</option>`).join("")}</select><div class="flex gap-2"><button type="button">Xuất CSV</button><button type="button">Xuất JSON</button></div></div><div id="benchmark-group"></div>`;const i=t.querySelector("select"),h=t.querySelector("#benchmark-group"),c=t.querySelectorAll("button"),a=()=>me(h,e.groups[Number(i.value)],n);i.addEventListener("change",a),c[0].addEventListener("click",()=>cn("loramesh-benchmark.csv",pe(e),"text/csv;charset=utf-8"));const d=Object.fromEntries(n.map(s=>[s,ot(s).shortName])),r=Object.fromEntries(n.flatMap(s=>{const m=ot(s).routingReference;return m?[[s,m]]:[]}));c[1].addEventListener("click",()=>cn("loramesh-benchmark.json",JSON.stringify({...e,protocolNames:d,routingReferences:r},$n,2),"application/json")),a()}function ye(t,e,n){t.innerHTML='<p class="benchmark-note">7 ngày không sạc · Một bản tin mỗi 10 phút · Radio trực RX khi rảnh</p><div class="table-wrap"><table><thead><tr><th>Giao thức</th><th>Nút cạn sớm nhất / thấp pin nhất</th><th>Pin còn cuối ngày 7</th><th>Tổng năng lượng (mJ)</th><th>Cạn pin đầu tiên</th><th>Đến đích / yêu cầu</th></tr></thead><tbody></tbody></table></div>';const i=t.querySelector("tbody");for(const c of n){const a=i.insertRow(),d=c.firstDepleted,r=d?.[0]??c.finalBattery.slice(1,-1).reduce((s,m,u,o)=>m<o[s]?u:s,0)+1;for(const s of[ot(c.protocol).name,e.nodes[r].id,`${c.finalBattery[r].toFixed(2)}%`,an(c.stats.energyMj,2),d?`${e.nodes[d[0]].id} · ${an(d[1],2)} giờ`:"Không có",`${c.stats.delivered} / ${c.stats.requested}`])a.insertCell().textContent=s}const h=document.createElement("button");h.type="button",h.textContent="Xuất JSON",h.addEventListener("click",()=>cn("loramesh-battery.json",JSON.stringify({topology:e,results:n.map(c=>({...c,protocolName:ot(c.protocol).shortName}))},null,2),"application/json")),t.append(h)}const ve=`
<div class="inspector-controls">
  <label>Nút đang soi<select id="inspect-node"></select></label>
  
  <button id="inspect-power" type="button">Tắt nguồn nút này</button>
  <button id="inspect-remove" type="button">Xóa repeater</button>
</div>
<div id="inspect-details"></div>`;function fe(t){const e=document.createElement("dl");e.className="inspector-facts";for(const[n,i]of t){const h=document.createElement("div"),c=document.createElement("dt"),a=document.createElement("dd");c.textContent=n,a.textContent=i,h.append(c,a),e.append(h)}return e}function hn(t,e,n,i){const h=document.createElement("section");h.className="inspector-table";const c=document.createElement("h3");if(c.textContent=t,h.append(c),!n.length){const m=document.createElement("p");return m.textContent="Chưa có bản ghi tại mốc này.",h.append(m),h}const a=document.createElement("div");a.className="table-wrap";const d=document.createElement("table"),r=d.createTHead().insertRow();for(const m of e){const u=document.createElement("th");u.scope="col",u.textContent=m,r.append(u)}const s=d.createTBody();return n.forEach((m,u)=>{const o=s.insertRow();i&&(o.dataset.valid=String(i[u]));for(const R of m)o.insertCell().textContent=String(R)}),a.append(d),h.append(a),h}function ke(t,e,n,i,h,c){const a=t.nodes[n];if(!a)return;const d=document.querySelector("#inspect-node");d.options.length!==t.nodes.length&&d.replaceChildren(...t.nodes.map((v,I)=>new Option(v.id,String(I)))),d.value!==String(n)&&(d.value=String(n));const r=document.querySelector("#inspect-battery"),s=document.querySelector("#inspect-power"),m=document.querySelector("#inspect-remove"),u=n>0&&n<t.nodes.length-1;s.hidden=m.hidden=!u,r&&(r.parentElement.hidden=!u,u&&document.activeElement!==r&&(r.value=String(i.nodes[n]?.battery??a.battery)),r.disabled=c),u&&(m.disabled=c||t.nodes.length<=3,s.disabled=c||a.battery<=0,s.textContent=a.down?"Bật nguồn nút này":"Tắt nguồn nút này");const o=v=>v==null?"—":v===0?"Đập":v===t.nodes.length-1?"Trạm":t.nodes[v]?.id??"—",R=v=>v==null?"—":[0,...v,t.nodes.length-1].map(o).join(" → "),x=v=>`${(v/1e3).toFixed(3)} ms`,f=t.nodePackets.get(n),C=t.nodeStates.get(n),b=t.lastNotices.get(n),A=[["Giao thức",ot(e).name],["Trạng thái",a.down?"OFFLINE":"Đang bật"]];f?.kind&&A.push(["Gói gần nhất",f.kind.replace(/^AODV_/,"")]);const S=[];switch(e){case"proposed":{const v=t.routes?.halmrRoutes,I=D=>D?.map(o).join(" → ")??"Chưa xác thực";if(v){A.push(["Phiên tuyến",`${v.epoch} · ${v.ready?"Đã xác thực hai chiều":"Đang khám phá"}`]);for(const[D,K]of Object.entries({"Tuyến đi":v.outbound,"Dự phòng chiều đi":v.outboundBackup,"Tuyến về":v.inbound,"Dự phòng chiều về":v.inboundBackup})){A.push([D,K?`${I(K.nodes)} · ${K.costMs.toFixed(1)} ms chi phí${K.provisionalEdges?` · ${K.provisionalEdges} chặng ước tính`:""}`:"Chưa xác thực"]);const W=K?.nodes.indexOf(n)??-1;W>=0&&K&&W+1<K.nodes.length&&(D==="Tuyến đi"||D==="Tuyến về")&&A.push([`Chặng được giao · ${D.toLowerCase()}`,o(K.nodes[W+1])])}v.outboundBackup&&A.push(["Nút chung chiều đi",v.sharedRelays.map(o).join(", ")||"Không có"])}else A.push(["Tuyến đi",R(t.routes?.primary)]);if(t.halmrFailure?.halmrFailedLink){const[D,K]=t.halmrFailure.halmrFailedLink;A.push(["Cạnh vừa báo lỗi",`${o(D)} → ${o(K)} · ${x(t.halmrFailure.at)}`])}for(const D of t.halmrSamples.values()){const K=D.halmrSample;K.link[0]===n&&A.push([`Đo tới ${o(K.link[1])} · SF${K.sf} · CR 4/${4+K.cr}`,`${K.samples} mẫu · ${(K.probability*100).toFixed(1)}% · ${K.etx.toFixed(2)} lần · ${K.dataAirtimeMs.toFixed(1)} ms/gói`])}if(C?.suspectAt!=null||t.suspects.has(n)){const D=C?.suspectAt??t.suspects.get(n).at;A.push(["Nghi hỏng (Suspect)",x(D)])}C?.cooldownUntilTag!=null&&A.push(["Hết phạt sau giao dịch",`Tag ${C.cooldownUntilTag} · còn ${Math.max(0,C.cooldownUntilTag-(t.tag??0))} lượt`]);const F=t.rings.find(D=>D.event.node===n&&["WATCH","COLLECT"].includes(D.event.event));F&&F.ends>t.at&&A.push([F.event.event==="WATCH"?F.event.detail.includes("explicit")?"Chờ xác nhận chặng":"Chờ nghe lỏm":"Cửa sổ thu thập",`Còn ${x(F.ends-t.at)}`]),f?.cr===4&&A.push(["Mã sửa lỗi khi thử lại","CR 4/8"]);break}case"meshcore":{if(A.push(["Bảng gói đã thấy",`${C?.tableSize??0}/160`],["Thử lại truyền thẳng",`${t.directRetries}/2`]),!u){const v=n===0?t.nodes.length-1:0,I=C?.meshcoreOutPath;A.push([n===0?"Tuyến đi đã học":"Tuyến về đã học",I?[n,...I,v].map(o).join(" → "):"Chưa học"])}f&&A.push(["Danh sách chuyển tiếp",f.path?.map(o).join(" → ")||"∅"],["Cách chuyển tiếp",f.route_type==="FLOOD"?"Phát lan · nối mã vào cuối":"Truyền thẳng · bỏ mã ở đầu"]),f?.pathPayload&&A.push(["Danh sách mang để đầu kia học",f.pathPayload.map(o).join(" → ")||"∅"]),b?.event.startsWith("CAD")&&A.push(["Dò kênh (CAD)",`${b.event} · lượt ${b.cadAttempt??"—"} · ${x(b.at)}`]);break}case"meshtastic":{const v=C?.meshtasticNextHops??[];A.push(["Vai trò",C?.meshtasticRole??"—"],["Chặng trong gói",`${f?.hopLimit??"—"}/${f?.hopStart??h.meshtasticHopLimit??3}`]),f?.relayNode!=null&&A.push(["Nút đã phát gói",o(f.relayNode)]),f?.nextHop!=null&&A.push(["Chặng được chỉ định",f.nextHop?o(f.nextHop):"Phát lan"]),f?.packet_id!=null&&A.push(["Mã gói",String(f.packet_id)]),f?.requestId!=null&&A.push(["Mã yêu cầu được xác nhận",String(f.requestId)]),b?.event==="CANCEL_REBROADCAST"&&A.push(["Đã hủy phát lặp",x(b.at)]),b?.event==="NEXT_HOP_FALLBACK"&&A.push(["Quay về phát lan",x(b.at)]),S.push(hn("Chặng kế tiếp đã học",["Đích","Nút chuyển tiếp"],v.map(([I,F])=>[o(I),o(F)])));break}case"aodv":{const v=C?.aodvRoutes??[],I=v.map(F=>F.valid&&F.lifetime>t.at);S.push(hn(`Bảng định tuyến cục bộ tại ${a.id}`,["Đích","Chặng kế","Số chặng","Số thứ tự","Nút phụ thuộc","Hiệu lực"],v.map((F,D)=>[o(F.dest),o(F.nextHop),F.hopCount,F.seq??"—",F.precursors.map(o).join(", ")||"—",I[D]?"Hợp lệ":"Không hợp lệ"]),I));break}}const P=t.linkDetails.filter(v=>v.from===n||v.to===n),N=v=>v==null?"—":v.toFixed(1);S.push(hn("Liên kết vô tuyến của nút đang soi",["Nút bên kia","RSSI đi (dBm)","SNR đi (dB)","RSSI về (dBm)","SNR về (dB)","Suy hao vật cản"],P.map(v=>v.from===n?[o(v.to),N(v.rssiForward),N(v.snrForward),N(v.rssiReverse),N(v.snrReverse),`${v.wallLossDb} dB`]:[o(v.from),N(v.rssiReverse),N(v.snrReverse),N(v.rssiForward),N(v.snrForward),`${v.wallLossDb} dB`]))),document.querySelector("#inspect-details").replaceChildren(fe(A),...S)}const Mt={preset:0,sf:8,seed:162,environment:0,sigma:3,impulse:0,asymmetryDb:0,wallsEnabled:!0,scheduledMac:!1,normalizedMac:!1},Pn=[{id:"meshtastic-managed-flood-next-hop",protocol:"meshtastic",title:"9. Meshtastic — Phát lan, học chặng và gửi lại",badge:"Meshtastic",summary:"Lượt đầu giúp Đập học R1. Lượt thứ hai, Đập chỉ định R1 và R1 tự chỉ định R4.",watchFor:["Số chặng còn lại giảm khi qua nút chuyển tiếp. Nút thường có thể hủy phát khi nghe bản trùng.","Ở lượt đầu, Đập nhận xác nhận qua R1 và ghi nhớ nút này.","Ở lượt thứ hai, soi R1 để thấy nút này chỉ định R4, rồi soi R4 để thấy gói được gửi tới Trạm."],configPatch:{preset:0,sf:8,seed:12,environment:0,sigma:3,impulse:0,asymmetryDb:0,wallsEnabled:!0,scheduledMac:!1,enhancedStage1:!1,normalizedMac:!1},actions:[{kind:"alert",at:0},{kind:"alert",at:4e7}],recommendedSpeed:.5,chapterId:"ch-meshtastic"},{id:"meshcore-flood-path",protocol:"meshcore",title:"7. MeshCore — Học tuyến rồi gửi cảnh báo",badge:"MeshCore",summary:"Đập học chiều đi qua R1 và R4. Trạm học chiều về qua R5 và R1.",watchFor:["Gói thăm dò thêm mã nút chuyển tiếp vào cuối danh sách đã qua.","Trạm phát lan trả tuyến. Sau khi học tuyến đi, Đập gửi trực tiếp để Trạm học tuyến về.","Gói cảnh báo lần lượt bỏ R1 và R4 khỏi danh sách trước khi đến Trạm."],configPatch:{preset:0,sf:8,seed:0,environment:0,sigma:3,impulse:0,asymmetryDb:0,wallsEnabled:!0,scheduledMac:!1,enhancedStage1:!1,normalizedMac:!1,meshcoreRxDelayBase:0},actions:[{kind:"init",at:0},{kind:"alert",at:2e7}],recommendedSpeed:.5,chapterId:"ch-meshcore"},{id:"meshcore-retry-cad",protocol:"meshcore",title:"8. MeshCore — Mất R2 và tìm tuyến mới",badge:"MeshCore phục hồi",summary:"R2 mất nguồn sau khi Đập đã học tuyến. Đập thử lại trên tuyến cũ rồi phát lan để tìm đường mới.",watchFor:["Xem thời điểm R2 mất nguồn ngay trước lượt gửi cảnh báo.","Đập gửi lại hai lần mà chưa nhận được xác nhận.","Trạm nhận cảnh báo qua R1, R4 và R7. Sau lượt trả tuyến đối ứng, Trạm học chiều về qua R5 và R1."],configPatch:{preset:0,sf:8,seed:162,environment:0,sigma:3,impulse:0,asymmetryDb:0,wallsEnabled:!0,scheduledMac:!1,enhancedStage1:!1,normalizedMac:!1,meshcoreRxDelayBase:0},actions:[{kind:"init",at:0},{kind:"toggle",node:2,at:2e7},{kind:"alert",at:2e7}],recommendedSpeed:.5,chapterId:"ch-meshcore"},{id:"stage1-discovery",protocol:"proposed",title:"1. HALMR V0 — Khám phá và cài hai chiều",badge:"Khám phá",summary:"Đập và Trạm khám phá riêng hai chiều. Đập kiểm chứng hai chiều rồi gửi cảnh báo.",watchFor:["Trạm chỉ đưa vào đồ thị những cạnh nằm trên nhánh đã giải mã.","Khi chưa có đường về, Trạm phát lan đề xuất. Đập chọn đường về từ các nhánh nhận được.","Chờ gói xác nhận cài tuyến về đến Đập trước khi xem tuyến ở trình soi."],configPatch:Mt,actions:[{kind:"init",at:0},{kind:"alert",at:3e7}],recommendedSpeed:1,chapterId:"ch-stage1-discovery"},{id:"aodv-discovery-link-break",protocol:"aodv",title:"6. AODV-LoRa — Dò tuyến, mất R8 và tìm lại đường",badge:"AODV-LoRa",summary:"Đập dò tuyến qua R1, R5 và R8. Khi R8 mất nguồn, báo lỗi quay về Đập và cảnh báo thứ hai đến Trạm qua tuyến mới.",watchFor:["Trạm gửi trả tuyến qua R8, R5 và R1. Đập nhận được rồi mới gửi cảnh báo.","Mỗi xác nhận chỉ quay về nút vừa gửi gói. So sánh lúc Trạm nhận cảnh báo với lúc R8 nhận xác nhận từ Trạm.","Khi R8 mất nguồn, R5 gửi lại hai lần rồi báo lỗi qua R1. Đập dò lại đường qua R3, R6 và R9."],configPatch:{preset:0,sf:8,seed:162,environment:0,sigma:3,impulse:0,asymmetryDb:0,wallsEnabled:!0,scheduledMac:!1,enhancedStage1:!1,normalizedMac:!1},actions:[{kind:"alert",at:0},{kind:"toggle",node:8,at:25e6},{kind:"alert",at:25e6}],recommendedSpeed:.5,chapterId:"ch-aodv"},{id:"stage1-overhear-cr48",protocol:"proposed",title:"2. HALMR V0 — Nghe lỏm và phát lại",badge:"Thử lại",summary:"Khi nhiễu làm mất gói, nút đang nghe lỏm có thể thử lại với mã sửa lỗi mạnh hơn.",watchFor:["Quan sát cửa sổ nghe chặng kế sau khi phát cảnh báo.","Theo dõi lần phát lại với tỷ lệ mã hóa 4/8 nếu hết cửa sổ mà chưa có xác nhận.","Trạm chỉ kích hoạt cảnh báo một lần cho mỗi mã cảnh báo."],configPatch:{...Mt,seed:4,impulse:.05,sigma:0},actions:[{kind:"init",at:0},{kind:"alert",at:3e7}],recommendedSpeed:1,chapterId:"ch-stage1-discovery"},{id:"stage1-rerr-backup",protocol:"proposed",title:"3. HALMR V0 — Mất R1 và chuyển dự phòng",badge:"Phục hồi",summary:"Tắt R1 sau khi cài tuyến. Đập thử lại chặng đầu rồi sử dụng đường dự phòng đã kiểm chứng.",watchFor:["Đập báo lỗi cạnh Đập → R1 khi hai lần phát không có xác nhận.","Tuyến đi đổi sang R3, R6 và R9. Tuyến về vẫn qua R5 và R2.","Soi Đập để thấy cạnh lỗi và nút được giao chuyển tiếp kế tiếp."],configPatch:Mt,actions:[{kind:"init",at:0},{kind:"toggle",node:1,at:3e7},{kind:"alert",at:3e7}],recommendedSpeed:1,chapterId:"ch-stage1-discovery"},{id:"stage1-rescue-reinit",protocol:"proposed",title:"4. HALMR V0 — Mất cả hai tuyến và tìm lại",badge:"Tìm lại tuyến",summary:"Tắt R1 và R3 để làm hỏng cả hai tuyến đi đã cài. Đập khám phá lại trong cùng giao dịch cảnh báo.",watchFor:["Lỗi cạnh Đập → R1 làm Đập nâng tuyến dự phòng.","Lỗi cạnh Đập → R3 buộc Đập phát gói khám phá với số phiên mới.","Đối chiếu các mốc tìm lại tuyến, nhận cảnh báo và nhận xác nhận."],configPatch:Mt,actions:[{kind:"init",at:0},{kind:"toggle",node:1,at:3e7},{kind:"toggle",node:3,at:3e7},{kind:"alert",at:3e7}],recommendedSpeed:1,chapterId:"ch-stage1-discovery"},{id:"stage1-csma-subslot",protocol:"proposed",title:"5. HALMR V0 — Chia khe phụ trên mạng 4×3",badge:"Khe phụ",summary:"Quan sát các nút chờ khe phụ trước khi chuyển tiếp gói khám phá ở chế độ truy cập kênh gốc.",watchFor:["Nhánh đầu và nhánh thứ hai dùng các nhóm khe khác nhau.","Đường ghi trong gói dài thêm sau mỗi lần chuyển tiếp.","Đối chiếu hai danh sách tuyến trong trình soi."],configPatch:{...Mt,preset:1,seed:29,sigma:0},actions:[{kind:"init",at:0},{kind:"alert",at:3e7}],recommendedSpeed:1,chapterId:"ch-stage1-discovery"},{id:"stage1-asymmetry-fallback",protocol:"proposed",title:"6. HALMR V0 — Tuyến đi và về trong kênh bất đối xứng",badge:"Hai chiều",summary:"Đặt suy hao bất đối xứng 6 dB để xem cảnh báo và xác nhận có thể dùng các nút khác nhau.",watchFor:["So sánh tuyến đi xanh lá với tuyến về nét đứt xanh dương.","Tìm gói kiểm chứng và gói xác nhận từng chặng trong nhật ký.","Soi số mẫu liên kết và thời gian phát tại SF9."],configPatch:{...Mt,sf:9,asymmetryDb:6},actions:[{kind:"init",at:0},{kind:"alert",at:3e7}],recommendedSpeed:1,chapterId:"ch-stage1-discovery"}];function gn(t){return Pn.find(e=>e.id===t)}function Re(t,e,n){const i=t?.events.filter(o=>o.at<=e&&!["TX_END","LINK_MAP","LINKS","STATE_VIEW"].includes(o.event)&&!(o.event==="NODE"&&o.detail==="snapshot")).at(-1);if(!i)return{title:"Sẵn sàng quan sát từng bước",body:'Bấm "Khởi tạo mạng", "Gửi gói cảnh báo lũ", hoặc chọn 1 kịch bản học nhanh phía trên. Bạn có thể bật "Từng bước" để soi chính xác từng gói tin.',timeMs:"0.000 ms"};const h=n[i.node]??`N${i.node}`,c=i.peer!=null?n[i.peer]??`N${i.peer}`:"",a=`${(i.at/1e3).toFixed(3)} ms`,d=t?.protocol==="aodv",r=t?.protocol==="meshtastic",s=t?.protocol==="proposed"&&i.pathId===2,m=i.kind??"",u=i.cr===4?"CR 4/8":"CR 4/5";switch(i.event){case"TX":if(s&&m==="FLOOD_REQ")return{title:`${h} phát lan yêu cầu cứu hộ`,body:"Trạm lấy tuyến đi từ yêu cầu đầu tiên giải mã được.",timeMs:a};if(s&&m==="FLOOD_RESP")return{title:`${h} phát lan phản hồi cứu hộ`,body:"Phản hồi mang tuyến đi và ghi lại đường về khi qua các nút trung gian.",timeMs:a};if(s&&m==="PATH")return{title:`${h} gửi gói cài tuyến cứu hộ`,body:"Gói đi theo tuyến tạm để Trạm lưu đường về. Cảnh báo tiếp theo sẽ khởi tạo lại mạng.",timeMs:a};if(r){const o=i.requestId!=null,R=o?"gói xác nhận":"gói yêu cầu",x=i.route_type==="NEXT_HOP",f=i.hopLimit===0?"Đích vẫn có thể nhận, các nút trung gian không chuyển tiếp thêm.":`Gói còn tối đa ${i.hopLimit} lượt chuyển tiếp.`;return{title:x?`${h} gửi ${R} và chỉ định ${c}`:`${h} phát lan ${R}`,body:[x?"Nút gửi dùng chặng kế đã học tại chính nó.":"Gói không chỉ định nút chuyển tiếp.",f,o?"Chiều về có thể qua các nút khác chiều đi.":""].filter(Boolean).join(" "),timeMs:a}}if(m==="AODV_RREQ")return{title:`${h} phát gói dò tuyến`,body:"Các nút nhận gói ghi lại đường về Đập. Mỗi bản chuyển tiếp giảm số chặng còn lại, và các bản trùng bị bỏ.",timeMs:a};if(m==="AODV_RREP")return{title:`${h} gửi gói trả tuyến`,body:"Gói quay về Đập. Mỗi nút trên đường nhận gói và ghi chặng kế tiếp để đi tới Trạm.",timeMs:a};if(m==="AODV_DATA")return{title:`${h} gửi cảnh báo tới ${c||"nút kế tiếp"}`,body:"Sau khi phát, nút chờ một gói xác nhận từ nút nhận của chặng này.",timeMs:a};if(m==="AODV_LL_ACK")return{title:`${h} gửi xác nhận cho ${c||"nút vừa phát"}`,body:"Gói xác nhận chỉ đi ngược một chặng về nút vừa gửi.",timeMs:a};if(t?.protocol==="proposed"){const o={FLOOD_INIT:"Các nút nối thông tin của chặng vừa nhận. Trạm dùng các nhánh đã giải mã để chọn tuyến đi.",ROUTE_SYNC:i.route_type==="FLOOD"?"Trạm phát lan đề xuất. Gói ghi lại các chặng thật sự qua để Đập chọn đường về.":i.halmrReturnTrial?"Trạm thử gửi qua danh sách chặng cụ thể. Đập chỉ giữ đường về nếu gói này đến đích.":"Trạm gửi đề xuất bằng đường về đã xác thực ở phiên trước.",ROUTE_CONFIRM:"Đập gửi yêu cầu kiểm chứng trên tuyến đi đã được Trạm đề xuất.",ROUTE_ACK:"Trạm gửi phản hồi kiểm chứng trên đường về mà Đập vừa chọn.",LINK_ACK:"Nút gửi một xác nhận về nút vừa phát để cập nhật số đo của chặng.",AT_REQ:"Cảnh báo đi theo tuyến đã xác thực. Danh sách trong gói giao việc cho một nút tại mỗi chặng.",AT_RESP:"Xác nhận đi theo tuyến về đã được kiểm chứng riêng.",RERR:"Nút phát lan cạnh có hướng vừa thất bại. Đập chỉ xử lý báo lỗi của lượt đang dùng."};if(o[m])return{title:`${h} phát ${m} (${u})`,body:o[m],timeMs:a}}return m==="RERR"&&d?{title:`${h} phát gói báo lỗi tuyến`,body:c?`Gói báo lỗi được gửi tới ${c}, theo hướng về Đập.`:"Gói báo lỗi được phát tới các nút lân cận đang dùng tuyến.",timeMs:a}:{title:`${h} phát ${m||"gói tin"} (${u})`,body:i.detail||"Bắt đầu phát sóng vô tuyến trên kênh LoRa.",timeMs:a};case"RREQ":return{title:"Đập bắt đầu dò tuyến",body:"Đập tạo mã lần dò mới và giữ cảnh báo đang chờ cho đến khi tìm được đường tới Trạm.",timeMs:a};case"RREP":return{title:"Trạm tạo gói trả tuyến",body:"Trạm gửi gói quay về theo đường gói dò đã đi. Đập cài tuyến khi nhận được gói trả lời.",timeMs:a};case"LL_ACK":return{title:`${h} chuẩn bị xác nhận chặng vừa nhận`,body:"Nút đã giải mã gói và đặt lịch gửi xác nhận về phía nút vừa phát.",timeMs:a};case"LL_ACK_RX":return{title:`${h} nhận xác nhận từ ${c}`,body:"Xác nhận khớp với gói đang chờ ở chặng này.",timeMs:a};case"L2_RETRY":return{title:`${h} lên lịch gửi lại cùng chặng`,body:"Xác nhận chưa về trước hạn. Nút đợi một khoảng rồi thử phát lại.",timeMs:a};case"RERR":return{title:`${h} phát hiện đứt chặng và tạo báo lỗi`,body:"Các tuyến đi qua chặng hỏng mất hiệu lực. Những nút đang dùng tuyến này sẽ được báo.",timeMs:a};case"CAD":return{title:`${h} phát hiện kênh bận bằng CAD`,body:"Gói được dời lịch theo backoff MAC trước khi phát. Ở normalized MAC, CAD riêng của protocol được bỏ qua để cô lập tầng routing.",timeMs:a};case"CAD_TIMEOUT":return{title:`${h} hết lượt CAD`,body:"Kênh vẫn bận sau số lần kiểm tra cho phép. Gói bị loại tại MAC và không đi vào máy trạng thái routing.",timeMs:a};case"CANCEL_REBROADCAST":return{title:`${h} hủy lịch phát lặp`,body:`Nút thường nghe ${c||"nút khác"} chuyển tiếp bản sao của ${i.requestId!=null?"gói xác nhận":"gói yêu cầu"} đang chờ phát, nên hủy bản sao trong hàng đợi.`,timeMs:a};case"NEXT_HOP_LEARNED":return{title:`${h} học chặng kế tiếp`,body:"Nút này đối chiếu gói xác nhận với lịch sử chuyển tiếp của mình rồi ghi nhớ chặng kế về phía Trạm.",timeMs:a};case"NEXT_HOP_FALLBACK":return{title:`${h} quay lại phát lan`,body:"Ở lần phát cuối, nút gửi bỏ chỉ định cũ để các nút đủ điều kiện có thể chuyển tiếp gói.",timeMs:a};case"COLLECT_BRANCH":return{title:`${h} nhận thêm một nhánh`,body:"Các cạnh trên nhánh đã giải mã được bổ sung vào đồ thị của chiều đang khám phá.",timeMs:a};case"HALMR_REVERSE_TRIAL":return{title:"Trạm thử một đường về có chỉ định",body:"Các lượt phát lan trước đó chưa tới Đập. Gói thử phải đi qua từng chặng và đến Đập trước khi được dùng để kiểm chứng.",timeMs:a};case"HALMR_VALIDATE":return{title:"Đập bắt đầu kiểm chứng hai chiều",body:"Trạm sẽ phản hồi qua đường về đã chọn. Đập chờ phản hồi đúng phiên.",timeMs:a};case"HALMR_LINK":{const o=i.halmrSample;return{title:`${h} cập nhật số đo liên kết`,body:o?`${c} · ${o.success?"Có xác nhận":"Hết hạn"} · ${o.samples} mẫu · xác suất ${(o.probability*100).toFixed(1)}%.`:"",timeMs:a}}case"HALMR_SWITCH":return{title:"Đập chuyển sang tuyến dự phòng",body:"Đập thay đường có cạnh lỗi bằng đường dự phòng đã xác thực.",timeMs:a};case"ROUTE":if(i.halmrRoutes){const o=i.halmrRoutes;return{title:o.ready?"Đập đã xác thực hai chiều":"Đập bắt đầu tìm tuyến đi",body:o.ready?`Đi ${o.outbound?.nodes.map(R=>n[R]).join(" → ")}. Về ${o.inbound?.nodes.map(R=>n[R]).join(" → ")}.`:"Trạm sẽ gom các nhánh nhận được rồi gửi đề xuất về Đập.",timeMs:a}}return r&&i.detail==="topology discovery"?{title:"Đập bắt đầu thăm dò",body:"Các nút có thể học chặng kế từ gói xác nhận. Mỗi nút tự lưu chặng của mình.",timeMs:a}:d?{title:"Đập cài tuyến tới Trạm",body:"Gói trả tuyến đã về Đập. Cảnh báo đang chờ được đưa vào lịch phát.",timeMs:a}:{title:`Cập nhật tuyến tại ${h}`,body:`${i.detail}. Tuyến chính hiện tại: ${i.primary?.map(o=>n[o]).join(" → ")||"Trực tiếp"}${i.backup?.length?` · Dự phòng: ${i.backup.map(o=>n[o]).join(" → ")}`:""}.`,timeMs:a};case"OVERHEARD":return i.kind==="LINK_ACK"?{title:"Nút nhận xác nhận chặng",body:"Xác nhận khớp với gói kiểm chứng vừa gửi, nên nút đóng cửa sổ chờ.",timeMs:a}:{title:`${h} nghe lỏm xác nhận từ ${c||"nút kế tiếp"}`,body:`${h} vừa giải mã được bản chuyển tiếp hợp lệ của chặng sau nên hủy timer thử lại CR 4/8 — không cần tốn thêm gói ACK riêng.`,timeMs:a};case"RETRY":return{title:`${h} kích hoạt phát lại (${u})`,body:`Hết cửa sổ chờ mà chưa nghe xác nhận từ chặng kế tiếp. ${i.detail}.`,timeMs:a};case"RERR_ACCEPT":return d?{title:"Đập nhận báo lỗi tuyến",body:"Đập đánh dấu tuyến cũ mất hiệu lực và bắt đầu dò một tuyến mới.",timeMs:a}:{title:"Đập nhận báo lỗi cạnh",body:i.halmrFailedLink?`${i.halmrFailedLink.map(o=>n[o]).join(" → ")} bị loại khỏi các tuyến đang dùng. Đập kiểm tra tuyến dự phòng trước khi tìm lại đường.`:"Đập xử lý báo lỗi theo tuyến đang dùng.",timeMs:a};case"COLLISION":return{title:`Va chạm vô tuyến tại ${h}`,body:`Gói từ ${c} bị chồng sóng và không vượt ngưỡng Capture Effect 6 dB so với tổng công suất các gói gây nhiễu nên không giải mã được.`,timeMs:a};case"DROP":return r&&i.detail==="not designated next_hop"&&i.nextHop!=null?{title:`${h} nghe gói từ ${c}`,body:`Nút gửi đã chỉ định ${n[i.nextHop]}. ${h} không chuyển tiếp gói này.`,timeMs:a}:{title:`${h} bỏ gói từ ${c}`,body:`Lý do: ${i.detail}.`,timeMs:a};case"ALARM":return s?{title:"Trạm đã nhận cảnh báo qua pha cứu hộ",body:"Trạm phát lan phản hồi. Giao dịch hoàn tất khi Trạm nhận gói cài tuyến về.",timeMs:a}:r?{title:"Trạm đã nhận cảnh báo",body:"Trạm tạo gói xác nhận có mã riêng. Lượt gửi hoàn tất khi Đập nhận được gói xác nhận.",timeMs:a}:m==="AODV_DATA"?{title:"Trạm đã nhận cảnh báo lũ",body:"Trạm gửi xác nhận về nút vừa phát ở chặng cuối. Mô phỏng ghi hoàn tất khi Trạm nhận cảnh báo.",timeMs:a}:{title:"Cảnh báo lũ đã đến Dest!",body:`Dest nhận thành công cảnh báo (${i.detail}) và sẽ gửi AT_RESP ngược về Src để xác nhận hai chiều.`,timeMs:a};case"DONE":return d?{title:"Mô phỏng ghi lượt hoàn tất",body:"Trạm đã nhận cảnh báo. Gói xác nhận của Trạm chỉ quay về nút phát ở chặng cuối.",timeMs:a}:{title:`Giao dịch hoàn tất tại ${h}`,body:`${i.detail}.`,timeMs:a};case"FAILED":return{title:`Giao dịch thất bại tại ${h}`,body:`${i.detail}. Bạn có thể bấm "Chép ngữ cảnh mốc này" để gửi log chi tiết cho phân tích lỗi.`,timeMs:a};default:return r&&i.event==="CAD_BUSY"?{title:`${h} hoãn phát vì kênh bận`,body:"Nút dò thấy một gói khác đang phát nên bốc lại thời gian chờ.",timeMs:a}:{title:`[${i.event}] tại ${h}`,body:dn(i.detail)||"Sự kiện nội bộ của bộ mô phỏng DES.",timeMs:a}}}function xe(t,e,n,i,h,c){const a=ot(t),d=h.filter(r=>!["TX_END","LINK_MAP","LINKS","STATE_VIEW"].includes(r.event)&&!(r.event==="NODE"&&r.detail==="snapshot")&&r.at<=i).slice(-8).map(r=>{const s=c[r.node]??`N${r.node}`,m=r.peer!=null?`<-${c[r.peer]??`N${r.peer}`}`:"",u=r.kind?` ${r.kind} CR4/${4+(r.cr??1)}`:"";return`  - ${(r.at/1e3).toFixed(3)}ms | ${s}${m} | ${r.event}${u} | ${dn(r.detail)}`});return["[LoRa Mesh Lab · Debug Snapshot]",`Algorithm: ${a.id} (${a.name})`,`Clock: ${(i/1e3).toFixed(3)} ms (${Math.floor(i)} us)`,`Config: ${JSON.stringify(e,$n)}`,`Actions: ${JSON.stringify(n)}`,"Last events up to clock:",...d.length?d:["  (none)"]].join(`
`)}const T=t=>`<code>${t}</code>`,Te=new URL("data:image/webp;base64,UklGRk4JAABXRUJQVlA4TEIJAAAvg8NZAGfGKrZtEaeD2or5Esi8s4b7dIDQSJIjqUgfw6NxNMybznDQNpIkBdJy/9AclJvy/AsIigcxA0FAARABABKABSAgAI0RiDbQCIgxpgYAtCG9g0BAaoZHegepIRAAAWEAEAgaIIyG5vn7g/V/kPFnrBsI1g0Bhnw9w8qAxmihkUGgDQkaABnkxzUiAL0B0sboDdEAAYME0AABUKz/YwYUAQDpTZvRvEFbhGVq27wRm2C3/GZdr9v9/Dnfl+Px4Sho28ip+eO+8QNARExAfsmRVa5T5lqO5NAnEYmx7dRh5P4749PUZrEBRYKnp5koov+Q2LaRJLm6gEK06O7peO4rO6iXRNu2DEl6bdse27Zt27Zt27anbdu43xURGVnD6JVvENF/N4wkOUoN9v+BFUyID0sItvRf6b/Sf6X/Sv+V/iv9V/qv9F/pv9J/pf/6e1BdRwugUfQNuq4WOv3R0QJneY8UDeKmR98ydG1L0HR9SwwqZLrGJf3XH/m6CSVtNek35/mp3DrPOZMGANsYjS653RU9AIDv4IsH5yEKGlUAAEOk7p+OzU4q4ThEi6W5mnmYzjhpJvdZInXnPYHK4jvEdnR5EMSANhNx4MFJN9ZDXn1eAcAy3kMUXiJUR3PfFS0CgH3cx7tQqItkPrQcALYLwdDmCrPxLxWqQplI/zXRWgDYwEV676o+Q4NxfKCuXnGBpl+WXWtVq+EURcVm+qRVzXr1AQWfQiLQF9o/KQ6HRJ0Y6+WTKNcKCgdmYUXLKBDKDjL0vCT/Azs1PNn5HnzCr1bkDPfaHSO1KJAdiZ7RRlmpi0YMET0y2S3b9UFxOSB+DfctS3WyUXq1Ss5S3Uy9iL+DKM1s1036i4jQzORAx0EjcsToQNGhIy+7yiEkL7sKIi0LMXTDM8digKzrvdpq6ckuimjJQgzd3/6LAQKuF4bDT0AGAyIcgyUdRGPwpIVhEZCSQy0GVpIoxUBLFpUYeEmjUATD3HGHdShTSBoGaSrJwqBNKUkYxKllRwToBNOCAZ5oOjDgE04D5oDEuz/ih/z7nXV32MDhzC12cDRzjy0cHPGSOzzLurNM4lLmNLO4kjHeNE1HU2gd5yHL/j/1SE+jw20ow/4/8UhXY8ljCd2A/4/cHx1tOOgKmI9R7wb8f97+PM+j6Kj/LnMtmu+aAf+ft5s56JvMw2i2Vwb8f1Y9utqPGPJa49Fz+v1/2K7voIszj6OX8fT7/+4SZX5Gq+5Tr6N21Qd9k1EAqff/3cWUzyJCVmz5TD6gRYQPh8ZZtU4YQ/5XKVA1icSRRgIY/z3VN6NGL2MHSj7pQrb/d1QGxgxN3rkBh1ZApqk659XFhRFa21E1qQJ7vuuzk6ihHf9nwi4lpqZLw7EAq27NbeNpVGtLT2dIgUrA1w6WPyPtOVYrP/D/lTufGUB+nRcpD0NqmP0z5Z0sX+2jkKkuNjoiCnwIAAelkEkHXhQ31Rc+XhurKgSwwn/tu5qqZ7OcK7qC0+hHZRjiUv1L5FQhu1Ib8s6kEA26XtTwdUewWVBYOYCmCOEBrKkar3EkFUrOuztfFrcBGGJXf43jOcok1b3XtCkDfPAzC9qr/BFiNlAXr9JmvePlagsk2/qrdCmHJRsNY5K0Szh3aESnYK+4uVUAtmrc7eA1KANAQ4TTBYVT/eNX9rOtv8al6IhbyvVtCuyYKnz+7TsMa6KEvtIZ7Vj7hKdWVUFENAIA5jtd2voSEdnX36rcx9L+l0S0TI7pYRb9pdPS8BNvy5ugJM3qvDJpsXDW6fKMJPv6Kyyl72L9m6SmAECoWUyWdhJ5XIYuBVZbFW+E+06X3Qr7+iss9U+UpggTpXCzLN4vzSBaCq1Cqy0a95wuqxT29ddckZAgDZMH5hFWYbmil0LeqCCibZIDd2aFQl9/gwrQPDcgX71qcn8l2WwyHMICR4xN/U3Jt5P2OXLv5AC9vLtcgR7upHgOTBMaIx0xNvX/ZmZ6rvgGlxZrs5GcMDb1N6uGowEk+b1UpZ7SO5qquuThhLGtvyE11+S+urTIeieSz7pPjdXv1vuv11vhv/Z9bfXz2W70XTTuyIX6m4h0c+UhcVWbnDhuqOH0mYrxQ4YM6fed/T/Hj2vihV7ulFXkEBE3Y1sBIPc7qrXOqgPgBRsk+nlu0wHAo92ksUMzVyKraYAMDDSlTJgwYcR3vM+HBFMisOFHOcVOEDHLYu2Pg3EBCfgQ0u+5+Er2IuICg1Yfg3XEAWZA7YXPwX/f0VhE/mc416LwlWxfb2bXaIZk7N3azZt9Ozia7frfqHt7dRm1JmMLBzOL/m9ffE+2JmcPxzI5/1+z263TTw45lJn0//EMfJx6NT0ZUGNCCKuXVeQaD7ID+P/WA3Xu8Ryz73/cWl1Mo8dYLYdocCJ3Mcc+qu4qazgXucgSTkausYKzkUss4HTksdQ79WFaHzzwygEEPqMCAp1RAoHNqIFIwFzwGCG4yaQKwjiJFLk53PBimzd8qYNQZAxCGLPYeZh2lxEKwcWIhWBiBEPoME4FVhEcTDwSOg/Ttt318g7hwPiH7s94iO7N+IjQYTHzdIkuRrinSy74xAdN0c0YW9GNGGuR3e/ss8t4+TCt1e+u1fXAK4uRze9w18LYjI5Qy0QTZvwNLCPrNb20JsHeEXYjw7Ut/eyIGOM4Mlrj2fsUbzOuI6N1b24zziNTEmDcR0bqoN5mMYA0S4DRPmBOWxH2I1NaZ9GAaq2Ktfq/SgUDeqvq1OskLSgkkH6Nt3s/l6BAqjW53xkbGv9EdH5YxU0/8Lygvqn4yeqo7/6LBMJDovPDqkEzSOW07/6rICJI+OJhB62DeInY/LBSNF8YG+4/5DUAPOIlovPD6lqyMlFEmdDizkrk54cVEd0AgCBWIjY/rPRuy42JlcjPDyui2AYAJ/ntYg+CtLweA6hOYjeb9fME3APQPIb47eCkm0bMWwANE4mZSM8Pqy5ZACqGEjcRnh9Wg8sBZHcldiI7P6ymNQB4G0P8RHR+WC1rA3A3gBiK5Pyw8oA+fVmJ4PywYi2C88OKhSj8ppn//supZev3L4pBRcwSYd3kb9AUNEtcdZu/QVMsdNu/QVPcNGWj6BuUEGzpv9J/pf9K/5X+K/1X+q/0X+m/0n+l/0r/lf4r/Vf6r/Rf6b/YXAE=",import.meta.url).href,Ae=new URL("/LoRaSim_Rust_Local/assets/meshcore-routing-Bi22T4oW.gif",import.meta.url).href,Ce=new URL("data:image/webp;base64,UklGRswFAABXRUJQVlA4TMAFAAAvg8NZAF/GuG0kIdN/Wfx4URC6sY49enDUNpIgFX9K+10ah+S2Y4aMJAlqf52HeIlH+Z2afwFB8SBmIAgoACIAQAKwAAQEoDEC0QYaATHG1ACANqR3CASkZnikd0gNgQAICAOAQNAAYTQ07/8H6ztk/BnrBoJ1Q4AhX8+wMqAxWmhkEGhDggZABvlxjQhAb4C0MXpDNEDAIAE0QAAU6zszoAgASG/ajGYHHRGWqW2zIw7BafnNun+P5/1czwsUbm0zJElfu3ts27Zt27Zt27bNtm3jndl/lRkZ0Z1dJ+JU5Zn9IvoPiY0kRZLzGBZSVccw7z+eYNh/7D/2H/uP/cf+Y/+x/9h/7D/2H/uP/cf+Y/+x/9h/7D/2H/uP/cf+Y/+x/9h/7D/2H/uP/cf+Y//9j6r/fCNGrNaPHCBNtelrQ2PKav28AdJQm744NKasNmA0QEIN5BtRzowpqw0MDZDQpu9ENTOmrNa/GyC91OmzM2PKagNAA+RrdRKpmLJav26ANFKnL8+MKav17wbIG6SNOn17ZkxZrX83QOy/wI/xAKZ6fSJiLYkNPDLrAAAVhUkfri9vKbUXBTPycMg07kNITVHs/SVRoqCeiy7FAMAeN+i83fZzj71NK63IfLWxtY7FQ5UsE5Gl7ExDpz6VNVNpQnVVf+OQJbmvoB8AuEbn7ZbBmfw5/g7gdzfHe6W32EhEa/Eh2FzwK8SI8CtEBdUj/BXDKKrnCqHi6ObqT18MhKjxhDQAGGXr++PMws5ZbtF1u4LKa5NbNBj1EQBe6HqAvlvixScbCxE1eg4Ax21NZxx7l1lRmv5ycztROoB1DTZ/KSp4s8AEiFbaFpMzrtF5u3e6CJeoZY6lKljnZEtAE1/kYJRiRWQztK7pgeiylEtdiUbczSj7va+JPlHzXAAVLS3P4EzBVIlT0RByNdgEptjmu0/77RLRPQBobAYrawCMUq2IxNkk4ZIUDtxUI1yAb1H6RIeFWVFASQeRNFtNYJWtr/t03a7cQwD5ZAS3q6CGkg4iWXLhyHaNmmE7YLlyYlyPJmHtFxcA2C3xuFvYiDgAZS21r5HwGdojcp/22yVqV2Y5bwZIn92gw/ohyhWRuNGm5QPh9HY06h5t+ak1J+FMa8tg2yWS5YjltVNBYyIaBwBLa+GvVuLaVyqfNa6j2lWr/XYp7CWAws76bLduagYTEalXxCk3wrEh74loDYCaEH0aartoG3vuc24FhMQ4XRUuaablshHsJKoH2m+34RMAlZPIDN4Il0e9IgLHYvSyrbHMAoBm+jTTtp8o5CZkSXPaLfhkeWqGO+eD6uGO7ttt+xlA2XQyhIMC9YoIHCvSyTbLMt3WQp9PPmqbR7QaUulOuySeaB6FDfogvG2uB5pvt1cCgLzRZAobBOoVkZyQpaNtjH1Hr5rnOU7ovSVlQmOiPbZaPaL/V2uRBaCwjfuvpvd2R+YCSOxNRGSGF1knkK+IITSU/GxAqnjSFPzBpniRsbAsM8AJrQCAI+6fkNbbnVMG4HNbMgzFiphAZA/pz8h9ARA9ILzXLcjhUdfQ4TGW8lYGEJ4OoKSV63Te7poaAI8bkmkoVqTO9Puz4ttq9WRptpMB0FoA2GtpAmlu1ZXG2w2BPIONQbEi5lB2uqFwWaLei6IvyJ2OFt0IMYIG2QAKmrlN3+2ainJFDKCyKPnDjRXOgihiy4/ywi9bG2yVW9dg89fiwrcLg8gIaDMAbHObvts1k1qsiG65HVndAd6/oaFnHUaNGjUkUKrVKCtBRrIOQHKg1FwACPmnXddp06aNU30JIXCp3TQrQd7g/7n4B5M3+H/wPUGe4HHReIPHB+UJHiebJ3i8iJ7gcZN6gccP7AkeR7cnGPYf+4/9x/5j/7H/2H/sP/Yf+4/9x/5j/7H/2H/sP/Yf+4/9x/5j/7H/2H/sP/Yf+4/9x/5j/7H/2H/sP/Yf+4/998+NPw==",import.meta.url).href,Me=new URL("/LoRaSim_Rust_Local/assets/meshtastic-routing-BRLZOvNv.gif",import.meta.url).href,Ee=new URL("/LoRaSim_Rust_Local/assets/aodv-topology-k7H7rL3i.webp",import.meta.url).href,Le=new URL("/LoRaSim_Rust_Local/assets/aodv-topology-tiB9-qtv.gif",import.meta.url).href,Mn=[{id:"ch-overview",number:"01",title:"Cách đọc LoRa Mesh Lab và lõi DES",shortTitle:"Bản đồ kiến thức & DES",tags:["des","wasm","worker","binaryheap","trace","kpi","src","dest"],html:`
      <p>LoRa Mesh Lab mô phỏng truyền cảnh báo từ ${T("Src")} đến ${T("Dest")} bằng Rust/WASM trong Web Worker. Bốn thuật toán đang có là HALMR V0, MeshCore, Meshtastic và AODV-LoRa. Tất cả dùng chung topology, PHY, PRNG seeded và máy lập lịch sự kiện.</p>
      <div class="kb-callout"><strong>Cách học nhanh</strong><span>Đọc chương của một thuật toán, mở scenario tương ứng, sau đó quay lại chương so sánh để đối chiếu cùng một biến cố.</span></div>
      <h4>1.1. Mô hình sự kiện</h4>
      <ul>
        <li>Đồng hồ DES dùng microsecond nguyên và hàng đợi ưu tiên ${T("BinaryHeap")} trong ${T("sim-core/src/engine.rs")}.</li>
        <li>${T("End")} chốt TX, giải phóng radio và đánh giá RX trước ${T("External")}, ${T("Timeout")}, ${T("Overhear")}, ${T("Collect")}, ${T("Send")} và ${T("StartSlot")} khi có cùng timestamp.</li>
        <li>${T("Packet")} mang loại gói, tag, attempt, path, hop, CR, telemetry, timeout và packet id. Các trường riêng Meshtastic được để tùy chọn để không thay đổi packet của ba nhánh còn lại.</li>
        <li>${T("Trace")} ghi TX/RX, backoff, timeout, collision, drop, route, duty và metadata hoạt ảnh. Canvas chỉ đọc trace, không tự quyết định kết quả RF.</li>
      </ul>
      <h4>1.2. Các mốc cần phân biệt</h4>
      <div class="kb-table-wrap"><table><thead><tr><th>Mốc</th><th>Ý nghĩa</th><th>Cách đọc trong trace</th></tr></thead><tbody>
        <tr><td>Đến đích</td><td>Dest chấp nhận cảnh báo lần đầu</td><td>${T("ALARM")} và ${T("stats.delivered")}</td></tr>
        <tr><td>Xác nhận</td><td>Src nhận phản hồi đầu-cuối hợp lệ</td><td>${T("DONE")} và ${T("stats.confirmed")}</td></tr>
        <tr><td>Phục hồi</td><td>Xác nhận sau outage, retry hoặc đổi tuyến</td><td>${T("recoveryMs")} trong benchmark</td></tr>
        <tr><td>Thất bại</td><td>Hết deadline hoặc retry mà không xác nhận</td><td>${T("FAILED")} và ${T("confirmed: false")}</td></tr>
      </tbody></table></div>
      <h4>1.3. KPI dùng chung</h4>
      <ul>
        <li>${T("PDR")} là số lượt đến Dest trên số lượt yêu cầu.</li>
        <li>${T("confirmedRate")} là tỷ lệ Src nhận xác nhận hai chiều.</li>
        <li>${T("latencyMean/P95")} đo đến đích. ${T("recoveryMean/P95")} chỉ tính các lượt có phục hồi.</li>
        <li>${T("transmissions")}, ${T("floodTransmissions")}, ${T("controlTransmissions")}, ${T("maxDuty")} cho biết chi phí truyền, chi phí flooding, gói điều khiển và duty cycle lớn nhất.</li>
      </ul>
      <h4>1.4. Các điểm chung không thuộc riêng thuật toán</h4>
      <p>PHY dùng BW 125 kHz, SF8/SF9, capture effect 6 dB, hidden node, half-duplex, shadowing seeded, nhiễu xung, vật cản, bất đối xứng một chiều và trần tầm phủ 3–5 km. Vì vậy cùng một thuật toán có thể cho trace khác khi đổi seed, SF, môi trường, impulse, topology hoặc MAC TDMA.</p>
    `},{id:"ch-phy",number:"02",title:"Tầng vật lý, thời gian phát và cách dùng kênh",shortTitle:"PHY & mô hình kênh",tags:["phy","sx1262","sf8","sf9","toa","snr","capture","hidden node","duty","asymmetry"],html:`
      <p>Thuật toán chỉ khác nhau ở routing, packet lifecycle và MAC riêng. Việc giải mã gói vẫn đi qua cùng ${T("engine.rs")} và ${T("phy.rs")}.</p>
      <h4>2.1. ToA và ngân sách khung</h4>
      <div class="kb-table-wrap"><table><thead><tr><th>Khung mô phỏng</th><th>Bytes</th><th>SF8</th><th>SF9</th><th>Vai trò</th></tr></thead><tbody>
        <tr><td>AT_REQ / AT_RESP / ROUTE_CONFIRM / ROUTE_ACK</td><td>40</td><td>154,112 ms</td><td>287,744 ms</td><td>Cảnh báo và kiểm chứng tuyến</td></tr>
        <tr><td>Retry CR 4/8</td><td>40</td><td>221,696 ms</td><td>410,624 ms</td><td>Gói chống lỗi</td></tr>
        <tr><td>LINK_ACK</td><td>18</td><td colspan="2">Tính theo kích thước gói</td><td>Xác nhận chặng của gói kiểm chứng HALMR V0</td></tr>
        <tr><td>FLOOD_INIT</td><td>${T("Thay đổi theo nhánh và số đo mang kèm")}</td><td colspan="2">Tăng theo hop</td><td>Khám phá HALMR V0</td></tr>
      </tbody></table></div>
      <p>Công thức airtime nằm trong ${T("phy::toa")}. Meshtastic dùng ${T("16-byte PacketHeader + payload")} riêng, còn MeshCore dùng kích thước envelope/path theo ${T("meshcore.rs")}.</p>
      <h4>2.2. Link và giải mã</h4>
      <ul>
        <li>RSSI được tính theo khoảng cách, shadowing, môi trường, vật cản và bất đối xứng hướng.</li>
        <li>Gói bị loại khi ngoài trần tầm phủ, SNR dưới floor của SF, node đang TX/offline, nhiễu xung hoặc không vượt capture effect.</li>
        <li>Giao thoa được cộng theo công suất tuyến tính. Hidden node được giữ lại để tạo trường hợp hai relay không nghe thấy nhau.</li>
      </ul>
      <h4>2.3. Thời gian chiếm kênh</h4>
      <ul>
        
        <li>Radio tích hợp airtime trong cửa sổ một giờ để tính duty cycle. Tắt nút có thể hủy gói đang phát.</li>
        
      </ul>
      <h4>2.4. MAC TDMA và CSMA</h4>
      <p>${T("scheduledMac")} cấp khe tập trung theo ToA. Khi tắt chế độ này, từng giao thức dùng quy tắc phát riêng. Chế độ MAC chuẩn hóa bỏ chia khe để dùng cấu hình so sánh chung.</p>
    `},{id:"ch-meshcore",number:"03",title:"MeshCore — Học hai chiều và gửi theo tuyến",shortTitle:"MeshCore",algorithm:"meshcore",tags:["meshcore","packet hash","seen table","path","cad","rx delay","retry","fallback","client","repeater","flood","direct"],scenarioId:"meshcore-flood-path",scenarioLabel:"Chạy bài học tuyến MeshCore",html:`
      <div class="kb-mesh-lesson">
        <p class="kb-mesh-intro">Đập cần gửi cảnh báo lũ tới Trạm quản lý. MeshCore học cả danh sách nút trung gian, gắn danh sách đó vào các gói gửi sau và tìm đường mới khi tuyến cũ không còn đưa được xác nhận về.</p>
        <section aria-labelledby="meshcore-terms">
          <h3 id="meshcore-terms">Thuật ngữ đọc trước</h3>
          <ul class="kb-mesh-terms">
            <li><strong lang="en">Client</strong> (thiết bị đầu cuối)</li>
            <li><strong lang="en">Repeater</strong> (nút chuyển tiếp)</li>
            <li><strong lang="en">Flood Routing</strong> (phát lan để tìm đường)</li>
            <li><strong lang="en">Direct Routing</strong> (gửi theo tuyến đã học)</li>
            <li><strong lang="en">Path</strong> (danh sách nút trên tuyến)</li>
            <li><strong lang="en">Path Hash</strong> (mã rút gọn của nút)</li>
            <li><strong lang="en">Packet Hash</strong> (mã nhận diện gói)</li>
            <li><strong lang="en">Seen Table</strong> (bảng gói đã thấy)</li>
            <li><strong lang="en">Packet Queue</strong> (hàng đợi phát)</li>
            <li><strong lang="en">Acknowledgment – ACK</strong> (gói xác nhận)</li>
            <li><strong lang="en">Timeout</strong> (hết thời gian chờ)</li>
            <li><strong lang="en">Retry</strong> (gửi lại)</li>
            <li><strong lang="en">Fallback</strong> (quay lại phát lan)</li>
          </ul>
          <details class="kb-mesh-details">
            <summary>Thuật ngữ vô tuyến và mã trong nhật ký</summary>
            <ul class="kb-mesh-terms">
              <li><strong lang="en">Channel Activity Detection – CAD</strong> (kiểm tra kênh bận)</li>
              <li><strong lang="en">Signal-to-Noise Ratio – SNR</strong> (tỷ số tín hiệu trên nhiễu)</li>
              <li><strong lang="en">Time on Air</strong> (thời lượng phát) · <strong lang="en">RX Delay</strong> (độ trễ sau khi thu)</li>
              <li><strong lang="en">Timestamp</strong> (dấu thời gian) · <strong lang="en">Checksum</strong> (giá trị kiểm tra)</li>
              <li><code>Src</code> (nút nguồn) · <code>Dest</code> (nút đích)</li>
              <li><code>FLOOD_REQ</code> (gói phát lan) · <code>PATH</code> (gói trả tuyến)</li>
              <li><code>AT_REQ</code> (gói gửi theo tuyến) · <code>AT_RESP</code> (gói trả xác nhận)</li>
              <li><code>ROUTE</code> (ghi hoặc xóa tuyến) · <code>ALARM</code> (đích nhận cảnh báo)</li>
              <li><code>DONE</code> (nguồn nhận phản hồi) · <code>FAILED</code> (nguồn hết hạn chờ)</li>
              <li><code>DROP</code> (gói bị bỏ) · <code>Dedup</code> (lọc bản trùng) · <code>CAD_TIMEOUT</code> (chờ kênh quá 4 giây rồi phát)</li>
              <li><code>TX</code> (bắt đầu phát) · <code>RX</code> (thu được gói) · <code>NODE</code> (sự kiện tại nút)</li>
            </ul>
          </details>
        </section>

        <nav class="kb-mesh-jumps" aria-label="Các phần trong chương MeshCore">
          <a href="#meshcore-map">1. Bản đồ</a>
          <a href="#meshcore-flood">2. Ghi đường đi</a>
          <a href="#meshcore-seen">3. Lọc bản sao</a>
          <a href="#meshcore-channel">4. Chờ và kiểm tra kênh</a>
          <a href="#meshcore-learn">5. Học tuyến</a>
          <a href="#meshcore-direct">6. Gửi theo tuyến</a>
          <a href="#meshcore-ack">7. Đến đích và xác nhận</a>
          <a href="#meshcore-retry">8. Phục hồi</a>
          <a href="#meshcore-lab">9. Xem từng mốc</a>
          <a href="#meshcore-reference">10. Tra cứu</a>
        </nav>

        <section aria-labelledby="meshcore-map">
          <h3 id="meshcore-map" tabindex="-1">1. Nhìn bản đồ và vai trò của từng nút</h3>
          <p>Đập và Trạm là hai đầu liên lạc. R1 và R2 là nút chuyển tiếp. Mỗi đầu tự lưu đường dùng để phát tới đầu kia. Hình bên dưới minh họa mạng mà hai chiều dùng hai nhánh độc lập.</p>
          <figure class="kb-mesh-figure">
            <figcaption>Chiều đi qua R1, chiều về qua R2</figcaption>
            <img class="kb-mesh-topology" src="${Te}" width="900" height="360" alt="Đập tới Trạm qua R1 ở nhánh trên. Trạm tới Đập qua R2 ở nhánh dưới." decoding="async">
          </figure>
          <details class="kb-mesh-details kb-mesh-animation">
            <summary>Xem GIF ba lượt trao đổi tuyến</summary>
            <template><img class="kb-mesh-topology" src="${Ae}" width="900" height="360" alt="Yêu cầu đi qua R1, trả tuyến phát lan qua R2, tuyến đối ứng gửi trực tiếp qua R1." decoding="async"></template>
            <p>Xanh lam là yêu cầu, cam là lượt trả tuyến phát lan, xanh lục là lượt gửi tuyến đối ứng. Nhịp phát chỉ dùng để minh họa.</p>
          </details>
        </section>

        <section aria-labelledby="meshcore-flood">
          <h3 id="meshcore-flood" tabindex="-1">2. Phát lan làm danh sách đường đi dài thêm</h3>
          <p>Khi bấm <strong>Khởi tạo mạng</strong>, Đập phát gói thăm dò với danh sách rỗng. Nút đủ điều kiện sẽ thêm mã của mình vào cuối danh sách trước khi phát tiếp.</p>
          <figure class="kb-mesh-figure">
            <figcaption>Phần đường đi trong bản đầu tiên đến Trạm</figcaption>
            <ol class="kb-mesh-flow">
              <li><strong>Đập phát</strong><span>Danh sách rỗng [ ].</span></li>
              <li><strong>R2 thêm tên mình</strong><span>Gói phát tiếp mang [R2].</span></li>
              <li><strong>R5 thêm tên mình</strong><span>Gói phát tiếp mang [R2, R5].</span></li>
              <li><strong>Trạm thu gói</strong><span>Đọc được thứ tự gói đã đi qua.</span></li>
            </ol>
          </figure>
          <p>Nhiều nhánh có thể cùng thử. Trong mô hình, Trạm dùng bản hợp lệ đầu tiên đã qua bước chờ xử lý để trả tuyến. Thời điểm đến phụ thuộc chất lượng thu, thời gian chờ và va chạm.</p>
        </section>

        <section aria-labelledby="meshcore-seen">
          <h3 id="meshcore-seen" tabindex="-1">3. Đường đi thay đổi, mã gói vẫn giữ nguyên</h3>
          <p>Hai bản của cùng một lần phát có thể tới một nút qua hai nhánh khác nhau. Danh sách nút trung gian trong hai bản có thể khác, nhưng việc nối thêm nút vào danh sách không đổi mã nhận diện gói.</p>
          <dl class="kb-mesh-decisions">
            <div><dt>Mã chưa có trong bảng</dt><dd>Nút ghi mã vào bảng cục bộ và xử lý gói.</dd></div>
            <div><dt>Mã đã có trong bảng</dt><dd>Nút bỏ bản sao, giảm số lần phát lặp trên mạng.</dd></div>
          </dl>
          <p>Mỗi lần Đập chủ động gửi lại, mô hình tạo dấu thời gian mới và tính lại mã. Nhờ vậy, nút đã thấy bản cũ vẫn có thể xử lý lần gửi mới.</p>
        </section>

        <section aria-labelledby="meshcore-channel">
          <h3 id="meshcore-channel" tabindex="-1">4. Đặt lịch phát rồi kiểm tra kênh</h3>
          <p><strong>Khi nhận gói phát lan</strong>, nút tính điểm từ chất lượng thu và số byte nhận được. Nếu cần giữ gói từ 50 ms trở lên, nhật ký hiện <code>RX_HOLD</code>. Nút xử lý gói và kiểm tra trùng khi hết thời gian giữ, rồi mới chọn thời gian chờ phát. Gói gửi theo tuyến đã học có khoảng ngẫu nhiên ngắn hơn và không dùng phần trễ sau khi thu của gói phát lan.</p>
          <dl class="kb-mesh-decisions">
            <div><dt>Kênh rảnh đến giờ phát</dt><dd>Nút lấy gói đang chờ ra để phát.</dd></div>
            <div><dt>Kênh bận đến giờ phát</dt><dd>Nút thử lại sau 120, 240 hoặc 360 ms. Nếu khi thử lại kênh vẫn bận và đã chờ quá 4 giây, nút ghi cảnh báo rồi phát.</dd></div>
          </dl>
          <p>Hai bài thực hành giữ cùng cấu hình. Độ trễ sau khi thu được đặt bằng 0, nên phần chờ này tắt. Nút vẫn hoãn khi đang thu gói. Dò kênh chủ động tắt mặc định và có thể bật ở nhóm cấu hình MeshCore.</p>
        </section>

        <section aria-labelledby="meshcore-learn">
          <h3 id="meshcore-learn" tabindex="-1">5. Hai đầu học tuyến qua ba lượt</h3>
          <ol class="kb-mesh-flow">
            <li><strong>Đập phát lan yêu cầu</strong><span>Bản đến Trạm ghi các nút đã đi qua, chẳng hạn [R2, R5].</span></li>
            <li><strong>Trạm phát lan gói trả tuyến</strong><span>Nội dung mang [R2, R5] và xác nhận. Danh sách chuyển tiếp của chính gói trả tuyến bắt đầu rỗng và dài dần trên đường về.</span></li>
            <li><strong>Đập gửi tuyến đối ứng theo tuyến vừa học</strong><span>Đập lưu [R2, R5] rồi gửi trực tiếp theo danh sách đó. Nội dung gói mang danh sách mà lượt trước đã ghi trên chiều về.</span></li>
            <li><strong>Trạm lưu tuyến về</strong><span>Khi nhận gói đối ứng, Trạm lưu danh sách để gửi xác nhận cho các cảnh báo sau. Hai chiều có thể dùng hai nhánh khác nhau.</span></li>
          </ol>
        </section>

        <section aria-labelledby="meshcore-direct">
          <h3 id="meshcore-direct" tabindex="-1">6. Gửi theo tuyến làm danh sách ngắn dần</h3>
          <p>Khi có cảnh báo mới, Đập chép tuyến đã học vào gói. Nút trung gian chỉ phát tiếp nếu mã của nó nằm <strong>đầu danh sách còn lại</strong>.</p>
          <figure class="kb-mesh-figure">
            <figcaption>Cùng hai nút trung gian, cách dùng danh sách đã đổi</figcaption>
            <ol class="kb-mesh-flow">
              <li><strong>Đập phát [R2, R5]</strong><span>R2 đứng đầu. Các nút khác không được chuyển tiếp ở bước này.</span></li>
              <li><strong>R2 phát [R5]</strong><span>R2 bỏ mã của mình.</span></li>
              <li><strong>R5 phát [ ]</strong><span>Đã dùng hết danh sách nút trung gian.</span></li>
              <li><strong>Trạm nhận</strong><span>Trạm vẫn là địa chỉ đích của gói.</span></li>
            </ol>
          </figure>
          <p>Chữ <strong>gửi theo tuyến</strong> có thể bao gồm nhiều chặng vô tuyến. Danh sách rỗng ở lần phát cuối có nghĩa là hết nút trung gian được chỉ định.</p>
        </section>

        <section aria-labelledby="meshcore-ack">
          <h3 id="meshcore-ack" tabindex="-1">7. Phân biệt nhận cảnh báo và xác nhận về nguồn</h3>
          <dl class="kb-mesh-decisions">
            <div><dt>Trạm đã nhận</dt><dd>Trạm chấp nhận nội dung cảnh báo. Bộ đếm đến đích tăng một lần cho mỗi cảnh báo.</dd></div>
            <div><dt>Đập đã nhận xác nhận</dt><dd>Trạm gửi theo tuyến về đã lưu. Nếu chưa có tuyến về, Trạm phát lan gói xác nhận. Đập chỉ biết cảnh báo được xác nhận khi nhận được phản hồi hợp lệ.</dd></div>
          </dl>
          <p>Nếu gói trả lời bị mất, Đập vẫn có thể hết thời gian chờ dù Trạm đã nhận.</p>
        </section>

        <section aria-labelledby="meshcore-retry">
          <h3 id="meshcore-retry" tabindex="-1">8. Mất R2, thử lại rồi tìm tuyến mới</h3>
          <p>Bài phục hồi tắt R2 đúng lúc Đập chuẩn bị gửi cảnh báo trên tuyến đã học. Đập dựa vào việc chưa nhận được xác nhận để quyết định khi nào cần đổi cách gửi.</p>
          <figure class="kb-mesh-figure">
            <figcaption>Từ lần phát đầu trên tuyến cũ đến lần phát lan</figcaption>
            <ol class="kb-mesh-flow">
              <li><strong>Lần 1</strong><span>Đập phát theo tuyến qua R2. Không có xác nhận.</span></li>
              <li><strong>Lần 2 và 3</strong><span>Đập vẫn dùng tuyến cũ, mỗi lần có mã nhận diện gói mới.</span></li>
              <li><strong>Lần 4</strong><span>Đập xóa tuyến cũ và phát lan. Bản đến Trạm đi qua tuyến còn hoạt động.</span></li>
            </ol>
          </figure>
          <p>Trạm phát lan trả tuyến mới, rồi Đập gửi tuyến đối ứng theo tuyến vừa học. Nếu hết thời gian chờ ngay cả sau lần phát lan, mô hình kết thúc lượt gửi thất bại.</p>
        </section>

        <section aria-labelledby="meshcore-lab">
          <h3 id="meshcore-lab" tabindex="-1">9. Hai bài thực hành trong nhật ký</h3>
          <h4>Bài 1 · Học tuyến và gửi cảnh báo lúc 20 giây</h4>
          <ol>
            <li>Tìm gói <code>PATH</code> đầu tiên tại Trạm. Cột Gói hiển thị cách phát lan.</li>
            <li>Tìm gói <code>PATH</code> tại Đập có cách phát theo tuyến. Mở trình soi Đập rồi Trạm để thấy từng đầu học vào thời điểm khác nhau.</li>
            <li>Xem cảnh báo sau 20 giây. Danh sách chuyển tiếp ngắn dần; gói xác nhận dùng tuyến về đã học.</li>
          </ol>
          <button type="button" class="kb-try-btn" data-run-scenario="meshcore-flood-path">Chạy bài học tuyến →</button>
          <h4>Bài 2 · Tắt R2 và học tuyến mới</h4>
          <p>Từ mốc 20 giây, theo dõi hai lần gửi lại qua R2, rồi lần phát lan qua R1, R4 và R7. Trạm học chiều về qua R5 và R1 trong lượt đối ứng. Tua về trước khi Trạm nhận để thấy tuyến về chưa có.</p>
          <button type="button" class="kb-try-btn" data-run-scenario="meshcore-retry-cad">Chạy bài phục hồi →</button>
        </section>

        <section aria-labelledby="meshcore-reference">
          <h3 id="meshcore-reference" tabindex="-1">10. Tra cứu cấu trúc gói và giới hạn mô hình</h3>
          <details class="kb-mesh-details">
            <summary>Kích thước và nội dung gói</summary>
            <div class="kb-table-wrap"><table>
              <thead><tr><th scope="col">Phần</th><th scope="col">Trong mô hình</th><th scope="col">Vai trò</th></tr></thead>
              <tbody>
                <tr><td>Đầu gói</td><td>1 byte</td><td>Kiểu định tuyến, loại và phiên bản nội dung.</td></tr>
                <tr><td>Độ dài và danh sách đường đi</td><td>1 byte độ dài, 1 byte mỗi nút, tối đa 64 byte cho danh sách</td><td>Ghi các nút đã đi qua khi phát lan, hoặc chỉ định các nút còn lại khi gửi theo tuyến.</td></tr>
                <tr><td>Nội dung cảnh báo</td><td>36 byte ở chế độ gốc</td><td>4 byte phần bao và 21 byte thông tin được làm tròn lên hai khối 16 byte.</td></tr>
                <tr><td>Nội dung gói trả tuyến</td><td>4 byte phần bao, cộng nội dung làm tròn theo khối 16 byte</td><td>Mang danh sách tuyến để đầu kia lưu và giá trị kiểm tra xác nhận.</td></tr>
                <tr><td>Nội dung xác nhận riêng</td><td>6 byte ở chế độ gốc</td><td>Xác nhận, số lượt và byte bổ sung theo định dạng tham chiếu.</td></tr>
              </tbody>
            </table></div>
            <p>Giới hạn khung là 255 byte trong mô hình. Thiết bị thật có tùy chọn mã vận chuyển và độ dài mã nút khác, tùy định dạng và phiên bản.</p>
          </details>
          <details class="kb-mesh-details">
            <summary>Hàng đợi, thời điểm phát và khác biệt với thiết bị thật</summary>
            <ul>
              <li>Bảng gói đã thấy giữ tối đa 160 mã tại mỗi nút, bỏ mã cũ nhất khi đầy. Hàng đợi phát của chế độ mô phỏng truy cập kênh riêng có tối đa 32 gói mỗi nút.</li>
              <li>Chế độ gốc lấy thời gian chờ chuyển tiếp theo mili-giây, với hệ số 0,5 cho phát lan và 0,3 cho truyền theo tuyến. Số ký hiệu mở đầu là 32 ở SF8 và 16 ở SF9. Trạm đợi 200 ms trước khi phát xác nhận hoặc gói trả tuyến đầu tiên.</li>
              <li>Chế độ truy cập kênh chuẩn hóa dùng quy tắc chờ chung và bỏ bước kiểm tra kênh riêng trong thuật toán này. Đây là chế độ để so sánh các giao thức trong phòng mô phỏng.</li>
              <li>Luồng học tuyến và cấu hình truy cập kênh gốc dựa trên mã MeshCore 75b04ef0. Hai lần gửi lại theo tuyến trước khi phát lan là chính sách của LoRa Mesh Lab.</li>
            </ul>
          </details>
          <p class="kb-mesh-sources"><a href="https://docs.meshcore.io/packet_format/">Định dạng gói chính thức</a> · <a href="https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md">Tài liệu MeshCore về học và phục hồi tuyến</a></p>
        </section>
      </div>
    `},{id:"ch-meshtastic",number:"04",title:"Meshtastic 2.8.4 — Học chặng tại từng nút",shortTitle:"Meshtastic",algorithm:"meshtastic",tags:["meshtastic","managed flooding","packet header","hop limit","hop start","relay node","next hop","next-hop","packet history","PacketHistory","cad","ack","fallback"],scenarioId:"meshtastic-managed-flood-next-hop",scenarioLabel:"Chạy kịch bản Meshtastic",html:`
      <div class="kb-mesh-lesson">
        <p class="kb-mesh-intro">Đập phát cảnh báo lũ nhưng trạm quản lý nằm ngoài tầm thu trực tiếp. Meshtastic cho các nút ở giữa chuyển tiếp, rồi dùng gói xác nhận quay về để học nên nhờ nút nào ở lần gửi sau.</p>

        <section aria-labelledby="meshtastic-terms">
          <h3 id="meshtastic-terms">Thuật ngữ đọc trước</h3>
          <ul class="kb-mesh-terms">
            <li><strong lang="en">Managed Flooding</strong> (phát lan có kiểm soát)</li>
            <li><strong lang="en">Next-Hop Routing</strong> (định tuyến theo chặng kế tiếp)</li>
            <li><strong lang="en">Relay</strong> (nút chuyển tiếp)</li>
            <li><strong lang="en">Hop Limit</strong> (số chặng chuyển tiếp còn lại)</li>
            <li><strong lang="en">Hop Start</strong> (số chặng chuyển tiếp ban đầu)</li>
            <li><strong lang="en">Packet History</strong> (bảng ghi gói đã thấy)</li>
            <li><strong lang="en">Acknowledgment – ACK</strong> (gói xác nhận)</li>
            <li><strong lang="en">Implicit Acknowledgment</strong> (xác nhận ngầm)</li>
            <li><strong lang="en">Signal-to-Noise Ratio – SNR</strong> (tỷ số tín hiệu trên nhiễu)</li>
            <li><strong lang="en">Contention Window</strong> (cửa sổ tranh chấp)</li>
            <li><strong lang="en">Channel Activity Detection – CAD</strong> (kiểm tra kênh đang bận)</li>
            <li><strong lang="en">Retry</strong> (gửi lại)</li>
            <li><strong lang="en">Fallback</strong> (quay về cách phát dự phòng)</li>
            <li><strong lang="en">Unicast</strong> (gửi riêng cho một nút)</li>
            <li><strong lang="en">Broadcast</strong> (gửi quảng bá cho cả kênh)</li>
          </ul>
          <details class="kb-mesh-details">
            <summary>Tra mã trên bản đồ, nhật ký và dữ liệu xuất</summary>
            <ul class="kb-mesh-terms">
              <li><strong lang="en">Packet Header</strong> (đầu gói) · <strong lang="en">Time on Air</strong> (thời lượng phát) · <strong lang="en">Slot Time</strong> (độ dài khe)</li>
              <li><code>Src</code> (nút nguồn) · <code>Dest</code> (nút đích)</li>
              <li><code>CLIENT</code> (nút thường) · <code>ROUTER</code> (nút hạ tầng phát sớm)</li>
              <li><code>CLIENT_MUTE</code> (nút không chuyển tiếp) · <code>ROUTER_LATE</code> (nút hạ tầng phát muộn)</li>
              <li><code>TX</code> (bắt đầu phát) · <code>RX</code> (thu được gói)</li>
              <li><code>FLOOD_REQ</code> (gói phát lan) · <code>AT_REQ</code> (gói gửi theo chặng đã học) · <code>AT_RESP</code> (gói trả lời)</li>
              <li><code>ALARM</code> (đích nhận cảnh báo) · <code>DONE</code> (nguồn nhận xác nhận) · <code>FAILED</code> (nguồn hết lượt chờ xác nhận)</li>
              <li><code>CAD_TIMEOUT</code> (hết lượt kiểm tra kênh) · <code>CANCEL_REBROADCAST</code> (hủy lịch phát do bản trùng)</li>
              <li><code>NEXT_HOP_LEARNED</code> (đã học chặng kế tiếp) · <code>NEXT_HOP_FALLBACK</code> (quay lại phát lan)</li>
              <li><code>hopLimit</code> (số chặng còn lại) · <code>hopStart</code> (số chặng ban đầu)</li>
              <li><code>nextHop</code> (chỉ định nút chuyển tiếp kế tiếp) · <code>relayNode</code> (dấu của nút vừa phát)</li>
              <li><code>packet_id</code> (mã gói) · <code>route_type</code> (cách định tuyến)</li>
            </ul>
          </details>
        </section>

        <nav class="kb-mesh-jumps" aria-label="Các phần trong chương Meshtastic">
          <a href="#meshtastic-send">1. Bản đồ và gói đầu tiên</a>
          <a href="#meshtastic-budget">2. Đếm chặng</a>
          <a href="#meshtastic-relay">3. Lọc bản trùng</a>
          <a href="#meshtastic-channel">4. Chọn lúc phát</a>
          <a href="#meshtastic-deliver">5. Cảnh báo đến trạm</a>
          <a href="#meshtastic-learn">6. Xác nhận và học chặng</a>
          <a href="#meshtastic-directed">7. Dùng nút đã học</a>
          <a href="#meshtastic-retry">8. Gửi lại khi thiếu xác nhận</a>
          <a href="#meshtastic-lab">9. Xem từng mốc</a>
          <a href="#meshtastic-reference">10. Tra cứu kỹ thuật</a>
        </nav>

        <section aria-labelledby="meshtastic-send">
          <h3 id="meshtastic-send" tabindex="-1">1. Bản đồ và gói đầu tiên</h3>
          <p>Đập biết Trạm là đích, nhưng lúc đầu chưa biết nhờ nút nào chuyển tiếp. Đập phát lan có kiểm soát. Nút đủ điều kiện chuyển gói đi tiếp và giữ nguyên địa chỉ đích.</p>
          <figure class="kb-mesh-figure">
            <figcaption>Ví dụ một tuyến có hai nút trung gian</figcaption>
            <img class="kb-mesh-topology" src="${Ce}" width="900" height="360" alt="Đập nối tới R1, R1 nối tới R2, R2 nối tới Trạm." decoding="async">
          </figure>
          <details class="kb-mesh-details kb-mesh-animation">
            <summary>Xem GIF gói truyền qua từng chặng</summary>
            <template><img class="kb-mesh-topology" src="${Me}" width="900" height="360" alt="Cảnh báo phát lan đến Trạm. Xác nhận phát về Đập. Cảnh báo tiếp theo được chuyển có chỉ định từng chặng." decoding="async"></template>
            <p>Xanh lam là lần đầu, cam là xác nhận, xanh lục là lượt dùng chặng đã học. Nhịp phát chỉ dùng để minh họa.</p>
          </details>
        </section>

        <section aria-labelledby="meshtastic-budget">
          <h3 id="meshtastic-budget" tabindex="-1">2. Đếm số lần được chuyển tiếp</h3>
          <p>Nguồn ghi <strong>3</strong> cho cả số chặng ban đầu và số chặng còn lại. Số ban đầu giữ nguyên. Mỗi nút trung gian giảm số còn lại một lần, ngay trước khi đặt lịch phát tiếp.</p>
          <figure class="kb-mesh-figure">
            <figcaption>Đọc số còn lại trên bản đầu tiên qua R1 và R5</figcaption>
            <ol class="kb-mesh-flow">
              <li><strong>Đập phát với 3</strong><span>Nguồn khởi tạo giới hạn.</span></li>
              <li><strong>R1 nhận 3, phát với 2</strong><span>Bản dữ liệu đã qua một nút trung gian.</span></li>
              <li><strong>R5 nhận 2, phát với 1</strong><span>Bản dữ liệu đã qua hai nút trung gian.</span></li>
              <li><strong>Trạm nhận với 1</strong><span>Gói đã đến đúng địa chỉ.</span></li>
            </ol>
          </figure>
          <div class="kb-callout"><strong>Nếu nút nhận gói với số còn lại bằng 0</strong><span>Nút trung gian dừng chuyển tiếp. Trạm đích vẫn tiếp nhận gói dành cho mình.</span></div>
        </section>

        <section aria-labelledby="meshtastic-relay">
          <h3 id="meshtastic-relay" tabindex="-1">3. Nhận ra bản sao của cùng một gói</h3>
          <p>Mỗi nút dùng <strong>địa chỉ nguồn và mã gói</strong> để tra bảng ghi gói đã thấy. Hai bản có cùng cặp thông tin này vẫn là cùng một gói, dù đến từ hai nút chuyển tiếp khác nhau.</p>
          <dl class="kb-mesh-decisions">
            <div><dt>Thấy lần đầu</dt><dd>Nút ghi nhớ gói và nút vừa phát. Nếu đủ điều kiện, nút lên lịch phát tiếp.</dd></div>
            <div><dt>Thấy lại trong lúc chờ</dt><dd>Nút bổ sung dấu của nút vừa phát. Nút thường có thể hủy lịch phát lan, còn nút hạ tầng phát sớm giữ lịch.</dd></div>
          </dl>
          <figure class="kb-mesh-figure">
            <figcaption>Ví dụ hai nút thường cùng nghe một gói</figcaption>
            <ol class="kb-mesh-flow">
              <li><strong>A và B cùng thu</strong><span>Mỗi nút đặt một lịch phát.</span></li>
              <li><strong>A phát trước</strong><span>B nghe được bản sao trong lúc chờ.</span></li>
              <li><strong>B hủy lịch</strong><span>Kênh chỉ chịu một lần chuyển tiếp ở bước này.</span></li>
            </ol>
          </figure>
        </section>

        <section aria-labelledby="meshtastic-channel">
          <h3 id="meshtastic-channel" tabindex="-1">4. Chọn lúc phát và kiểm tra kênh</h3>
          <p><strong>Khi đặt lịch</strong>, nút chọn một khoảng chờ ngẫu nhiên theo vai trò và tỷ số tín hiệu trên nhiễu. Trong cùng nhóm nút thường, tỷ số thấp hơn cho cửa sổ tranh chấp nhỏ hơn nên nút đó có xu hướng phát sớm. Tín hiệu cũng có thể yếu do vật cản hoặc nhiễu.</p>
          <p><strong>Khi đến giờ phát</strong>, nút kiểm tra kênh một lần nữa.</p>
          <dl class="kb-mesh-decisions">
            <div><dt>Kênh rảnh</dt><dd>Nút bắt đầu phát gói đã chờ.</dd></div>
            <div><dt>Kênh bận</dt><dd>Nút lùi lịch rồi kiểm tra lại. Gói bị bỏ nếu đã hết số lần kiểm tra cho phép.</dd></div>
          </dl>
        </section>

        <section aria-labelledby="meshtastic-deliver">
          <h3 id="meshtastic-deliver" tabindex="-1">5. Trạm nhận cảnh báo trước khi đập biết kết quả</h3>
          <dl class="kb-mesh-decisions">
            <div><dt>Đến đích</dt><dd>Trạm nhận nội dung cảnh báo lần đầu. Các bản gửi lại của cùng cảnh báo không làm tăng bộ đếm này.</dd></div>
            <div><dt>Đã xác nhận</dt><dd>Đập nhận được gói trả lời do trạm gửi. Nếu gói trả lời không về, hai bộ đếm có thể khác nhau.</dd></div>
          </dl>
          <p>Trong lượt đầu của bài thực hành, Trạm nhận bản cảnh báo đầu qua R2 và R8. Đập nhận phản hồi qua R1 và ghi nhớ chặng này vì đã nghe R1 chuyển tiếp cảnh báo.</p>
        </section>

        <section aria-labelledby="meshtastic-learn">
          <h3 id="meshtastic-learn" tabindex="-1">6. Mỗi nút tự học từ gói xác nhận</h3>
          <ol class="kb-mesh-flow">
            <li><strong>Trạm phát xác nhận</strong><span>Gói xác nhận có mã riêng và mang mã của gói cảnh báo cần xác nhận. Khi chưa có chặng về nguồn, gói có thể phát lan.</span></li>
            <li><strong>Nút nghe được xác nhận</strong><span>Nút đối chiếu mã yêu cầu và người phát vừa nghe với các bản chuyển tiếp của cảnh báo mà nó từng nghe.</span></li>
            <li><strong>Nút ghi nhớ chặng gửi tới Trạm</strong><span>Khi chứng cứ khớp, nút cập nhật bảng của chính mình. Đập và các nút trung gian có thể học ở các thời điểm khác nhau.</span></li>
          </ol>
        </section>

        <section aria-labelledby="meshtastic-directed">
          <h3 id="meshtastic-directed" tabindex="-1">7. Nút được chỉ định tự chọn chặng tiếp</h3>
          <p>Trong hình tuyến thẳng, Đập chỉ định R1. Sau khi nhận, R1 tra bảng của chính mình rồi chỉ định R2. R2 cũng tự tra bảng trước khi phát. Địa chỉ đích luôn là Trạm.</p>
          <p>Nút được chỉ định nhưng chưa học được chặng tiếp sẽ dùng phát lan có kiểm soát. Trình soi hiển thị bảng riêng của từng nút để bạn thấy chỗ nào đã học.</p>
        </section>

        <section aria-labelledby="meshtastic-retry">
          <h3 id="meshtastic-retry" tabindex="-1">8. Chờ xác nhận và gửi lại</h3>
          <p>Nguồn gửi riêng có tối đa năm lần phát, tính cả lần đầu. Một nút trung gian đang chuyển theo chỉ định có tối đa ba lần phát tại chặng đó. Nút giữ nguyên mã cảnh báo khi gửi lại.</p>
          <p>Nếu chặng đã học liên tục thiếu xác nhận, lần cuối bỏ chỉ định để những nút khác có thể chuyển tiếp. Khi gói trước còn nằm trong hàng đợi, bộ hẹn giờ dời lịch mà chưa dùng một lượt gửi lại.</p>
        </section>

        <section aria-labelledby="meshtastic-lab">
          <h3 id="meshtastic-lab" tabindex="-1">9. Đọc nhật ký theo hai lượt cảnh báo</h3>
          <ol>
            <li>Lượt đầu, xem Trạm nhận cảnh báo rồi tìm sự kiện học chặng tại Đập. Soi Đập để thấy R1 được lưu cho đích Trạm.</li>
            <li>Tại 40 giây, Đập chỉ định R1. Soi R1 để thấy nó chỉ định R4, rồi soi R4 để thấy nó chỉ định Trạm.</li>
            <li>Tìm gói xác nhận cho lượt thứ hai. Cả hai cảnh báo đều được xác nhận về Đập trong bài thực hành này.</li>
          </ol>
          <button type="button" class="kb-try-btn" data-run-scenario="meshtastic-managed-flood-next-hop">Chạy kịch bản Meshtastic →</button>
        </section>

        <section aria-labelledby="meshtastic-reference">
          <h3 id="meshtastic-reference" tabindex="-1">10. Tra cứu kỹ thuật</h3>
          <details class="kb-mesh-details">
            <summary>Đầu gói 16 byte và kích thước mô phỏng</summary>
            <div class="kb-table-wrap"><table>
              <thead><tr><th scope="col">Vị trí byte</th><th scope="col">Số byte</th><th scope="col">Thông tin</th></tr></thead>
              <tbody>
                <tr><td>0–3</td><td>4</td><td>Địa chỉ đích</td></tr>
                <tr><td>4–7</td><td>4</td><td>Địa chỉ nguồn</td></tr>
                <tr><td>8–11</td><td>4</td><td>Mã gói do nguồn gán</td></tr>
                <tr><td>12</td><td>1</td><td>Các cờ gồm số chặng còn lại (3 bit), yêu cầu xác nhận (1 bit), dấu gói qua cổng mạng (1 bit) và số chặng ban đầu (3 bit)</td></tr>
                <tr><td>13</td><td>1</td><td>Mã băm của kênh</td></tr>
                <tr><td>14</td><td>1</td><td>Nút chuyển tiếp kế tiếp. Giá trị 0 biểu thị không chỉ định nút.</td></tr>
                <tr><td>15</td><td>1</td><td>Dấu của nút vừa phát gói</td></tr>
              </tbody>
            </table></div>
            <p>Dữ liệu bắt đầu sau đầu gói. Thiết bị thật có vùng dữ liệu tối đa 239 byte. Chế độ gốc dùng 36 byte cho gói cảnh báo và 27 byte cho xác nhận, đã gồm đầu gói. Chế độ chuẩn hóa giữ kích thước quy ước 32 và 24 byte.</p>
          </details>
          <details class="kb-mesh-details">
            <summary>Vai trò, cửa sổ chờ và giới hạn của mô hình</summary>
            <ul>
              <li><strong>Vai trò.</strong> Mô hình coi nguồn và đích là nút thường. Nút trung gian có độ dốc bằng 0 được gán vai trò nút hạ tầng phát sớm, các nút trung gian còn lại là nút thường. Các vai trò phát muộn, không chuyển tiếp và ưu tiên nút được đánh dấu yêu thích thuộc cấu hình thiết bị thật.</li>
              <li><strong>Thời điểm phát.</strong> Mô hình giới hạn tỷ số tín hiệu trên nhiễu dùng để tính mức tranh chấp trong khoảng −20 đến 10 dB, ánh xạ tuyến tính thành giá trị từ 3 đến 8 rồi làm tròn xuống để lấy mức tranh chấp. Với mô hình SX1262 ở băng thông 125 kHz, một khe dài 16 ms ở SF8 và 26 ms ở SF9. Nút hạ tầng chọn thời gian chờ trong khoảng từ 0 đến dưới hai lần mức tranh chấp nhân độ dài khe. Nút thường chờ 16 khe rồi rút thêm một số khe nguyên. Gói do nút tự tạo dùng mức bận đo trong 60 giây thay cho chất lượng của gói vừa thu.</li>
              <li><strong>Kênh bận.</strong> Khi dò thấy kênh bận, nút bốc lại số khe chờ. Mô phỏng giới hạn 24 lần hoãn cho mỗi lần phát. Chế độ chuẩn hóa dùng quy tắc chờ chung.</li>
              <li><strong>Bảng ghi gói.</strong> Mô hình giữ tối đa 160 bản ghi mỗi nút và loại bản ghi quá 10 phút kể từ lần thấy cuối. Đây là các tham số của mô hình.</li>
              <li><strong>Học chặng và gửi xác nhận.</strong> Mô hình đối chiếu hành vi định tuyến với mã 2.8.4. Các nút học độc lập từ xác nhận. Chế độ gốc lấy thời gian chờ tối thiểu theo mã tham chiếu và dự trù luồng đi về nhiều chặng. Gói đang chờ hoặc đang phát có thể làm dời thời hạn thử lại.</li>
              <li><strong>Gửi cho cả kênh.</strong> Trên thiết bị thật, nguồn của gói quảng bá tin cậy có thể coi việc nghe một nút phát lại là xác nhận ngầm. Dấu hiệu đó cho biết ít nhất một nút đã chuyển tiếp. Kịch bản ở trên dùng cảnh báo gửi riêng cho một trạm và đo xác nhận về tận nguồn.</li>
            </ul>
          </details>
          <p class="kb-mesh-sources">Tài liệu Meshtastic chính thức · <a href="https://meshtastic.org/docs/overview/mesh-algo/">Thuật toán mạng</a> · <a href="https://meshtastic.org/docs/configuration/radio/device/">Vai trò thiết bị</a></p>
        </section>
      </div>
    `},{id:"ch-aodv",number:"05",title:"AODV-LoRa — Dò tuyến, gửi từng chặng và tìm lại đường",shortTitle:"AODV-LoRa",algorithm:"aodv",tags:["aodv","rreq","rrep","data","ll_ack","rerr","routing table","precursor","cad","no hello"],scenarioId:"aodv-discovery-link-break",scenarioLabel:"Chạy bài học tuyến AODV-LoRa",html:`
      <div class="kb-mesh-lesson">
        <p class="kb-mesh-intro">Đập có cảnh báo lũ cần gửi tới Trạm. Khi chưa có tuyến, Đập dò đường trước. Khi đã có tuyến, mỗi nút chỉ cần biết nên chuyển cảnh báo cho ai tiếp theo. Một chặng hỏng sẽ báo ngược để Đập dò lại đường.</p>
        <section aria-labelledby="aodv-terms">
          <h3 id="aodv-terms">Thuật ngữ đọc trước</h3>
          <ul class="kb-mesh-terms">
            <li><strong lang="en">Ad hoc On-Demand Distance Vector – AODV</strong> (định tuyến véc-tơ khoảng cách theo yêu cầu)</li>
            <li><strong lang="en">Route Request – RREQ</strong> (gói dò tuyến)</li>
            <li><strong lang="en">Route Reply – RREP</strong> (gói trả tuyến)</li>
            <li><strong lang="en">Data – DATA</strong> (gói dữ liệu cảnh báo)</li>
            <li><strong lang="en">Link-Layer Acknowledgment – LL_ACK</strong> (gói xác nhận từng chặng)</li>
            <li><strong lang="en">Route Error – RERR</strong> (gói báo lỗi tuyến)</li>
            <li><strong lang="en">Next Hop</strong> (nút kế tiếp)</li>
            <li><strong lang="en">Routing Table</strong> (bảng định tuyến)</li>
            <li><strong lang="en">Reverse Route</strong> (tuyến ngược về nguồn)</li>
            <li><strong lang="en">Forward Route</strong> (tuyến xuôi về đích)</li>
            <li><strong lang="en">Destination Sequence Number</strong> (số thứ tự của đích)</li>
            <li><strong lang="en">Precursor</strong> (nút phía trước dùng tuyến này)</li>
          </ul>
          <details class="kb-mesh-details">
            <summary>Thuật ngữ vô tuyến và mã trong nhật ký</summary>
            <ul class="kb-mesh-terms">
              <li><strong lang="en">Broadcast</strong> (phát cho các nút lân cận) · <strong lang="en">Unicast</strong> (gửi tới một nút cụ thể)</li>
              <li><strong lang="en">Hop Limit – TTL</strong> (giới hạn số chặng) · <strong lang="en">Local Repair</strong> (sửa tuyến tại nút trung gian)</li>
              <li><strong lang="en">Channel Activity Detection – CAD</strong> (kiểm tra kênh bận) · <strong lang="en">Jitter</strong> (khoảng chờ ngẫu nhiên)</li>
              <li><strong lang="en">Time on Air</strong> (thời lượng phát) · <strong lang="en">Normalized MAC</strong> (chế độ truy cập kênh chuẩn hóa) · <strong lang="en">Hello</strong> (gói kiểm tra láng giềng)</li>
              <li><code>Src</code> (Đập) · <code>Dest</code> (Trạm)</li>
              <li><code>AODV_RREQ</code>, <code>AODV_RREP</code>, <code>AODV_DATA</code>, <code>AODV_LL_ACK</code> (tên các gói tương ứng khi lọc nhật ký)</li>
              <li><code>TX</code> (bắt đầu phát) · <code>RX</code> (thu được gói) · <code>LL_ACK_RX</code> (nhận đúng xác nhận của chặng đang chờ)</li>
              <li><code>L2_RETRY</code> (lên lịch gửi lại một chặng) · <code>LINK_BREAK</code> (xác định đứt chặng) · <code>RERR_ACCEPT</code> (Đập tiếp nhận báo lỗi)</li>
              <li><code>ROUTE</code> (Đập cài tuyến) · <code>ALARM</code> (Trạm nhận cảnh báo) · <code>DONE</code> (mô phỏng ghi lượt hoàn tất)</li>
            </ul>
          </details>
        </section>

        <nav class="kb-mesh-jumps" aria-label="Các phần trong chương AODV-LoRa">
          <a href="#aodv-map">1. Bản đồ</a>
          <a href="#aodv-discover">2. Dò tuyến</a>
          <a href="#aodv-reply">3. Trả tuyến</a>
          <a href="#aodv-table">4. Bảng định tuyến</a>
          <a href="#aodv-data">5. Chuyển cảnh báo</a>
          <a href="#aodv-ack">6. Xác nhận từng chặng</a>
          <a href="#aodv-break">7. Phát hiện đứt chặng</a>
          <a href="#aodv-recover">8. Báo lỗi và dò lại</a>
          <a href="#aodv-lab">9. Xem từng mốc</a>
          <a href="#aodv-reference">10. Tra cứu</a>
        </nav>

        <section aria-labelledby="aodv-map">
          <h3 id="aodv-map" tabindex="-1">1. Nhìn bản đồ trước khi đọc cách tìm đường</h3>
          <p>Đập phát cảnh báo, Trạm nhận cảnh báo, các nút mang tên từ R1 đến R9 có thể chuyển tiếp. Sơ đồ giữ lại các chặng dẫn đến Trạm trong hai lượt của bài mô phỏng.</p>
          <figure class="kb-mesh-figure">
            <figcaption>Hai tuyến giữa Đập và Trạm trong bài mô phỏng</figcaption>
            <img class="kb-mesh-topology" src="${Ee}" width="900" height="320" alt="Tuyến đầu từ Đập qua R1, R5 và R8 đến Trạm. R5 không liên lạc được với R8 khi R8 mất nguồn. Tuyến mới từ Đập qua R3, R6 và R9 đến Trạm." decoding="async">
            <div class="kb-mesh-legend">
              <span><i aria-hidden="true"></i> Tuyến đầu qua R1, R5 và R8</span>
              <span><i aria-hidden="true"></i> Tuyến tìm lại qua R3, R6 và R9</span>
            </div>
          </figure>
          <details class="kb-mesh-details kb-mesh-animation">
            <summary>Xem GIF dò tuyến, báo đứt chặng và tìm lại đường</summary>
            <template><img class="kb-mesh-topology" src="${Le}" width="900" height="320" alt="Gói dò tuyến đi từ Đập tới Trạm, gói trả tuyến đi ngược về Đập và cảnh báo theo tuyến cũ tới Trạm. Sau khi R8 tắt, R5 báo lỗi qua R1 về Đập, rồi Đập tìm lại và gửi cảnh báo qua R3, R6 và R9." decoding="async"></template>
            <p>Ảnh động dùng nhịp minh họa. Mục 9 ghi các thời điểm thực tế trong mô phỏng.</p>
          </details>
        </section>

        <section aria-labelledby="aodv-discover">
          <h3 id="aodv-discover" tabindex="-1">2. Có cảnh báo, Đập mới bắt đầu dò tuyến</h3>
          <p>Khi chưa có tuyến dùng được, Đập giữ cảnh báo lại và phát gói dò tới các nút lân cận. Gói mang địa chỉ nguồn, mã lần dò và giới hạn số chặng để giới hạn phạm vi phát lan.</p>
          <ol class="kb-mesh-flow">
            <li><strong>Đập phát gói dò</strong><span>Mỗi lần dò có mã mới.</span></li>
            <li><strong>R1 nhận từ Đập</strong><span>Ghi rằng muốn quay về Đập thì gửi cho Đập.</span></li>
            <li><strong>R5 nhận từ R1</strong><span>Ghi rằng muốn quay về Đập thì gửi cho R1.</span></li>
            <li><strong>Trạm nhận qua R8</strong><span>Đã có đường để trả gói về nguồn.</span></li>
          </ol>
          <p>Mỗi nút dùng cặp địa chỉ nguồn và mã lần dò để lọc bản trùng. Nút chuyển tiếp giảm giới hạn số chặng, chờ một khoảng ngẫu nhiên và kiểm tra kênh trước khi phát trong cấu hình của bài.</p>
        </section>

        <section aria-labelledby="aodv-reply">
          <h3 id="aodv-reply" tabindex="-1">3. Gói trả tuyến đi ngược và cài đường đi xuôi</h3>
          <p>Trong mô phỏng này, chỉ Trạm tạo gói trả tuyến. Gói quay về theo đường <strong>Trạm → R8 → R5 → R1 → Đập</strong>. Khi nhận được gói, mỗi nút ghi lại nút vừa gửi làm chặng kế tiếp để đi tới Trạm.</p>
          <dl class="kb-mesh-decisions">
            <div><dt>R5 nhận gói dò từ R1</dt><dd>Đường về Đập qua R1.</dd></div>
            <div><dt>R5 nhận gói trả tuyến từ R8</dt><dd>Đường tới Trạm qua R8. Khi tuyến này hỏng, R5 cần báo ngược cho R1.</dd></div>
          </dl>
          <p>Khi gói trả tuyến đến Đập, mô phỏng cài tuyến và đưa cảnh báo đang chờ vào lịch phát.</p>
        </section>

        <section aria-labelledby="aodv-table">
          <h3 id="aodv-table" tabindex="-1">4. Mỗi nút lưu gì trong bảng định tuyến?</h3>
          <dl class="kb-mesh-decisions">
            <div><dt>Đích và nút kế tiếp</dt><dd>Ví dụ, trong bảng của R5, đích là Trạm và nút kế tiếp là R8.</dd></div>
            <div><dt>Số chặng và số thứ tự của đích</dt><dd>Với tuyến đang hợp lệ, mô hình ưu tiên thông tin có số thứ tự mới hơn. Nếu bằng nhau, ưu tiên đường ít chặng hơn.</dd></div>
            <div><dt>Trạng thái và hạn dùng</dt><dd>Tuyến phải hợp lệ và còn hạn mới được dùng. Khi phát hiện đứt chặng, nút gắn trạng thái mất hiệu lực và giữ lại số thứ tự trong một thời gian.</dd></div>
            <div><dt>Các nút dùng tuyến</dt><dd>R5 ghi R1 vào danh sách cần báo khi chặng tới R8 bị hỏng.</dd></div>
          </dl>
          <p>Sơ đồ nhật ký có thể hiện cả đường dự kiến khi Đập bắt đầu phát. Ở các nút chuyển tiếp, phần xử lý dữ liệu lấy chặng kế tiếp từ bảng của chính nút đó.</p>
        </section>

        <section aria-labelledby="aodv-data">
          <h3 id="aodv-data" tabindex="-1">5. Cảnh báo đi từng chặng</h3>
          <ol class="kb-mesh-flow">
            <li><strong>Đập → R1</strong><span>Đập bắt đầu gửi theo tuyến vừa cài.</span></li>
            <li><strong>R1 → R5</strong><span>R1 tra bảng và chuyển tiếp.</span></li>
            <li><strong>R5 → R8</strong><span>R5 chuyển tiếp theo nút kế tiếp của mình.</span></li>
            <li><strong>R8 → Trạm</strong><span>Trạm giải mã dữ liệu và nhận cảnh báo.</span></li>
          </ol>
          <p>Lượt gửi thứ hai dùng lại tuyến đang lưu. Vì R8 vừa tắt, cảnh báo đi được tới R5 rồi mất liên lạc ở chặng tiếp theo.</p>
        </section>

        <section aria-labelledby="aodv-ack">
          <h3 id="aodv-ack" tabindex="-1">6. Một xác nhận chỉ nói về một chặng</h3>
          <dl class="kb-mesh-decisions">
            <div><dt>R1 xác nhận với Đập</dt><dd>Đập biết R1 đã nhận gói. R1 vẫn phải chuyển cảnh báo sang chặng R5.</dd></div>
            <div><dt>Trạm xác nhận với R8</dt><dd>Gói xác nhận cuối cùng chỉ đi từ Trạm về R8. Mô phỏng ghi lượt hoàn tất ngay khi Trạm nhận cảnh báo, trước khi R8 thu được xác nhận này.</dd></div>
          </dl>
          <p>Nút phát chờ xác nhận đúng nút và đúng số thứ tự của chặng. Thời gian chờ tính từ lúc bắt đầu phát, gồm thời lượng phát hai gói, thời gian xử lý và phần dự phòng. Trong bài, các gói trả tuyến và báo lỗi gửi tới một nút cụ thể cũng dùng xác nhận từng chặng.</p>
        </section>

        <section aria-labelledby="aodv-break">
          <h3 id="aodv-break" tabindex="-1">7. R5 phát hiện chặng tới R8 bị đứt</h3>
          <ol class="kb-mesh-flow">
            <li><strong>Lần phát đầu</strong><span>R5 gửi cảnh báo tới R8 mà không nhận được xác nhận.</span></li>
            <li><strong>Hai lần gửi lại</strong><span>R5 chờ một khoảng rồi thử lại cùng chặng.</span></li>
            <li><strong>Hết lượt thử</strong><span>R5 đánh dấu các tuyến qua R8 mất hiệu lực, tăng số thứ tự của các đích bị ảnh hưởng và tạo báo lỗi.</span></li>
          </ol>
          <p>Việc tắt R8 xảy ra trước lúc gửi cảnh báo thứ hai. R5 chỉ phát hiện chặng hỏng khi đã thử phát và hết thời gian chờ xác nhận. Mô hình bỏ gói kiểm tra láng giềng định kỳ.</p>
        </section>

        <section aria-labelledby="aodv-recover">
          <h3 id="aodv-recover" tabindex="-1">8. Báo lỗi về Đập, rồi dò lại từ nguồn</h3>
          <p>Báo lỗi đi theo <strong>R5 → R1 → Đập</strong>. R1 nhận lỗi từ đúng nút kế tiếp trong tuyến của mình nên đánh dấu tuyến cũ mất hiệu lực rồi chuyển báo lỗi về Đập.</p>
          <p>Khi Đập nhận báo lỗi, nó phát một gói dò mới. Gói trả tuyến quay về qua R9, R6 và R3, rồi cảnh báo đang chờ đi theo tuyến mới <strong>Đập → R3 → R6 → R9 → Trạm</strong>.</p>
          <details class="kb-mesh-details">
            <summary>Khi có nhiều nút cần được báo lỗi</summary>
            <p>Bài này có một nút dùng tuyến ở mỗi chặng báo lỗi. Trong mô hình, nút phát hiện đứt chặng có thể gửi cho một nút cụ thể nếu chỉ có một nút cần báo, hoặc phát cho các nút lân cận nếu có nhiều nút cần báo. Mô hình phục hồi bằng cách dò lại từ nguồn.</p>
          </details>
        </section>

        <section aria-labelledby="aodv-lab">
          <h3 id="aodv-lab" tabindex="-1">9. Chạy bài mô phỏng và xem từng mốc</h3>
          <p>Bấm <strong>Chạy bài học tuyến AODV-LoRa</strong> ở đầu chương hoặc ngay dưới đây. Bật <strong>Từng bước</strong> và dùng thanh thời gian để xem chiều truyền, nút đang phát và nút vừa nhận.</p>
          <button type="button" class="kb-try-btn" data-run-scenario="aodv-discovery-link-break">Chạy bài học tuyến AODV-LoRa →</button>
          <details class="kb-mesh-details kb-mesh-milestone">
            <summary>0–932,462 ms · Đập dò, Trạm tạo gói trả tuyến</summary>
            <p>Gói dò đến Trạm qua R1, R5 và R8. Trạm tạo gói trả tuyến ở 932,462 ms.</p>
          </details>
          <details class="kb-mesh-details kb-mesh-milestone">
            <summary>1.207,086–2.186,672 ms · Gói trả tuyến về Đập</summary>
            <p>Trạm lên lịch gửi lại cho R8 ở 1.207,086 ms vì chưa có xác nhận của lần đầu. Lần sau gói tới R8 và tiếp tục qua R5, R1 rồi đến Đập. Đập cài tuyến ở 2.186,672 ms.</p>
          </details>
          <details class="kb-mesh-details kb-mesh-milestone">
            <summary>2.328,624–3.270,000 ms · Cảnh báo đầu tiên đến Trạm</summary>
            <p>Đập bắt đầu phát ở 2.328,624 ms. Trạm nhận cảnh báo ở 3.158,048 ms và mô phỏng ghi hoàn tất cùng lúc. R8 nhận xác nhận từ Trạm ở 3.270,000 ms.</p>
          </details>
          <details class="kb-mesh-details kb-mesh-milestone">
            <summary>25.000,000–26.816,113 ms · Mất R8, R5 thử lại</summary>
            <p>R8 tắt ở 25.000,000 ms. Cảnh báo thứ hai tới R5, nhưng R5 không nhận được xác nhận từ R8. R5 lên lịch hai lần gửi lại ở 25.726,032 và 26.273,278 ms, rồi ghi đứt chặng ở 26.816,113 ms.</p>
          </details>
          <details class="kb-mesh-details kb-mesh-milestone">
            <summary>26.816,113–27.122,929 ms · Báo lỗi quay về Đập</summary>
            <p>R5 tạo báo lỗi ở 26.816,113 ms. Gói đi qua R1 và đến Đập ở 27.122,929 ms. Đập bắt đầu lượt dò mới tại chính thời điểm đó.</p>
          </details>
          <details class="kb-mesh-details kb-mesh-milestone">
            <summary>28.622,888–29.594,264 ms · Cài tuyến mới và gửi lại cảnh báo</summary>
            <p>Đập nhận gói trả tuyến và cài tuyến ở 28.622,888 ms. Cảnh báo theo R3, R6 và R9 đến Trạm ở 29.594,264 ms. Tổng cộng Trạm nhận đủ cả hai cảnh báo.</p>
          </details>
        </section>

        <section aria-labelledby="aodv-reference">
          <h3 id="aodv-reference" tabindex="-1">10. Kích thước gói và phạm vi mô phỏng</h3>
          <details class="kb-mesh-details">
            <summary>Kích thước các gói trong mô hình</summary>
            <p>Gói dò tuyến 19 byte, gói trả tuyến 16 byte, gói dữ liệu 28 byte, gói xác nhận từng chặng 6 byte và gói báo lỗi tuyến 12 byte. Bảng kết quả đếm các gói điều khiển riêng để thấy chi phí dò tuyến, báo lỗi và xác nhận.</p>
          </details>
          <details class="kb-mesh-details">
            <summary>Đối chiếu với RFC 3561</summary>
            <p>RFC 3561 cho phép nút trung gian trả tuyến trong một số điều kiện, dùng gói kiểm tra láng giềng và thử sửa tuyến tại nút trung gian. Bài mô phỏng dùng cấu hình dành cho LoRa với trả tuyến từ Trạm, xác nhận từng chặng và dò lại từ Đập. Chế độ truy cập kênh chuẩn hóa trong phần so sánh dùng cùng công thức chờ phát lan và bỏ bước kiểm tra kênh riêng của AODV-LoRa.</p>
          </details>
          <p class="kb-mesh-sources"><a href="https://www.rfc-editor.org/rfc/rfc3561.html">RFC 3561 · Đặc tả AODV</a></p>
        </section>
      </div>
    `},{id:"ch-stage1-discovery",number:"06",title:"HALMR V0 — Chọn tuyến, phân công và phục hồi hai chiều",shortTitle:"HALMR V0",algorithm:"proposed",tags:["halmr","etx","ewma","toa","subslot","hysteresis","route_confirm","rerr","backup"],scenarioId:"stage1-discovery",scenarioLabel:"Chạy bài khám phá HALMR V0",html:`
      <div class="kb-mesh-lesson">
        <p class="kb-mesh-intro">HALMR V0 giúp Đập gửi cảnh báo tới Trạm và biết khi nào xác nhận đã quay về. Trạm chọn đường đi chính và dự phòng. Đập thu thập các nhánh về rồi kiểm chứng hai chiều trước khi đưa tuyến vào sử dụng.</p>
        <section aria-labelledby="halmr-terms">
          <h3 id="halmr-terms">Thuật ngữ đọc trước</h3>
          <ul class="kb-mesh-terms">
            <li><strong lang="en">Controlled Flooding</strong> (phát lan có kiểm soát)</li>
            <li><strong lang="en">Source Routing</strong> (chỉ định chặng bằng danh sách trong gói)</li>
            <li><strong lang="en">Subslot</strong> (khe phụ)</li>
            <li><strong lang="en">Collection Window</strong> (cửa sổ thu thập)</li>
            <li><strong lang="en">Passive Overhearing</strong> (nghe lỏm xác nhận)</li>
            <li><strong lang="en">Signal-to-Noise Ratio – SNR</strong> (tỷ số tín hiệu trên nhiễu)</li>
            <li><strong lang="en">Exponential Weighted Moving Average – EWMA</strong> (trung bình trượt có trọng số hàm mũ)</li>
            <li><strong lang="en">Expected Transmission Count – ETX</strong> (số lần truyền kỳ vọng)</li>
            <li><strong lang="en">Time on Air – ToA</strong> (thời gian gói chiếm kênh)</li>
          </ul>
          <details class="kb-mesh-details">
            <summary>Mã gói trong nhật ký</summary>
            <p><code>FLOOD_INIT</code> (gói khám phá) · <code>ROUTE_SYNC</code> (gói đề xuất tuyến) · <code>ROUTE_CONFIRM</code> (yêu cầu kiểm chứng) · <code>ROUTE_ACK</code> (phản hồi kiểm chứng) · <code>LINK_ACK</code> (xác nhận chặng) · <code>AT_REQ</code> (cảnh báo) · <code>AT_RESP</code> (xác nhận cảnh báo) · <code>RERR</code> (báo lỗi cạnh).</p>
          </details>
        </section>
        <nav class="kb-mesh-jumps" aria-label="Các phần trong chương HALMR V0">
          <a href="#halmr-discover">1. Khám phá</a>
          <a href="#halmr-score">2. Tính chi phí</a>
          <a href="#halmr-install">3. Kiểm chứng</a>
          <a href="#halmr-data">4. Gửi cảnh báo</a>
          <a href="#halmr-recover">5. Phục hồi</a>
        </nav>
        <section aria-labelledby="halmr-discover">
          <h3 id="halmr-discover" tabindex="-1">1. Thu thập nhánh đi tới Trạm</h3>
          <ol>
            <li>Đập bắt đầu một phiên mới khi khởi tạo hoặc cần tìm lại đường.</li>
            <li>Mỗi nút trung gian bỏ nhánh đã qua chính mình và giữ tối đa hai nhánh khác nhau. Khi chuyển tiếp, nút nối ID và số đo của chặng vừa nhận. Mỗi nhánh đi tối đa tám chặng.</li>
            <li>Ở chế độ truy cập kênh gốc, hai lượt chuyển tiếp của một nút dùng hai nhóm khe phụ. Khi chọn truy cập kênh chuẩn hóa, chúng dùng quy tắc chờ ngẫu nhiên chung.</li>
            <li>Từ nhánh đầu tiên, Trạm mở cửa sổ thu thập và dựng đồ thị có hướng từ các nhánh giải mã được. Trạm đề xuất tuyến đi tốt nhất và ưu tiên tuyến dự phòng không dùng chung nút trung gian.</li>
          </ol>
        </section>
        <section aria-labelledby="halmr-score">
          <h3 id="halmr-score" tabindex="-1">2. Chấm điểm từng chặng</h3>
          <dl class="kb-mesh-decisions">
            <div><dt>Đếm những gì?</dt><dd>Một gói kiểm chứng đã phát được tính là một cơ hội. Nút phát ghi 1 khi xác nhận chặng về đúng hạn và 0 khi hết hạn. Mẫu được lưu riêng theo hướng, hệ số trải phổ và tỷ lệ mã hóa.</dd></div>
            <div><dt>Lần đo mới ảnh hưởng ra sao?</dt><dd>Xác suất mới bằng 70% giá trị cũ cộng 30% kết quả mới. Ví dụ, từ 0,90, một lần hết hạn cho giá trị 0,63. Số lần truyền kỳ vọng lúc đó khoảng 1,59.</dd></div>
            <div><dt>Đọc điểm thế nào?</dt><dd>Mỗi chặng đã đo có chi phí bằng số lần truyền kỳ vọng nhân thời gian phát gói 40 byte ở tỷ lệ mã hóa 4/5. Điểm tuyến là tổng các chặng, tính bằng mili giây. Giá trị này đo thời gian phát dự kiến, còn độ trễ thực có thêm chờ và xử lý.</dd></div>
            <div><dt>Khi chưa có mẫu?</dt><dd>Dùng tỷ số tín hiệu trên nhiễu để ước lượng tạm. Trong trình soi, số chặng ước tính cho biết phần nào của điểm tuyến thiếu mẫu mới. Khi toàn mạng dùng cùng hồ sơ phát, số lần truyền kỳ vọng quyết định thứ tự các tuyến đã đo.</dd></div>
          </dl>
        </section>
        <section aria-labelledby="halmr-install">
          <h3 id="halmr-install" tabindex="-1">3. Tìm đường về và kiểm chứng</h3>
          <ol>
            <li>Trạm gửi đề xuất bằng đường về đã xác thực, nếu có. Lần đầu, Trạm phát lan đề xuất để các nút ghi lại đường về theo chặng thật sự nhận. Nếu việc phát lan đã hết lượt, Trạm có thể thử gửi qua danh sách nút cụ thể và chỉ giữ đường về khi gói thử thực sự tới Đập.</li>
            <li>Đập chọn đường về từ các nhánh thu được và gửi yêu cầu kiểm chứng qua tuyến đi Trạm vừa đề xuất. Các nút trên cả hai chiều gửi xác nhận chặng của gói kiểm chứng.</li>
            <li>Trạm phản hồi qua đường về Đập chọn. Khi phản hồi cùng phiên tới Đập, cặp tuyến mới trở thành khả dụng. Cơ chế thử tiếp nhận thêm phương án dự phòng nếu có.</li>
          </ol>
          <figure class="kb-mesh-figure">
            <figcaption>Ví dụ trên kịch bản mất R1, trước khi tắt nút</figcaption>
            <dl class="kb-mesh-decisions">
              <div><dt>Tuyến đi</dt><dd><strong>Đập → R1 → R5 → Trạm</strong><br>Đập giao chặng đầu cho R1. R1 chuyển cho R5, rồi R5 gửi tới Trạm.</dd></div>
              <div><dt>Tuyến về</dt><dd><strong>Trạm → R5 → R2 → Đập</strong><br>Cùng qua R5, nhưng R2 đảm nhận chặng cuối về Đập.</dd></div>
              <div><dt>Dự phòng chiều đi</dt><dd><strong>Đập → R3 → R6 → R9 → Trạm</strong><br>Đường này tránh các nút trung gian của tuyến đi chính.</dd></div>
            </dl>
          </figure>
          <button type="button" class="kb-try-btn" data-run-scenario="stage1-asymmetry-fallback">Xem hai chiều trên bản đồ</button>
        </section>
        <section aria-labelledby="halmr-data">
          <h3 id="halmr-data" tabindex="-1">4. Gửi cảnh báo theo tuyến đã cài</h3>
          <ol class="kb-mesh-flow">
            <li><strong>Đập gửi</strong><span>Gói chỉ định nút kế tiếp.</span></li>
            <li><strong>Nút trung gian nhận</strong><span>Chuyển cho nút tiếp theo trong danh sách.</span></li>
            <li><strong>Trạm nhận cảnh báo</strong><span>Kích hoạt một lần và gửi xác nhận về.</span></li>
            <li><strong>Đập nhận xác nhận</strong><span>Giao dịch được xác nhận hai chiều.</span></li>
          </ol>
          <p>Sau khi phát, nút nghe xem chặng được giao có tiếp tục truyền hay chưa. Gói có thể đã đến Trạm dù xác nhận chưa quay về tới Đập. Hai tỷ lệ này được báo riêng.</p>
        </section>
        <section aria-labelledby="halmr-recover">
          <h3 id="halmr-recover" tabindex="-1">5. Chuyển tuyến khi mất một chặng</h3>
          <ol>
            <li>Chờ hết hạn nghe rồi thử một lần với tỷ lệ mã hóa 4/8.</li>
            <li>Nếu vẫn lỗi, báo cạnh có hướng cùng phiên đang dùng. Ví dụ cạnh Đập → R1 lỗi thì Đập có thể đổi tuyến đi và giữ tuyến về qua R2.</li>
            <li>Khi không còn tuyến dự phòng khả dụng, Đập khám phá lại trong cùng giao dịch. Lần khám phá cuối giữ một nhánh mỗi nút để giới hạn lưu lượng.</li>
          </ol>
          <p>Mở trình soi ở Đập để thấy cạnh vừa bị loại và chặng mới được giao. Tua về trước sự cố để đối chiếu tuyến cũ.</p>
          <button type="button" class="kb-try-btn" data-run-scenario="stage1-rerr-backup">Xem mất R1 và chuyển dự phòng</button>
          <button type="button" class="kb-try-btn" data-run-scenario="stage1-rescue-reinit">Xem mất cả hai tuyến</button>
          <p class="kb-mesh-sources"><a href="https://www.rfc-editor.org/rfc/rfc4728.html">Đường ghi trong gói</a> · <a href="https://www.rfc-editor.org/rfc/rfc3561.html">Khám phá theo yêu cầu và báo lỗi</a> · <a href="https://dspace.mit.edu/entities/publication/8749318e-6f6b-49b8-bbaf-f9c7edf58ab8">Công trình gốc về số lần truyền kỳ vọng</a> · <a href="https://www.rfc-editor.org/rfc/rfc7779.html">Chi phí thời gian phát có hướng</a></p>
        </section>
      </div>
    `},{id:"ch-comparison",number:"07",title:"So sánh bốn thuật toán",shortTitle:"So sánh chi tiết",tags:["comparison","matrix","meshcore","meshtastic","aodv","proposed","benchmark","fsm","mac","routing"],html:`
      <p>Bảng dưới đây so sánh hành vi thật trong app hiện tại. “Không có” nghĩa là nhánh đó không duy trì cơ chế tương ứng, không phải thiếu một phần giao diện.</p>
      <div class="kb-comparison-wrap"><table class="kb-comparison"><thead><tr><th>Khía cạnh</th><th>MeshCore</th><th>Meshtastic</th><th>AODV-LoRa</th><th>HALMR V0</th></tr></thead><tbody>
        <tr class="kb-group"><th colspan="5">Mục tiêu và kiến trúc</th></tr>
        <tr><th>Vai trò</th><td>Client/Repeater</td><td>CLIENT/ROUTER</td><td>Client/Router, bảng phân tán</td><td>Src/Dest + server routing</td></tr>
        <tr><th>Trạng thái route</th><td>Path/out_path</td><td>next_hop theo Dest</td><td>next_hop, sequence, lifetime, precursor</td><td>Tuyến đi/về, dự phòng và lịch sử đo tại nút</td></tr>
        <tr><th>Nơi tính route</th><td>Src/endpoint</td><td>Học từng next-hop</td><td>Mỗi node cập nhật route table</td><td>Trạm chọn đường đi, Đập chọn đường về từ nhánh thu</td></tr>
        <tr class="kb-group"><th colspan="5">Packet và wire budget</th></tr>
        <tr><th>Khám phá</th><td>FLOOD_REQ + path hash</td><td>Managed Flooding</td><td>RREQ 19 B</td><td>FLOOD_INIT + telemetry</td></tr>
        <tr><th>Phản hồi</th><td>PATH</td><td>ACK/AT_RESP</td><td>RREP 16 B</td><td>ROUTE_SYNC → ROUTE_CONFIRM → ROUTE_ACK</td></tr>
        <tr><th>Data/ACK</th><td>AT_REQ/AT_RESP</td><td>32 B data, 24 B ACK</td><td>DATA 28 B, LL_ACK 6 B</td><td>AT_REQ/AT_RESP theo path</td></tr>
        <tr><th>Header đặc trưng</th><td>hash, path, timestamp</td><td>16 B hop/next_hop/relay</td><td>MAC + network + app payload</td><td>Số phiên, chỉ số chặng, danh sách nút, mẫu liên kết</td></tr>
        <tr><th>ToA logic</th><td>Envelope + path hash</td><td>16 B + payload</td><td>RREQ/RREP/RERR/LL_ACK cố định</td><td>40 B cảnh báo, 18 B xác nhận chặng, khám phá thay đổi</td></tr>
        <tr class="kb-group"><th colspan="5">Routing và forwarding</th></tr>
        <tr><th>Forward flood</th><td>Seen hash, nối path</td><td>hop_limit và PacketHistory</td><td>RREQ dedup theo origin/id</td><td>Tối đa 2 branch/node</td></tr>
        <tr><th>Forward direct</th><td>Cắt đầu path</td><td>Node khớp next_hop</td><td>Next-hop từng chặng</td><td>Path primary/backup</td></tr>
        <tr><th>Đường dự phòng</th><td>Không</td><td>Fallback flood</td><td>RREQ mới sau RERR</td><td>Backup route tách node</td></tr>
        <tr><th>Giới hạn hop</th><td>Path tối đa 64 B</td><td>hop_limit 3, tối đa 7</td><td>NET_DIAMETER 8</td><td>tối đa 8 chặng discovery</td></tr>
        <tr class="kb-group"><th colspan="5">MAC, dedup và xác nhận</th></tr>
        <tr><th>Backoff flood</th><td>rx_delay + jitter</td><td>CW theo SNR/role</td><td>Jitter RREQ hoặc normalized</td><td>Khe phụ ở chế độ gốc, chờ ngẫu nhiên khi chuẩn hóa</td></tr>
        <tr><th>CAD</th><td>Explicit CAD retry</td><td>CAD trước TX</td><td>CAD trước TX, normalized bỏ CAD</td><td>PHY chung, TDMA tùy chọn</td></tr>
        <tr><th>Dedup key</th><td>PacketHash FIFO 160</td><td>(from,id), relay list, TTL</td><td>(orig_addr,rreq_id)</td><td>Mã giao dịch, lượt thử và giới hạn nhánh</td></tr>
        <tr><th>ACK</th><td>ACK đầu-cuối</td><td>ACK học next-hop</td><td>LL_ACK từng chặng</td><td>Nghe lỏm dữ liệu, xác nhận chặng khi kiểm chứng</td></tr>
        <tr><th>Hủy rebroadcast</th><td>Seen drop</td><td>CLIENT cancel</td><td>Không</td><td>Overhear hủy retry</td></tr>
        <tr class="kb-group"><th colspan="5">Retry, lỗi và phục hồi</th></tr>
        <tr><th>Retry direct</th><td>2 retry rồi flood</td><td>4 retry, tổng 5</td><td>L2 retry 2 lần, RERR</td><td>CR4/8 theo hop</td></tr>
        <tr><th>Fallback</th><td>FLOOD fallback</td><td>Xóa next_hop rồi flood</td><td>RREQ mới</td><td>Backup rồi pha cứu hộ</td></tr>
        <tr><th>Báo lỗi cục bộ</th><td>Không có RERR</td><td>Timeout/ACK</td><td>RERR đơn hoặc broadcast precursor</td><td>Báo cạnh có hướng kèm phiên</td></tr>
        <tr><th>Link quality</th><td>packet score</td><td>SNR cho CW</td><td>LL_ACK success/timeout</td><td>Đo xác nhận chặng, làm trơn và tính thời gian phát kỳ vọng</td></tr>
        <tr><th>Topology edit</th><td>Route/path mới</td><td>state map theo run</td><td>Route invalidation qua RERR</td><td>invalidate route hoặc reinit</td></tr>
        <tr class="kb-group"><th colspan="5">KPI và diễn giải</th></tr>
        <tr><th>Độ trễ khỏe</th><td>Flood + PATH, direct</td><td>Flood ACK, next-hop</td><td>RREQ + RREP + DATA</td><td>Discovery + collect + sync</td></tr>
        <tr><th>Chi phí flood</th><td>Cao khi fallback</td><td>Giảm sau next-hop</td><td>Cao lúc discovery</td><td>Cao lúc discovery, thấp direct</td></tr>
        <tr><th>Trace nổi bật</th><td>CAD_TIMEOUT, Seen, PATH</td><td>hopLimit, relayNode, CANCEL</td><td>RREQ, RREP, LL_ACK, RERR</td><td>COLLECT, WATCH, ROUTE_SYNC → ROUTE_CONFIRM → ROUTE_ACK</td></tr>
        <tr><th>Thước đo chính</th><td>flood/CAD</td><td>hop/confirmed</td><td>PDR/latency/control TX</td><td>recovery/backup/confirmed</td></tr>
      </tbody></table></div>
      <h4>7.1. Điều không thể nén hoàn toàn vào bảng</h4>
      <p><strong>Khác biệt về thời điểm biết lỗi.</strong> MeshCore chủ yếu biết lỗi sau timeout đầu-cuối. Meshtastic biết relay nào đã phát và có thể hủy bản sao hoặc fallback next-hop. AODV biết lỗi tại hop sau khi LL_ACK hết retry. HALMR V0 biết thêm chất lượng link ngược và có thể phát RERR ngay tại hop.</p>
      <p><strong>Khác biệt về ý nghĩa “đường tốt”.</strong> MeshCore ưu tiên path hash và tính đơn giản. Meshtastic ưu tiên progress theo SNR/role rồi học byte next-hop. AODV ưu tiên dest_seq_num rồi hop_count. HALMR V0 dùng số lần truyền kỳ vọng nhân thời gian phát gói và ưu tiên đường dự phòng ít trùng nút.</p>
      <p><strong>Khác biệt về trạng thái dài hạn.</strong> MeshCore giữ path tại endpoint. Meshtastic giữ next-hop table. AODV giữ route table và precursor ở từng node. HALMR V0 giữ tuyến đã xác thực ở hai đầu và số đo cục bộ tại nút. State leakage phải được reset giữa các simulation run và Monte Carlo trial.</p>
      <p><strong>Khác biệt về mục tiêu thí nghiệm.</strong> MeshCore là đối chứng flooding/path gần firmware. Meshtastic dùng để nghiên cứu managed flooding và next-hop. AODV dùng để đo chi phí discovery và phục hồi theo hop. HALMR V0 dùng để đánh giá route selection và resilience.</p>
      <h4>7.2. Chọn thuật toán theo câu hỏi nghiên cứu</h4>
      <div class="kb-table-wrap"><table><thead><tr><th>Câu hỏi</th><th>Nên bắt đầu từ</th><th>Vì sao</th></tr></thead><tbody><tr><td>Seen/path/CAD ảnh hưởng thế nào?</td><td>MeshCore</td><td>Có packet hash, queue và CAD</td></tr><tr><td>Next-hop giảm broadcast storm không?</td><td>Meshtastic</td><td>So sánh flood lượt đầu với directed relay lượt sau</td></tr><tr><td>Discovery và RERR từng hop ảnh hưởng thế nào?</td><td>AODV-LoRa</td><td>RREQ/RREP, LL_ACK, precursor và RERR quan sát riêng</td></tr><tr><td>Đánh giá liên kết hai chiều và đổi tuyến thế nào?</td><td>HALMR V0</td><td>Có lịch sử liên kết, chi phí theo chặng và kiểm chứng riêng từng chiều.</td></tr></tbody></table></div>
    `},{id:"ch-timing-events",number:"08",title:"Từ điển trace, timeline và cách đọc một lượt mô phỏng",shortTitle:"Trace & timeline",tags:["trace","timeline","tx","rx","drop","collision","backoff","watch","route","benchmark"],html:`
      <p>Timeline là nơi kiểm chứng máy trạng thái. Hãy đọc từ trái sang phải theo timestamp, sau đó đối chiếu ${T("packet_id")}, ${T("tag")}, ${T("attempt")}, ${T("pathId")} và node.</p>
      <div class="kb-table-wrap"><table><thead><tr><th>Sự kiện</th><th>Ý nghĩa</th><th>Thuật toán thường tạo</th></tr></thead><tbody><tr><td>${T("TX/RX")}</td><td>Bắt đầu phát / giải mã thành công</td><td>Tất cả</td></tr><tr><td>${T("BACKOFF")}</td><td>Đưa relay vào cửa sổ chờ</td><td>MeshCore, Meshtastic, HALMR V0</td></tr><tr><td>${T("WATCH/OVERHEARD")}</td><td>Cửa sổ nghe lỏm và xác nhận ngầm</td><td>HALMR V0</td></tr><tr><td>${T("COLLECT/COLLECT_BRANCH")}</td><td>Mở và nạp nhánh khám phá</td><td>HALMR V0</td></tr><tr><td>${T("CAD_TIMEOUT")}</td><td>Kênh bận quá số lần CAD</td><td>MeshCore/Meshtastic</td></tr><tr><td>${T("CANCEL_REBROADCAST")}</td><td>Relay CLIENT hủy bản đang chờ</td><td>Meshtastic</td></tr><tr><td>${T("RERR_ACCEPT")}</td><td>Src nhận báo lỗi hợp lệ</td><td>HALMR V0</td></tr><tr><td>${T("ALARM/DONE/FAILED")}</td><td>Đến đích/xác nhận/thất bại</td><td>Tất cả</td></tr></tbody></table></div>
      <h4>8.1. Quy trình debug</h4>
      <ol><li>Kiểm ${T("LINKS")} và SNR floor trước khi kết luận thuật toán sai.</li><li>Kiểm TX source có đúng packet kind, byte budget, attempt và route type.</li><li>Kiểm relay có nhận không. Nếu có RX nhưng không có BACKOFF, kiểm dedup/hop/next-hop.</li><li>Kiểm BACKOFF có nằm trước TX và CAD có dời lịch không.</li><li>Phân biệt DROP do SNR, collision, half-duplex, offline, dedup hay hop limit.</li><li>Đối chiếu delivered với confirmed. Đến Dest chưa đồng nghĩa Src đã nhận ACK.</li></ol>
      <h4>8.2. Scenario nên chạy</h4>
      <ul><li>MeshCore: FLOOD/PATH và CAD retry.</li><li>Meshtastic: lượt đầu học next-hop, lượt sau directed relay, tắt relay để fallback.</li><li>HALMR V0: khám phá hai chiều, xác thực tuyến và đổi dự phòng.</li></ul>
    `},{id:"ch-zephyr",number:"09",title:"Giới hạn mô phỏng, benchmark và hướng port phần cứng",shortTitle:"Benchmark & porting",tags:["benchmark","zephyr","sx1262","zbus","unverified","hardware","limitations"],html:`
      <h4>9.1. Benchmark đọc như thế nào</h4>
      <p>Benchmark chạy 100 trial dùng cùng topology, seed và outage cho các protocol được chọn. Warmup route bị loại khỏi KPI pha đo. Mỗi group gồm tổng hợp, hỏng một repeater, sạt lở cùng sườn và môi trường xấu.</p>
      <ul><li>Không so raw latency giữa hai trial có route initialization khác nhau nếu chưa kiểm ${T("initialRoute")}.</li><li>P95 chỉ tính sample thành công. N/A nghĩa là không có sample hợp lệ, không phải bằng 0.</li></ul>
      <h4>9.2. Những gì chưa phải firmware</h4>
      <ul><li>PHY là mô hình SX1262 và không thay thế đo board thật.</li><li>Role Meshtastic, Favorite zero-cost hop, channel utilization mapping, PacketHistory TTL và hệ số retransmission chưa được khóa thống nhất trong tài liệu.</li><li>TDMA dùng đồng hồ chung lý tưởng, không tính chi phí trao đổi lịch.</li><li>Zephyr mapping trong ${T("docs/ZEPHYR_PORTING_GUIDE.md")} là thiết kế tham khảo, cần ${T("west build")} và board test.</li></ul>
      <h4>9.3. Porting checklist</h4>
      <div class="kb-table-wrap"><table><thead><tr><th>Trong app</th><th>Trên firmware</th><th>Điểm cần đo</th></tr></thead><tbody><tr><td>BinaryHeap event</td><td>k_work_delayable/k_msgq</td><td>Timer jitter</td></tr><tr><td>phy::toa</td><td>SX1262 get time on air</td><td>SF/BW/CR/preamble</td></tr><tr><td>PacketHistory</td><td>mảng vòng tĩnh</td><td>RAM và TTL</td></tr><tr><td>CAD retry</td><td>RadioLib/driver IRQ</td><td>busy channel và false CAD</td></tr></tbody></table></div>
    `}],we=`
<section id="knowledge-view" class="knowledge-shell" hidden aria-label="Kiến thức và thuật toán">
  <div class="kb-hero panel">
    <div><span class="kb-eyebrow">Knowledge workspace</span><h2>Kiến thức &amp; Thuật toán</h2><p>Tài liệu nội bộ bám theo lõi mô phỏng, trace và benchmark hiện tại.</p></div>
    <div class="kb-hero-stats"><span><strong>5</strong> thuật toán</span><span><strong>12</strong> chương</span><span><strong>1</strong> ma trận so sánh</span></div>
  </div>
  <div class="kb-toolbar panel">
    <label><span>Phạm vi</span><select id="kb-scope" aria-label="Lọc theo phạm vi"><option value="all">Tất cả nội dung</option><option value="meshcore">MeshCore</option><option value="meshtastic">Meshtastic</option><option value="aodv">AODV-LoRa</option><option value="proposed">HALMR V0</option><option value="common">Kiến trúc chung</option></select></label>
    <label class="kb-search-label"><span>Tìm trong chương</span><input id="kb-search" type="search" placeholder="Ví dụ: RERR, next-hop, ETX, ToA…" aria-label="Tìm trong kiến thức"></label>
    <button id="kb-open-comparison" type="button" class="primary">Mở bảng so sánh</button>
  </div>
  <aside class="panel kb-toc" aria-label="Mục lục kiến thức"><div class="kb-toc-head"><h2>Mục lục</h2><p>Chọn một chương để nhảy tới phần tương ứng.</p></div><nav id="kb-nav" class="kb-nav">${Mn.map((t,e)=>`<button type="button" class="kb-nav-item${e===0?" active":""}" data-chapter="${t.id}" data-algorithm="${t.algorithm??"common"}"><span class="kb-nav-num">${t.number}</span><span class="kb-nav-title">${t.shortTitle}</span></button>`).join("")}</nav></aside>
  <div id="kb-content" class="kb-content">${Mn.map(t=>`<article id="${t.id}" class="panel kb-article" data-tags="${t.tags.join(" ")}" data-algorithm="${t.algorithm??"common"}"><header class="kb-article-head"><div><span class="kb-badge">${t.number}</span><h2>${t.title}</h2></div>${t.scenarioId?`<button type="button" class="kb-try-btn" data-run-scenario="${t.scenarioId}">${t.scenarioLabel??"Thử trên mô phỏng"} →</button>`:""}</header><div class="kb-body">${t.html}</div></article>`).join("")}</div>
</section>`;function $e(t){const e=document.getElementById("kb-nav"),n=document.getElementById("kb-content"),i=document.getElementById("kb-search"),h=document.getElementById("kb-scope"),c=document.getElementById("kb-open-comparison"),a=Array.from(e.querySelectorAll("[data-chapter]")),d=Array.from(n.querySelectorAll(".kb-article"));function r(o){for(const R of a)R.classList.toggle("active",R.dataset.chapter===o)}function s(o){r(o),document.getElementById(o)?.scrollIntoView({behavior:"smooth",block:"start"})}function m(){const o=i.value.trim().toLowerCase(),R=h.value;for(const x of d){const f=R==="all"||x.dataset.algorithm===R||R==="common"&&x.dataset.algorithm==="common",C=!o||`${x.dataset.tags??""} ${x.textContent??""}`.toLowerCase().includes(o),b=f&&C;x.hidden=!b;const A=a.find(S=>S.dataset.chapter===x.id);A&&(A.hidden=!b)}}for(const o of a)o.addEventListener("click",()=>{o.dataset.chapter&&s(o.dataset.chapter)});for(const o of n.querySelectorAll("[data-run-scenario]"))o.addEventListener("click",()=>{const R=o.dataset.runScenario;R&&t(R)});for(const o of n.querySelectorAll(".kb-mesh-animation")){const R=o.querySelector("template");R&&o.addEventListener("toggle",()=>{o.open?R.after(R.content.cloneNode(!0)):o.querySelector("img")?.remove()})}i.addEventListener("input",m),h.addEventListener("change",m),c.addEventListener("click",()=>s("ch-comparison"));const u=new IntersectionObserver(o=>{const R=o.filter(x=>x.isIntersecting).sort((x,f)=>f.intersectionRatio-x.intersectionRatio)[0];R&&r(R.target.id)},{root:null,rootMargin:"-18% 0px -65% 0px",threshold:[.05,.25,.6]});for(const o of d)u.observe(o);return{openChapter:s}}const zt=new Worker(new URL("/LoRaSim_Rust_Local/assets/worker-D4vRT4Nb.js",import.meta.url),{type:"module"});let Se=0;const xt=new Map;zt.addEventListener("message",({data:t})=>{const e=xt.get(t.id);e&&(xt.delete(t.id),t.error?e.reject(new Error(t.error)):e.resolve(t.result))});zt.addEventListener("error",t=>{for(const e of xt.values())e.reject(new Error(t.message||"Web Worker không thể khởi động."));xt.clear()});zt.addEventListener("messageerror",()=>{for(const t of xt.values())t.reject(new Error("Không giải mã được phản hồi từ Web Worker."));xt.clear()});function Nt(t){return new Promise((e,n)=>{const i=++Se;xt.set(i,{resolve:h=>e(h),reject:n}),zt.postMessage({id:i,request:t})})}const E=t=>document.getElementById(t),M=t=>E(t),Q=t=>E(t),$=t=>E(t),En=["init","alert","reset","benchmark"],Bn=rt.map(t=>`<option value="${t.id}">${t.name}</option>`).join(""),Ne=[{id:"select",icon:"↖",short:"Chọn",label:"Chọn / kéo nút"},{id:"outage",icon:"⏻",short:"Nguồn",label:"Bật / tắt nút"},{id:"add",icon:"⊕",short:"Thêm",label:"Thêm nút"},{id:"wall",icon:"╱",short:"Vẽ",label:"Vẽ vật cản"},{id:"erase",icon:"⌫",short:"Xóa",label:"Xóa vật cản"}],De={meshtastic:[["route","Chặng đã học"],["flood","Phát lan"],["direct","Chỉ định chặng"],["response","Xác nhận"]],aodv:[["flood","RREQ"],["response","RREP"],["direct","DATA"],["ack","LL_ACK"],["rerr","RERR"]],proposed:[["route","Tuyến đi"],["return-route","Tuyến về"],["backup","Dự phòng"],["retry","CR 4/8"],["flood","Phát lan"]]},Oe=(t,e)=>`
<section class="panel map-panel" id="${t}-panel" hidden>
  <div class="experiment-map-head">
    <h2 class="map-name">${e}</h2>
    <select class="compare-picker" data-protocol="${t}" aria-label="Giao thức khung ${e}" hidden>${Bn}</select>
    <span class="map-status" id="${t}-state">Chưa khởi tạo</span>
  </div>
  <div class="phase-banner" id="${t}-phase" aria-label="Pha hiện tại của ${e}">Sẵn sàng</div>
  <div class="map-stage">
    <canvas id="${t}" aria-label="Bản đồ ${e}"></canvas>
    <div class="canvas-tools" role="group" aria-label="Công cụ bản đồ ${e}">
      ${Ne.map(n=>`<button type="button" data-tool="${n.id}" title="${n.label}" aria-label="${n.label}" aria-pressed="false"><span aria-hidden="true">${n.icon}</span><span aria-hidden="true">${n.short}</span></button>`).join("")}
    </div>
    <div class="map-zoom" role="group" aria-label="Thu phóng bản đồ ${e}">
      <button type="button" data-zoom="${t}:1.35" title="Phóng to" aria-label="Phóng to">＋</button>
      <button type="button" data-zoom="${t}:0.74" title="Thu nhỏ" aria-label="Thu nhỏ">−</button>
      <button type="button" data-zoom="${t}:fit" title="Vừa bản đồ" aria-label="Vừa bản đồ">⤢</button>
    </div>
  </div>
  <div class="map-meta">
    <div class="legend" aria-label="Chú giải ${e}">${(De[t]??[["flood","Phát lan"],["direct","Truyền theo tuyến"],["response","Phản hồi"]]).map(([n,i])=>`<span><i class="${n}"></i>${i}</span>`).join("")}</div>
    ${t==="meshtastic"?'<div class="map-kpi"><strong id="meshtastic-route"></strong></div>':""}
    <div class="map-kpi" id="${t}-stats"></div>
  </div>
</section>`;E("app").innerHTML=`
<main class="shell experiment-shell">
  <header class="experiment-header">
    <h1>LoRa Mesh Lab</h1>
    <nav class="experiment-modes" aria-label="Không gian làm việc">
      <button id="mode-standalone" type="button" aria-pressed="true">Đơn</button>
      <button id="mode-compare" type="button" aria-pressed="false">So sánh song song</button>
      <button id="benchmark" type="button">Benchmark</button>
      <button id="tab-knowledge" type="button" aria-pressed="false">Kiến thức</button>
    </nav>
    <label id="algorithm-picker" class="top-picker"><select id="algorithm" aria-label="Giao thức mô phỏng">${Bn}</select></label>
    <label id="lab-scenarios-bar" class="top-picker preset-picker"><select id="scenario-list" aria-label="Kịch bản mẫu"></select></label>
    <div id="lab-actions" class="experiment-actions">
      <button id="init" class="primary" type="button">Khởi tạo mạng</button>
      <button id="alert" class="alert" type="button">Gửi cảnh báo</button>
      <button id="reset" type="button">Đặt lại</button>
    </div>
  </header>
  <div id="lab-view">
    <div id="lab-layout" class="lab-layout">
      <aside id="control-column" class="control-column" aria-label="Cấu hình thử nghiệm">${zn}</aside>
      <section class="workspace-column" aria-label="Bản đồ mạng">
        <div class="experiment-workspace-head">
          <div class="workspace-title">
            <button id="toggle-settings" type="button" aria-controls="control-column" aria-expanded="true">⚙ Cấu hình</button>
            <h2 id="map-title">Bản đồ mạng</h2>
            <span id="phy-label" class="parameter-label"></span>
          </div>
          <div class="overlay-controls" role="group" aria-label="Lớp hiển thị bản đồ">
            <label class="toggle"><input id="show-snr" type="checkbox"> Nhãn SNR</label>
            <label class="toggle"><input id="show-drop" type="checkbox"> Drop / Dedup</label>
            <label class="toggle"><input id="show-coverage" type="checkbox"> Vùng phủ sóng</label>
          </div>
        </div>
        <div id="maps-grid" class="maps single">${rt.map(t=>Oe(t.id,t.shortName)).join("")}</div>
        <p id="status" class="experiment-status" role="status">Đang tải lõi Rust/WASM…</p>
      </section>
    </div>
    <details class="panel experiment-dock" open>
      <summary>Phát lại &amp; trình soi</summary>
      ${Qn}
      <div class="dock-tabs" role="tablist" aria-label="Trình soi và diễn giải">
        <button id="log-tab" type="button" role="tab" aria-selected="true" aria-controls="log-pane">Diễn giải trực tiếp</button>
        <button id="inspector-tab" type="button" role="tab" aria-selected="false" aria-controls="inspector-pane">Soi nút / tuyến</button>
      </div>
      <section id="log-pane" class="dock-pane" role="tabpanel" aria-labelledby="log-tab">
        <div class="narrator">
          <div class="narrator-head"><strong id="narrator-title">Sẵn sàng quan sát</strong><span id="narrator-time" class="parameter-label">0.000 ms</span></div>
          <p id="narrator-body">Khởi tạo mạng hoặc chọn một kịch bản mẫu.</p>
          <details id="scenario-brief" hidden><summary>Kịch bản đang chạy</summary><div id="scenario-description"></div></details>
        </div>
        ${ae}
        <div class="dock-links"><button id="copy-debug" type="button">Chép ngữ cảnh mốc này</button><button id="open-doc-shortcut" type="button">Đọc lý thuyết liên quan</button></div>
      </section>
      <section id="inspector-pane" class="dock-pane" role="tabpanel" aria-labelledby="inspector-tab" hidden>${ve}</section>
    </details>
  </div>
  ${we}
</main>${le}`;const Ut=M("timeline"),Qt=$("play"),Dt=M("speed"),Pe=M("skip-idle"),Rt=M("step-mode"),un=Q("filter"),Ot=Q("preset"),sn=Q("algorithm"),ht=E("status"),ft=E("benchmark-dialog"),Yt=E("benchmark-body"),Ln=E("maps-grid");let Pt="standalone",Et="lab",X=he,Lt=["proposed","meshcore"],at=null,nt=0,Hn="select",z,q,qt,vt=[],j=[],rn=[],Bt=[],Kn=[],ln=new Map,H=0,et=0,pn=!1,Z=!1,kt=0,on=0,wn=-1/0,St=0;const mn=[["environment"," dB"],["sigma"," dB"],["impulse","%"],["asymmetry"," dB"],["meshcore-rx-delay",""],["hop-limit"," chặng"]],Ht=()=>Pt==="standalone"?[X]:Lt,gt=new Map(rt.map(t=>[t.id,new ie(E(t.id),E(`${t.id}-phase`),{select:e=>Vn(t.id,e,!0),dispatch:e=>Ft(e),edit:Xn})]));function bn(){const t=M("seed").valueAsNumber,e=Number(Ot.value);return{preset:e,sf:Number(Q("sf").value),seed:Number.isFinite(t)?Math.trunc(Math.min(4294967295,Math.max(0,t))):Kt[e],environment:M("environment").valueAsNumber,sigma:M("sigma").valueAsNumber,impulse:M("impulse").valueAsNumber/100,asymmetryDb:M("asymmetry").valueAsNumber,wallsEnabled:M("walls").checked,scheduledMac:M("scheduled-mac").checked,enhancedStage1:!1,normalizedMac:Q("mac-mode").value==="normalized",meshcoreRxDelayBase:M("meshcore-rx-delay").valueAsNumber,meshcoreCadEnabled:M("meshcore-cad").checked,meshtasticHopLimit:M("hop-limit").valueAsNumber,capacityMah:2e3}}function yn(){const t=Q("mac-mode").value==="normalized";M("meshcore-cad").disabled=t,M("meshcore-rx-delay").disabled=t;for(const[e,n]of mn)E(`${e}-value`).textContent=`${M(e).value}${n}`}function vn(t){t.preset!=null&&(Ot.value=String(t.preset)),t.sf!=null&&(Q("sf").value=String(t.sf)),t.seed!=null&&(M("seed").value=String(t.seed)),t.environment!=null&&(M("environment").value=String(t.environment)),t.sigma!=null&&(M("sigma").value=String(t.sigma)),t.impulse!=null&&(M("impulse").value=String(Math.round(t.impulse*100))),t.asymmetryDb!=null&&(M("asymmetry").value=String(t.asymmetryDb)),t.wallsEnabled!=null&&(M("walls").checked=t.wallsEnabled),t.scheduledMac!=null&&(M("scheduled-mac").checked=t.scheduledMac),t.normalizedMac!=null&&(Q("mac-mode").value=t.normalizedMac?"normalized":"native"),t.meshcoreCadEnabled!=null&&(M("meshcore-cad").checked=t.meshcoreCadEnabled),t.meshcoreRxDelayBase!=null&&(M("meshcore-rx-delay").value=String(t.meshcoreRxDelayBase)),t.meshtasticHopLimit!=null&&(M("hop-limit").value=String(t.meshtasticHopLimit)),yn()}function Wt(t){Et=t,E("lab-view").hidden=t!=="lab",E("knowledge-view").hidden=t!=="knowledge",E("lab-actions").hidden=t!=="lab",$("tab-knowledge").setAttribute("aria-pressed",String(t==="knowledge")),t==="knowledge"&&ct(!1),Zt(),t==="lab"&&ut(performance.now(),!0)}function It(){const t=at?gn(at):void 0;Q("scenario-list").value=at??"",E("scenario-brief").hidden=!t,E("scenario-description").innerHTML=t?`<p><strong>${t.title}</strong> · ${t.summary}</p><ul>${t.watchFor.map(e=>`<li>${e}</li>`).join("")}</ul>`:""}function qn(){E("protocol-settings-title").textContent=`Cấu hình ${ot(X).shortName}`;for(const t of document.querySelectorAll("[data-protocol-settings]"))t.hidden=t.dataset.protocolSettings!==X}function Zt(){const t=Pt==="standalone",e=Ht();$("mode-standalone").setAttribute("aria-pressed",String(t&&Et==="lab")),$("mode-compare").setAttribute("aria-pressed",String(!t&&Et==="lab")),E("algorithm-picker").hidden=!t||Et!=="lab",E("lab-scenarios-bar").hidden=Et!=="lab",Ln.classList.toggle("single",t),sn.value=X;for(const n of rt){const i=E(`${n.id}-panel`);i.hidden=!e.includes(n.id),i.querySelector(".map-name").hidden=!t;const h=i.querySelector(".compare-picker");h.hidden=t,h.value=n.id}for(const n of[...e].reverse())Ln.prepend(E(`${n}-panel`));qn()}function In(){const t=`${Dt.valueAsNumber}×`;E("speed-value").textContent=t,Dt.setAttribute("aria-valuetext",t)}function ct(t){if(pn=t,Qt.textContent=t?"Tạm dừng":"Phát",cancelAnimationFrame(on),!t)return;let e=performance.now();const n=i=>{const h=Math.min(100,Math.max(0,i-e))*1e3*Dt.valueAsNumber;H=Pe.checked?ne(H,h,Kn,et):Math.min(et,H+h),e=i,ut(i,H>=et),H>=et?ct(!1):on=requestAnimationFrame(n)};on=requestAnimationFrame(n)}function _t(t){ct(!1),H=Math.max(0,Math.min(et,t)),ut(performance.now(),!0)}function ut(t,e=!1){const n=Math.floor(H);if(Ut.value=String(n),E("clock").textContent=`${(n/1e3).toFixed(3)} ms`,$("step-prev").disabled=!Bt.some(h=>h<n),$("step").disabled=!Bt.some(h=>h>n),!q||Et!=="lab")return;for(const h of Ht()){const c=ln.get(h);c&&gt.get(h).render(c,n/1e3,{walls:z.wallsEnabled,drop:M("show-drop").checked,snr:M("show-snr").checked,coverage:M("show-coverage").checked,selected:nt})}if(!e&&t-wn<=150)return;wn=t;const i=q.nodes.map(h=>h.id);for(const h of Ht()){const c=gt.get(h)?.frame;if(h==="meshtastic"){const r=c?.meshtasticPath??[],s=r.length>1,m=r.at(-1)===i.length-1,u=o=>o===0?"Đập":o===i.length-1?"Trạm":i[o];E(`${h}-state`).textContent=s?m?"Đã học tới Trạm":"Đã học một phần":"Chưa học chặng kế",E("meshtastic-route").textContent=s?r.map(u).join(" → ")+(m?"":` · Chưa ghép được chặng tiếp từ ${u(r.at(-1))}`):"";continue}if(h==="proposed"){const r=c?.routes?.halmrRoutes;E("proposed-state").textContent=r?.ready?`Hai chiều đã xác thực · Phiên ${r.epoch}`:"Chưa xác thực hai chiều";continue}const a=c?.nodeStates.get(0)?.aodvRoutes?.find(r=>r.dest===i.length-1&&r.valid&&r.lifetime>n),d=c?.routes?.primary;E(`${h}-state`).textContent=h==="aodv"?a?`Tuyến ${a.hopCount} chặng`:"Chưa có tuyến":d?d.map(r=>i[r]).join(" → ")||"Kết nối trực tiếp":"Chưa có tuyến"}if(E("inspector-pane").hidden){ce(E("events"),rn,n,un.value,i,_t);const h=vt.find(a=>a.protocol===X),c=Re(h,n,i);E("narrator-title").textContent=c.title,E("narrator-body").textContent=c.body,E("narrator-time").textContent=c.timeMs}else{const h=gt.get(X)?.frame;h&&ke(h,X,nt,q,z,Z)}}function _n(){switch(Hn){case"outage":return"Bấm repeater để bật hoặc tắt nguồn tại mốc đang tua.";case"add":return"Bấm vào nền bản đồ để thêm repeater.";case"wall":return"Kéo để vẽ vật cản. Kéo đầu mút của vật cản để sửa.";case"erase":return"Bấm vào vật cản để xóa.";default:return"Bấm để soi nút · Kéo nút để đổi vị trí · Kéo nền để di chuyển bản đồ."}}function fn(t){Hn=t;for(const e of document.querySelectorAll("[data-tool]"))e.setAttribute("aria-pressed",String(e.dataset.tool===t));gt.forEach(e=>e.setTool(t)),Z||(ht.textContent=_n())}async function pt(t,e,n=!1){if(!q)return;const i=++kt;Z=!0,ct(!1),ht.textContent="Đang cập nhật mô phỏng…";for(const h of En)$(h).disabled=!0;try{const h=await Nt({operation:"run",config:z,actions:j,protocols:Ht(),topology:qt});if(i!==kt)return;vt=h,rn=vt.flatMap(c=>c.events.map(a=>({protocol:c.protocol,event:a}))).sort((c,a)=>c.event.at-a.event.at),Bt=[...new Set(rn.filter(({event:c})=>(c.event==="WATCH"||!Nn.has(c.event))&&(c.event!=="NODE"||c.detail!=="snapshot")).map(({event:c})=>c.at))],ln=new Map(vt.map(c=>[c.protocol,Wn(q,c)])),Kn=te([...ln.values()].flatMap(c=>c.activity)),et=Math.max(e,...vt.map(c=>c.end),0),Ut.max=String(et),H=Math.min(e,et);for(const{protocol:c,stats:a}of vt)E(`${c}-stats`).innerHTML=`<span><strong>${a.delivered}/${a.requested}</strong> đến đích</span><span><strong>${a.confirmed}/${a.requested}</strong> xác nhận</span><span><strong>${a.transmissions}</strong> phát</span><span><strong>${a.collisions}</strong> va chạm</span>`;if(ht.textContent=_n(),Z=!1,ut(performance.now(),!0),n)for(const c of Ht())gt.get(c).fit();t&&H<et&&!Rt.checked&&ct(!0)}catch(h){i===kt&&(ht.textContent=`Lỗi mô phỏng · ${String(h)}`)}finally{if(i===kt){Z=!1;for(const h of En)$(h).disabled=!1}}}function kn(){E("map-title").textContent=`${Sn[z.preset]}${qt?" · Đã chỉnh":""}`,E("phy-label").textContent=`SF${z.sf} · ${z.normalizedMac?"MAC chuẩn hóa":z.scheduledMac?"TDMA":"MAC gốc"} · Seed ${z.seed}`}async function Jt(t=[],e=!1){const n=++kt;Z=!0,ct(!1),z=bn(),qt=void 0,q=void 0,nt=0,kn(),fn("select"),ht.textContent="Đang tải bản đồ mẫu…";try{const i=await Nt({operation:"preset",index:z.preset});if(n!==kt)return;q=i,j=t,H=0,await pt(e,0,!0)}catch(i){n===kt&&(Z=!1,ht.textContent=`Lỗi tải bản đồ · ${String(i)}`)}}function Ft(t){if(!q||Z)return;const e=t.kind==="toggle"||t.kind==="move"||t.kind==="wall",n=e?Math.floor(H):et,i=pn;j=[...j.filter(h=>h.at<=n),{...t,at:n}],pt(e?i:!0,n)}function Fn(t){qt=t,q=t,kn(),pt(!1,Math.floor(H))}function Xn(t){if(!q||Z)return;const e=structuredClone(q),n=e.nodes.length-1;if(t.kind==="add"){if(e.nodes.length>=16){ht.textContent="Tối đa 16 nút, tính cả Đập và Trạm.";return}e.nodes.splice(n,0,{id:`R${n}`,point:t.point,slope:0,battery:90,down:!1}),j=j.map(i=>"node"in i&&i.node===n?{...i,node:n+1}:i),nt=n}else if(t.kind==="remove-node"){if(t.node<=0||t.node>=n)return;if(e.nodes.length<=3){ht.textContent="Cần giữ ít nhất 3 nút, gồm 1 repeater.";return}e.nodes.splice(t.node,1),e.nodes.slice(1,-1).forEach((i,h)=>{i.id=`R${h+1}`}),j=j.filter(i=>!("node"in i)||i.node!==t.node).map(i=>"node"in i&&i.node>t.node?{...i,node:i.node-1}:i),nt=0}else if(t.kind==="move"){Ft({kind:"move",node:t.node,point:t.point});return}else{const i=t.index,h=t.kind==="wall"?[t.wall]:[];if(i==null){if(e.walls.length>=128){ht.textContent="Tối đa 128 vật cản.";return}e.walls.push(...h)}else if(i<e.walls.length)e.walls.splice(i,1,...h);else{const c=j.map((a,d)=>({action:a,i:d})).filter(({action:a})=>a.kind==="wall"&&a.at<=H)[i-e.walls.length]?.i;if(c==null)return;t.kind==="wall"?j=j.map((a,d)=>d===c?{kind:"wall",wall:t.wall,at:a.at}:a):j=j.filter((a,d)=>d!==c)}h.length&&(M("walls").checked=!0),z=bn()}Fn(e)}function tn(t){t&&(document.querySelector(".experiment-dock").open=!0),E("log-pane").hidden=t,E("inspector-pane").hidden=!t,$("log-tab").setAttribute("aria-selected",String(!t)),$("inspector-tab").setAttribute("aria-selected",String(t)),ut(performance.now(),!0)}function Vn(t,e,n){!q?.nodes[e]||Z||(X=t,nt=e,qn(),n?tn(!0):ut(performance.now(),!0))}async function Gn(t){const e=gn(t);e&&(at=e.id,Pt="standalone",X=e.protocol,Wt("lab"),vn({preset:0,sf:8,seed:Kt[0],environment:0,impulse:0,sigma:3,asymmetryDb:0,wallsEnabled:!0,normalizedMac:!1,scheduledMac:!1,meshcoreRxDelayBase:0,meshcoreCadEnabled:!1,meshtasticHopLimit:3,...e.configPatch}),Dt.valueAsNumber=e.recommendedSpeed,In(),Rt.checked=!!e.startStepMode,Qt.disabled=Rt.checked,un.value="all",It(),tn(!1),await Jt(e.actions,!0))}function jn(t){const e=Pt!==t;Pt=t,t==="compare"&&!Lt.includes(X)&&(Lt=[X,Lt[1]]),Wt("lab"),e&&q&&pt(!1,H,!0)}const Be=$e(t=>{Gn(t)});Q("scenario-list").innerHTML='<option value="">Kịch bản mẫu</option>'+rt.map(t=>`<optgroup label="${t.name}">${Pn.filter(e=>e.protocol===t.id).map(e=>`<option value="${e.id}">${e.title.replace(/^\d+\.\s*/,"")}</option>`).join("")}</optgroup>`).join("");Q("scenario-list").addEventListener("change",()=>{Gn(Q("scenario-list").value)});$("mode-standalone").addEventListener("click",()=>jn("standalone"));$("mode-compare").addEventListener("click",()=>jn("compare"));$("tab-knowledge").addEventListener("click",()=>Wt("knowledge"));sn.addEventListener("change",()=>{X=sn.value,at=null,It(),Zt(),pt(!1,H,!0)});for(const t of document.querySelectorAll(".compare-picker"))t.addEventListener("change",()=>{const e=t.dataset.protocol,n=t.value;Lt=Lt.map(i=>i===e?n:i===n?e:i),X=n,Zt(),pt(!1,H,!0)});$("toggle-settings").addEventListener("click",()=>{const t=E("control-column");t.hidden=!t.hidden,E("lab-layout").classList.toggle("settings-collapsed",t.hidden),$("toggle-settings").setAttribute("aria-expanded",String(!t.hidden))});$("init").addEventListener("click",()=>Ft({kind:"init"}));$("alert").addEventListener("click",()=>Ft({kind:"alert"}));$("reset").addEventListener("click",()=>{at=null,It(),j=[],pt(!1,0)});$("reset-map").addEventListener("click",()=>{at=null,It(),Jt()});$("reset-rf").addEventListener("click",()=>{vn({sf:8,seed:Kt[Number(Ot.value)],environment:0,impulse:0,sigma:3,asymmetryDb:0,normalizedMac:!1,scheduledMac:!1}),nn()});Ot.addEventListener("change",()=>{at=null,M("seed").value=String(Kt[Number(Ot.value)]),It(),Jt()});function nn(){const t=bn();M("seed").value=String(t.seed),z=t,yn(),kn(),pt(!1,H)}for(const t of["sf","seed","mac-mode","walls","scheduled-mac","meshcore-cad",...mn.map(([e])=>e)])E(t).addEventListener("change",nn);for(const[t]of mn)M(t).addEventListener("input",yn);$("random-seed").addEventListener("click",()=>{M("seed").value=String(crypto.getRandomValues(new Uint32Array(1))[0]),nn()});const He={clear:{environment:0,impulse:0,sigma:3,asymmetryDb:0},storm:{environment:6,impulse:.12,sigma:5,asymmetryDb:3},heavy:{environment:12,impulse:.24,sigma:9,asymmetryDb:8}};for(const t of document.querySelectorAll("[data-rf]"))t.addEventListener("click",()=>{vn(He[t.dataset.rf]),nn()});for(const t of document.querySelectorAll("[data-tool]"))t.addEventListener("click",()=>fn(t.dataset.tool));for(const t of document.querySelectorAll("[data-zoom]"))t.addEventListener("click",()=>{const[e,n]=t.dataset.zoom.split(":"),i=gt.get(e);n==="fit"?i?.fit():i?.zoomBy(Number(n))});M("snap-grid").addEventListener("change",()=>gt.forEach(t=>t.setSnap(M("snap-grid").checked)));for(const t of["show-drop","show-snr","show-coverage"])M(t).addEventListener("change",()=>ut(performance.now(),!0));Qt.addEventListener("click",()=>{if(pn){ct(!1);return}!et||Z||Rt.checked||(H>=et&&(H=0),ct(!0))});Rt.addEventListener("change",()=>{Qt.disabled=Rt.checked,Rt.checked&&ct(!1)});$("step").addEventListener("click",()=>_t(Bt.find(t=>t>Math.floor(H))??H));$("step-prev").addEventListener("click",()=>_t(Bt.filter(t=>t<Math.floor(H)).at(-1)??H));$("reset-playback").addEventListener("click",()=>_t(0));Dt.addEventListener("input",In);Ut.addEventListener("input",()=>_t(Number(Ut.value)));un.addEventListener("change",()=>ut(performance.now(),!0));$("log-tab").addEventListener("click",()=>tn(!1));$("inspector-tab").addEventListener("click",()=>tn(!0));Q("inspect-node").addEventListener("change",()=>Vn(X,Number(Q("inspect-node").value),!1));$("inspect-power").addEventListener("click",()=>Ft({kind:"toggle",node:nt}));$("inspect-remove").addEventListener("click",()=>Xn({kind:"remove-node",node:nt}));M("inspect-battery")?.addEventListener("change",()=>{if(!q||Z||nt<=0||nt>=q.nodes.length-1)return;const t=M("inspect-battery").valueAsNumber;if(!Number.isFinite(t)){M("inspect-battery").value=String(q.nodes[nt].battery);return}const e=structuredClone(q);e.nodes[nt].battery=Math.max(0,Math.min(100,t)),Fn(e)});$("open-doc-shortcut").addEventListener("click",()=>{const t=at?gn(at):void 0,e={meshcore:"ch-meshcore",meshtastic:"ch-meshtastic",aodv:"ch-aodv",proposed:"ch-stage1-discovery"};Wt("knowledge"),Be.openChapter(t?.chapterId??e[X])});$("copy-debug").addEventListener("click",async()=>{if(!q)return;const t=vt.find(n=>n.protocol===X),e=xe(X,z,j,H,t?.events??[],q.nodes.map(n=>n.id));try{await navigator.clipboard.writeText(e),ht.textContent="Đã chép ngữ cảnh mốc này."}catch{ht.textContent="Trình duyệt không cấp quyền ghi vào bộ nhớ tạm."}});async function Yn(t){if(!q||Z||ft.open)return;ct(!1);const e=z,n=++St;ft.querySelector("h2").textContent=t==="benchmark"?"So sánh Monte Carlo":"Thử pin 7 ngày",ft.querySelector("header p").textContent=t==="benchmark"?"100 lượt ghép cặp · cùng seed, cùng biến cố":"Cùng bản đồ và mức pin đầu kỳ",ft.showModal(),Yt.textContent=t==="benchmark"?"Đang chạy 100 cặp trong Web Worker…":"Đang mô phỏng 7 ngày trong Web Worker…";try{const i=rt.map(h=>h.id);if(t==="benchmark"){const[h]=await Nt({operation:"run",config:e,actions:j,limit:Math.floor(H),protocols:[X],topology:qt}),c=await Nt({operation:t,config:e,topology:h.topology,protocols:i});n===St&&be(Yt,c)}else{const h=gt.get(X)?.frame,c=h?{nodes:h.nodes.map((d,r)=>({...d,battery:q.nodes[r].battery,down:q.nodes[r].down})),walls:h.walls}:q,a=await Nt({operation:t,config:e,topology:c,protocols:i});n===St&&ye(Yt,c,a)}}catch(i){n===St&&(Yt.textContent=`Lỗi mô phỏng · ${String(i)}`)}}$("close-benchmark").addEventListener("click",()=>ft.close());ft.addEventListener("close",()=>{ft.open||++St});$("benchmark").addEventListener("click",()=>{Yn("benchmark")});$("battery")?.addEventListener("click",()=>{Yn("battery")});Zt();fn("select");Jt();
