# XSOIL WORLD — 3D Asset Library

Status: RESEARCHED / SOURCES AND LICENCES CATALOGUED / BINARY FILES NOT YET MIRRORED

This is the project's asset register. A model is not considered integrated until its GLB has been downloaded, parsed, tested in Three.js, scaled, and rendered on the target mobile browser.

## Acceptance rules
- Genuine 3D mesh assets only (GLB/glTF/FBX); never PNG/JPG renders as substitutes.
- Prefer embedded PBR textures; preserve original proportions and Y-up metadata.
- Prefer CC0. CC BY 4.0 is acceptable only when creator credit is kept in game credits.
- Rigged characters must include a skeleton and named animation clips. Static human meshes are not accepted as the player.
- Moving vehicles need separate wheel/steering meshes or a documented animation plan.
- Test CORS, response, GLTFLoader parsing, material/texture load, scale, orientation, frame time and Android memory.
- Do not hide fallback assets until a replacement GLB has successfully loaded and rendered.

## A. Modern city architecture — priority 1
Mint lists 99 realistic models out of 113 in its modern architecture collection, as GLB, CC0 1.0, free for commercial use.

| Asset | Verified facts | Source / GLB route | Use |
|---|---|---|---|
| Modern Office Skyscraper | 19,700 triangles; 3.3 MB; 3 embedded textures; static; CC0 | https://mint.gg/free-3d-models/modern-office-skyscraper ; download route https://mint.gg/free-3d-models/download/modern-office-skyscraper.glb | Skyline landmark |
| Apartment Building | 19,016 triangles; 2 MB; 3 textures; six-storey facade with balconies; static; CC0 | https://mint.gg/free-3d-models/modern-apartment-building ; download route https://mint.gg/free-3d-models/download/modern-apartment-building.glb | Residential blocks |
| Modern Office Building | 19,482 triangles; 2.5 MB; CC0 collection facts | https://mint.gg/free-3d-models/modern-office-building | Office district |
| Modern Commercial Building | 19,450 triangles; 2 MB; CC0 collection facts | https://mint.gg/free-3d-models/modern-commercial-building | Retail / mixed use |
| Modern Shopping Mall | 19,466 triangles; 2.3 MB; CC0 collection facts | https://mint.gg/free-3d-models/collection/modern-architecture/realistic | City landmark |
| Modern School Building | 18,934 triangles; 2.5 MB; CC0 collection facts | https://mint.gg/free-3d-models/modern-school-building | Civic district |
| Glass Office Building | 18,558 triangles; 2.4 MB; CC0 collection facts | https://mint.gg/free-3d-models/collection/skyscrapers-office-towers/realistic | Glass office skyline |

Collections: https://mint.gg/free-3d-models/collection/modern-architecture/realistic and https://mint.gg/free-3d-models/collection/skyscrapers-office-towers/realistic
Scale warning: the skyscraper file is delivered at 1.9 m tall as a scene prop, not full scale. Scale uniformly to the target height; never stretch a single axis.

## B. People and character animation — priority 1
| Pack | Verified facts | Source | Use / caveat |
|---|---|---|---|
| Vinish rigged people | 8 people: casual man/woman, business man/woman, builder, soldier, doctor, runner; 13,372–15,884 triangles; 757 KB–1.2 MB each; 17-bone rig; Idle, Walk, Run; CC BY 4.0 | https://vinish.dev/free-3d-models/people | Practical starter set for professions and pedestrians; creator credit required |
| Vinish animation mannequins | Man and woman; 65-bone Mixamo-named skeleton; 36 clips including walk/run; 1.7 MB ZIP; CC BY 4.0 | https://vinish.dev/free-3d-models/character-animations | Animation reference; mannequins are not final dressed characters |
| Innerscene Sam relaxed walk | 20 MB GLB; skinned character, rig, 2-second looping walk; CC0 | https://www.innerscene.com/tools/library/3d-parts/relaxed-walk-sam-3d-person-animated-732f1206 | Realistic walk candidate; heavy for mobile, optimize first |
| Morpheo realistic humans | Man and woman; rigged; 42 clips including walk/run; CC0; download requires free account | https://www.morpheoai.com/library/characters/realistic-humans | Promising realistic-style player/NPC pair; acquire and test files before acceptance |
| Vuena CC0 sample | 8 rigged characters; 22-bone shared skeleton; 10 clips; CC0 | https://github.com/Vuena/free-low-poly-characters-cc0 | Low-poly fallback only; not the final realism target |

