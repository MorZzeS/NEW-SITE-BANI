import fs from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'

function load(file) {
  const exports = {}
  const result = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } })
  vm.runInNewContext(result.outputText, { exports, require: () => { throw new Error('Unexpected module') } })
  return exports
}
const { additionalOptions } = load('src/data/options.ts')
const { optionGuidance } = load('src/data/option-guidance.ts')
const ownerSources = {
  boiler: 'public/images/options/boiler-50.webp; cleaned crop created for the visual register; original retained',
  floor: 'public/images/interiors/pomiv-2.jpg; caption/crop removed (interior-photo-sources.json)',
  drain: 'public/images/interiors/source-interior-27.jpg (interior-photo-sources.json)',
  decor: 'public/images/catalog/color-variants/bg-13/01.webp; crop from an owner-approved BANGER render',
  shade: 'public/images/interiors/parnaya-.jpg (interior-photo-sources.json)',
  led: 'public/images/home/interior-02.webp (owner media record)',
  delivery: 'public/images/works/projects/premium/delivery-photo.webp (WORKS_MEDIA_MANIFEST.md)',
  'crane-unload': 'public/images/works/projects/premium/unloading-lift-poster.webp (project media)',
  'onsite-assembly': 'public/images/works/projects/comfort-blockhouse/installation-photo.webp (WORKS_MEDIA_MANIFEST.md)',
}
const generatedBriefs = {
  'exterior-imitation-board': 'Photorealistic close-up of flat horizontal wood siding boards; material illustration only, not a completed BANGER project.',
  'exterior-blockhouse': 'Photorealistic close-up of convex semicircular blockhouse wood siding; material illustration only, not a completed BANGER project.',
  'exterior-profile-sheet': 'Photorealistic close-up of vertical graphite trapezoidal-profile sheet metal cladding; material illustration only, not a completed BANGER project.',
  shower: 'Wide overhead tropical rain shower head in a natural wooden washroom; labeled as a 3D visualization.', bucket: 'Wall-mounted wooden cold-water pouring bucket in a sauna.', wc: 'Compact toilet room in a wooden bathhouse.', guard: 'Sauna heater behind a freestanding protective metal rail; conceptual only.',
  'bench-light': 'Two separate low-voltage puck lights under a sauna bench.', furniture: 'Compact lounge-room furniture set in a timber bathhouse.', 'window-grid': 'Window with decorative muntins dividing the glazing.', decor: 'Exterior wood louver/slat accent beside a bathhouse window.', lamination: 'Close-up of a dark laminated window profile on a timber facade.',
  roof: 'Close product comparison of shingle and graphite profiled metal roofing samples; no building.', 'external-light': 'Stationary timber bathhouse eave/facade with discreet warm exterior lamps.', 'wall-point': 'Installed standard wall electrical outlet on timber wall.', tray: 'Shower tray with curtain in a compact washroom.', 'facade-ral': 'Neutral colored wood finish sample boards; no RAL code labels.', 'ceiling-height': 'Comparative base/+10/+20 cm height diagram; not a production drawing.',
  'outdoor-lighting': 'Stationary timber bathhouse on concrete piers at dusk with modest wall lights.', 'larch-wash': 'Clean timber washroom floor sample; exact construction remains to be confirmed.', 'outdoor-lamp': 'Close-up of a modest exterior wall lamp on timber siding.', 'roof-overhang-light': 'Close-up of a soffit/eave-mounted exterior lamp.', 'hidden-wiring': 'Conceptual wiring path inside an open timber frame before lining.',
  'floating-bench': 'Wall-mounted floating sauna bench without LED strips or dedicated lighting; conceptual.', 'aspen-bench': 'Movable wooden sauna bench in a timber steam room.', 'stove-fireproof-boards': 'Conceptual fire-protection boards around a heater zone; exact materials not asserted.', 'wash-tap': 'Simple tap installed in timber washroom.', 'steam-gun': 'Standalone generic steam-delivery accessory; no stove connection or compatibility claim.',
  'steam-floor-oil': 'Applying suitable oil to wooden steam-room floor.', 'steam-bench-oil': 'Applying sauna-safe oil to wooden bench.', 'steam-lining-oil': 'Applying a suitable protective oil to wooden lining.', 'lounge-floor-varnish': 'Applying floor varnish in a non-heated lounge room.',
}
const withheldVisuals = {
  wc: 'Withheld until the owner confirms whether a sink is included in the paid sanitation option.',
  guard: 'Withheld until the real stove-guard execution is confirmed.',
  furniture: 'Withheld until the paid furniture composition beyond the gift set is confirmed.',
  'external-light': 'Withheld until the hidden-wiring / exterior-light package components and locations are confirmed.',
  'stove-fireproof-boards': 'Withheld until the real fire-protection board, frame and installation execution are confirmed.',
  'steam-gun': 'Withheld; the exact equipment and stove compatibility are not confirmed; option remains disabled.',
}
const records = additionalOptions.map(option => {
  const help = optionGuidance[option.id]
  let source
  if (['ermak','ermak-base','ermak-16-ps','ermak-16-premium-steel','ermak-16-premium-cast-iron'].includes(option.id)) source = 'Awaiting exact factory/model image; generic image intentionally omitted.'
  else if (withheldVisuals[option.id]) source = withheldVisuals[option.id]
  else if (ownerSources[option.id]) source = `Owner project media: ${ownerSources[option.id]}`
  else if (help?.visualKind === 'diagram' && help.image?.endsWith('.svg')) source = `Existing site diagram: ${help.image}`
  else if (help?.visualKind === 'diagram') source = `Generated technical illustration; ${generatedBriefs[option.id] ?? help.caption}`
  else if (help?.image?.startsWith('/images/options/visuals/')) source = `Generated conceptual 3D illustration; ${generatedBriefs[option.id] ?? help.caption}`
  else if (help?.image?.startsWith('/images/options/guidance/exterior-')) source = `AI-generated temporary material illustration, labeled as illustration; owner may replace with an original photo later. ${generatedBriefs[option.id] ?? help.caption}`
  else source = `Existing project image: ${help?.image ?? 'none'}`
  return {
    id: option.id, name: option.name, category: option.category,
    enabled: option.enabled, state: help?.image ? (option.enabled ? 'connected' : 'connected-disabled') : 'awaiting-approved-image',
    visualKind: help?.visualKind ?? 'pending', image: help?.image ?? null,
    caption: help?.caption ?? '', sourceOrPromptBrief: source,
  }
})
const root = ['D:', String.fromCharCode(92), 'Максим', String.fromCharCode(92), 'Memory', String.fromCharCode(92), 'Projects', String.fromCharCode(92), 'BANGER.SU', String.fromCharCode(92), 'Work', String.fromCharCode(92), '2026-11-28', String.fromCharCode(92), 'Options-visual-update'].join('')
fs.writeFileSync(`${root}${String.fromCharCode(92)}ASSET_REGISTER.json`, `${JSON.stringify(records, null, 2)}\n`, 'utf8')
const cell = value => `"${String(value ?? '').replaceAll('"','""')}"`
const csv = ['id,name,category,enabled,state,visualKind,image,caption,sourceOrPromptBrief', ...records.map(record => [record.id,record.name,record.category,record.enabled,record.state,record.visualKind,record.image,record.caption,record.sourceOrPromptBrief].map(cell).join(','))].join('\r\n')
fs.writeFileSync(`${root}${String.fromCharCode(92)}ASSET_REGISTER.csv`, `${csv}\r\n`, 'utf8')
console.log(`Wrote image register for ${records.length} options`)
