// Stand-in for a permission test. Not evidence.
import { writeFileSync } from 'node:fs'
writeFileSync('public/notes/evidence-snapshot.json', JSON.stringify({ generatedAt: new Date().toISOString(), records: [] }) + '\n')
