# Zonai+ — Quick Guide

[http://mike-zheng.github.io/totkx](http://mike-zheng.github.io/totkx)

Zonai+ is an interactive object map, checklist and item reference for *The Legend of Zelda: Tears of the Kingdom*. It runs entirely in the browser. There is no backend and no account, and everything you change is saved in the browser's local storage. Unofficial fan project, not affiliated with or endorsed by Nintendo.

## Map basics

- **Three layers**: Sky, Surface and Depths, one at a time. Switch with the buttons at the top of the map.
- **Pan and zoom** with the mouse, touch or the zoom buttons. Nearby markers merge into numbered bubbles when zoomed out; click a bubble to zoom in.
- **Click a marker** to open its details card: name, position, placement parameters, drops with their chances, links to connected objects, Korok puzzle and similar.
- **Right-click a marker** for its context menu.
- **Layers** (map control) lists everything currently on the map. Click a name to remove it, Alt+click to show only that one, or use *Hide all* / *Clear*.

## Toolbar panels

| Panel | What it does |
| --- | --- |
| **Search** | Finds any object placed in the game: the surface, caves, the sky, the depths, and the inside of shrines and temples. *Add to map* keeps the results as a group on the map. Press `/` anywhere to jump here. |
| **Filter** | Turns marker types on or off (skyview towers, shrines, Lightroots, caves, wells, chasms, Koroks, chests, bosses, device dispensers and more), with presets and clickable compendium and landmark tiles. |
| **Compendium** | The game's compendium: creatures, monsters, materials, equipment and treasure. Click an entry to mark every location where it appears. |
| **Weapons** | Weapons, bows and shields with attack, durability, special properties and prices. *Fuse* lists what each material or Zonai device adds, and gives the attack of the fused weapon. |
| **Armor** | Defense and effects at each level, and the Great Fairy upgrade materials and rupees, with the total for a whole set. |
| **Cooking** | A cooking pot: put in up to five ingredients to see the dish, hearts, effect level, duration, price and the chance of a critical success. Also the ingredient table and recipes. |
| **Zonai devices** | Energy use, the attack they add when fused, the in-game description, and where the dispensers that give their capsules are. |
| **Checklist** | Tick off every fixed marker, by kind. Save the checklist to a file to keep a copy or move it to another device. |
| **Tools** | *Advanced save editing*: a `progress.sav` editor (see below). |
| **Settings** | Language and how objects are displayed. |

## Search syntax (short version)

Names can be typed in English, Japanese or Traditional Chinese, whatever the interface language is.

| Query | Meaning |
| --- | --- |
| `lynel bow` | All words must match |
| `"blue bokoblin"` | Exact phrase |
| `-bow` / `NOT bow` | Exclude |
| `a OR b` / `a \| b` | Either |
| `field:word` | Search one field, e.g. `actor:^TBox`, `drop:diamond`, `equip:"royal guard"`, `map:E-4` |
| `^word` | The field starts with it |
| `word~` | Allow typos (automatic when nothing matches) |

Examples: `actor:^TBox drop:diamond` (chests with a Diamond), `actor:^RBox equip:rocket` (device dispensers with Rockets), `map:E-4 actor:^Enemy` (enemies of map unit E-4). The **Help** button in the Search panel lists every field.

## Collection mode

Turn on **Collection mode** in the **Checklist** panel.

- Items still to find are drawn **hollow**; items already found are **solid**.
- **Click** a marker to tick it. **Right-click** opens its details instead.
- *Hide what was found* takes the markers already found off the map.

## Settings worth knowing

- **Language**: 繁體中文, English or 日本語.
- **Object Display**: internal actor names, coordinates and heights in tooltips, and marker grouping. Some of these apply after a reload.

## Save editor

**Tools → Advanced save editing** opens a near-full-screen editor for a `progress.sav` file. It edits items, weapons and what is fused to them, armor, horses, rupees, Korok seeds, map pins and every flag.

- The file is handled only in your browser and is never uploaded.
- **Back up your save before editing it.**
- Close the editor with the **X** in the top-right corner. Clicking outside or pressing Esc does not close it.

## Where your data lives

Settings, checklist progress and the panel state are all stored in `localStorage`. Clearing the site data in your browser resets them.
