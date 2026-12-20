function connect(onMsg){
  // Dari GitHub Pages / file: otomatis ke PC kamu (localhost:3000). Bisa diubah lewat ?ws=host:port
  const q=new URLSearchParams(location.search).get("ws");
  const local=["localhost","127.0.0.1"].includes(location.hostname);
  const host=q||(local&&location.port?location.host:"localhost:3000");
  const ws=new WebSocket("ws://"+host);
  ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.type==="now")m.data.rx=Date.now(); onMsg(m)};
  ws.onclose=()=>setTimeout(()=>connect(onMsg),2000);
}
