import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { resolve } from 'node:path';

// Run from the repository root after npm run build. The test uses a loopback
// data store and a fake SMS response so it cannot write a production lead.
const repo = process.cwd();
const originalFetch = globalThis.fetch;
const smsRequests = [];
globalThis.fetch = (input, options) => {
  if (String(input) === 'https://api.telnyx.com/v2/messages') {
    smsRequests.push(JSON.parse(options.body));
    return Promise.resolve(new Response(null, { status: 503 }));
  }
  return originalFetch(input, options);
};

const inserts = [];
const uploads = [];
const updates = [];
let notificationRequests = 0;
const db = createServer(async (req,res) => {
  const url = new URL(req.url,'http://127.0.0.1');
  let body = '';
  for await (const chunk of req) body += chunk;
  const reply = (status, data) => res.writeHead(status,{'Content-Type':'application/json'}).end(JSON.stringify(data));
  if (url.pathname === '/rest/v1/haul_leads' && req.method === 'POST') {
    const lead = JSON.parse(body);
    inserts.push(lead);
    if (lead.name === 'Insert Failure') return reply(400,{message:'Mock insert failure'});
    return reply(201,{id:'lead-qa'});
  }
  if (url.pathname === '/rest/v1/haul_leads' && req.method === 'PATCH') {
    updates.push(JSON.parse(body));
    return reply(200,[]);
  }
  if (url.pathname.startsWith('/storage/v1/object/haul-lead-photos/')) {
    uploads.push(url.pathname);
    if (url.pathname.endsWith('/2.jpg')) return reply(400,{message:'Mock upload failure'});
    return reply(200,{Key:url.pathname});
  }
  if (url.pathname === '/rest/v1/haul_notification_recipients') {
    notificationRequests++;
    return reply(200,[{phone:'+14045550101'}]);
  }
  return reply(404,{message:'Unexpected mock path'});
});
await new Promise(r => db.listen(0,'127.0.0.1',r));
Object.assign(process.env, {
  NEXT_PUBLIC_SUPABASE_URL:'http://127.0.0.1:'+db.address().port,
  SUPABASE_SERVICE_ROLE_KEY:'mock-supabase-key',
  HAUL_ORG_ID:'org-qa',
  HAUL_ALERT_TO:'',
  TELNYX_API_KEY:'mock-telnyx-key',
  HAUL_TELNYX_FROM:'4045550102',
});
const require = createRequire(import.meta.url);
const { routeModule } = require(resolve(repo,'.next/server/app/api/quote/route.js'));
const base = 'http://fixture.invalid';
try {
  const submit = async (fields, photos=0) => {
    const data = new FormData();
    for (const [key,value] of Object.entries(fields)) data.set(key,value);
    for (let i=0; i<photos; i++) data.append('photos',new Blob(['qa fixture'],{type:'image/jpeg'}),'fixture.jpg');
    const response = await routeModule.userland.POST(new Request(base+'/api/quote',{method:'POST',body:data}));
    return [response.status,await response.json()];
  };
  assert.equal((await submit({phone:'4045550100'}))[0],400);
  assert.equal((await submit({name:'Test',phone:'123'}))[0],400);
  assert.deepEqual(await submit({company:'fixture'}),[200,{success:true}]);
  assert.equal(inserts.length,0);
  assert.equal((await submit({name:'Insert Failure',phone:'4045550100'}))[0],500);
  assert.equal(notificationRequests,0);
  assert.deepEqual(await submit({name:'Test Fixture',phone:'4045550100',location:'30501',service:'Demolition',page:'/demolition',details:'QA test'},7),[200,{success:true,id:'lead-qa'}]);
  const lead = inserts.at(-1);
  assert.deepEqual([lead.org_id,lead.phone,lead.status,lead.service_type,lead.address],['org-qa','+14045550100','new','Demolition','30501']);
  assert(lead.details.includes('Sent from /demolition'));
  assert.equal(uploads.length,6);
  assert.equal(updates[0].photo_urls.length,5);
  assert.equal(notificationRequests,1);
  assert.equal(smsRequests.length, 1);
  const [sms] = smsRequests;
  assert.equal(sms.to,'+14045550101');
  assert(sms.text.includes('https://www.choosehaulitall.com/admin/leads/lead-qa'));
  console.log('Compiled quote handler passed validation, honeypot, insert, photo limits, partial upload failure and SMS failure checks.');
} finally {
  globalThis.fetch = originalFetch;
  db.close();
}
