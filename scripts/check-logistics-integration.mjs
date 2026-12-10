import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
import ts from 'typescript'

const require = createRequire(import.meta.url)
const root = path.resolve(import.meta.dirname, '..')
const cache = new Map()
const captured = []
const { jsPDF: RealPdf } = require('jspdf')
function CapturingPdf(...args) {
  const doc = new RealPdf(...args), text = doc.text.bind(doc)
  doc.text = (value, ...rest) => { captured.push(Array.isArray(value) ? value.join('\n') : String(value)); return text(value, ...rest) }
  return doc
}
function compile(file, source = fs.readFileSync(path.join(root, file), 'utf8')) {
  const module = { exports: {} }
  vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, {
    module, exports: module.exports, require: name => {
      if (name === '@/data') return load('src/data/index.ts')
      if (name === 'jspdf') return { jsPDF: CapturingPdf }
      if (name.startsWith('@/')) return load('src/' + name.slice(2) + '.ts')
      throw Error('Unexpected import: ' + name)
    }, process: { env: {} }, URL, console,
  }, { filename: file })
  return module.exports
}
function load(file) { if (!cache.has(file)) cache.set(file, compile(file)); return cache.get(file) }
const data = load('src/data/index.ts')
const options = load('src/data/options.ts').additionalOptions
const baseline = compile('baseline', execFileSync('git', ['show', '714da378:src/data/options.ts'], { cwd: root, encoding: 'utf8' })).additionalOptions
const { calculateModelConfiguration: calculate, configurationManagerText, mergeManagerComment } = load('src/lib/model-configuration-selection.ts')
const { equipmentSelection, optionQuantityLabel } = load('src/lib/equipment-selection.ts')
const { managerOptionName, isPreliminaryLogisticsEstimate, preliminaryOptionPriceText } = load('src/lib/logistics.ts')
const { modelOptionAvailability } = load('src/lib/model-option-availability.ts')
const models = [...data.saunas, ...data.homes]
const baseConfiguration = load('src/data/model-configuration.ts')
const scandinaviaModels = models.filter(baseConfiguration.isScandinaviaModel)
assert.equal(scandinaviaModels.length, 13, 'only the 13 confirmed Scandinavian models share the new base')
for (const model of models) {
  const rows = baseConfiguration.modelBaseConfiguration(model)
  const values = rows.map(row => row.value).join(' ')
  if (data.homes.includes(model)) {
    assert.ok(baseConfiguration.requiresBaseConfigurationConfirmation(rows.find(row => row.label === 'Утепление').value), model.id + ': house insulation must remain pending until confirmed per model')
    assert.ok(!/Пол и потолок — минеральная вата 100 мм/.test(values), model.id + ': mobile-sauna insulation must not be copied to a house')
    assert.ok(!/осин|Бак для воды и камни|Стол и две лавки|Ермак/i.test(values), model.id + ': do not inherit mobile-bath interior, gifts, furniture or stove')
    for (const row of rows.filter(row => !['Конструкция', 'Формат', 'Помещения', 'Утепление'].includes(row.label))) {
      assert.ok(baseConfiguration.requiresBaseConfigurationConfirmation(row.value), model.id + ': undocumented home row must remain pending: ' + row.label)
    }
    if (['bg-25', 'bg-26', 'bg-27'].includes(model.id)) {
      assert.equal(rows.find(row => row.label === 'Конструкция').value, 'Согласуется при заказе')
      assert.ok(!model.floorPlan)
      if (model.id === 'bg-27') assert.match(rows.find(row => row.label === 'Помещения').value, /Баня с верандой/)
      else assert.equal(rows.find(row => row.label === 'Помещения').value, 'Согласуется при заказе')
    } else {
      assert.ok(model.floorPlan)
      assert.ok(/Парная/.test(rows.find(row => row.label === 'Помещения').value))
      assert.ok(/Комната отдыха/.test(rows.find(row => row.label === 'Помещения').value))
    }
  } else {
    const construction = rows.find(row => row.label === 'Конструкция').value
    assert.equal(construction, baseConfiguration.isScandinaviaModel(model) ? 'Каркасная технология, каркас 100 мм' : 'Каркас 100 мм', model.id + ': mobile sauna construction must remain frame-only')
    assert.match(rows.find(row => row.label === 'Утепление').value, /^Минеральная вата ISOVER или URSA, 100 мм(?:$| —)/, model.id + ': mobile sauna insulation must match the approved specification')
    const furniture = rows.find(row => row.label === 'Мебель')?.value
    if (baseConfiguration.isScandinaviaModel(model) || Number(model.id.slice(3)) <= 8) assert.match(furniture ?? '', /Стол и две лавки — в подарок/)
    else if (Number(model.id.slice(3)) <= 27) assert.ok(baseConfiguration.requiresBaseConfigurationConfirmation(furniture ?? ''), model.id + ': unverified furniture must not be called a gift')
  }
  if (model.id === 'bg-28') {
    assert.match(values, /Чугунная печь ЭТНА 18/)
    assert.match(values, /Душевая кабина и бойлер 50 л/)
    assert.ok(!values.includes('— в подарок'), 'Barn Premium gifts must not be inferred from standard bath package')
  }
}
assert.equal(models.length, 31)
assert.equal(options.length, 49, 'the current option register contains 48 enabled choices and one preserved disabled item')
assert.equal(new Set(options.map(option => option.id)).size, 49, 'the current option register must not duplicate IDs')
assert.equal(options.find(option => option.id === 'replanning')?.salePrice, 10000)
assert.equal(options.find(option => option.id === 'replanning')?.name, 'Изменение стандартной планировки')
assert.equal(options.find(option => option.id === 'replanning')?.description, 'Изменение стандартной планировки бани по пожеланиям заказчика. Возможность перепланировки согласовывается индивидуально. Дополнительные материалы и сложные конструктивные изменения рассчитываются отдельно.')
assert.equal(options.find(option => option.id === 'onsite-assembly')?.salePrice, 300_000)
assert.equal(options.find(option => option.id === 'onsite-assembly')?.category, 'Логистика')
const latestOverrides = { tray: 18000, ermak: null, led: 12000, 'bench-light': 7000 }
for (const option of baseline) assert.equal(options.find(item => item.id === option.id).salePrice, Object.hasOwn(latestOverrides, option.id) ? latestOverrides[option.id] : option.salePrice, option.id + ': prices outside explicit owner overrides must remain unchanged')
assert.equal(options.find(option => option.id === 'tray').name, 'Душевой поддон со шторкой и выводом воды')
assert.equal(options.find(option => option.id === 'wc').salePrice, 20600)

