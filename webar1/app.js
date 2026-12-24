const $=id=>document.getElementById(id);let engine, targetURL, active=false, THREE, MindARThree;const msg=t=>{$('message').textContent=t};
async function init(){try{THREE=await import('three');const three=await import('https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-three.prod.js');MindARThree=three.MindARThree||window.MINDAR?.IMAGE?.MindARThree; if(!MindARThree)throw Error('MindAR 無法載入');$('start').disabled=false;$('start').textContent='開啟相機 / 開始感應';}catch(e){msg('AR 元件載入失敗：'+e.message+'。請確認網路連線後重新整理。');$('start').textContent='載入失敗';}}
async function target(){
 if(targetURL)return targetURL;
 const response=await fetch('targets.mind?v=qr2');
 if(!response.ok)throw Error('辨識檔載入失敗，請重新整理後再試');
 const data=await response.arrayBuffer();
 if(data.byteLength<1000)throw Error('辨識檔內容不完整');
 targetURL=URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}));
 return targetURL;
}
async function start(){if(active)return;if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){msg('請使用 HTTPS 網址並以 Safari 或 Chrome 開啟，以允許相機。');return;}$('start').disabled=true;msg('正在準備辨識圖…');try{const src=await target();const texture=await new THREE.TextureLoader().loadAsync('profile.png');texture.encoding=THREE.sRGBEncoding;document.body.classList.add('active');$('controls').hidden=false;$('tracking').textContent='相機啟動中…';engine=new MindARThree({container:$('camera'),imageTargetSrc:src,uiLoading:'no',uiScanning:'no',uiError:'no'});const {renderer,scene,camera}=engine;const aspect=texture.image.width/texture.image.height;
 const geometry=new THREE.PlaneGeometry(1,1/aspect);
 const material=new THREE.MeshBasicMaterial({map:texture,transparent:true,side:THREE.DoubleSide});
 const visibleTargets=new Set();
 for(const index of [0,1]){
  const anchor=engine.addAnchor(index);
  const mesh=new THREE.Mesh(geometry,material);mesh.position.set(0,0,0.02);anchor.group.add(mesh);
  anchor.onTargetFound=()=>{visibleTargets.add(index);$('tracking').textContent='已辨識 · 個人介紹圖卡'};
  anchor.onTargetLost=()=>{visibleTargets.delete(index);$('tracking').textContent=visibleTargets.size?'已辨識 · 個人介紹圖卡':'請對準名片'};
 }
 await engine.start();active=true;$('tracking').textContent='請對準名片';renderer.setAnimationLoop(()=>renderer.render(scene,camera));}catch(e){stop();msg('無法啟動 AR：'+e.message+'。請確認相機權限與網路，或重新整理重試。');}finally{$('start').disabled=false;}}
function stop(){try{engine?.stop();engine?.renderer?.setAnimationLoop(null);engine?.renderer?.dispose();}catch{}engine=null;active=false;$('camera').replaceChildren();document.body.classList.remove('active');$('controls').hidden=true;}
$('start').addEventListener('click',start);$('stop').addEventListener('click',stop);window.addEventListener('pagehide',stop);init();