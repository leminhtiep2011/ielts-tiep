"use strict";
/* Word Quest · compact continuous overworld, road-based navigation and HUD-safe labels. */
const P = window.Phaser;
const $ = (id) => document.getElementById(id);
const touch = { x: 0, y: 0, action: false };
let game;
const CONFIG = Object.assign({ title: 'Word Quest', tileSize: 32, walkSpeed: 150, worldWidth: 80, worldHeight: 60, desktopTilesWide: 20, mobileTilesWide: 14, roadGids: [2, 3, 4, 5, 6, 7, 8, 9, 10], nearestDistrictMaxSeconds: 6, farthestDistrictMaxSeconds: 20 }, window.WQ_WORLD_CONFIG || {});
const ROAD_COLORS = [0xc9a45d, 0xc46f4d, 0x4d9aab, 0x8a9f4e, 0x7868ad, 0xb77998, 0x6595bf, 0xb28a4f];
function toast(s) { const e = $('toast'); if (e) {
    e.textContent = s;
    e.classList.add('show');
    setTimeout(() => e.classList.remove('show'), 2200);
} }
function objectLayerObjects(map, name) { const layer = map.getObjectLayer(name); if (!layer || !Array.isArray(layer.objects))
    throw new Error('Bản đồ thiếu object layer "' + name + '".'); return layer.objects; }
function loadingError(s) { const e = $('loading-cover'), l = e?.querySelector('small'); if (l)
    l.textContent = s; const b = $('loading-retry'); if (b)
    b.hidden = false; }
function talk(n) { const b = window.WordQuestBackend; if (b?.isReady()) {
    b.openNpcQuiz(String(n.topic), n.name, n.npcKey || '', n.description || '');
    return;
} const set = (id, v) => { const e = $(id); if (e)
    e.textContent = v; }; set('dialog-title', n.name); set('dialog-icon', n.emoji || '🧑‍🎓'); set('dialog-topic', 'Chủ đề · ' + String(n.topic).toUpperCase()); set('dialog-text', (n.role || 'Cư dân') + ' · ' + (n.description || '') + ' Hãy cấu hình Supabase để mở quiz và lưu coin.'); $('dialog')?.removeAttribute('hidden'); }
function canvas(w, h, draw) { const a = document.createElement('canvas'); a.width = w; a.height = h; const c = a.getContext('2d'); if (!c)
    throw Error('Canvas unavailable'); c.imageSmoothingEnabled = false; draw(c); return a; }
