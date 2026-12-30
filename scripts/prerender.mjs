import { readFile, writeFile, rm } from 'node:fs/promises'
import { render } from '../dist-server/entry-server.js'
const path = 'dist/index.html'
const html = await readFile(path, 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('Missing root')
await writeFile(path, html.replace('<div id="root"></div>', () => '<div id="root">' + render() + '</div>'))
await rm('dist-server', { recursive: true, force: true })