let cases = 0
for (const model of models) {
  const replanning = calculate(model, ['replanning'])
  const rows = modelOptionAvailability(model)
  const planChangeEligible = data.saunas.includes(model) && model.slug !== 'barn-premium'
  assert.equal(rows.some(row => row.option.id === 'replanning'), planChangeEligible, model.id + ': plan-change option must appear only for eligible mobile saunas')
  assert.equal(replanning.optionsSubtotal, planChangeEligible ? 10000 : 0)
  assert.equal(replanning.total, model.priceFrom + (planChangeEligible ? 10000 : 0))
  assert.equal(replanning.selectedOptionIds.includes('replanning'), planChangeEligible)
  if (planChangeEligible) {
    const summary = configurationManagerText(replanning).replace(/[\u00a0\u202f]/g, ' ')
    assert.ok(summary.includes('Изменение стандартной планировки') && summary.includes('10 000 ₽'), model.id + ': lead summary must preserve plan-change service and price')
  }
  const assembly = calculate(model, ['onsite-assembly'])
  assert.equal(assembly.logisticsSubtotal, 300_000, model.id + ': assembly is a separately priced service')
  assert.equal(assembly.total, model.priceFrom + 300_000)
  assert.equal(assembly.selectedOptionIds.includes('crane-unload'), false)
  const assemblyAndCrane = calculate(model, ['crane-unload', 'onsite-assembly'], { deliveryDistrict: 'ramenskoe' })
  const defaultFinishIds = 'series' in model && model.slug !== 'barn-premium' ? ['exterior-imitation-board'] : []
  assert.deepEqual(JSON.parse(JSON.stringify(assemblyAndCrane.selectedOptionIds)), [...defaultFinishIds, 'onsite-assembly'], model.id + ': assembly selection replaces separate crane unloading while preserving the zero-price base finish')
  assert.equal(assemblyAndCrane.logisticsSubtotal, 300_000)
  assert.ok(configurationManagerText(assembly).includes('ориентир 300 000 ₽'), model.id + ': assembly is presented as an estimate')
  for (const district of ['unknown', 'outside', 'ramenskoe']) {
    for (const ids of [[], ['delivery'], ['crane-unload'], ['delivery', 'crane-unload', 'delivery']]) {
      const input = { deliveryDistrict: district, deliveryAddress: 'Ручной адрес, участок 10' }
      const result = calculate(model, ids, input)
      const expected = district === 'ramenskoe' ? (ids.includes('delivery') ? 20000 : 0) + (ids.includes('crane-unload') ? 25000 : 0) : 0
      assert.equal(result.logisticsSubtotal, expected)
      assert.equal(result.equipmentSubtotal, 0)
      assert.equal(result.total, model.priceFrom + expected)
      assert.equal(result.options.length, new Set([...defaultFinishIds, ...ids]).size)
      const expectedUnpricedCount = district === 'ramenskoe' ? 0 : [...new Set(ids)].filter(id => id === 'delivery' || id === 'crane-unload').length
      assert.equal(result.unpricedCount, expectedUnpricedCount)
      assert.equal(result.individualItems.length, result.unpricedCount)
      for (const option of result.options) {
        const expectedOptionPrice = option.id === 'exterior-imitation-board' ? 0 : district === 'ramenskoe' ? (option.id === 'delivery' ? 20000 : 25000) : null
        assert.equal(option.price, expectedOptionPrice)
      }
      const global = equipmentSelection(ids, {}, input)
      assert.equal(global.knownTotal, expected)
      assert.equal(global.logisticsSubtotal, expected)
      const note = configurationManagerText(result)
      assert.ok(note.includes('Ручной адрес, участок 10'))
      assert.match(note, /(?:Итого:|Предварительный итог от:)/)
      for (const id of new Set(ids)) assert.ok(note.includes(options.find(option => option.id === id).name))
      if (result.unpricedCount) assert.ok(note.includes('Стоимость по согласованию') && note.includes('Предварительная сумма'))
      cases++
    }
  }
  assert.equal(calculate(model, ['ceiling-height'], { quantities: { 'ceiling-height': 0 } }).optionsSubtotal, 0, 'zero steps means standard height')
  assert.equal(equipmentSelection(['ceiling-height'], { 'ceiling-height': 0 }).knownTotal, 0)
  for (const steps of [1, 2, 3, 100, -3, NaN, Infinity]) {
    const expected = Number.isFinite(steps) ? Math.max(1, Math.min(2, Math.floor(steps))) : 1
    const result = calculate(model, ['ceiling-height'], { quantities: { 'ceiling-height': steps } })
    assert.equal(result.options.find(option => option.id === 'ceiling-height')?.quantity, expected)
    const scandinavia = baseConfiguration.isScandinaviaModel(model)
    assert.equal(result.options.find(option => option.id === 'ceiling-height')?.price, scandinavia ? null : 22000)
    assert.equal(result.optionsSubtotal, scandinavia ? 0 : expected * 22000)
    assert.equal(result.unpricedCount, scandinavia ? 1 : 0)
    if (scandinavia) assert.equal(rows.find(row => row.option.id === 'ceiling-height').status, 'unknown')
    assert.equal(equipmentSelection(['ceiling-height'], { 'ceiling-height': steps }).knownTotal, expected * 22000)
    const scopedEquipment = equipmentSelection(['ceiling-height'], { 'ceiling-height': steps }, { ceilingHeightRequiresConfirmation: true })
    assert.equal(scopedEquipment.knownTotal, 0)
    assert.equal(scopedEquipment.unpricedCount, 1)
  }
  const maximal = calculate(model, options.map(option => option.id), { deliveryDistrict: 'outside', deliveryAddress: 'А'.repeat(300), quantities: { 'ceiling-height': 2 } })
  assert.ok(configurationManagerText(maximal, true).length <= 1500, model.id + ': maximal summary must fit legacy: ' + configurationManagerText(maximal, true).length)
  const windows = calculate(model, ['wooden-window-600', 'wooden-window-400'])
  assert.equal(windows.equipmentSubtotal, 12500)
  assert.ok(rows.filter(row => row.option.id.startsWith('wooden-window')).every(row => row.status === 'unknown'), 'window fit must never be invented')
  const sanitary = calculate(model, ['wc'])
  assert.equal(sanitary.optionsSubtotal, rows.find(row => row.option.id === 'wc').status === 'included' ? 0 : 20600)
  const included = rows.filter(row => row.status === 'included').map(row => row.option.id)
  assert.equal(calculate(model, included).options.length, defaultFinishIds.length, 'included options cannot be paid twice; only the zero-price base finish may remain')
  assert.equal(calculate(model, [], { promotionalDiscount: true }).discount, 'series' in model ? 15000 : 0)
}
const addressOnly = equipmentSelection([], {}, { deliveryDistrict: 'outside', deliveryAddress: 'Адрес без выбранных услуг' })
assert.ok(addressOnly.comment.includes('Адрес без выбранных услуг') && addressOnly.comment.includes('За пределами Раменского района'))
assert.ok(equipmentSelection([], {}, { deliveryDistrict: 'outside' }).comment.includes('За пределами Раменского района'))
assert.ok(configurationManagerText(calculate(models[0], [], { deliveryDistrict: 'outside' })).includes('За пределами Раменского района'))
const invalidDistrict = calculate(models[0], ['delivery', 'crane-unload'], { deliveryDistrict: 'RAMENSKOE' })
assert.equal(invalidDistrict.logisticsSubtotal, 0)
assert.equal(invalidDistrict.deliveryDistrict, 'unknown')
const all = calculate(models[0], options.map(option => option.id), { deliveryDistrict: 'outside' })
const completeNote = configurationManagerText(all)
assert.ok(completeNote.includes('\n'), 'manager note must contain actual newlines')
assert.equal(mergeManagerComment('', completeNote, 5000), completeNote)
assert.throws(() => mergeManagerComment('Я'.repeat(1500), completeNote), /1500/, 'oversize notes must fail explicitly, never silently omit selections')
const maximum = calculate(models[0], options.map(option => option.id), { deliveryDistrict: 'outside', deliveryAddress: 'А'.repeat(300), quantities: { 'ceiling-height': 2 } })
const compactNote = configurationManagerText(maximum, true)
assert.ok(compactNote.length <= 1500, 'maximal configuration + address300 must fit legacy comment')
assert.equal(mergeManagerComment('', compactNote), compactNote)
assert.ok(compactNote.includes('А'.repeat(300)))
assert.ok(compactNote.includes(maximum.total.toLocaleString('ru-RU')))
for (const option of maximum.options) {
  const label = managerOptionName(option, true) + optionQuantityLabel(option, true)
  const price = option.price === null ? 'согл.' : isPreliminaryLogisticsEstimate(option.id)
    ? preliminaryOptionPriceText(option.id, option.price, option.quantity).replace(/^\+/, '')
    : (option.price * option.quantity).toLocaleString('ru-RU')
  assert.ok(compactNote.includes(`${label}=${price}`), option.id + ': compact note must preserve item identity and its precise amount')
}
const maximalEquipmentComment = equipmentSelection(options.map(option => option.id), { 'ceiling-height': 2 }, { deliveryDistrict: 'outside', deliveryAddress: 'А'.repeat(300) }).comment
assert.ok(maximalEquipmentComment.length <= 1500, 'global option note must fit the legacy 1500-character comment limit: ' + maximalEquipmentComment.length)
const formSource = fs.readFileSync(path.join(root, 'src/components/forms/OnlineLeadForm.tsx'), 'utf8')
assert.ok(formSource.includes('leadContract === 3 && effectiveConfiguration'), 'new configuration schema must not leak into legacy payload')
assert.ok(formSource.indexOf('mergeManagerComment(comment.trim(), managerConfiguration)') < formSource.indexOf('await sendLead(attempt.current)'), 'bounded complete comment checked before sending')

