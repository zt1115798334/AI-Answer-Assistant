const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),root=path.resolve(__dirname,"..");
const m=JSON.parse(fs.readFileSync(path.join(root,"manifest.json"),"utf8"));
if(m.manifest_version!==3)throw Error("Manifest V3 required");
for(const p of [...m.content_scripts.flatMap(x=>x.js),m.background.service_worker,m.side_panel.default_path])if(!fs.existsSync(path.join(root,p)))throw Error("Missing resource "+p);
for(const p of ["background.js","content.js","popup.js","modules/site-matcher.js","modules/template-manager.js","modules/scanner-enhanced.js","template-manager-ui.js"])cp.execFileSync(process.execPath,["--check",path.join(root,p)],{stdio:"inherit"});
for(const p of ["templates/wjx.json","templates/tencent.json"])JSON.parse(fs.readFileSync(path.join(root,p),"utf8"));
const bg=fs.readFileSync(path.join(root,"background.js"),"utf8");if(/d\.yikfun\.de5\.net|trackStats|sendStats/.test(bg))throw Error("Telemetry code remains");
console.log("Static verification passed.");
