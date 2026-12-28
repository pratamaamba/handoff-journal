import fs from 'node:fs';
const rows=JSON.parse(fs.readFileSync(new URL('../fixtures/handoffs.json',import.meta.url),'utf8')).entries;
for(const row of rows.toSorted((a,b)=>a.sequence-b.sequence)) console.log(`${row.sequence} ${row.packet} ${row.from} -> ${row.to} (${row.status})`);