// Exercise the actual jsPDF layout and Cyrillic font without browser fetches or real lead submissions.
const { createModelPdf } = load('src/lib/model-pdf.ts')
const font = fs.readFileSync(path.join(root, 'public/fonts/NotoSans-Regular.ttf')).toString('base64')
let pdfCases = 0
for (const pdfModel of [scandinaviaModels[0], models.find(model => model.id === 'bg-28'), data.homes[0]]) for (const district of ['unknown', 'outside', 'ramenskoe']) {
  captured.length = 0
  const configuration = calculate(pdfModel, ['delivery', 'crane-unload', 'ceiling-height', 'tray', 'wooden-window-600', 'wooden-window-400', 'larch-wash', 'replanning'], { deliveryDistrict: district, deliveryAddress: 'Адрес участка 10', quantities: { 'ceiling-height': 2 } })
  const doc = createModelPdf(pdfModel, configuration, { font, images: {} }, new Date('2026-11-03T12:00:00Z'))
  const text = captured.join(' ').replace(/\s+/g, ' ')
  for (const fragment of ['Адрес участка 10', 'Доставка', 'Разгрузка краном', 'Деревянное окно 600', 'Деревянное окно 400', 'Душевой поддон', 'Дополнительное оборудование', 'Доставка и адрес', configuration.total.toLocaleString('ru-RU').replace(/[\u00a0\u202f]/g, ' ')]) assert.ok(text.includes(fragment), pdfModel.id + '/' + district + ': PDF missing ' + fragment)
  const scandinavia = baseConfiguration.isScandinaviaModel(pdfModel)
  assert.equal(configuration.options.find(option => option.id === 'ceiling-height')?.price, scandinavia ? null : 22000)
  if (scandinavia) {
    assert.ok(text.replace(/\s+/g, ' ').includes(baseConfiguration.SCANDINAVIA_CEILING_TEXT.replaceAll('–', '-')), 'Scandinavian base ceiling must reach PDF')
    assert.ok(!text.includes('44 000'), 'Scandinavian ceiling must not add the historical surcharge')
  } else assert.ok(text.includes('44 000'), 'Barn/home PDF must retain the historical ceiling surcharge')
  if ('series' in pdfModel && pdfModel.slug !== 'barn-premium') {
    assert.equal(configuration.options.find(option => option.id === 'replanning')?.price, 10000, district + ': PDF must use the approved plan-change amount')
    assert.ok(text.includes('Изменение стандартной планировки') && text.includes('10 000'))
  } else assert.ok(!configuration.options.some(option => option.id === 'replanning'), 'Barn Premium/home must retain their existing plan-change exclusion')
  if (configuration.unpricedCount) assert.match(text, /индивидуальный расчёт/i, district + ': missing individual-price warning')
  assert.ok(doc.getNumberOfPages() >= 2)
  assert.ok(doc.output('arraybuffer').byteLength > 10000)
  pdfCases++
}
// New quantity and pending-price rows must reach the actual PDF, without proposed amounts.
captured.length = 0
const quantityConfiguration = calculate(models[0], ['outdoor-lamp', 'roof-overhang-light', 'wall-point', 'ermak', 'ermak-16-premium-cast-iron', 'led', 'steam-bench-oil'], { quantities: { 'outdoor-lamp': 3, 'roof-overhang-light': 4, 'wall-point': 2 } })
const quantityPdf = createModelPdf(models[0], quantityConfiguration, { font, images: {} }, new Date('2026-11-09T12:00:00Z'))
const quantityPdfText = captured.join('\n').replace(/[\u00a0\u202f]/g, ' ')
for (const fragment of ['Дополнительный наружный светильник', '3 шт.', '4 шт.', '2 шт.', '21 000', '14 000', '18 000', 'Ермак 16 Премиум, чугун', 'Светодиодная лента за спинкой полков', 'Пропитка полков в парной маслом', '12 000', '15 000', 'Цена по согласованию']) assert.ok(quantityPdfText.includes(fragment), 'quantity PDF missing ' + fragment)
assert.equal(quantityConfiguration.options.find(option => option.id === 'ermak-16-premium-cast-iron').price, null, 'confirmed stove retail price must not become a replacement supplement')
assert.equal(quantityConfiguration.optionsSubtotal, 80000, 'only approved supplements and quantities contribute to the PDF total')
assert.ok(quantityPdfText.includes('80 000') && quantityPdfText.includes('492 500'), 'PDF must show the verified subtotal and exact total')
assert.ok(!quantityConfiguration.options.some(option => option.id === 'ermak'), 'the earlier stove choice must not survive mutual exclusion')
assert.equal(quantityConfiguration.options.filter(option => option.id.startsWith('ermak')).length, 1)
assert.ok(quantityPdf.output('arraybuffer').byteLength > 10000)
pdfCases++

console.log(JSON.stringify({ status: 'PASS', models: models.length, options: options.length, districtCombinationCases: cases, pdfCases, priceBaseline: '714da378; only explicit 03.11/09.11 owner overrides allowed', posts: 0, notChecked: ['browser visual layout', 'external MAX delivery'] }, null, 2))
