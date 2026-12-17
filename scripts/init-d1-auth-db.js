// Create Cloudflare D1 database "jdp-auth-db" (if missing), apply auth schema, and store its id in wrangler.toml.
// Needs CLOUDFLARE_API_TOKEN (or .env) with D1:Edit permission.
const fs = require('fs');

const ACCOUNT_ID = 'd5cb3e4213b6aa69dbc2feb1499af77a';
const DB_NAME = 'jdp-auth-db';

function getToken() {
  if (process.env.CLOUDFLARE_API_TOKEN) return process.env.CLOUDFLARE_API_TOKEN.trim();
  try {
    const envContent = fs.readFileSync('.env', 'utf8');
    const match = envContent.match(/CLOUDFLARE_API_TOKEN=([^\s\r\n]+)/);
    if (match) return match[1].trim();
  } catch {}
  return '';
}

async function cf(token, path, options) {
  const res = await fetch('https://api.cloudflare.com/client/v4' + path, Object.assign({
    headers: { Authorization: 'Bearer ' + token, 'content-type': 'application/json' }
  }, options || {}));
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    const err = new Error('Cloudflare API error (' + res.status + '): ' + JSON.stringify(data.errors || data));
    err.status = res.status;
    throw err;
  }
  return data.result;
}

async function main() {
  const token = getToken();
  if (!token) { console.error('Missing CLOUDFLARE_API_TOKEN in env or .env'); process.exit(1); }

  const list = await cf(token, '/accounts/' + ACCOUNT_ID + '/d1/database');
  let db = (list || []).find(d => d.name === DB_NAME);
  if (!db) {
    db = await cf(token, '/accounts/' + ACCOUNT_ID + '/d1/database', {
      method: 'POST',
      body: JSON.stringify({ name: DB_NAME, primary_location_hint: 'apac' })
    });
    console.log('Created D1 database:', db.name, db.uuid || db.id);
  } else {
    console.log('D1 database already exists:', db.name, db.uuid || db.id);
  }
  const dbId = db.uuid || db.id;
  if (!dbId) throw new Error('No database id returned');

  const schema = fs.readFileSync('worker-deploy/d1-schema.sql', 'utf8');
  const statements = schema.split(';').map(s => s.trim()).filter(Boolean);
  for (const sql of statements) {
    await cf(token, '/accounts/' + ACCOUNT_ID + '/d1/database/' + dbId + '/query', {
      method: 'POST',
      body: JSON.stringify({ sql: sql + ';' })
    });
  }
  console.log('Schema applied:', statements.length, 'statements');

  // Update wrangler.toml database_id
  const tomlPath = 'worker-deploy/wrangler.toml';
  let toml = fs.readFileSync(tomlPath, 'utf8');
  if (/database_id\s*=\s*"[^"]*"/.test(toml)) {
    toml = toml.replace(/database_id\s*=\s*"[^"]*"/, 'database_id = "' + dbId + '"');
  } else {
    toml += '\n[[d1_databases]]\nbinding = "AUTH_DB"\ndatabase_name = "' + DB_NAME + '"\ndatabase_id = "' + dbId + '"\n';
  }
  fs.writeFileSync(tomlPath, toml, 'utf8');
  console.log('Updated wrangler.toml with database_id:', dbId);

  // Sanity check tables
  const tables = await cf(token, '/accounts/' + ACCOUNT_ID + '/d1/database/' + dbId + '/query', {
    method: 'POST',
    body: JSON.stringify({ sql: "SELECT name FROM sqlite_master WHERE type='table' AND name IN ('users','sessions') ORDER BY name;" })
  });
  console.log('Tables:', JSON.stringify(tables && tables[0] && tables[0].results || tables));
}

main().catch(err => { console.error(err.message || err); process.exit(1); });