Required Vinish credit: Models by vinish.dev (https://vinish.dev/free-3d-models/), CC BY 4.0.

## C. Vehicles — priority 2
| Asset | Verified facts | Source | Use / caveat |
|---|---|---|---|
| Container Truck | 19,496 triangles; 2.4 MB; detailed tractor cab + shipping container; CC0 | https://mint.gg/free-3d-models/container-truck | Freight traffic / port; static wheels unless animated |
| Delivery Van | 19,724 triangles; 1.8 MB; CC0; standard GLB wheels/doors not animated | https://mint.gg/free-3d-models/white-delivery-van | Delivery traffic; page also offers a separate free drivable GLB with independent wheel rotation and front steering |
| Pickup Truck collection | 19 realistic models; approx. 18,468–19,982 triangles; 1.5–2.6 MB examples; CC0 | https://mint.gg/free-3d-models/collection/pickup-trucks/realistic | Farm / utility pickups |
| Work / commercial vehicle collection | 161 realistic models out of 200; GLB; CC0 | https://mint.gg/free-3d-models/collection/trucks-vans-and-commercial-vehicles/realistic | Truck, box truck, van and utility fleet |
| Cars collection | CC0 catalogue; exact model must be chosen and inspected | https://mint.gg/free-3d-models/collection/cars/realistic | City traffic |

## D. Motorcycles — priority 2
| Asset | Verified facts | Source / GLB route | Use |
|---|---|---|---|
| Blue Sport Bike Motorcycle | 19,064 triangles; 2.4 MB; 3 textures; CC0 | https://mint.gg/free-3d-models/blue-sport-bike-motorcycle ; download route https://mint.gg/free-3d-models/download/blue-sport-bike-motorcycle.glb | Sport bike |
| Naked Street Motorcycle | 18,806 triangles; 2 MB; 3 textures; CC0 | https://mint.gg/free-3d-models/naked-street-motorcycle ; download route https://mint.gg/free-3d-models/download/naked-street-motorcycle.glb | City bike |
| Motorcycle collection | 26 realistic models out of 33; GLB; CC0 | https://mint.gg/free-3d-models/collection/motorcycles/realistic | Touring, cruiser, moped, scooter and sport choices |

A rider is a separate rigged human asset. Align hands, hips and feet to grips, seat and footrests; never overlay two complete human meshes.

## E. Farm animals — priority 2
| Asset | Verified facts | Source | Use / caveat |
|---|---|---|---|
| Holstein Cow | 19,482 triangles; 1.4 MB; 3 textures; CC0; static | https://mint.gg/free-3d-models/holstein-cow | Detailed dairy cow; needs a separate rig/animation if movement is required |
| Brahma Chicken | 19,910 triangles; 2 MB; 3 textures; CC0; animated version offered separately | https://mint.gg/free-3d-models/brahma-chicken | Poultry; choose animated GLB for pecking and walking |
| Black Sheep | 19,564 triangles; 2.9 MB; 3 textures; CC0; static | https://mint.gg/free-3d-models/black-sheep | Sheep; animation sourced separately |
| Realistic farm animal collection | 97 realistic models out of 116; GLB; CC0 | https://mint.gg/free-3d-models/collection/farm-animals-and-livestock/realistic | Additional livestock |
| Meadowbrook animated farm animals | Cow, sheep, pig and goat; 23 joints; 9 clips; CC0 | https://www.getcarve.app/assets/collections/meadowbrook-farm-animals | Stylized rather than photoreal; consistent animated pack option |

## F. River, boats and harbour — priority 3
| Asset | Verified facts | Source | Use |
|---|---|---|---|
| Center Console Fishing Boat | 19,878 triangles; 1.8 MB; 3 textures; CC0; static | https://mint.gg/free-3d-models/center-console-fishing-boat | River / marina motorboat |
| Small Fishing Boat | 19,878 triangles; 3 MB; CC0 | https://mint.gg/free-3d-models/small-fishing-boat | Working fishing boat |
| Realistic boat collection | 70 realistic models out of 88; GLB; CC0 | https://mint.gg/free-3d-models/collection/boats-yachts-and-watercraft/realistic | Yacht, fishing boat, ferry and vessels |

## G. Integration checklist
- [ ] Obtain original GLB files and keep source URL and licence alongside each file.
- [ ] Mirror binaries into project storage (prefer Git LFS or object storage; do not base64-embed GLBs in source code).
- [ ] Verify file size and GLB magic bytes (glTF), parse with GLTFLoader and inspect embedded textures.
- [ ] Build a model preview/test page with rotate/zoom, bounding box, dimensions, animation clip list and visible errors.
- [ ] Test on Android Chrome with memory and frame-time checks.
- [ ] Only after passing tests, integrate into the live game.
- [ ] Remove procedural placeholders only after successful render tests.

## Storage status — transparent
The asset catalogue and source/licence references are stored in this repository. Binary GLB files have NOT yet been mirrored into the repository. The current execution environment cannot reach external download hosts, so no binary download or integrity verification is claimed. This prevents repeating the earlier failure of adding guessed or untested model URLs to the live game.