function tiles() {
    return canvas(512, 32, c => {
        const bases = ['#79b96b', '#c4b185', '#d9a75d', '#c77b58', '#579aaa', '#92a957', '#8270b4', '#bd7e9a', '#719dc5', '#b89554', '#315e3e', '#2d7183', '#68715f', '#a98b5d', '#8bb86a', '#c5c0a4'];
        bases.forEach((v, i) => {
            const x = i * 32;
            c.fillStyle = v;
            c.fillRect(x, 0, 32, 32);
            if (i === 0 || i === 14) {
                c.fillStyle = '#ffffff18';
                for (let k = 0; k < 7; k++)
                    c.fillRect(x + (k * 13) % 29, (k * 7) % 29, 2, 2);
            }
            if (i === 1 || i >= 13 && i <= 15) {
                c.strokeStyle = '#5b503344';
                c.lineWidth = 1;
                c.strokeRect(x + 1, 1, 30, 30);
                c.beginPath();
                c.moveTo(x, 16);
                c.lineTo(x + 32, 16);
                c.moveTo(x + 16, 0);
                c.lineTo(x + 16, 32);
                c.stroke();
            }
            if (i >= 2 && i <= 9) {
                c.fillStyle = '#f8e3a744';
                c.fillRect(x + 2, 2, 28, 28);
                c.fillStyle = v;
                c.fillRect(x + 5, 5, 22, 22);
                c.fillStyle = '#fff7d4aa';
                c.fillRect(x + 15, 2, 2, 28);
                c.fillStyle = '#453c2733';
                c.fillRect(x + 2, 2, 2, 28);
                c.fillRect(x + 28, 2, 2, 28);
            }
            if (i === 10) {
                c.fillStyle = '#193e2d';
                for (let k = 0; k < 5; k++) {
                    c.beginPath();
                    c.arc(x + 5 + k * 7, 9 + (k % 2) * 6, 7, 0, Math.PI * 2);
                    c.fill();
                }
            }
            if (i === 11) {
                c.fillStyle = '#8ab8b7';
                c.fillRect(x + 2, 6, 28, 2);
                c.fillRect(x + 7, 17, 20, 2);
                c.fillStyle = '#244f68';
                c.fillRect(x, 25, 32, 7);
            }
            if (i === 12) {
                c.fillStyle = '#879080';
                c.fillRect(x + 3, 14, 26, 16);
                c.fillStyle = '#a7b09a';
                c.fillRect(x + 8, 5, 18, 12);
            }
        });
    });
}
function person(color) { return canvas(24, 30, c => { c.fillStyle = '#0005'; c.fillRect(3, 27, 18, 2); c.fillStyle = '#493629'; c.fillRect(5, 2, 14, 7); c.fillRect(4, 5, 3, 8); c.fillRect(17, 5, 3, 8); c.fillStyle = '#f2c18f'; c.fillRect(7, 7, 10, 9); c.fillStyle = '#3b3028'; c.fillRect(9, 10, 2, 2); c.fillRect(14, 10, 2, 2); c.fillStyle = '#244d49'; c.fillRect(5, 16, 14, 8); c.fillStyle = color; c.fillRect(6, 16, 12, 7); c.fillStyle = '#5b4938'; c.fillRect(6, 23, 5, 5); c.fillRect(14, 23, 5, 5); }); }
function owl() { return canvas(30, 34, c => { c.fillStyle = '#0004'; c.fillRect(4, 31, 22, 2); c.fillStyle = '#8d6843'; c.fillRect(4, 8, 22, 22); c.fillRect(2, 4, 9, 11); c.fillRect(19, 4, 9, 11); c.fillStyle = '#f2e5c4'; c.fillRect(6, 9, 8, 10); c.fillRect(16, 9, 8, 10); c.fillStyle = '#202c2a'; c.fillRect(9, 12, 3, 4); c.fillRect(18, 12, 3, 4); c.fillStyle = '#d59c41'; c.fillRect(13, 18, 5, 4); c.fillStyle = '#6b4a31'; c.fillRect(8, 26, 5, 5); c.fillRect(18, 26, 5, 5); }); }
function tree() { return canvas(52, 58, c => { c.fillStyle = '#62452f'; c.fillRect(22, 31, 9, 25); c.fillStyle = '#244d39'; c.fillRect(5, 20, 42, 28); c.fillRect(10, 9, 33, 29); c.fillRect(17, 3, 20, 19); c.fillStyle = '#34764b'; c.fillRect(3, 22, 19, 19); c.fillRect(29, 15, 19, 24); c.fillStyle = '#65a95e'; c.fillRect(9, 18, 10, 7); c.fillRect(20, 6, 9, 8); c.fillRect(33, 22, 10, 8); }); }
function stone() { return canvas(64, 76, c => { c.fillStyle = '#0005'; c.fillRect(7, 68, 50, 5); c.fillStyle = '#4a5147'; c.fillRect(8, 28, 48, 40); c.fillStyle = '#7c8b75'; c.fillRect(12, 24, 40, 42); c.fillStyle = '#a8b69a'; c.fillRect(18, 18, 28, 48); c.fillStyle = '#d7c58c'; c.fillRect(22, 13, 20, 9); c.fillStyle = '#b5d7ca'; c.fillRect(24, 29, 16, 30); c.fillStyle = '#e8fff0'; c.fillRect(29, 34, 6, 18); c.fillStyle = '#e6d28b'; c.fillRect(29, 5, 6, 6); }); }
class Village extends P.Scene {
    constructor() {
        super({ key: 'Village' });
        this.player = null;
        this.keys = null;
        this.wasd = null;
        this.action = null;
        this.grid = [];
        this.npcs = [];
        this.near = null;
        this.mouseMarker = null;
        this.districts = [];
        this.activeDistrict = 'village';
        this.portal = null;
        this.worldLabels = [];
        this.landmarkSprites = [];
        this.buildingCatalog = null;
        this.buildingSprites = [];
        this.autoWalk = null;
        this.objectiveTarget = null;
        this.minimap = null;
        this.miniCtx = null;
        this.roadGids = new Set(CONFIG.roadGids);
        this.spawnPoint = null;
        this.tutorialStep = 0;
        this.tutorialDone = false;
        this.mobile = false;
        this.buildingBodies = [];
    }
    preload() { this.load.on('loaderror', () => loadingError('Không tải được dữ liệu thế giới. Hãy tải lại game.')); this.load.tilemapTiledJSON('overworld', './maps/village.json?v=compact80'); this.load.json('building-catalog', './public/config/building-catalog.json?v=building-kit-1'); }
    create() {
        this.mobile = this.scale.width <= 850;
        this.textures.addCanvas('tiles',tiles());this.textures.addCanvas('hero',window.WQAvatarRenderer?.draw(window.WordQuestAvatar)||person('#4c9d8a'));
        this.textures.addCanvas('owl', owl());
        this.textures.addCanvas('tree', tree());
        this.textures.addCanvas('portal-stone', stone());
        ['#bd7843', '#698bc1', '#9b73b7', '#74a66c', '#c5a04e', '#cf7d68', '#73a3a0', '#aa8dcd'].forEach((v, i) => this.textures.addCanvas('npc' + i, person(v)));
        this.buildingCatalog = this.cache.json.get('building-catalog');
        if (!this.buildingCatalog?.buildings)
            throw new Error('Thiếu danh mục thiết kế công trình.');
        if (!window.WQBuildingArt)
            throw new Error('Thiếu bộ vẽ công trình.');
        const m = this.make.tilemap({ key: 'overworld' });
        this.map = m;
        const set = m.addTilesetImage('terrain', 'tiles', 32, 32, 0, 0);
        this.ground = m.createLayer('Ground', set, 0, 0);
        if (!this.ground)
            throw new Error('Không tạo được lớp nền Ground.');
        this.ground.setCullPadding(3, 3);
        this.grid = (this.cache.tilemap.get('overworld')?.data?.layers?.find((l) => l.name === 'Ground')?.data || []).map((v) => Number(v) || 0);
        if (this.grid.length !== CONFIG.worldWidth * CONFIG.worldHeight)
            throw new Error('Kích thước dữ liệu nền không khớp cấu hình thế giới.');
        this.physics.world.setBounds(6 * 32, 6 * 32, (CONFIG.worldWidth - 12) * 32, (CONFIG.worldHeight - 12) * 32);
        this.cameras.main.setBounds(0, 0, m.widthInPixels, m.heightInPixels);
        const spawn = objectLayerObjects(m, 'Spawn')[0];
        if (!spawn)
            throw new Error('Không có điểm Spawn.');
        this.spawnPoint = { x: spawn.x, y: spawn.y };
        this.player = this.physics.add.sprite(spawn.x, spawn.y, 'hero').setCollideWorldBounds(true);
        this.player.body.setSize(16, 18).setOffset(4, 10);
window.addEventListener('wq-avatar-updated',(event)=>{const a=event.detail||window.WordQuestAvatar;if(a&&window.WQAvatarRenderer){const c=window.WQAvatarRenderer.draw(a);this.textures.remove('hero');this.textures.addCanvas('hero',c);this.player.setTexture('hero');}});
        objectLayerObjects(m, 'Districts').forEach((o) => { const props = Object.fromEntries((o.properties || []).map((v) => [v.name, v.value])); this.districts.push({ ...o, ...props }); });
        this.createBuildings(objectLayerObjects(m, 'Buildings'));
        this.createProps(objectLayerObjects(m, 'Props'));
        this.createLandmarks(objectLayerObjects(m, 'Landmarks'));
        this.npcs = objectLayerObjects(m, 'NPCs').map((o, i) => this.createNpc(o, i));
        const po = objectLayerObjects(m, 'PortalStone')[0];
        if (po) {
            this.portal = this.physics.add.staticSprite(po.x, po.y, 'portal-stone');
            this.portal.setDepth(po.y + 5);
            this.portal.setInteractive({ useHandCursor: true });
            this.portal.on('pointerdown', () => this.openPortal());
        }
        this.physics.add.collider(this.player, this.ground);
        this.cameras.main.setRoundPixels(true).startFollow(this.player, true, .14, .14);
        this.cameras.main.setFollowOffset(0, 30);
        this.applyCameraZoom();
        this.scale.on('resize', () => { this.mobile = this.scale.width <= 850; this.applyCameraZoom(); this.updateMinimap(); });
        this.keys = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys('W,A,S,D');
        this.action = this.input.keyboard.addKeys('E,SPACE');
        this.input.keyboard.addCapture(['UP', 'DOWN', 'LEFT', 'RIGHT', 'SPACE']);
        this.mouseMarker = this.add.circle(0, 0, 10, 0xf4d58b, .9).setStrokeStyle(3, 0x173927).setDepth(5000).setVisible(false);
        this.input.on('pointerdown', (p) => { if (p.leftButtonDown() && !this.isUi(p)) {
            this.startAutoWalkTo(p.worldX, p.worldY);
        } });
        this.setupMinimap();
        this.setupHud();
        const tutorialSeen = localStorage.getItem('wq-tutorial-done') === '1';
        this.tutorialDone = tutorialSeen;
        this.objectiveTarget = this.teacherNpc() || { x: this.spawnPoint.x, y: this.spawnPoint.y };
        if (tutorialSeen)
            this.setQuest('Gặp 3 NPC ở Phố chợ', 'market_town');
        else
            this.showTutorial();
        window.WordQuestTravel = {
            go: (key) => this.autoWalkDistrict(key),
            setCurrent: (key) => { document.body.dataset.wqZone = key; window.dispatchEvent(new CustomEvent('wq-zone-change', { detail: { key } })); },
            zones: this.districts,
            autoWalk: (key) => this.autoWalkDistrict(key)
        };
        window.WordQuestTravel.setCurrent('village');
        window.WordQuestTest = {
            moveTo: (x, y) => { this.player.setPosition(x, y); this.autoWalk = null; this.cameras.main.centerOn(x, y); this.refreshView(); },
            moveAndCenter: (px, py, cx, cy) => { this.player.setPosition(px, py); this.player.setDepth(this.player.y + this.player.displayHeight / 2 + 1.01); this.npcs.forEach((v) => { v.sprite.setDepth(v.sprite.y + v.sprite.displayHeight / 2 + 1.01); v.label.setDepth(v.sprite.depth + 7); }); this.autoWalk = null; this.cameras.main.stopFollow(); this.cameras.main.centerOn(cx, cy); this.refreshView(); },
            openPortal: () => this.openPortal(),
            autoWalkTo: (key) => this.autoWalkDistrict(key),
            getFps: () => this.game.loop.actualFps,
            getVisibleWorldLabelRects: () => this.visibleLabelRects(),
            getBuildingDiagnostics: () => this.buildingSprites.map((b) => { const e = b.entry, fp = e.footprint, s = e.sign, p = s.plate, d = e.door, a = window.WQBuildingArt.audit(e), left = b.sprite.x - fp.width / 2, top = b.sprite.y - fp.height, toScreen = (r) => ({ left: (r.left - this.cameras.main.worldView.x) * this.cameras.main.zoom, top: (r.top - this.cameras.main.worldView.y) * this.cameras.main.zoom, right: (r.right - this.cameras.main.worldView.x) * this.cameras.main.zoom, bottom: (r.bottom - this.cameras.main.worldView.y) * this.cameras.main.zoom }), plate = { left: left + p.x, top: top + p.y, right: left + p.x + p.width, bottom: top + p.y + p.height }, text = { left: left + a.text.left, top: top + a.text.top, right: left + a.text.right, bottom: top + a.text.bottom }, doorRect = { left: left + d.x, top: top + d.y, right: left + d.x + d.width, bottom: top + d.y + d.height }, spriteRect = { left: left, top: top, right: left + fp.width, bottom: top + fp.height }; return { name: e.name, district: b.district, type: e.type, spriteKey: e.spriteKey, visible: !(spriteRect.right < this.cameras.main.worldView.x || spriteRect.left > this.cameras.main.worldView.right || spriteRect.bottom < this.cameras.main.worldView.y || spriteRect.top > this.cameras.main.worldView.bottom), spriteRect: toScreen(spriteRect), plateRect: toScreen(plate), textRect: toScreen(text), doorRect: toScreen(doorRect), textPixels: s.fontSize * this.cameras.main.zoom, plateWidthRatio: p.width / fp.width, plateHeightRatio: p.height / fp.height, signCoversDoor: !(plate.right <= doorRect.left || plate.left >= doorRect.right || plate.bottom <= doorRect.top || plate.top >= doorRect.bottom), fontSize: s.fontSize, text: a.text.value, contrast: a.contrast }; }),
            getWorldLabelDiagnostics: () => this.worldLabels.map(v => ({ text: v.text, kind: v.kind, visible: v.object.visible, rect: this.labelScreenRect(v.object), world: { x: v.object.x, y: v.object.y, width: v.object.width, height: v.object.height }, camera: { scrollX: this.cameras.main.scrollX, scrollY: this.cameras.main.scrollY, viewX: this.cameras.main.worldView.x, viewY: this.cameras.main.worldView.y, zoom: this.cameras.main.zoom } })),
            getPlayerScreenRect: () => { const r = this.player.getBounds(), c = this.cameras.main, v = c.worldView, z = c.zoom; return { left: (r.x - v.x) * z, top: (r.y - v.y) * z, right: (r.right - v.x) * z, bottom: (r.bottom - v.y) * z }; },
            getCharacterDepthDiagnostics: () => ({ player: { y: this.player.y, footY: this.player.y + this.player.displayHeight / 2, depth: this.player.depth }, npcs: this.npcs.map((v) => ({ name: v.name, y: v.sprite.y, footY: v.sprite.y + v.sprite.displayHeight / 2, depth: v.sprite.depth })), buildings: this.buildingSprites.map((b) => ({ name: b.entry.name, baselineY: b.sprite.y, baselineDepth: b.sprite.y + 1 })) }),
            getCameraTileView: () => ({ width: this.cameras.main.worldView.width / CONFIG.tileSize, height: this.cameras.main.worldView.height / CONFIG.tileSize }),
            getObjectiveDiagnostics: () => { const c = this.cameras.main, v = c.worldView, t = this.objectiveTarget, e = $('objective-arrow'), d = $('objective-distance'), a = e?.querySelector('.objective-arrow-icon'); return { targetOnScreen: !!t && t.x >= v.x && t.x <= v.right && t.y >= v.y && t.y <= v.bottom, arrowVisible: !!e && !e.hidden, distanceTransform: d ? getComputedStyle(d).transform : 'none', iconTransform: a ? getComputedStyle(a).transform : 'none' }; },
            getVisibleWorldFeatures: () => this.visibleWorldFeatures(),
            simulateAutoWalk: () => this.simulateTravelTimes()
        };
        $('loading-cover')?.classList.add('done');
        toast('Chào mừng đến Quảng trường Làng!');
    }
    createBuildings(objects) {
        const art = window.WQBuildingArt;
        objects.forEach((o) => {
            const props = Object.fromEntries((o.properties || []).map((p) => [p.name, p.value]));
            const district = String(props.district || 'village'), purpose = String(props.purpose || o.name);
            const entry = this.buildingCatalog.buildings[district + '::' + purpose];
            if (!entry)
                throw new Error('Thiếu thiết kế riêng cho công trình: ' + district + ' / ' + purpose);
            if (this.textures.exists(entry.spriteKey))
                throw new Error('Sprite key bị dùng trùng: ' + entry.spriteKey);
            const canvas = art.draw(entry);
            this.textures.addCanvas(entry.spriteKey, canvas);
            const baselineY = o.y + o.height, centerX = o.x + o.width / 2;
            const sprite = this.add.image(centerX, baselineY, entry.spriteKey).setOrigin(.5, 1).setDepth(baselineY + 1);
            const record = { object: o, entry, sprite, district, purpose };
            this.buildingSprites.push(record);
            // Keep the original building blocker unchanged; this task only replaces artwork and labels.
            const body = this.add.rectangle(centerX, o.y + o.height / 2, o.width - 8, o.height + 8, 0, 0);
            this.physics.add.existing(body, true);
            this.physics.add.collider(this.player, body);
            this.buildingBodies.push(body);
            if ((entry.parts.effects || []).includes('smoke')) {
                const spriteLeft = centerX - entry.footprint.width / 2, spriteTop = baselineY - entry.footprint.height;
                const chimneyX = spriteLeft + entry.parts.bodyX + entry.parts.bodyWidth - 16;
                const chimneyY = spriteTop + Math.max(5, entry.parts.bodyY - entry.parts.roofHeight - 3);
                for (let i = 0; i < 2; i++) {
                    const smoke = this.add.circle(chimneyX, chimneyY, 2.5, 0xe8eee5, .62).setDepth(baselineY + 3);
                    this.tweens.add({ targets: smoke, y: chimneyY - 16, alpha: 0, scale: 1.7, duration: 1450, ease: 'Sine.easeOut', delay: i * 680, repeat: -1, onRepeat: () => { smoke.setPosition(chimneyX, chimneyY); smoke.setAlpha(.62); smoke.setScale(1); } });
                }
            }
        });
    }
    createNpc(o, i) {
        const p = Object.fromEntries((o.properties || []).map((v) => [v.name, v.value])), n = { ...o, ...p };
        const sprite = this.add.image(o.x, o.y, n.npcKey === 'teacher_owl' ? 'owl' : 'npc' + (i % 8));
        if (n.npcKey === 'teacher_owl')
            sprite.setScale(1.12);
        sprite.setDepth(sprite.y + sprite.displayHeight / 2 + 20);
        const label = this.add.text(o.x, o.y - 27, o.name, { fontFamily: 'Be Vietnam Pro, sans-serif', fontSize: '16px', fontStyle: 'bold', color: '#fffdf0', stroke: '#173927', strokeThickness: 5, backgroundColor: '#173927', padding: { x: 7, y: 5 } }).setOrigin(.5, 1).setDepth(o.y + 7).setVisible(false);
        this.worldLabels.push({ object: label, text: o.name, kind: 'npc' });
        n.sprite = sprite;
        n.label = label;
        return n;
    }
    createProps(objects) {
        objects.forEach((o) => {
            const kind = (o.properties || []).find((v) => v.name === 'kind')?.value;
            if (kind === 'tree')
                this.add.image(o.x, o.y, 'tree').setOrigin(.5, .85).setDepth(o.y);
            else if (kind === 'flower')
                this.add.circle(o.x, o.y, 5, 0xf8e39a).setDepth(o.y + 1);
            else if (kind === 'crop') {
                const g = this.add.graphics().setDepth(o.y);
                g.lineStyle(3, 0x6c8f46);
                for (let i = -1; i <= 1; i++)
                    g.lineBetween(o.x + i * 8, o.y - 5, o.x + i * 8 + 3, o.y + 5);
            }
            else if (kind === 'fence') {
                const g = this.add.graphics().setDepth(o.y);
                g.lineStyle(4, 0x8c683e);
                g.lineBetween(o.x - 15, o.y, o.x + 15, o.y);
                g.lineBetween(o.x - 13, o.y - 9, o.x - 13, o.y + 8);
                g.lineBetween(o.x + 13, o.y - 9, o.x + 13, o.y + 8);
            }
        });
    }
    createLandmarks(objects) {
        objects.forEach((o) => {
            const p = Object.fromEntries((o.properties || []).map((v) => [v.name, v.value])), kind = p.kind || 'garden';
            const x = o.x, y = o.y, g = this.add.graphics().setDepth(y + 6);
            if (kind === 'arch') {
                g.fillStyle(0x8c6338).fillRect(x - 36, y - 12, 10, 64);
                g.fillRect(x + 26, y - 12, 10, 64);
                g.fillStyle(0xd7b66b).fillRoundedRect(x - 42, y - 22, 84, 22, 5);
                g.fillStyle(0x365f43).fillRect(x - 32, y - 17, 64, 12);
                const label = this.add.text(x, y - 6, p.label || o.name, { fontFamily: 'Be Vietnam Pro, sans-serif', fontSize: '17px', fontStyle: 'bold', color: '#fff8df', stroke: '#173927', strokeThickness: 5, backgroundColor: '#173927', padding: { x: 7, y: 4 } }).setOrigin(.5, 1).setDepth(y + 10);
                this.worldLabels.push({ object: label, text: p.label || o.name, kind: 'banner' });
            }
            else if (kind === 'signpost') {
                g.fillStyle(0x65482c).fillRect(x - 4, y - 16, 8, 42);
                g.fillStyle(0xe2c77f).fillRoundedRect(x - 30, y - 22, 60, 18, 4);
                g.fillStyle(0x345943).fillRect(x - 25, y - 18, 50, 10);
                const label = this.add.text(x, y - 27, p.label || o.name, { fontFamily: 'Be Vietnam Pro, sans-serif', fontSize: '15px', fontStyle: 'bold', color: '#fff8df', stroke: '#173927', strokeThickness: 4, backgroundColor: '#173927', padding: { x: 5, y: 3 } }).setOrigin(.5, 1).setDepth(y + 8);
                this.worldLabels.push({ object: label, text: p.label || o.name, kind: 'signpost' });
            }
            else if (kind === 'fountain') {
                g.fillStyle(0x537f8a).fillEllipse(x, y, 70, 32);
                g.fillStyle(0xc7d3ad).fillEllipse(x, y - 7, 58, 23);
                g.fillStyle(0x64a8b5).fillEllipse(x, y - 8, 43, 14);
                g.fillStyle(0xf2d78c).fillCircle(x, y - 19, 5);
            }
            else if (kind === 'pond') {
                g.fillStyle(0x3c8290).fillEllipse(x, y, 80, 45);
                g.fillStyle(0x7fc1ba).fillEllipse(x - 10, y - 4, 48, 12);
                g.fillStyle(0x9ac36a).fillCircle(x + 15, y + 2, 5);
            }
            else if (kind === 'windmill') {
                g.fillStyle(0xe8dfc2).fillRect(x - 7, y - 10, 14, 42);
                g.fillStyle(0x8b603c).fillCircle(x, y - 12, 5);
                g.lineStyle(5, 0xf1e1b3);
                for (let a = 0; a < 4; a++) {
                    const r = a * Math.PI / 2;
                    g.lineBetween(x, y - 12, x + Math.cos(r) * 28, y - 12 + Math.sin(r) * 28);
                }
            }
            else if (kind === 'pier') {
                g.fillStyle(0x815f3d).fillRect(x - 10, y - 22, 20, 55);
                g.fillStyle(0xc19b63).fillRect(x - 22, y - 22, 44, 8);
            }
            else {
                g.fillStyle(0x6d9b5b).fillCircle(x, y, 18);
                g.fillStyle(0xd9c77e).fillCircle(x, y, 9);
                g.fillStyle(0x4e8151).fillCircle(x + 16, y + 4, 7);
            }
        });
    }
    teacherNpc() { return this.npcs.find(n => n.npcKey === 'teacher_owl') || null; }
    applyCameraZoom() {
        if (!this.cameras?.main)
            return;
        const wide = this.scale.width > 850 ? CONFIG.desktopTilesWide : CONFIG.mobileTilesWide;
        const zoom = Math.max(1.35, Math.min(3.2, this.scale.width / (CONFIG.tileSize * wide)));
        this.cameras.main.setZoom(zoom).setRoundPixels(true);
    }
    isUi(p) { return p.y < 230 || p.x > this.scale.width - 215 || p.y > this.scale.height - 155; }
    startAutoWalkTo(x, y) {
        if (!this.player)
            return;
        const path = this.findRoadPath(this.player.x, this.player.y, x, y);
        if (!path.length) {
            toast('Chưa tìm được đường đi đến vị trí này.');
            return;
        }
        this.autoWalk = { points: path, index: 0 };
        this.mouseMarker?.setPosition(x, y).setVisible(true);
        toast('Đang tự đi theo đường bộ…');
    }
    autoWalkDistrict(key) {
        const d = this.districts.find(v => v.key === key);
        if (!d) {
            toast('Không tìm thấy khu vực.');
            return;
        }
        this.startAutoWalkTo(Number(d.entranceX), Number(d.entranceY));
        $('world-map')?.setAttribute('hidden', '');
    }
    walkable(tx, ty) {
        if (tx < 6 || tx >= 74 || ty < 6 || ty >= 54)
            return false;
        const gid = this.grid[ty * CONFIG.worldWidth + tx];
        return gid === 2 || this.roadGids.has(gid);
    }
    nearestWalkable(tx, ty) {
        for (let r = 0; r <= 10; r++)
            for (let y = ty - r; y <= ty + r; y++)
                for (let x = tx - r; x <= tx + r; x++)
                    if (Math.abs(x - tx) + Math.abs(y - ty) <= r && this.walkable(x, y))
                        return { x, y };
        return null;
    }
    findRoadPath(sx, sy, tx, ty) {
        const start = this.nearestWalkable(Math.floor(sx / 32), Math.floor(sy / 32)), goal = this.nearestWalkable(Math.floor(tx / 32), Math.floor(ty / 32));
        if (!start || !goal)
            return [];
        const key = (p) => p.x + ',' + p.y, open = [{ ...start, g: 0, f: Math.abs(start.x - goal.x) + Math.abs(start.y - goal.y) }], came = new Map(), cost = new Map([[key(start), 0]]), closed = new Set();
        let found = false;
        while (open.length) {
            open.sort((a, b) => a.f - b.f);
            const cur = open.shift(), ck = key(cur);
            if (closed.has(ck))
                continue;
            closed.add(ck);
            if (cur.x === goal.x && cur.y === goal.y) {
                found = true;
                break;
            }
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                const n = { x: cur.x + dx, y: cur.y + dy };
                if (!this.walkable(n.x, n.y))
                    continue;
                const nk = key(n), ng = cur.g + 1;
                if (ng >= (cost.get(nk) ?? Infinity))
                    continue;
                cost.set(nk, ng);
                came.set(nk, ck);
                open.push({ ...n, g: ng, f: ng + Math.abs(n.x - goal.x) + Math.abs(n.y - goal.y) });
            }
        }
        if (!found)
            return [];
        const cells = [goal];
        let k = key(goal), sk = key(start);
        while (k !== sk) {
            const prev = came.get(k);
            if (!prev)
                return [];
            const [x, y] = prev.split(',').map(Number);
            cells.push({ x, y });
            k = prev;
        }
        cells.reverse();
        const simplified = [];
        for (let i = 0; i < cells.length; i++) {
            if (i === 0 || i === cells.length - 1) {
                simplified.push(cells[i]);
                continue;
            }
            const a = cells[i - 1], b = cells[i], c = cells[i + 1];
            if ((b.x - a.x) !== (c.x - b.x) || (b.y - a.y) !== (c.y - b.y))
                simplified.push(b);
        }
        return simplified.map(p => ({ x: p.x * 32 + 16, y: p.y * 32 + 16 }));
    }
    simulateTravelTimes() {
        return this.districts.map(d => {
            const path = this.findRoadPath(this.spawnPoint.x, this.spawnPoint.y, Number(d.entranceX), Number(d.entranceY));
            const length = path.length ? path.reduce((n, p, i) => n + (i ? Math.hypot(p.x - path[i - 1].x, p.y - path[i - 1].y) : 0), 0) : Infinity;
            return { key: d.key, name: d.name, tiles: Number.isFinite(length) ? Number((length / 32).toFixed(1)) : null, seconds: Number.isFinite(length) ? Number((length / CONFIG.walkSpeed).toFixed(2)) : 999, pathFound: path.length > 0 };
        });
    }
    setupMinimap() {
        this.minimap = $('minimap-canvas');
        this.miniCtx = this.minimap?.getContext('2d') || null;
        if (!this.minimap || !this.miniCtx)
            return;
        this.minimap.addEventListener('pointerdown', (e) => {
            const r = this.minimap.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * CONFIG.worldWidth, y = (e.clientY - r.top) / r.height * CONFIG.worldHeight;
            this.startAutoWalkTo(x * 32, y * 32);
        });
        this.updateMinimap();
    }
    updateMinimap() {
        if (!this.minimap || !this.miniCtx || !this.player || !this.grid.length)
            return;
        const c = this.miniCtx, w = this.minimap.width, h = this.minimap.height, sx = w / CONFIG.worldWidth, sy = h / CONFIG.worldHeight;
        c.clearRect(0, 0, w, h);
        c.fillStyle = '#173b30';
        c.fillRect(0, 0, w, h);
        for (let y = 0; y < CONFIG.worldHeight; y++)
            for (let x = 0; x < CONFIG.worldWidth; x++) {
                const gid = this.grid[y * CONFIG.worldWidth + x];
                if (this.roadGids.has(gid)) {
                    const ix = gid === 2 ? 0 : gid - 3;
                    c.fillStyle = gid === 2 ? '#d8c69a' : '#' + ROAD_COLORS[Math.max(0, Math.min(7, ix))].toString(16).padStart(6, '0');
                    c.fillRect(x * sx, y * sy, Math.ceil(sx), Math.ceil(sy));
                }
            }
        this.districts.forEach(d => { const x = (d.x + d.width / 2) / 32, y = (d.y + d.height / 2) / 32; c.fillStyle = '#f4db8c'; c.beginPath(); c.arc(x * sx, y * sy, 4, 0, Math.PI * 2); c.fill(); c.fillStyle = '#f8f3de'; c.font = 'bold 11px sans-serif'; c.fillText(String(d.shortName || d.name).slice(0, 8), x * sx + 4, y * sy - 4); });
        if (this.objectiveTarget) {
            const ox = this.objectiveTarget.x / 32 * sx, oy = this.objectiveTarget.y / 32 * sy;
            c.fillStyle = '#ffdf68';
            c.font = 'bold 18px sans-serif';
            c.fillText('★', ox - 5, oy + 6);
        }
        const px = this.player.x / 32 * sx, py = this.player.y / 32 * sy;
        c.save();
        c.translate(px, py);
        c.rotate(Math.atan2(this.player.body.velocity.y, this.player.body.velocity.x) || 0);
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.moveTo(6, 0);
        c.lineTo(-4, -4);
        c.lineTo(-4, 4);
        c.closePath();
        c.fill();
        c.restore();
    }
    setQuest(text, targetKey) {
        const el = $('quest-title');
        if (el)
            el.textContent = text;
        if (targetKey) {
            const d = this.districts.find(v => v.key === targetKey);
            if (d)
                this.objectiveTarget = { x: Number(d.entranceX), y: Number(d.entranceY) };
        }
        this.updateMinimap();
    }
    showTutorial() {
        this.tutorialStep = 0;
        $('tutorial-panel')?.removeAttribute('hidden');
        this.renderTutorial();
    }
    renderTutorial() {
        const steps = [
            ['Bước 1/4 · Di chuyển', 'Dùng phím WASD, phím mũi tên hoặc joystick để đi quanh quảng trường.'],
            ['Bước 2/4 · Gặp Cú giáo viên', 'Tìm Cú giáo viên đứng gần em và nhấn E hoặc nút Tương tác để trò chuyện.'],
            ['Bước 3/4 · Đến Phố chợ', 'Chạm vào Phố chợ trên minimap hoặc đi theo mũi tên chỉ đường. Nhân vật sẽ tự đi theo đường bộ.'],
            ['Bước 4/4 · Thử thách đầu tiên', 'Gặp một cư dân ở Phố chợ và hoàn thành bài quiz đầu tiên.']
        ];
        const [title, body] = steps[this.tutorialStep] || steps[0];
        const t = $('tutorial-title'), b = $('tutorial-copy'), n = $('tutorial-next');
        if (t)
            t.textContent = title;
        if (b)
            b.textContent = body;
        if (n)
            n.textContent = this.tutorialStep === 3 ? 'Hoàn tất' : 'Tiếp theo';
    }
    finishTutorial() {
        this.tutorialDone = true;
        localStorage.setItem('wq-tutorial-done', '1');
        $('tutorial-panel')?.setAttribute('hidden', '');
        this.setQuest('Gặp 3 NPC ở Phố chợ', 'market_town');
    }
    setupHud() {
        $('quest-toggle')?.addEventListener('click', () => { const p = $('hud-quest'), b = $('quest-toggle'); const x = p?.classList.toggle('expanded') || false; b?.setAttribute('aria-expanded', String(x)); });
        $('portal-close')?.addEventListener('click', () => this.closePortal());
        $('portal-stone-menu')?.querySelectorAll('[data-portal-choice]').forEach((b) => b.addEventListener('click', () => { if (b.dataset.portalChoice === 'close')
            this.closePortal();
        else if (b.dataset.portalChoice === 'adventure')
            toast('Khu săn quái sẽ được kết nối khi triển khai Mốc phiêu lưu.');
        else
            toast('Visitor castle cần RPC chỉ đọc và dữ liệu lâu đài từ Supabase.'); }));
        $('tutorial-next')?.addEventListener('click', () => { if (this.tutorialStep < 3) {
            this.tutorialStep++;
            this.renderTutorial();
        }
        else
            this.finishTutorial(); });
        $('tutorial-skip')?.addEventListener('click', () => this.finishTutorial());
        const sel = $('font-size-setting'), saved = localStorage.getItem('wq-font-scale') || 'normal';
        document.documentElement.dataset.fontScale = saved;
        if (sel) {
            sel.value = saved;
            sel.addEventListener('change', () => { document.documentElement.dataset.fontScale = sel.value; localStorage.setItem('wq-font-scale', sel.value); });
        }
    }
    isOnScreen(x, y) {
        const c = this.cameras.main, sx = (x - c.scrollX) * c.zoom, sy = (y - c.scrollY) * c.zoom;
        return sx >= 0 && sx <= this.scale.width && sy >= 0 && sy <= this.scale.height;
    }
    reservedHudRects() {
        const w = this.scale.width, h = this.scale.height;
        const rects = [
            // Reserve the complete top band, not just the visible DOM pills.
            // World labels scale with camera zoom and may be much wider than their source text.
            { left: 0, top: 0, right: w, bottom: this.mobile ? 218 : 196 },
            { left: 0, top: 0, right: this.mobile ? 260 : 345, bottom: this.mobile ? 175 : 185 },
            { left: w - (this.mobile ? 150 : 225), top: 0, right: w, bottom: this.mobile ? 205 : 290 },
            { left: 0, top: h - 155, right: this.mobile ? 165 : 360, bottom: h },
            { left: w - 160, top: h - 165, right: w, bottom: h }
        ];
        const selectors = ['.back-link', '#hud-quest', '#player-status', '#minimap-panel', '.world-tools', '#tutorial-panel', '#objective-arrow', '#interaction-hint', '.hud-bottom-left', '#district-banner'];
        for (const sel of selectors) {
            const e = document.querySelector(sel);
            if (!e)
                continue;
            const s = getComputedStyle(e), r = e.getBoundingClientRect();
            if (s.display === 'none' || s.visibility === 'hidden' || r.width < 1 || r.height < 1)
                continue;
            rects.push({ left: r.left - 8, top: r.top - 8, right: r.right + 8, bottom: r.bottom + 8 });
        }
        return rects;
    }
    labelScreenRect(o) {
        const c = this.cameras.main, b = o.getBounds(), z = c.zoom, v = c.worldView;
        const left = (b.x - v.x) * z, top = (b.y - v.y) * z, w = b.width * z, h = b.height * z;
        return { left, top, right: left + w, bottom: top + h };
    }
    visibleLabelRects() {
        return this.worldLabels.filter(v => v.object.visible).map(v => ({ ...this.labelScreenRect(v.object), text: v.text, kind: v.kind }));
    }
    updateWorldLabels() {
        const guards = this.reservedHudRects(), zoom = this.cameras.main.zoom, screenScale = 1 / zoom;
        this.worldLabels.forEach(v => {
            const o = v.object;
            // Keep text legible in screen pixels instead of magnifying it with the world camera.
            if (Math.abs(o.scaleX - screenScale) > .001 || Math.abs(o.scaleY - screenScale) > .001)
                o.setScale(screenScale);
            const r = this.labelScreenRect(o);
            const viewportW = Math.min(this.scale.width, window.innerWidth), viewportH = Math.min(this.scale.height, window.innerHeight);
            const safe = 8;
            const inside = r.left >= safe && r.top >= safe && r.right <= viewportW - safe && r.bottom <= viewportH - safe;
            const covered = guards.some(g => r.left < g.right && r.right > g.left && r.top < g.bottom && r.bottom > g.top);
            const nearby = v.kind !== 'npc' || P.Math.Distance.Between(this.player.x, this.player.y, o.x, o.y) < 3 * 32;
            o.setVisible(inside && !covered && nearby);
        });
    }
    visibleWorldFeatures() {
        const cam = this.cameras.main, view = cam.worldView;
        const building = objectLayerObjects(this.map, 'Buildings').filter((o) => o.x >= view.x && o.x <= view.right && o.y >= view.y && o.y <= view.bottom).length;
        const landmark = objectLayerObjects(this.map, 'Landmarks').filter((o) => o.x >= view.x && o.x <= view.right && o.y >= view.y && o.y <= view.bottom).length;
        let road = 0;
        const minX = Math.max(0, Math.floor(view.x / 32)), maxX = Math.min(79, Math.ceil(view.right / 32)), minY = Math.max(0, Math.floor(view.y / 32)), maxY = Math.min(59, Math.ceil(view.bottom / 32));
        for (let y = minY; y <= maxY; y++)
            for (let x = minX; x <= maxX; x++)
                if (this.roadGids.has(this.grid[y * 80 + x]))
                    road++;
        return { building, landmark, road };
    }
    updateObjectiveArrow() {
        const el = $('objective-arrow'), label = $('objective-distance');
        if (!el || !this.objectiveTarget || !this.player)
            return;
        const c = this.cameras.main, v = c.worldView, tx = this.objectiveTarget.x, ty = this.objectiveTarget.y;
        const onScreen = tx >= v.x && tx <= v.right && ty >= v.y && ty <= v.bottom;
        if (onScreen) {
            el.setAttribute('hidden', '');
            return;
        }
        const dx = (tx - this.player.x) * c.zoom, dy = (ty - this.player.y) * c.zoom, margin = 44, cx = this.scale.width / 2, cy = this.scale.height / 2;
        const k = Math.min((this.scale.width / 2 - margin) / (Math.abs(dx) || 1), (this.scale.height / 2 - margin) / (Math.abs(dy) || 1));
        const px = Math.max(margin, Math.min(this.scale.width - margin, cx + dx * k)), py = Math.max(margin, Math.min(this.scale.height - margin, cy + dy * k));
        el.removeAttribute('hidden');
        el.style.left = px + 'px';
        el.style.top = py + 'px';
        el.style.transform = 'translate(-50%,-50%)';
        const arrow = el.querySelector('.objective-arrow-icon');
        if (arrow)
            arrow.style.transform = 'rotate(' + Math.atan2(dy, dx) + 'rad)';
        if (label)
            label.textContent = Math.ceil(P.Math.Distance.Between(this.player.x, this.player.y, this.objectiveTarget.x, this.objectiveTarget.y) / CONFIG.walkSpeed) + ' giây';
    }
    refreshView() { this.updateWorldLabels(); this.updateMinimap(); this.updateObjectiveArrow(); }
    openPortal() { $('portal-stone-menu')?.removeAttribute('hidden'); this.autoWalk = null; }
    closePortal() { $('portal-stone-menu')?.setAttribute('hidden', ''); }
    interact(target) {
        if (!target)
            return;
        if (target.portal) {
            this.openPortal();
            return;
        }
        talk(target);
        if (target.npcKey === 'teacher_owl') {
            this.objectiveTarget = this.districts.find(d => d.key === 'market_town') ? { x: Number(this.districts.find(d => d.key === 'market_town').entranceX), y: Number(this.districts.find(d => d.key === 'market_town').entranceY) } : this.objectiveTarget;
            this.setQuest('Đi theo đường đến Phố chợ', 'market_town');
        }
    }
    update() {
        if (!this.player || !this.keys)
            return;
        let x = (this.keys.left.isDown || this.wasd.A.isDown ? -1 : 0) + (this.keys.right.isDown || this.wasd.D.isDown ? 1 : 0) + touch.x;
        let y = (this.keys.up.isDown || this.wasd.W.isDown ? -1 : 0) + (this.keys.down.isDown || this.wasd.S.isDown ? 1 : 0) + touch.y;
        const manual = Math.hypot(x, y) > 0.12;
        if (manual && this.autoWalk) {
            this.autoWalk = null;
            this.mouseMarker?.setVisible(false);
        }
        if (!manual && this.autoWalk) {
            const p = this.autoWalk.points[this.autoWalk.index];
            if (!p) {
                this.autoWalk = null;
                this.player.setVelocity(0, 0);
                this.mouseMarker?.setVisible(false);
            }
            else {
                const dx = p.x - this.player.x, dy = p.y - this.player.y, d = Math.hypot(dx, dy);
                if (d < 13) {
                    this.autoWalk.index++;
                    if (this.autoWalk.index >= this.autoWalk.points.length) {
                        this.autoWalk = null;
                        this.player.setVelocity(0, 0);
                        this.mouseMarker?.setVisible(false);
                        toast('Đã đến nơi!');
                    }
                }
                else {
                    x = dx / d;
                    y = dy / d;
                }
            }
        }
        const n = Math.hypot(x, y);
        if (n > 1) {
            x /= n;
            y /= n;
        }
        this.player.setVelocity(x * CONFIG.walkSpeed, y * CONFIG.walkSpeed).setDepth(this.player.y + this.player.displayHeight / 2 + 20);
        const near = this.npcs.map(v => ({ v, d: P.Math.Distance.Between(this.player.x, this.player.y, v.x, v.y) })).filter(v => v.d < 4.8 * 32).sort((a, b) => a.d - b.d)[0];
        const pd = this.portal ? P.Math.Distance.Between(this.player.x, this.player.y, this.portal.x, this.portal.y) : Infinity;
        this.near = pd < 120 && (!near || pd < near.d) ? { portal: true, name: 'Đá Dịch Chuyển' } : near?.v || null;
        this.npcs.forEach(v => { const d = P.Math.Distance.Between(this.player.x, this.player.y, v.x, v.y); v.label.setVisible(d < 3 * 32 || this.near === v); v.sprite.setDepth(v.sprite.y + v.sprite.displayHeight / 2 + 20); v.label.setDepth(v.sprite.depth + 7); });
        const d = this.districts.find(v => this.player.x >= v.x && this.player.x <= v.x + v.width && this.player.y >= v.y && this.player.y <= v.y + v.height);
        const key = d?.key || 'village';
        if (key !== this.activeDistrict) {
            this.activeDistrict = key;
            window.WordQuestTravel.setCurrent(key);
            const banner = $('district-banner');
            if (banner && this.tutorialDone) {
                banner.textContent = d?.name || 'Quảng trường Làng';
                banner.classList.add('show');
                setTimeout(() => banner.classList.remove('show'), 1800);
            }
        }
        const hint = $('interaction-hint');
        if (hint) {
            hint.textContent = this.near ? 'E / Chạm · ' + (this.near.portal ? 'Đá Dịch Chuyển' : this.near.name) : '';
            hint.hidden = !this.near || !this.tutorialDone;
        }
        if (P.Input.Keyboard.JustDown(this.action.E) || P.Input.Keyboard.JustDown(this.action.SPACE) || touch.action) {
            touch.action = false;
            if (this.near)
                this.interact(this.near);
        }
        this.updateWorldLabels();
        this.updateObjectiveArrow();
        this.updateMinimap();
    }
}
function controls() {
    const pad = $('joystick'), knob = $('joystick-knob'), btn = $('interact-button');
    if (!pad || !knob)
        return;
    let id = null;
    const move = (e) => { const r = pad.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, max = r.width * .29, k = Math.min(1, max / (Math.hypot(dx, dy) || 1)); touch.x = dx * k / max; touch.y = dy * k / max; knob.style.transform = 'translate(calc(-50% + ' + dx * k + 'px),calc(-50% + ' + dy * k + 'px))'; };
    const reset = () => { id = null; touch.x = touch.y = 0; knob.style.transform = 'translate(-50%,-50%)'; };
    pad.addEventListener('pointerdown', e => { id = e.pointerId; pad.setPointerCapture(id); move(e); });
    pad.addEventListener('pointermove', e => { if (id === e.pointerId)
        move(e); });
    pad.addEventListener('pointerup', reset);
    pad.addEventListener('pointercancel', reset);
    btn?.addEventListener('pointerdown', e => { e.preventDefault(); touch.action = true; });
}
function start() {
    ['dialog-close', 'dialog-continue'].forEach(id => $(id)?.addEventListener('click', () => $('dialog')?.setAttribute('hidden', '')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') {
        $('dialog')?.setAttribute('hidden', '');
        $('portal-stone-menu')?.setAttribute('hidden', '');
        $('world-map')?.setAttribute('hidden', '');
        $('npc-collection')?.setAttribute('hidden', '');
    } });
    if (!P) {
        loadingError('Không tải được thư viện game.');
        return;
    }
    controls();
    game = new P.Game({ type: P.AUTO, parent: 'game-root', width: innerWidth, height: innerHeight, backgroundColor: '#79b96b', scale: { mode: P.Scale.RESIZE, autoCenter: P.Scale.CENTER_BOTH }, pixelArt: true, antialias: false, antialiasGL: false, roundPixels: true, physics: { default: 'arcade', arcade: { debug: false } }, scene: [Village] });
    window.WordQuestGame = game;
}
if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', start, { once: true });
else
    start();
window.addEventListener('pagehide', () => game?.destroy(true));
