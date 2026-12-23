import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { S } from './state.js'

// Original stylised Bambu Lab A1. It is a bed slinger: the bed carries Y and the gantry only moves in X and Z.
// The origin is the bed corner and the nozzle stays at y = S.bedSlideY; moveNozzle() in printer.js poses each group.
export function buildA1([bx, by, bz], addBox) {
  const paint = (color, metalness, roughness) => new T.MeshStandardMaterial({ color, metalness, roughness })
  const silver = paint(0xd3d6d9, 0.2, 0.45), pale = paint(0xe6e7e8, 0.04, 0.55), dark = paint(0x25282c, 0.2, 0.6), steel = paint(0xa9b1b8, 0.8, 0.28)
  const y0 = by / 2, table = -74, mid = bx / 2, left = -37, right = bx + 37, colY = y0 + 58, top = bz + 100
  const add = (geo, mat, x, y, z, parent = S.printerGroup) => {
    const m = new T.Mesh(geo, mat)
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m
  }
  const round = (w, d, h, r, ...rest) => add(new RoundedBoxGeometry(w, d, h, 4, r), ...rest)
  const box = (w, d, h, mat, x, y, z, parent) => addBox(w, d, h, x, y, z, mat, 0, 0, parent)

  // One wide slab under the bed, with two rail slots, feet and the bed cable looping out of the back
  round(bx + 34, 384, 40, 9, pale, mid, y0 - 12, -48)
  for (const x of [mid - 58, mid + 58]) box(9, 330, 1.2, dark, x, y0 - 12, -27.6)
  for (const x of [18, bx - 18]) for (const y of [y0 - 176, y0 + 152]) add(new T.CylinderGeometry(12, 14, 7, 20), dark, x, y, table + 3.5).rotation.x = Math.PI / 2
  const cable = [[40, 172, -50], [36, 236, -48], [70, 262, -46], [104, 236, -44], [100, 172, -42]].map(([x, y, z]) => new T.Vector3(x, y0 + y, z))
  add(new T.TubeGeometry(new T.CatmullRomCurve3(cable), 40, 4.5, 10), dark, 0, 0, 0)

  // Moving bed carriage (the PEI sheet itself is shared with every printer)
  box(170, 200, 6, dark, mid, by / 2, -12, S.bedObj)
  for (const x of [mid - 58, mid + 58]) for (const y of [by / 2 - 66, by / 2 + 66]) box(22, 34, 13, steel, x, y, -20.5, S.bedObj)

  // Uprights stand on dark feet beside the slab, with dark caps and a slim top bar
  for (const x of [left, right]) {
    round(40, 46, 64, 5, dark, x, colY, table + 32)
    round(34, 32, top + 12, 5, silver, x, colY, (top - 12) / 2)
    round(38, 36, 24, 5, dark, x, colY, top - 4)
    box(5, 1, top - 24, dark, x, colY - 16.2, top / 2 - 4)
  }
  round(bx + 44, 24, 18, 5, silver, mid, colY, top - 3)

  // Slim X rail in front of the uprights: small motor on the left, drive box on the right
  S.gantryObj = new T.Group(); S.zCarriageObj.add(S.gantryObj)
  round(bx + 128, 14, 24, 3, silver, mid - 4, 30, 48, S.gantryObj)
  box(bx + 90, 2, 8, steel, mid, 22.4, 50, S.gantryObj)
  box(bx + 90, 1, 2, dark, mid, 22.6, 42, S.gantryObj)
  round(30, 30, 34, 5, dark, -72, 28, 46, S.gantryObj)
  add(new T.CylinderGeometry(11, 11, 30, 24), dark, -72, 28, 18, S.gantryObj).rotation.x = Math.PI / 2
  box(34, 8, 46, dark, left, 40, 48, S.gantryObj)
  round(58, 44, 40, 7, pale, right + 9, 28, 50, S.gantryObj)
  round(50, 36, 5, 2, dark, right + 9, 28, 71, S.gantryObj)

  // Toolhead; the nozzle tip is the group origin
  S.headObj = new T.Group(); S.gantryObj.add(S.headObj)
  round(44, 38, 58, 7, pale, 0, 0, 52, S.headObj)
  round(34, 4, 30, 2, dark, 0, -18.5, 42, S.headObj)
  for (const r of [11, 7, 3]) add(new T.TorusGeometry(r, 0.8, 8, 28), steel, 0, -20.8, 42, S.headObj).rotation.x = Math.PI / 2
  round(36, 32, 24, 5, silver, 0, 2, 92, S.headObj)
  round(20, 20, 16, 4, dark, 0, 4, 110, S.headObj)
  round(30, 28, 14, 4, dark, 0, 0, 18, S.headObj)
  box(14, 12, 6, steel, 0, 0, 9, S.headObj)

  // Touchscreen on its own foot, clear of the bed's travel
  const screen = new T.Group()
  screen.position.set(bx + 72, y0 - 128, -34); screen.rotation.x = 0.72; S.printerGroup.add(screen)
  round(88, 62, 8, 4, dark, 0, 0, 0, screen)
  add(new T.PlaneGeometry(76, 48), new T.MeshStandardMaterial({ color: 0x0b1216, emissive: 0x17323d, roughness: 0.25 }), 0, 1, 4.3, screen)
  for (const [x, w, color] of [[-22, 22, 0x3f9f6b], [8, 28, 0x35515f]]) add(new T.PlaneGeometry(w, 15), new T.MeshBasicMaterial({ color }), x, 8, 4.6, screen)
  round(56, 34, 16, 4, dark, bx + 72, y0 - 112, table + 8)
  box(12, 12, 38, dark, bx + 72, y0 - 112, table + 26)

  // Free-standing spool on the right, feeding the toolhead through a flexible tube
  const stand = new T.Group()
  stand.position.set(bx + 168, y0 + 4, table); S.printerGroup.add(stand)
  for (const x of [-40, 40]) {
    for (const s of [-1, 1]) box(6, 7, 136, silver, x, s * 30, 64, stand).rotation.x = s * 0.44
    box(6, 132, 7, silver, x, 0, 3.5, stand)
  }
  for (const y of [-60, 60]) box(86, 7, 7, silver, 0, y, 3.5, stand)
  S.spoolObj = new T.Group(); S.spoolObj.position.z = 126; stand.add(S.spoolObj)
  const ring = (r, w, mat, x, y = 0, z = 0) => { add(new T.CylinderGeometry(r, r, w, 56), mat, x, y, z, S.spoolObj).rotation.z = Math.PI / 2 }
  ring(82, 50, paint(0xe0702f, 0.05, 0.5), 0)
  ring(8, 92, steel, 0)
  for (const x of [-28, 28]) {
    ring(98, 4, dark, x)
    for (let i = 0; i < 6; i++) ring(12, 4.6, pale, x, Math.cos((i * Math.PI) / 3) * 56, Math.sin((i * Math.PI) / 3) * 56)
  }
  S.feedTube = add(new T.BufferGeometry(), paint(0xe8ecef, 0, 0.4), 0, 0, 0)
  S.feedTube.castShadow = false
}

// Bend the filament tube from the toolhead at (x, z) to the spool, and turn the spool with progress
export function feedA1([bx, , bz], x, z) {
  const y = S.bedSlideY
  const path = [[x, y + 4, z + 116], [x + 10, y + 4, z + 150], [(x + bx + 168) / 2, y, Math.max(z + 185, bz * 0.86)], [bx + 150, y, Math.max(z * 0.5 + 190, 215)], [bx + 168, y + 4, 133]]
  S.feedTube.geometry.dispose()
  S.feedTube.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(path.map(p => new T.Vector3(...p))), 36, 2.4, 8)
  S.spoolObj.rotation.x = S.printProgress * Math.PI * 6
}
