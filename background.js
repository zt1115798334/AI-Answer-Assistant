// Manifest V3 service worker. Requests go only to the endpoint configured by the user.
chrome.runtime.onInstalled.addListener(()=>chrome.sidePanel.setPanelBehavior({openPanelOnActionClick:true}).catch(()=>{}));
chrome.action.onClicked.addListener(tab=>{if(tab?.id!=null)chrome.sidePanel.open({tabId:tab.id}).catch(()=>{});});
chrome.runtime.onMessage.addListener((request,sender,sendResponse)=>{
 if(request?.action==="callAI"||request?.action==="analyzeHTML"){
  callAI(request.config,request.prompt,request.action==="analyzeHTML"?"analyze":"answer").then(data=>sendResponse({success:true,data})).catch(error=>sendResponse({success:false,error:error.message}));return true;
 }
 if(request?.type==="taskState") chrome.storage.local.set({lastTaskState:{tabId:sender.tab?.id??null,state:request.state,questionCount:request.questionCount??0,answeredCount:request.answeredCount??0,updatedAt:Date.now()}}).catch(()=>{});
});
async function callAI(config,prompt,mode="answer"){
 if(!config?.baseUrl||!config?.apiKey||!config?.model)throw new Error("请先配置 Base URL、API Key 和模型 ID");
 let parsed;try{parsed=new URL(config.baseUrl);}catch{throw new Error("Base URL 格式无效");}
 if(!["https:","http:"].includes(parsed.protocol))throw new Error("仅支持 HTTP(S) API 地址");
 let endpoint=parsed.toString().replace(/\/$/,"");if(!endpoint.endsWith("/chat/completions"))endpoint+="/chat/completions";
 const system=mode==="analyze"?"你是网页结构分析助手。只识别题目结构，不要作答。仅返回合法JSON，包含success和questions数组；题型为single、multiple或fill，并为选项/输入框提供CSS selector。":"你是学习辅助助手。分析用户提供的题目并返回合法JSON：{type:single|multiple|fill,answer,explanation}。单选answer为选项字母，多选answer为字母数组，填空answer为文本或数组。只返回JSON。";
 const res=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+config.apiKey},body:JSON.stringify({model:config.model,messages:[{role:"system",content:system},{role:"user",content:prompt}]})});
 if(!res.ok){const detail=await res.text().catch(()=>"");const labels={401:"API Key 无效（401）",403:"API 访问被拒绝（403）",429:"请求过于频繁（429）",500:"模型服务内部错误（500）",502:"模型服务暂不可用（502）",503:"模型服务暂不可用（503）"};throw new Error(labels[res.status]||("API 请求失败（"+res.status+"）："+detail.slice(0,300)));}
 const data=await res.json(),content=data?.choices?.[0]?.message?.content;if(typeof content!=="string")throw new Error("API 返回结构不符合 OpenAI Chat Completions 格式");return content;
}