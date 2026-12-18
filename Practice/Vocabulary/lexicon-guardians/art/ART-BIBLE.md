# Lexicon Guardians — Art Bible / Step A

## Scope and source audit
Existing game uses Canvas 2D (1120 x 660), DOM/CSS HUD and requestAnimationFrame.
Source: ../game.js, ../index.html, ../style.css. No existing files are modified by Step A.
Six towers × three levels; five projectile families; six base enemy types; ten realms.
Review-queue golems can have the boss flag but are not the final boss sprite. Preserve the shield distinction.
Existing ink currency, score, vocabulary prompts, actual tower ranges, timings and all gameplay rules remain unchanged.

## Visual language
Original cartoon fantasy, library motifs used sparingly: books, etched runes, gold trims.
Top-left light, dark fill-relative outlines 2–3 logical px, three-tone gradients, restrained rim highlights.
Towers anchored at the pad; nominal 128 × 148 logical sprite envelope. Enemies use 128 × 116 envelope, rendered at species-specific scale.
Boss uses 1.9× artwork scale (about twice the ordinary enemy height); no hitbox changes.
Elliptical ground shadows independent of animation; only damaged monsters show a health bar, except bosses and shielded review golems.
Level badge plus structural evolution: second tier side props, third tier unique weapon ornamentation.
Palette: ink #243044; stone #71869D / #C9DBE3 / #42556E; wood #AA7146 / #EDB77C / #68432F; gold #F6C45B / #FFF0AA / #99622F; grass #77C66B / #B7E78D / #3E865C; road #D7AC76 / #F8DCA8 / #956746; water #3BA9CE / #A6F7E7 / #225B91; paper #FFF1CD; magic #9A65DF / #50356F.
Tower accents: quill #37CFE6, spell #AA79F4, echo #66A7F2, ice #72E4E9, fire #FA784A, well #F2C653.
Enemy accents: shade #9565CE, worm #81BC4C, bat #7584D5, spider #D76B82, golem #8B9DAB, boss #9E5BD4.

## API
lexicon-art.js exposes window.LexiconArt: configure, tower, enemy, projectile, effect, pad, terrain.
ART_MODE defaults to procedural. configure({ART_MODE:"assets",manifest:{"tower/quill/1":{src:"quill.png",frame:[0,0,256,296]}}}) enables image overrides with procedural fallback.
Enemy key: enemy/{id}/{frameIndex}, frames 0–7. Tower key: tower/{id}/{level}.
Cache at 2×; walking frames cached on demand. Gallery visibility culling and reduced particle count in Low.
No real gameplay integration until approval. Object pooling for live projectile state is intentionally deferred because it belongs to integration; no changes to bullet logic here.
Three terrain samples are concept maps, not actual routes. Ten-realm costumes, path alignment, true aiming and HUD implementation belong to B/C.
Screen shake and boss warning banner are deferred to real integration; effect previews are intentionally bounded.
Current procedural art is not a substitute for hand-painted professional sprites. Browser/mobile performance and screenshot review still required.

## Test
Open gallery.html from the art directory. Switch Idle/Walk, Attack/Hit, Build/Death, Status, Sell/Upgrade, High/Low and Pause. Check all 18 tower designs, six enemy silhouettes and five projectile styles. No game.js is loaded.
