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

## H. Expanded high-quality source research (2027-01-02)

The target visual bar is realistic, textured 3D assets comparable to the reference renders shown to the user. Low-poly, primitive, untextured, billboard, sprite and AI-generated flat image substitutes are explicitly rejected. Note that Mint describes its catalogue as "realistic" and reports triangle counts and embedded PBR textures; this is a useful screening filter, but a visual preview must still be inspected per asset before acceptance.

### Larger CC0 pools verified from source pages

| Category | Current catalogue count | Format / licence | Source |
|---|---:|---|---|
| Realistic architecture and buildings | 484 realistic of 576 | GLB with embedded PBR textures; CC0 1.0 | https://mint.gg/free-3d-models/collection/architecture-and-buildings/realistic |
| Realistic modern architecture | 99 realistic of 113 | GLB; 18,270–19,994 triangles; CC0 1.0 | https://mint.gg/free-3d-models/collection/modern-architecture/realistic |
| Realistic commercial buildings | 24 realistic of 26 | GLB; 18,500–19,994 triangles; CC0 1.0 | https://mint.gg/free-3d-models/collection/commercial-buildings/realistic |
| Realistic vehicles and transport | 507 realistic of 640 | GLB; 12,592–19,998 triangles; CC0 1.0 | https://mint.gg/free-3d-models/collection/vehicles-and-transport/realistic |
| Realistic everyday people | 48 | GLB; examples 19,000–19,988 triangles; CC0 1.0 | https://mint.gg/free-3d-everyday-people-models |
| Realistic uniformed characters | 75 realistic of 109 | GLB; 18,648–19,998 triangles; CC0 1.0 | https://mint.gg/free-3d-models/collection/uniformed-characters/realistic |
| Realistic model catalogue | 7,779 | GLB; CC0 1.0 | https://mint.gg/free-3d-models/style/realistic |
| All GLB catalogue | 9,659 | Binary GLB with packed textures/materials; CC0 1.0 | https://mint.gg/free-3d-models/format/glb |

### Specifically shortlisted visual candidates

- Realistic City Building: 19,750 triangles, 2.5 MB, CC0. Select from architecture collection and inspect its page preview before use.
- Turkish Apartment Building: 18,802 triangles, 2.7 MB, CC0. Candidate for local residential blocks.
- Airport Terminal Building: 18,626 triangles, 2.5 MB, CC0. Candidate for airport district.
- City Block Corner Building: 18,588 triangles, 2.9 MB, CC0. Candidate for downtown street corners.
- Glass Office Building: 18,558 triangles, 2.4 MB, CC0. Candidate for modern skyline.
- Hotel Building: 19,330 triangles, 3.5 MB, CC0. Candidate for waterfront / central district.
- Car Dealership Showroom: 19,474 triangles, 1.3 MB, CC0. Candidate for vehicle retail.
- Supermarket with Parking Lot: 19,992 triangles, 1.6 MB, CC0. Candidate for suburban commercial area.
- Realistic Woman: 19,090 triangles, 1.3 MB, CC0. Static model only unless page proves rig/animations; not accepted as playable character without skeleton and clips.
- Realistic Man: 19,622 triangles, 1.2 MB, CC0. Static model only unless page proves rig/animations; not accepted as playable character without skeleton and clips.
- Police Officer Character: 18,860 triangles, 1.3 MB, CC0. Verify rig/animations separately; use as static NPC only if unrigged.
- Delivery Rider on Scooter: 18,964 triangles, 1.5 MB, CC0. Verify whether rider and scooter are one mesh and whether rigging is present before use.

### Other libraries screened

- Carve: https://www.getcarve.app/ — more than 12,000 free CC0 assets, including authored packs and GLBs. It contains both stylized and realistic assets; accept only individual assets whose preview meets the target visual bar. Some examples are explicitly low-poly and are rejected for this project.
- Innerscene: https://www.innerscene.com/ — candidate source for skinned human GLB animation. The 20 MB relaxed-walk sample is too heavy for immediate mobile integration; optimize and test before considering it.
- Morpheo: https://www.morpheoai.com/library/characters/realistic-humans — realistic rigged human pair and 42 clips are listed as CC0; download requires a free account, so file-level validation remains pending.
- Vinish: https://vinish.dev/free-3d-models/people — rigged and animated, but CC BY 4.0, not CC0. Accept only if attribution is included in the game credits.

### Quality acceptance gate — stricter than catalogue metadata

1. Human visual review of the actual 3D preview: no cartoon proportions, primitive limbs, flat face textures, missing details or mismatched asset style.
2. For PBR assets: inspect albedo/base-colour, normal, roughness and metallic maps; verify embedded textures and material assignments.
3. For player characters: skinned mesh + skeleton + locomotion clips (idle, walk, run); validate foot contact and root-motion/in-place handling. Static citizens can be used only as background props, not as the playable avatar.
4. For cars/trucks/motorcycles: detailed body/interior/glass/tires; wheel pivots must be identified and tested for rolling/steering if the vehicle moves. A separate rider must be rigged and correctly seated.
5. For farm animals: distinguish static display mesh from rigged/animated animal; egg, milk and animal-production gameplay requires visible chicken/hen, eggs, dairy cow and milk props as separate 3D assets.
6. Check licence on the individual model page, not only the collection page. Store source URL, author, licence and required attribution with every binary.
7. Verify binary file signature, parse with GLTFLoader, render in isolated preview scene, then test on Android Chrome. Failed models never replace working assets.
8. Performance budget: test draw calls, triangle count, texture memory and frame time. Use LOD/instancing and shared materials for city repetition, not by degrading the hero assets.

### Research limitation / storage status

This update expands and tightens the asset research register. It does not claim that the GLB binaries have been downloaded or mirrored. The prior execution environment could not reach external download hosts, and direct Mint download routes must be inspected on each model page rather than guessed from a slug. The live game has not been changed by this research update. Continue collecting individual asset pages and verified download URLs; do not integrate any unverified URL.


## I. Deeper model-level research — inspected 2027-01-02

This section records additional candidates discovered from individual model pages, with explicit acceptance/rejection notes. Catalogue claims are not treated as proof that an asset has been downloaded or integrated.

### I.1 Player and human NPC candidates

| Candidate | Verified page facts | Licence | Quality decision |
|---|---|---|---|
| Grab3D Man in T-Shirt and Jeans | CC0; high-detail 371,758 triangles / 4K textures; light 185,879 triangles; separate rigged GLB with walk/run; page viewer exposes skeleton and animation controls | CC0 1.0 | Top player candidate. Use rigged/light version first for mobile; full 4K version only after Android memory test. https://grab3d.com/models/characters/man-in-t-shirt/?anim=walk |
| Grab3D Woman Base Mesh | CC0; 305,702 triangles / 4K; light 152,851; separate rigged version with walk/run; PBR channels include base colour, roughness, metallic, normal and AO | CC0 1.0 | Top female NPC candidate. Test rigged GLB and downscaled textures. https://grab3d.com/models/characters/woman-base-character/?anim=walk |
| Grab3D Hiker | CC0; 790,986 triangles / 4K; rigged version with walk/run; 1.80 m | CC0 1.0 | High-detail alternative but too heavy for direct mobile use; only consider retopology/LOD or light version after test. https://grab3d.com/models/characters/hiker/ |
| Tevy Casual Walker | 27,997 triangles, 1.7 MB, 56-bone rig, idle/walk/wave/look-around, 3 LODs | CC0 1.0 | Best low-cost animated pedestrian test candidate. More game-ready and lighter than 4K hero meshes. https://tevy.dev/models/casual-walker |
| Vinish people pack | 8 characters; 17-bone skeleton; idle/walk/run; painted faces and cloth textures; 757 KB–1.2 MB each | CC BY 4.0 | Useful profession coverage, but attribution required and visual quality must be reviewed individually. https://vinish.dev/free-3d-models/people |
| Vinish 36 animation mannequins | 65-bone Mixamo-named skeleton; 36 clips | CC BY 4.0 | Animation retargeting/reference only; mannequin appearance is not final character quality. https://vinish.dev/free-3d-models/character-animations |
| Innerscene Sam Run | 20 MB GLB; skinned rig; 1.333 s seamless run loop; 30 fps | CC0 | Strong animation reference, but large download. https://www.innerscene.com/tools/library/3d-parts/run-sam-3d-person-animated-fa008c06 |

Character conclusion: strongest route is a detailed Grab3D rigged player with optimized LOD, plus Tevy/Vinish for lighter pedestrians and profession variants. Must test that walk animation plays through Three.js AnimationMixer and that root translation does not double-move the character. No character is approved until the downloaded GLB is parsed and viewed in the actual game camera.

### I.2 High-detail modern buildings and city kits

| Candidate/source | Verified facts | Licence | Quality decision |
|---|---|---|---|
| Mint realistic architecture collection | 484 realistic of 576 models; GLB; 2,705–19,992 triangles; CC0 | CC0 1.0 | Main source for unique hero buildings and city landmarks. https://mint.gg/free-3d-models/collection/architecture-and-buildings/realistic |
| Mint urban buildings | 121 realistic of 143; 18,390–19,994 triangles; GLB | CC0 1.0 | Residential / downtown mix. https://mint.gg/free-3d-models/collection/urban-buildings/realistic |
| Mint public and civic buildings | 126 realistic of 145; 18,270–19,984 triangles; GLB | CC0 1.0 | Police station, airport, school and public services. https://mint.gg/free-3d-models/collection/public-and-civic-buildings/realistic |
| Mint city blocks | 15 realistic of 18; 18,388–19,958 triangles; GLB | CC0 1.0 | Corner and street-block landmarks. https://mint.gg/free-3d-models/collection/city-blocks/realistic |
| Grab3D building assets | Source pages advertise high-detail models and CC0; exact model must be inspected individually | CC0 per model page | Potential hero buildings; do not use an uninspected generic download route. https://grab3d.com/models/ |
| Carve Broadmere Modern Downtown | 90 GLBs, modular real-scale city kit, but low-poly (street tile 796 triangles; corner 2,492) | CC0 1.0 | Rejected for hero visuals due to low-poly style. May only be considered as distant background geometry if user later approves that compromise. https://www.getcarve.app/assets/collections/broadmere |
| Carve Towerhythe Modular Skyscrapers | 84 GLBs; modular 4 m floor grid; five tower families; tested to 40 storeys; low-poly pieces (glass floor 936 triangles) | CC0 1.0 | Rejected for close-up hero skyline; potential distant skyline only, not a replacement for realistic detailed buildings. https://www.getcarve.app/assets/collections/towerhythe |

Architecture conclusion: use Mint realistic building GLBs as close-up city assets. For a very large city, repeat optimized instances with varied materials/rotations, but maintain several unique landmarks. Do not use low-poly modular kits for the visible main street.

### I.3 Trucks, vans and motorcycles

| Candidate/source | Verified facts | Licence | Quality decision |
|---|---|---|---|
| Mint commercial vehicles | 161 realistic of 200; 13,220–19,994 triangles; per-model GLB with embedded PBR; includes Delivery Van, White Box Truck, Semi Truck Tractor | CC0 1.0 | Primary source for truck/van traffic. https://mint.gg/free-3d-models/collection/trucks-vans-and-commercial-vehicles/realistic |
| Mint motorcycles | 26 realistic of 33; 18,280–19,994 triangles; PBR GLB; Adventure Touring, Naked Street, Blue Sport Bike, Cruiser, Moped | CC0 1.0 | Primary motorcycle source. https://mint.gg/free-3d-models/collection/motorcycles/realistic |
| Innerscene Road Motorcycle | 627 KB GLB; real-world scale 0.8 × 2.1 × 1.4 m; frame, twin-cylinder exterior, fork, swingarm, shocks, controls and lamps; static visualization model | CC0 | Useful geometry/scale candidate, but static; wheels/rider must be animated separately. https://www.innerscene.com/tools/library/3d-parts/road-motorcycle-f2519759 |
| Mint realistic vehicle catalogue | 507 realistic of 640; 12,592–19,998 triangles; GLB; CC0 | CC0 1.0 | Broad selection for cars, trucks and utility fleet. https://mint.gg/free-3d-models/collection/vehicles-and-transport/realistic |

Vehicle conclusion: static vehicle GLBs can be used for parked showroom display. Moving traffic requires wheel pivots identified from the model hierarchy and actual wheel rotation/steering animation. For a player-controlled motorcycle, a separate rigged rider must be seated with hands on grips and feet on pegs; a rider standing beside a bike is not acceptable.

### I.4 Farm animals — realism versus animation

| Candidate | Verified facts | Licence | Quality decision |
|---|---|---|---|
| Mint realistic farm animals | 97 realistic of 116; GLB; CC0 | CC0 1.0 | Best visual source for detailed static livestock. https://mint.gg/free-3d-models/collection/farm-animals-and-livestock/realistic |
| Mint Holstein Cow | 19,482 triangles; 1.4 MB; 3 textures; static model | CC0 1.0 | Visual quality candidate for dairy cow; must add/obtain genuine rigged locomotion if it moves. https://mint.gg/free-3d-models/holstein-cow |
| Mint Brahma Chicken | 19,910 triangles; 2 MB; separate animated version offered | CC0 1.0 | Strong chicken/hen candidate; choose and test animated version. https://mint.gg/free-3d-models/brahma-chicken |
| Mint Black Sheep | 19,564 triangles; 2.9 MB; 3 textures; static | CC0 1.0 | Detailed sheep candidate; animation pending. https://mint.gg/free-3d-models/black-sheep |
| Left It Running Animated Farm Animals | Free starter includes cow, pig, chicken with idle/walk/eat/call; 14 animals in full pack; 114 animations; GLB/FBX; 1,728–4,492 triangles | CC0 | Rejected for user's close-up realism target: explicitly low-poly, despite excellent animation. May be a gameplay prototype only if user changes requirement. https://leftitrunning.itch.io/animated-farm-animals |
| Carve Meadowbrook animals | 23-joint rigs, 9 clips, 3,432–4,160 triangles | CC0 | Rejected for final art because low-poly/stylized. Animation system can be studied, not used as final visuals. https://www.getcarve.app/assets/collections/meadowbrook-farm-animals |
| Chucky PSX chicken | 5 baked clips; 256 px PSX texture | Free use | Rejected: PS1-style visual quality is far below target. https://chuckyassets.itch.io/psx-farm-animals-free-sample |

Animal conclusion: the user prioritizes realism over quantity. Use high-detail Mint animal meshes and search for compatible high-quality rigs/animation separately. Do not substitute stylized low-poly animals simply because they have more clips.

### I.5 Boats, watercraft and river traffic

| Candidate/source | Verified facts | Licence | Quality decision |
|---|---|---|---|
| Mint realistic boats and watercraft collection | 70 realistic of 88; GLB; CC0 | CC0 1.0 | Primary source for river boats, yachts and ferries. https://mint.gg/free-3d-models/collection/boats-yachts-and-watercraft/realistic |
| Mint Center Console Fishing Boat | 19,878 triangles; 1.8 MB; 3 textures; static | CC0 1.0 | Detailed motorboat candidate; animate gentle bob/turn in game. https://mint.gg/free-3d-models/center-console-fishing-boat |
| Mint Small Fishing Boat | 19,878 triangles; 3 MB | CC0 1.0 | River working boat candidate. https://mint.gg/free-3d-models/small-fishing-boat |

### I.6 Technical validation plan for every asset

1. Open the individual asset page and inspect its 3D viewer, not only the cover render.
2. Check the actual download button/URL on that page. Never guess a slug-based GLB URL.
3. Download the GLB; verify HTTP status, byte length, GLB magic bytes (glTF) and embedded buffer/image payloads.
4. Parse in a minimal isolated Three.js viewer using the same Three.js/GLTFLoader version as the game.
5. Log scene node hierarchy, mesh count, triangle count, materials, textures, skeleton bones and animation clip names.
6. Render against neutral studio lighting; rotate 360 degrees and inspect underside/back/side surfaces.
7. Fit to real-world units without non-uniform stretching. Confirm forward axis and ground origin.
8. Test mobile LOD and texture budgets. Keep hero models detailed; use lower LOD only for far distance.
9. For animations, test idle-to-walk transitions, foot planting, looping seams, root motion, and camera orientation.
10. Store the GLB, source URL, licence text, preview image reference and validation report together.
11. Only then approve the asset for live game use.

### I.7 Next acquisition priority

1. Playable human: Grab3D rigged man (walk/run) or Tevy Casual Walker for the first tested locomotion pipeline.
2. Female NPC: Grab3D rigged woman (walk/run).
3. Architecture: Realistic City Building, Apartment Building, Glass Office Building, Hotel Building, City Block Corner Building, Shopping Mall, Airport Terminal, Turkish Apartment Building.
4. Vehicles: White Box Truck, Delivery Van, Semi Truck Tractor, Adventure Touring Motorcycle, Naked Street Motorcycle, modern car.
5. Farm: detailed Holstein cow and Brahma chicken, then find matching high-quality animated versions.
6. Water: Center Console Fishing Boat and Small Fishing Boat.

No live game files are changed by this research catalogue update. No GLB binary is claimed as stored until actual download and integrity verification succeed.


## K. Further category-specific research — 2027-01-02

New individual collection pages were inspected after the earlier catalogue update. These provide better targeted shortlists than broad generic asset searches.

### K.1 Trucks and delivery fleet — stronger shortlist

| Model / collection | Published facts | Licence / download | Decision |
|---|---|---|---|
| Semi Truck Tractor | 18,614 triangles; 2.2 MB GLB; detailed tractor unit | CC0 1.0, no account; individual page: https://mint.gg/free-3d-models/semi-truck-tractor | Strong candidate for heavy freight |
| Semi Truck with trailer | 19,690 triangles; 2.2 MB GLB | CC0 1.0; https://mint.gg/free-3d-models/semi-truck | Strong candidate for city-to-port freight |
| Electric Semi Truck | 19,440 triangles; 1.6 MB GLB; a separate drivable GLB is offered with independent wheels and steering | CC0 1.0; https://mint.gg/free-3d-models/electric-semi-truck | Strong candidate for modern electric logistics |
| Day Cab Semi Truck | 19,010 triangles; 2.2 MB GLB; separate free drivable GLB, wheel pivots and front steering | CC0 1.0; https://mint.gg/free-3d-models/day-cab-semi-truck | **Best first truck-driving test candidate** |
| White Box Truck | 19,880 triangles; 1.8 MB GLB | CC0 1.0; listed at https://mint.gg/free-3d-models/collection/delivery-vans/realistic | Best city delivery vehicle |
| Beverage Delivery Truck | 19,824 triangles; 2.2 MB GLB | CC0 1.0; same delivery-vans collection | Commercial delivery traffic |
| Refrigerated Delivery Van | 18,774 triangles; 1.8 MB GLB | CC0 1.0; same delivery-vans collection | Food supply chain |
| Heavy Wrecker Tow Truck | 18,846 triangles; 2.4 MB GLB | CC0 1.0; https://mint.gg/free-3d-models/collection/heavy-machinery-and-trucks/realistic | Roadside services |

Sources: https://mint.gg/free-3d-models/collection/semi-trucks/realistic ; https://mint.gg/free-3d-models/collection/delivery-vans/realistic ; https://mint.gg/free-3d-models/collection/heavy-machinery-and-trucks/realistic

Mint describes these as realistic GLBs with embedded PBR materials, with measured mesh/texture facts per model. Collection includes low-poly/stylized variants too; select only the entries explicitly under the "realistic" heading.

### K.2 Motorcycle and rider

| Model / collection | Published facts | Licence / download | Decision |
|---|---|---|---|
| Adventure Touring Motorcycle | 18,762 triangles; 2.2 MB GLB | CC0 1.0; https://mint.gg/free-3d-models/collection/motorcycles/realistic | Preferred touring bike |
| Naked Street Motorcycle | 18,806 triangles; 2 MB GLB | CC0 1.0; same collection | Preferred city bike |
| Blue Sport Bike Motorcycle | 19,064 triangles; 2.4 MB GLB | CC0 1.0; https://mint.gg/free-3d-models/blue-sport-bike-motorcycle | Sport bike |
| Motorcycle and scooter catalogue | 26 realistic of 33; 18,280–19,994 triangles | CC0 1.0; https://mint.gg/free-3d-models/collection/motorcycles/realistic | Broad choice |

Motorcycle GLBs need a separate rider asset. Before approval, inspect the motorcycle hierarchy for front fork, rear swingarm, front/rear wheel nodes, handlebar and seat. Test wheel rotation and steering; static model pages do not imply animation. For a rider, align the human rig's hands to handlebar grips and feet to pegs, then test the seated pose through steering turns.

### K.3 Boats and river traffic

| Model / collection | Published facts | Licence / download | Decision |
|---|---|---|---|
| Center Console Fishing Boat | 19,878 triangles; 1.8 MB GLB; 3 textures | CC0 1.0; https://mint.gg/free-3d-models/center-console-fishing-boat | Primary small motorboat |
| Yacht | 19,376 triangles; 2.3 MB GLB | CC0 1.0; https://mint.gg/free-3d-models/collection/boats-yachts-vessels/realistic | Marina / leisure traffic |
| Cargo Container Ship | 19,526 triangles; 2.2 MB GLB | CC0 1.0; https://mint.gg/free-3d-models/style/realistic/boats | Large river/port traffic only if navigable channel width permits |
| Aluminum Jon Boat | 19,912 triangles; 1.9 MB GLB | CC0 1.0; https://mint.gg/free-3d-models/collection/boats-yachts-and-watercraft/realistic | Small working boat |
| Boat and vessel catalogue | 106 realistic boat/ship models in one catalogue; 10,728–19,998 triangles | CC0 1.0; https://mint.gg/free-3d-models/style/realistic/boats | Broad choice; filter by river-appropriate vessel size |

River simulation requirements: boat model orientation and length must be measured; water surface must use a transparent/reflection-capable material and animated normals or shader waves; hull must float at a consistent waterline; boat movement should follow a spline and gently bob/turn. A flat blue rectangle is not acceptable as the final river.

### K.4 Rigged and animated humans — best tested candidates

| Model | Published facts | Licence | Decision |
|---|---|---|---|
| Tevy Casual Walker | 27,997 triangles; 1.7 MB; 56-bone rig; idle, walk, wave, look-around; 3 LODs | CC0 1.0; direct pinned GLB: https://tevy.dev/models/casual-walker/v1/lod0.glb | **First NPC animation pipeline candidate** |
| Tevy Hiker | 27,999 triangles; 1.5 MB; 56-bone rig; idle, walk, wave, look-around; 3 LODs | CC0 1.0; direct pinned GLB: https://tevy.dev/models/hiker/v1/lod0.glb | Female pedestrian candidate |
| Innerscene Sam relaxed walk | 20 MB; skinned human, rig and seamless 2 s walk loop | CC0; https://www.innerscene.com/tools/library/3d-parts/relaxed-walk-sam-3d-person-animated-732f1206 | Realistic walk reference, heavy file |
| Innerscene Sam run | 20 MB; skinned human, 1.333 s run loop at 30 fps | CC0; https://www.innerscene.com/tools/library/3d-parts/run-sam-3d-person-animated-fa008c06 | Run-cycle reference |
| Innerscene Jordan locomotion | 23.3 MB; 7 named clips including idle, walk, jog, run, carry walk and sit/stand | CC0; https://www.innerscene.com/tools/library/3d-parts/locomotion-collection-jordan-3d-person-animated-911f1584 | Full locomotion reference; optimize before mobile use |

Sources: https://tevy.dev/models/casual-walker ; https://tevy.dev/models/hiker ; https://www.innerscene.com/tools/library/3d-parts/locomotion-collection-jordan-3d-person-animated-911f1584

### K.5 High-detail farm animal animation

| Model | Published facts | Licence | Decision |
|---|---|---|---|
| Tevy Dairy Cow v2 | 24,480 triangles; 2 MB; 3 LODs; idle, graze, trot, walk; detailed dairy anatomy, udder, ragged coat patches, mud and ear tags | CC0 1.0; pinned GLB: https://tevy.dev/models/dairy-cow/v2/lod0.glb | **Best realistic animated cow candidate found so far** |
| Fab Animated Cow | 205,530 triangles; 54-bone skeleton; 16 clips including graze, chew, walk, trot, run, lie down, moo; 2K texture option | Licence must be checked on listing/download before use; https://www.fab.com/listings/b5767d3d-20e7-442b-a422-586b1822f0fd | Very strong visual/animation candidate; do not assume free/CC0 until exact licence is confirmed |
| Mint Brahma Chicken | 19,910 triangles; 2 MB; animated version is offered separately | CC0 1.0; https://mint.gg/free-3d-models/brahma-chicken | High-detail hen/chicken candidate; choose animated file and validate clip names |
| Left It Running cow/pig/chicken starter | GLB/FBX; idle, walk, eat, call; 1,728–4,492 triangles | CC0; https://leftitrunning.itch.io/animated-farm-animals | Rejected for final close-up art due to low-poly; only an animation prototype |
| Carve Meadowbrook animals | 23-joint weighted rigs; 9 clips; 2.6 MB pack | CC0; https://www.getcarve.app/assets/collections/meadowbrook-farm-animals | Rejected for final art due to low-poly style |

Important: the dairy cow direct GLB is pinned v2 and the page explicitly gives its size, LODs and four animation names. This is more actionable than a generic model search result. The binary still needs to be downloaded and validated in a browser viewer before use.

### K.6 68/76 CC0 starter pack — limited usefulness

Vuena's free Mega Starter has 68 core assets plus 8 market props (76 total), GLB/FBX and CC0. It includes 8 rigged characters with 10 clips each, 24 simulator props and 5 vehicles. However, the included vehicles are explicitly toy/low-poly, and the human/animal styles are mixed. Use only for testing GLB import/animation or background props; do not use as final XSOIL hero art unless the individual preview meets the target realism. Sources: https://vuena.itch.io/vuena-free-mega-starter ; https://github.com/Vuena/free-game-assets-mega-starter-cc0

### K.7 Acquisition and validation status

The research now identifies exact individual source pages and some pinned GLB URLs, but binary assets are still not mirrored in the project repository. A URL is not a stored asset. Next acquisition step must fetch each selected file, verify HTTP response and GLB header, inspect file size and embedded PBR maps, parse with GLTFLoader, enumerate clips/skeletons, then upload the original binary plus licence/source manifest to project storage. If external download is unavailable from the execution environment, do not claim storage or ask the user to trust an untested external URL.

No live game code was changed by this research update.


## L. Additional independent research — realism-first sources (2027-01-02)

This pass adds independent libraries beyond the previously researched Mint/Grab3D/Tevy sources. The selection rule remains strict: a 3D model must look convincing in a close-up game camera. Low-poly packs are documented only as rejected options or technical test resources.

### L.1 Photoreal scanned environment and props

| Source | What the source actually offers | Quality assessment / use |
|---|---|---|
| SceneCrate | Nine self-made buildings/terrain/props plus nine photorealistic 3D-scanned CC0 plants, animals and hero props, with 1K PBR textures. Each item has standard and lightweight GLB tiers and measured triangle/file sizes. | Strong candidate for close-up natural props, vegetation and selected scanned objects. Their Mossgate Passage is 105,945 triangles and 44.17 MiB standard, so use lightweight LOD for mobile. Buildings include Cedarwatch Cabin and Mossgate Passage; current library does not yet provide a full modern skyscraper city. https://scenecrate.com/ |
| InstrictLogic Asset Library | 113 GLB models with a viewer, PBR material preview, animation listing, licence and source metadata. Includes CC0 assets and examples with animations. | Useful as a transparent inspection/testing source; not every item is realistic and some are CC BY 4.0. Review item-level licence. https://www.instrictlogic.com/AssetLibrary/models/ |
| Poly Haven | CC0 environment HDRIs, textures and models. | Excellent lighting, asphalt, concrete, glass, vegetation and surface material source. Not a complete animated people/vehicle library. https://polyhaven.com/ |
| ambientCG | CC0 PBR materials and HDRIs. | Use for realistic facade, road, pavement, roof, soil, grass and water-edge materials; it is a material source, not a replacement for 3D meshes. https://ambientcg.com/ |

### L.2 Realistic rigged people — stronger options

| Source/model | Published details | Licence | Decision |
|---|---|---|---|
| Morpheo Realistic Humans | Man and woman; both rigged; 42 shared clips including walk, jog, sit, swim, dance and actions; GLB with embedded textures; interactive 3D viewer | CC0 1.0; free account needed for download | **Top coherent human style candidate** for player and NPCs. Test actual downloaded GLBs and outfit/hair variation. https://www.morpheoai.com/library/characters/realistic-humans |
| Grab3D Man in T-Shirt and Jeans | Rigged version with walk/run; 371,758 triangles and 4K textures in high-detail variant; 185,879 triangles in light variant; 1.78 m; page viewer exposes skeleton, walk/run and PBR channels | CC0 1.0 | **Top close-up player candidate**, but use light version and measure Android performance. https://grab3d.com/models/characters/man-in-t-shirt/?anim=walk |
| Grab3D Man Base Mesh | Rigged walk/run option; 262,348 triangles / 4K or 131,173 triangles / 1K light version; 1.80 m | CC0 1.0 | Strong alternate player; neutral base clothing may need outfit variants. https://grab3d.com/models/characters/man-base-character/ |
| Grab3D Woman Base Mesh | Rigged version with walk/run; high-detail 305,702 triangles / 4K; light 152,851 triangles; base colour, roughness, metallic, normal, AO maps | CC0 1.0 | Strong female NPC; test rig and retargeting. https://grab3d.com/models/characters/woman-base-character/?anim=walk |
| Innerscene Sam relaxed walk | 20 MB skinned GLB; 2 s looping in-place walk, 30 fps; 1.3 m/s equivalent | CC0 1.0 | Animation reference and realistic walk candidate; too large for first mobile build without texture/mesh optimization. https://www.innerscene.com/tools/library/3d-parts/relaxed-walk-sam-3d-person-animated-732f1206 |
| Vinish 36 animation mannequins | Man/woman, 65-bone Mixamo-named skeleton, 36 clips, GLB | CC BY 4.0 | Useful retargeting test; mannequins do not meet final human appearance requirement. https://vinish.dev/free-3d-models/character-animations |

### L.3 Sources explicitly rejected for final visual quality

| Source | Why rejected | Limited possible use |
|---|---|---|
| Quaternius Downtown City MegaKit | Stylized modular/low-poly visual style; not photorealistic. | Blockout only, not final visible city. https://quaternius.com/ |
| kkyqr Low Poly City Kit | 207 CC0 GLBs, but original models are explicitly low-poly and flat-colour. | Reject for XSOIL's main city. https://kkyqr.itch.io/low-poly-city-kit |
| Vuena low-poly character packs | Rigged and animated but blocky/stylized. | Rig import/animation tests only. https://github.com/Vuena/free-low-poly-characters-cc0 |
| Sketchfab CC0 low-poly character sample | 1.2k triangles, solid colours, no textures. | Reject as final character. https://sketchfab.com/3d-models/cc0-low-poly-characters-rigged-animated-b020b3f36ca640f788abc539cfef831f |
| Gobkit Vol.1 / Vol.3 | Useful CC0 GLB humanoid packs with 7 clips, but low-poly fantasy characters. | Reject for realistic citizens/professions. https://gobkit.itch.io/gobkit-free-character-pack-vol-1 and https://gobkit.itch.io/gobkit-free-character-pack-vol-3 |
| 55 Low Poly Characters | 55 rigged GLBs with 10 animations, but retro 32-bit look and 256×512 pixel textures. | Reject for hero/player and close-up NPCs. https://kkyqr.itch.io/low-poly-characters-rigged-animated |

### L.4 More useful asset sources by production need

- Realistic architecture: Mint realistic architecture/urban/commercial/civic collections; inspect every individual page and preview. https://mint.gg/free-3d-models/collection/architecture-and-buildings/realistic
- High-detail people: Morpheo, Grab3D, Innerscene; require rigged GLB and walk/run clips. https://www.morpheoai.com/library/characters/realistic-humans
- High-detail vehicles: Mint realistic trucks, delivery vans, cars and motorcycles; prioritize drivable variants with wheel pivots. https://mint.gg/free-3d-models/collection/vehicles-and-transport/realistic
- Photoreal natural objects: SceneCrate scanned assets. https://scenecrate.com/
- Realistic PBR surface materials: Poly Haven and ambientCG. https://polyhaven.com/ and https://ambientcg.com/
- Transparent metadata/preview and animation inspection: InstrictLogic. https://www.instrictlogic.com/AssetLibrary/models/

### L.5 Quality policy reaffirmed

- The main playable human must be a detailed skinned 3D character, not a procedural capsule, mannequin or sprite.
- NPCs must use distinct detailed models, not recoloured duplicates of one primitive body.
- The main city must use real building meshes with PBR facade materials, windows, balconies, roofs, entrances and varied silhouettes. A repeated box with painted windows does not qualify.
- Vehicles must be real detailed 3D meshes. Moving vehicles need validated wheel nodes and steering/rotation.
- Animals must have real detailed anatomy and textures; for active animals, use a rigged model with actual idle/walk/eat/graze clips.
- Water must be an actual animated 3D water surface with shoreline, banks, bridges and real 3D vessels; a flat blue rectangle is not an acceptable final river.
- Use CC0 whenever possible. CC BY 4.0 requires a permanent creator attribution record in game credits.
- Never use a model just because a search result labels it "realistic"; inspect the interactive viewer and all sides.
- Store source, licence, binary, model dimensions, triangle count, textures, skeleton/clip inventory and mobile validation results as one asset record.

### L.6 Current storage and work boundary

This update is a research catalogue update only. It does not modify index.html or world-v2.js. The external binary files have not yet been mirrored into the GitHub repository. The next actual storage milestone is a batch of selected GLBs downloaded from their real download controls, validated by GLB header and GLTFLoader parse, then committed to a dedicated asset store. Do not represent source URLs as stored files.


## M. Expanded research pass — 2 January 2027

This pass adds separately checked model candidates and clearly separates high-realism assets from stylised/low-poly options. These are source records, not downloaded binaries. The licence statements below are the publishers' published claims and must be checked again against each exact download before release.

### M.1 Realistic animated farm animals — priority candidates

| Asset | Published technical facts | Licence / availability | Fit and caveat |
|---|---|---|---|
| Tevy Dairy Cow v2 | 24,480 tris; 2.0 MB LOD0 GLB; 3 LODs; idle, graze, trot, walk; 0.75 × 1.5 × 2.52 m | CC0 1.0; pinned GLB: https://tevy.dev/models/dairy-cow/v2/lod0.glb | Strong first animated dairy-cow candidate; test udder/teat details, animation deformation and mobile load. Source: https://tevy.dev/models/dairy-cow |
| Tevy Sheep | 20,000 tris; 1.8 MB LOD0; 3 LODs; idle, graze, trot, walk; 0.5 × 0.85 × 1.21 m | CC0 1.0; https://tevy.dev/models/sheep | Good grazing flock candidate; verify texture detail and scale in viewer. |
| Tevy Pig | 16,000 tris; 1.7 MB LOD0; 3 LODs; idle, root, walk; 0.54 × 0.77 × 1.79 m | CC0 1.0; pinned GLB: https://tevy.dev/models/pig/v1/lod0.glb | Candidate for pig farm; no eat/sleep clip listed, so do not assume one. Source: https://tevy.dev/models/pig |
| Vinish premium farm animals and pets | 10 models; 36,840–55,622 tris; 6.0–10.4 MB each; skeletons and clips for walk, run, eat, sleep, play/call; includes horse, cow, sheep, goat, pig, dog, cat, rabbit, rooster, duck | CC BY 4.0; no login; credit required: https://vinish.dev/free-3d-models/premium-farm-animals-and-pets | More animation-rich alternative; compare appearance against Tevy/Mint and record creator credit in game. |
| Grab3D Holstein Cow | 385,450 tris; 4K textures; high-detail and lighter tier; static pose, no rig | CC0 1.0; download without login: https://grab3d.com/models/animals/cow/ | Very detailed static close-up/showcase cow, but not suitable for moving herd until separately rigged. |
| Mint realistic livestock catalogue | 97 realistic models among 116; approx. 18,358–19,992 tris; GLB; examples include goats, chickens, cattle and horses | Publisher states CC0 1.0: https://mint.gg/free-3d-models/collection/farm-animals-and-livestock/realistic | Large variety for static props/variety; individual entries must be checked for rig/animation (do not infer animation from collection). |

### M.2 Realistic people and profession NPC candidates

| Asset | Published technical facts | Licence / availability | Fit and caveat |
|---|---|---|---|
| Grab3D Man in T-Shirt and Jeans | 371,758 tris high detail; 4K PBR; 185,879-tri light tier; separate rigged version with walk/run; 1.78 m | CC0 1.0; https://grab3d.com/models/characters/man-in-t-shirt/?anim=walk | Strong realistic base NPC; rigged version and mobile tier should be downloaded and tested separately. |
| Grab3D Man Base Mesh | 262,348 tris high detail / 131,173 light; 4K / 1K; separate walk/run rigged version; 1.80 m | CC0 1.0; https://grab3d.com/models/characters/man-base-character/ | Good reusable base if clothing/identity variety can be added without duplicating identical-looking NPCs. |
| Grab3D Construction Worker | 686,640 tris high detail / 343,320 light; 4K PBR; separate walk/run rigged version; 1.82 m | CC0 1.0; https://grab3d.com/models/characters/construction-worker/ | Profession-specific builder NPC; large download, use LOD/mobile variant and profile performance. |
| Grab3D Mechanic | 600,488 tris high detail / 300,244 light; 4K PBR; separate walk/run rigged version; 1.80 m | CC0 1.0; https://grab3d.com/models/characters/mechanic/ | Mechanic/workshop role candidate; rigged version must be confirmed. |
| Grab3D Fisherman | 741,146 tris high detail / 370,573 light; 4K PBR; separate walk/run rigged version; 1.76 m | CC0 1.0; https://grab3d.com/models/characters/fisherman/ | Useful waterfront/fishing profession; heavy geometry, require LOD. |
| Tevy Casual Walker | 27,997 tris LOD0; 1.7 MB; 3 LODs; 56-bone rig; idle, walk, wave, look-around | CC0 1.0; pinned GLB: https://tevy.dev/models/casual-walker/v1/lod0.glb | Excellent mobile-performance candidate and animation baseline; appearance less photorealistic than high-detail Grab3D. |
| Innerscene Sam walk | 20 MB GLB; skinned character and rig; 2-second looping walk at 30 fps; CC0 | CC0; https://www.innerscene.com/tools/library/3d-parts/relaxed-walk-sam-3d-person-animated-732f1206 | Useful animation/rig test; high file size for a single walk clip and not mocap. |
| Innerscene Sam run | 20 MB GLB; skinned character and rig; 1.333-second looping run at 30 fps; CC0 | CC0; https://www.innerscene.com/tools/library/3d-parts/run-sam-3d-person-animated-fa008c06 | Matching run cycle for movement testing; large file, test retargeting and mobile loading. |

### M.3 Realistic transport and waterfront candidates

| Collection / model group | Published technical facts | Licence / availability | Fit and caveat |
|---|---|---|---|
| Mint realistic vehicles | 502 realistic models among 628; 5,238–19,998 tris; GLB | Publisher states CC0 1.0: https://mint.gg/free-3d-models/collection/vehicles-cars-and-transport/realistic | Broad car and transport source; each model's wheels, steering pivots and moving parts must be inspected before vehicle simulation. |
| Mint realistic two-wheeled vehicles | 41 realistic models among 50; 18,280–19,994 tris; includes Adventure Touring Motorcycle (18,762 tris, 2.2 MB) | Publisher states CC0 1.0: https://mint.gg/free-3d-models/collection/two-wheeled-vehicles/realistic | Candidate motorcycle/scooter source; static display model is not automatically rideable—check wheel nodes, steering and rider seating. |
| Mint realistic boats and watercraft | 71 realistic models among 93; 18,492–19,988 tris; includes cargo ship and Center Console Fishing Boat (19,878 tris, 1.8 MB) | Publisher states CC0 1.0: https://mint.gg/free-3d-models/collection/ships-boats-and-watercraft/realistic | Good vessel selection for river/harbour; models are meshes, not complete buoyancy or navigation systems. |
| Mint realistic modern architecture | 99 realistic models among 113; 18,270–19,994 tris; includes Modern Office Skyscraper (19,700 tris, 3.3 MB), Modern Office Building and Modern Gas Station | Publisher states CC0 1.0: https://mint.gg/free-3d-models/collection/modern-architecture/realistic | Suitable modular building source, but a large city needs many unique silhouettes, streetscape props and careful instancing/LOD. |

### M.4 Explicit exclusions / non-matching quality

- Chucky Assets PSX Farm Animals sample: animated chicken with walk/run/idle/peck/flap, but PS1-style geometry and 256 px atlas. Exclude from the requested realistic farm: https://chuckyassets.itch.io/psx-farm-animals-free-sample
- EH98 Low Poly Farm Animals sample: animated pig/chicken, but only 836–870 tris, flat-shaded solid colours and no textures. Exclude: https://eh98.itch.io/low-poly-farm-animals-free-sample
- Carve Meadowbrook animals: actual weighted rigs and authored clips, but explicitly low-poly; do not use in the realism-critical final farm unless the user later approves a stylised secondary area: https://www.getcarve.app/assets/collections/meadowbrook-farm-animals
- Quaternius / blocky character packs / low-poly city kits: reject for the main world because style conflicts with the user's realism requirement.

### M.5 Implementation and mobile acceptance gates

1. Download the exact GLB (not just a preview) and retain the original publisher URL, licence text, creator name, and date checked.
2. Validate GLB magic/header and parse with Three.js GLTFLoader; confirm embedded textures, material channels, mesh count, skeleton, animation names and bounding dimensions.
3. Inspect all sides in a 3D viewer; collection-level claims do not prove that an individual item is animated or has wheel pivots.
4. Benchmark on the target Android phone. Use LOD0 only for close hero assets; use LOD1/LOD2 for distance. Avoid loading dozens of 4K/20MB characters at once.
5. For NPCs, use distinct profession models and clothing/appearance; do not simply recolour one primitive or repeat a single model visibly.
6. For moving vehicles, separately validate wheel rotation, steering pivots, suspension if present, and a correctly seated rider. For boats, build separate water buoyancy/path-following logic.
7. For the farm, place eggs and milk containers as separate visible/collectible gameplay objects; animal models alone do not provide egg laying or milk production.
8. No asset is marked "integrated" until the exact binary is in the repository and has passed both import and in-game Android tests.

### M.6 Storage status for this pass

The research records and source links in section M are being saved into this repository file. No new GLB binary is claimed as downloaded or mirrored by this pass. This is deliberately not a game-code change; index.html and world-v2.js remain untouched.


## N. Broad asset-library expansion — research pass (2027-01-02)

This pass broadens coverage beyond the earlier shortlist. It remains a research register only: no game source files are changed and no model is considered integrated until the exact binary is acquired and validated.

### N.1 Large CC0 realistic libraries identified

| Game category | Published library size / realistic subset | Format and licence | Candidate source |
|---|---:|---|---|
| Architecture and buildings | 576 total; 484 realistic | GLB, embedded PBR; CC0 1.0 | https://mint.gg/free-3d-models/collection/architecture-and-buildings/realistic |
| Architectural buildings and facades | 525 total; 443 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/architectural-buildings-and-facades/realistic |
| Modern architecture and homes | 113 total; 101 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/modern-architecture-and-homes/realistic |
| Skyscrapers and city buildings | 150 total; 122 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/skyscrapers-and-city-buildings/realistic |
| Commercial and public buildings | 205 total; 181 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/commercial-and-public-buildings/realistic |
| Vehicles, cars and transport | 628 total; 502 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/vehicles-cars-and-transport/realistic |
| Vehicles (all subtypes) | 942 total; 752 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/vehicles |
| Vans, campers and buses | 79 total; 61 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/vans-campers-buses/realistic |
| Farm animals and livestock | 116 total; 97 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/farm-animals-and-livestock/realistic |
| Industrial and factory props | 71 total; 67 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/industrial-and-factory-props/realistic |
| Industrial assets | 151 total; 138 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/industrial/realistic |
| Agricultural and farm equipment | 90 total; 73 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/agricultural-and-farm-gear/realistic |
| Construction equipment | 33 total; 31 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/construction-equipment/realistic |
| Construction machinery and sites | 83 total; 73 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/construction-machinery-and-sites/realistic |
| Home and furniture | 226 total; 215 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/home-and-furniture/realistic |
| Furniture and decor | 597 total; 553 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/furniture-and-decor/realistic |
| Home interior | 301 total; 290 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/home-interior/realistic |
| Interior and room props | 232 total; 224 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/interior-and-room-props/realistic |
| City and street props | 76 total; 21 realistic street furniture/sign/bench candidates | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/city-and-street-props |
| Streetlights, signs and benches | 29 total; 21 realistic | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/street-furniture-city-props/realistic |

The publisher describes these Mint libraries as CC0 1.0, free for commercial use and downloadable as GLB without an account. This is catalogue-level evidence only; the licence and technical facts must still be checked on every selected individual model page.

### N.2 Specific useful candidates found in this pass

- Buildings: Realistic City Building, Apartment Building, Police Station Building, Airport Terminal Building, Turkish Apartment Building, Factory Building, Hospital Building, Hotel Building, Modern Office Skyscraper, Modern Villa, Modern Gas Station and Modern Farmhouse.
- Vehicles: Realistic Car, Red Sports Car, Black Sedan, City Transit Bus, Coach Tour Bus, Delivery Van; the vehicle catalogue reports 398 cars/trucks/buses with turning and steering wheels, but each exact model's nodes and driving suitability must be tested.
- Industry: Forklift, Shipping Container, Conveyor Belt, Industrial Metal Warehouse, Industrial Robot Arm, Industrial Control Room, Gate Valve, Cargo Container Ship and Floating Crane Barge.
- Farm: Indian Farm Tractor, Red Farm Tractor, Blue Farm Tractor, Farm Plow, Vintage Farm Tractor, Gambrel Barn Shed, Grain Silo and Windmill.
- Interiors: Sofa, office desk/chair, kitchen cabinet, bed, bathroom fixtures, shelving and room props.
- Streets: traffic lights, LED street lights, parking barrier, wooden park bench, bus shelter, dumpster, road segments, EV charging station and street signage.

### N.3 Human and animal animation sources

- Grab3D Hiker: CC0; rigged; walk/run options; high-detail and light tiers. The published full GLB is large (28 MB), so it is not an automatic mobile choice. https://grab3d.com/models/characters/hiker/
- Grab3D Construction Worker: CC0; 1.82 m; rigged walk/run; high-detail 686,640 triangles / 4K and light 343,320-triangle tier. https://grab3d.com/models/characters/construction-worker/
- Grab3D Man Base Mesh: CC0; rigged walk/run option; 262,348 high-detail / 131,173 light triangles. https://grab3d.com/models/characters/man-base-character/
- Vinish Premium Farm Animals and Pets: 10 rigged animals/pets with authored movement and behaviour clips; CC BY 4.0, attribution required. https://vinish.dev/free-3d-models/premium-farm-animals-and-pets
- Mint livestock catalogue: broad high-detail CC0 animal variety, but most collection entries are not proven animated. Static meshes cannot be treated as moving animals.
- SupaVoxel animation library: publisher advertises 160 CC0 humanoid animation clips and GLB export/retargeting. Test rig compatibility and actual exported files before use. https://supavoxel.com/animation-library

### N.4 Rejected or limited sources

- Cozy Farm BlockImagine: 30 blocky/pixel-art models, 25 animated; technically useful but style conflicts with the realism-first target. Do not use as final hero assets. https://blockimagine.itch.io/cozy-farm-blockimagine
- Vuena Mega Starter: contains some realistic PBR simulator props but also toy/low-poly vehicles and stylized characters; evaluate individual files only, not as a coherent final art pack. https://github.com/Vuena/free-game-assets-mega-starter-cc0
- PSX and flat-shaded low-poly animal samples remain excluded from final close-up visuals.

### N.5 Important missing research categories

Continue researching and cataloguing individual assets for: playable humanoid base characters and profession-specific people (farmer, rancher, miner, builder, mechanic, doctor, police, shopkeeper, driver, fisherman); all farm species and their separate animated variants; complete road/rail/air/sea transport; machinery and tools for every profession; trees, crops, flowers, rocks, soil, terrain, rivers, shorelines and water; market goods, food, packaging, storage, livestock products; building interiors and furnishing; ports, airports, stations, schools, hospitals, public services, shops and factories; construction parts, mining equipment, renewable energy and utility infrastructure; weather/seasonal environment assets; and character interaction animations.

### N.6 Acquisition and acceptance policy reaffirmed

1. Catalogue research is not asset acquisition. Do not claim a model is stored, downloaded or integrated from a source page alone.
2. For every selected item record exact model page, direct download route, licence, author/attribution, file format, file size, triangle count, textures/material channels, dimensions, rig, animation clips and moving part nodes.
3. Acquire original GLB binaries in a batch only after the category coverage and shortlist are complete.
4. Validate file signature, parse with GLTFLoader, inspect PBR textures, dimensions, skeleton/clips and vehicle pivots, then render in an isolated viewer.
5. Test representative scenes and memory/frame time on Android before the full one-time integration.
6. Keep a missing/failing model list; never replace a missing 3D model with a flat image, emoji, primitive placeholder or unverified remote URL.
7. This research pass does not modify index.html or world-v2.js. No game-code integration is authorised until the complete visual asset collection is ready.


## O. Nature, terrain, crops and landscape — research pass (2027-01-02)

This section expands the world-environment layer. All entries below are source-page catalogue facts or individual model-page facts, not downloaded binaries.

### O.1 Realistic CC0 collections

| Category | Published count | Format / licence | Source |
|---|---:|---|---|
| Garden and landscape plants | 239 realistic of 310 | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/garden-and-landscape-plants/realistic |
| Trees and foliage | 180 realistic of 240 | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/trees-and-foliage/realistic |
| Crop and farm plants | 9 realistic of 11 | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/crops-and-farm-plants/realistic |
| Tree models | 48 listed | GLB; CC0 1.0 | https://mint.gg/free-3d-tree-models |
| Nature models | 52 listed | GLB; CC0 1.0 | https://mint.gg/free-3d-nature-models |
| Landscape / terrain models | 68 listed | GLB; CC0 1.0 | https://mint.gg/free-3d-landscape-models |
| Forest models | 50 listed | GLB; CC0 1.0 | https://mint.gg/free-3d-forest-models |

### O.2 Crop and landscape candidates

- Corn Stalk Plant: 18,976 triangles; 1.8 MB; CC0. https://mint.gg/free-3d-models/collection/crops-and-farm-plants/realistic
- Cotton Plant: 19,844 triangles; 2.2 MB; CC0.
- Grape Vine with Grapes: 19,376 triangles; 2.1 MB; CC0.
- Lettuce Plant: 19,644 triangles; 1.4 MB; CC0.
- Potted Tomato Plant: 18,858 triangles; 3 MB; CC0.
- Pumpkin Vine Plant: 19,124 triangles; 1.6 MB; CC0.
- Rice Plant and Wheat Bundle are also listed; verify exact seasonal/harvest states before use.
- Pine Tree: 19,446 triangles; 2.8 MB; CC0. Coconut Palm Tree: 19,584 triangles; 3.6 MB; CC0. Oak Tree: 18,644 triangles; 3.5 MB; CC0. https://mint.gg/free-3d-models/collection/trees-and-foliage/realistic
- River Valley Landscape: 38,376 triangles; 2.5 MB; CC0; river water can be separated from the land mesh. https://mint.gg/free-3d-models/river-valley-landscape
- Rolling Green Hills, Mountain Valley with Lake, Desert Sand Dunes, Coastal Cliffs with Beach, African Savanna and Forest Clearing are listed in the landscape collection. https://mint.gg/free-3d-landscape-models
- Innerscene River Rock: 9 KB GLB; CC0; mesh and base material; source page records dimensions. https://www.innerscene.com/tools/library/3d-parts/river-rock-bfea3f8a
- Grab3D River Segment: 7,720 triangles; 611 KB GLB; 2K textures; CC0; modular 4 × 4 m stream tile with banks, sand, stones and reeds. https://grab3d.com/models/nature/river-segment/

### O.3 Quality exclusions

- The Nature & Countryside pack is CC0 but explicitly low-poly / retro 64-bit style; exclude from realistic close-up assets. https://kkyqr.itch.io/nature-countryside-low-poly-3d-models
- The Agribusiness pack is broad (82 models) but explicitly low-poly; do not use as the realism-first hero set. https://kkyqr.itch.io/agribusiness-agriculture-3d-props
- A realistic-looking static terrain tile does not provide a complete world map, dynamic water, weather or seasonal simulation. Those systems need separate validated assets and runtime logic.

## P. Market goods, food, retail and heavy machinery — research pass (2027-01-02)

### P.1 Realistic CC0 retail / product catalogues

| Category | Published count | Format / licence | Source |
|---|---:|---|---|
| Grocery and supermarket items | 96 realistic of 107 | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/grocery-and-supermarket-items/realistic |
| Food and drinks | 121 listed | GLB; CC0 1.0 | https://mint.gg/free-3d-models/style/realistic/food |
| Food and beverages | 155 listed | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/food-and-beverages |
| Food, fruit and drink | 326 listed | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/food-and-drinks |
| Grocery store | 208 listed | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/grocery-store |
| Food trucks and market stalls | 8 realistic of 11 | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/food-trucks-and-market-stalls/realistic |
| Shopping malls and supermarkets | 21 listed | GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/shopping-malls-and-supermarkets |

Useful visible goods include milk cartons, water bottles, jars of honey and jam, fruit, potatoes, dates, packaged snacks, drinks, bread and prepared meals. These can support farm-to-market production chains, retail inventories, transport and wholesale trade. Each exact product model still needs its own page/licence/visual review.

### P.2 Market and stall prop pack

Carve Market pack lists 15 CC0 GLBs: fruit, fish and bread stall props, pottery stall, flower cart, apple crates, grain sacks, spice baskets, cheese wheels, market scales, fountain, notice board, lamp post, bunting and cobblestone tile. https://www.getcarve.app/assets/collections/market

The pack is explicitly low-poly and small (individual props roughly 296–1,920 triangles). It is recorded as a possible distant/background or UI-scale prop source only, not approved for the user's realistic close-up market visuals.

### P.3 Heavy machinery and construction

| Category / asset | Published facts | Licence / source |
|---|---|---|
| Heavy machinery and construction collection | 39 models; GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/heavy-machinery-and-construction |
| Heavy machinery models | 44 models; GLB; CC0 1.0 | https://mint.gg/free-3d-heavy-machinery-models |
| Tracked Excavator (Tevy) | 23,306 triangles; 2.6 MB; 3 LODs; 3.25 × 5.04 × 9.02 m; separate boom, stick, bucket, cab door, tracks and hydraulic moving-part nodes | CC0 1.0; pinned LOD0 GLB https://tevy.dev/models/excavator/v1/lod0.glb |
| Construction equipment collection | 33 models; GLB; CC0 1.0 | https://mint.gg/free-3d-models/collection/construction-equipment |

Examples listed include backhoe loader, bucket-wheel excavator, bulldozer, concrete mixer truck, crawler crane, dump truck, forklift, mini excavator, road roller, wheel loader, combine harvester, semi truck and fuel tanker. Tevy's excavator is a particularly useful mechanical candidate because its page documents separate moving components and three LOD tiers. Its binary still needs download and runtime validation.

### P.4 Still-open research categories

Continue with individual model-level research for: aircraft and helicopters; detailed ships, ferries, ports and harbour equipment; mining operations and underground equipment; solar/wind and electrical infrastructure; roads, bridges, rail stations and airports; professional tools and machinery; full profession-specific animated human characters; animal species and behaviour clips; weather, snow, rain, fire, smoke and day/night environmental effects.

### P.5 Acquisition status

This section stores source links and research notes only. No GLB binaries are claimed as downloaded, validated or mirrored. The live game code remains untouched. Do not substitute low-poly market props or low-poly landscape packs for the requested realistic visual standard.


## Q. Air, sea, ports, mining, energy and transport infrastructure — research pass (2027-01-02)

This section adds additional world-scale systems. It records candidate sources and technical facts only; no binary is claimed as acquired.

### Q.1 Aircraft and helicopters

| Collection / model | Published facts | Licence / source | Notes |
|---|---|---|---|
| Realistic aircraft, jets and helicopters | 73 realistic of 93; GLB; 18,810–19,956 triangles | CC0 1.0; https://mint.gg/free-3d-models/collection/aircraft-jets-and-helicopters/realistic | Broad aviation source; individual models need visual and node inspection. |
| Realistic aircraft and spacecraft | 124 listed; GLB; 18,644–19,998 triangles | CC0 1.0; https://mint.gg/free-3d-models/style/realistic/aircraft | Includes commercial passenger airliner and quadcopter camera drone candidates. |
| Realistic helicopters | 14 listed; GLB; 18,818–19,942 triangles | CC0 1.0; https://mint.gg/free-3d-models/collection/helicopters/realistic | Civilian Utility Helicopter candidate among listed models. |
| Tevy Light Helicopter | 71,420 triangles; 3.3 MB; 3 LODs; 9.07 × 3.17 × 9.89 m; main/tail rotors and four cabin doors are separate moving parts | CC0 1.0; https://tevy.dev/models/light-helicopter | Strong mechanically articulated candidate; use LOD1/2 for distant/mobile instances. |

### Q.2 Cargo shipping, ferry and harbour

| Collection / model | Published facts | Licence / source | Notes |
|---|---|---|---|
| Realistic harbour and lighthouse | 24 realistic of 31; GLB; 10,728–19,996 triangles | CC0 1.0; https://mint.gg/free-3d-models/collection/docks-harbors-and-lighthouses/realistic | Includes Cargo Container Ship, Container Port Terminal and Passenger Car Ferry. |
| Realistic cargo ships, ferries and naval vessels | 19 realistic of 28; GLB; 18,710–19,972 triangles | CC0 1.0; https://mint.gg/free-3d-models/collection/ships-freighters-submarines/realistic | Cargo freighter, oil tanker and ferry options. |
| Tevy Car Ferry | 52,121 triangles; 2.8 MB; 3 LODs; bow visor, ramps, propellers, rudders and hydraulic parts listed as moving nodes | CC0 1.0; https://tevy.dev/models/car-ferry | Useful ferry gameplay candidate; verify animation/control implementation. |
| Innerscene Ro-ro Ferry | 6.1 MB GLB; real-world-scale generic ferry with ramps, lifeboats and twin propellers | CC0 1.0; https://www.innerscene.com/tools/library/3d-parts/ro-ro-ferry-90b664df | Detailed static mesh candidate; check performance and exact material maps. |
| Mint Cargo Container Ship | 19,526 triangles; 2.2 MB | CC0 1.0; listed in harbour and ship collections | Candidate for port logistics and freight routes. |

### Q.3 Mining and industrial extraction

- Tevy Mining Haul Truck: 70,202 triangles, 8.7 MB, 3 LODs; 9.65 × 7.64 × 15.73 m. Separate dump body, hydraulic rams, steering and wheel nodes are documented. CC0 1.0. https://tevy.dev/models/haul-truck
- Tevy's mining truck LOD1 is 37,306 triangles / 1.4 MB; LOD2 is 9,094 triangles / 362 KB. Prefer LODs for distance and mobile population.
- Mint Mining Haul Truck: 19,934 triangles, 1.9 MB GLB; page advertises a separate drivable GLB. CC0 1.0. https://mint.gg/free-3d-models/mining-haul-truck
- Still missing: a coherent realistic mining site set (ore faces, crushers, conveyors, drills, loaders, processing plant, safety structures and mineral stockpiles). Do not treat one haul truck as a complete mine.

### Q.4 Renewable energy and electrical grid

- 3DAssets.dev Wind and Solar Energy Farm: 40 models, 36,196 triangles total, 1.8 MB pack; CC0 1.0. Contains three-blade turbines with rotating rotor, repeatable solar module, trackers, inverters, battery container and fenced substation. https://3dassets.dev/packs/wind-and-solar-energy-farm
- Mint power-grid collection: 9 CC0 GLB models, including coal power plant, hydroelectric power plant, electrical substation, solar panel and nuclear power station. https://mint.gg/free-3d-power-grid-models
- 1DesignTool Substation: 8,708 triangles, 646 KB, 40 meshes/materials; explicitly low-poly. CC0, but exclude from hero visuals under current realism target. https://1designtool.com/3d/models/wind-and-solar-farm-substation

### Q.5 Bridges and transport infrastructure

- Tevy Steel Truss Bridge: 14,620 triangles, 1.4 MB, 3 LODs; 55.28 × 12.89 × 16.84 m; LOD1 3,324 tris and LOD2 924 tris. CC0 1.0. https://tevy.dev/models/steel-truss-bridge
- Grab3D Steel Truss Railway Bridge: 22,720 triangles full / 11,360 light; 4K / 1K textures; 16 m track module; CC0 1.0. https://grab3d.com/models/buildings/railway-bridge/
- Rail Island Arch Bridge: 1,992 triangles, 10 materials, 72 × 17 × 21.2 m; CC0. This is procedural and low-detail; background-only candidate, not approved for close-up. https://factory.railisland.com/model/proc-preview-bridge-arch/

### Q.6 Explicit style exclusions

- Carve Harbor Tugboat (704 triangles), Service Pier (420 triangles), Empty Container Ship (696 triangles), Full Cargo Dock (1,304 triangles) are CC0 but explicitly tiny low-poly / vertex-colour meshes. Exclude from realistic close-up port scenes; only consider as distant background after visual approval.
- Carve Open-Deck Passenger Ferry is explicitly low-poly; exclude from realism-critical ferry scenes.
- The 1DesignTool substation is explicitly low-poly; do not use as the main power facility.

### Q.7 Remaining research work

Continue searching for: detailed civilian passenger aircraft and airport ground-service vehicles; realistic container terminals and cranes; port workers and dock equipment; mining drills, ore crushers and processing plants; realistic wind/solar/battery assets with animation; power lines, substations and utility workers; bridges, roads, tunnels, rail track systems and station interiors; complete professional toolkits; additional rigged professions and interaction animations.

### Q.8 Storage and integration boundary

This is a research-only addition. No game source code was modified. No external GLB file is claimed to be downloaded, stored in GitHub or tested. Exact model pages, licence and download routes must be rechecked at acquisition time, and all assets must pass the project's visual, GLTFLoader and Android performance gates before one-time integration.


## R. Roads, rail, airports, mining sites and profession toolkits — research pass (2027-01-02)

Research-only catalogue expansion. The model sources below are candidate libraries; no binary has been acquired or integrated by this entry.

### R.1 Roads, rail and station infrastructure

| Candidate | Published facts | Licence / source | Use / caveat |
|---|---|---|---|
| Mint roads and streets | 28 models listed; GLB; CC0 1.0 | https://mint.gg/free-3d-road-models | Road surface and street modules; inspect lane markings, junction geometry and scale per model. |
| Mint bridges | 16 models listed; GLB; CC0 1.0 | https://mint.gg/free-3d-bridge-models | Bridge variety; individual model quality and modular connections need inspection. |
| Mint railway models | 15 models listed; GLB; CC0 1.0 | https://mint.gg/free-3d-railway-models | Train/track/station candidates; exact moving parts not assumed. |
| Mint train models | 11 models listed; GLB; CC0 1.0 | https://mint.gg/free-3d-train-models | Passenger and freight train candidates; wheel/door animation must be tested. |
| Rail Island station and rail assets | Individual models available; some are procedural/low detail | https://factory.railisland.com/ | Use only assets whose actual preview meets the realistic visual bar; low-detail procedural models are not approved for close views. |

### R.2 Airport and ground-support assets

- Mint airport models: 11 GLB candidates, CC0 1.0. https://mint.gg/free-3d-airport-models
- Airport candidates include terminal, control tower, hangar and runway-support structures; check individual model pages for exact geometry and material details.
- Still required for a complete airport: passenger jet, cargo aircraft, baggage tractor, pushback tug, fuel truck, catering truck, stairs, baggage carts, runway lights and animated rotor/engine details. A terminal building alone is not a functioning airport asset set.

### R.3 Mining and industrial site candidates

- Mint mining equipment: 12 GLB models, CC0 1.0. https://mint.gg/free-3d-mining-equipment-models
- Mint industrial machines: 25 GLB models, CC0 1.0. https://mint.gg/free-3d-industrial-machine-models
- Mint factory equipment: 19 GLB models, CC0 1.0. https://mint.gg/free-3d-factory-equipment-models
- The catalogues are useful discovery pools, but a complete mine/factory needs a coherent set: drilling, crushing, screening, conveyor, storage bins, loading, safety structures, control room and workers. Do not imply that a category page supplies all of these.

### R.4 Profession-specific tools and workstations

- Mint construction tools: 18 GLB models, CC0 1.0. https://mint.gg/free-3d-construction-tools
- Mint workshop tools: 16 GLB models, CC0 1.0. https://mint.gg/free-3d-workshop-tools
- Mint kitchen tools: 14 GLB models, CC0 1.0. https://mint.gg/free-3d-kitchen-tools
- Mint office equipment: 21 GLB models, CC0 1.0. https://mint.gg/free-3d-office-equipment
- Mint farm equipment and tools: 73 realistic candidates in the previously catalogued farm-equipment collection. https://mint.gg/free-3d-models/collection/agricultural-and-farm-gear/realistic
- These are props and equipment sources, not complete profession packs. Match them to the farmer, mechanic, builder, miner, cook, shopkeeper, doctor, police, driver and fisher job loops.

### R.5 Acquisition and quality cautions

1. Collection and category counts are publisher listings, not a promise that every model is photorealistic, animated, or suitable for mobile.
2. Individual model page and exact download must be checked for licence, creator, file size, materials, mesh topology, scale and animation.
3. Static tools are suitable props; they do not provide hand interaction. Character hand poses and animation clips are a separate requirement.
4. Avoid visually inconsistent packs. The final art direction should use consistent realistic PBR assets across world, people, vehicles, equipment and interiors.
5. No asset is approved as acquired or integrated until its binary is present, GLTFLoader parses it, and it renders correctly on Android.

### R.6 Current project boundary

Only this research register is being expanded. Do not edit index.html or world-v2.js before the visual asset shortlist and binary collection are complete.


## S. Profession characters, workshop tools and port equipment — research pass (2027-01-02)

This pass adds job-specific character and tool sources. All candidates remain subject to exact-file acquisition, licence recheck, visual inspection and Android testing.

### S.1 Realistic profession character catalogue

| Source | Published facts | Licence / source | Quality note |
|---|---|---|---|
| Mint realistic everyday people and professions | 94 realistic of 132; 18,320–19,988 triangles; GLB | CC0 1.0; https://mint.gg/free-3d-models/collection/everyday-people-and-professions/realistic | Large static/posed profession selection. Verify rig and animation on each model page; catalogue does not prove a skeleton. |
| Vinish Workers and Jobs | 12 rigged models; 13,320–16,724 triangles; 790 KB–1.3 MB; idle/walk/run; chef, farmer, mechanic, waiter, pilot, security guard, firefighter, nurse, painter, courier, scientist, gardener | CC BY 4.0; attribution required; https://vinish.dev/free-3d-models/workers-and-jobs | Strong functional profession coverage with separate character parts and clips; inspect visual style and exact rig. |
| Grab3D profession characters | Previously catalogued construction worker, mechanic, fisherman and base human models; high detail and light tiers; rigged walk/run options | CC0 1.0 per model page; https://grab3d.com/models/characters/ | Higher-detail candidates; large meshes/textures require mobile LOD/optimization. |
| Tevy Casual Walker | 27,997 triangles; 1.7 MB; 3 LODs; 56-bone rig; idle/walk/wave/look-around | CC0 1.0; https://tevy.dev/models/casual-walker | Good mobile baseline for pedestrian locomotion; not a profession-specific outfit. |

Voxel and low-poly profession packs were found but explicitly excluded from the final realism-first hero-character set. Examples: Vinish voxel people (12 models) and Carve Townsfolk (14 blocky models). They may not be substituted for realistic characters.

### S.2 Realistic tools and workshop equipment

| Collection | Published facts | Licence / source | Use |
|---|---|---|---|
| Realistic hand tools | 71 realistic of 76; 1,986–19,994 triangles; GLB | CC0 1.0; https://mint.gg/free-3d-models/collection/hand-tools/realistic | Hammer, wrench, saw, pliers, pickaxe, anvil, toolbox and workbench props. |
| Realistic workshop hand and power tools | 62 realistic of 73; 1,986–19,980 triangles; GLB | CC0 1.0; https://mint.gg/free-3d-models/collection/workshop-hand-and-power-tools/realistic | Angle grinder, bench grinder, sander, vise and workshop equipment. |
| Realistic construction tools and gear | 73 realistic of 84; GLB | CC0 1.0; https://mint.gg/free-3d-models/collection/construction-tools-gear/realistic | Hard hats, ladders, drills and building-site tools. |
| Vinish hand tools | 14 models; 3,561–22,634 triangles; 163–935 KB; separate moving nodes on some tools | CC BY 4.0; https://vinish.dev/free-3d-models/hand-tools | Alternative compact tool set; attribution required. |

### S.3 Port crane and container terminal

- Innerscene Port Crane Terminal Building: 14.4 MB GLB; CC0; 140 × 112 m plan, 75.1 m high; quay apron, ship-to-shore crane, rails, trolley/spreader, containers and terminal operations building are described on the source page. https://www.innerscene.com/tools/library/3d-parts/port-crane-terminal-building-689a9f00
- Mint Container Port Terminal: 19,422 triangles; 2.1 MB GLB; 3 textures; CC0; 1.9 × 0.902 × 1.12 m in publisher dimensions. The page describes a small port diorama, so check scene scale and style before treating it as a full-size terminal. https://mint.gg/free-3d-models/container-port-terminal
- Carve Ship-to-Shore Crane: 744 triangles, 48 KB, CC0, but explicitly low-poly; exclude from realistic close-up crane use. https://www.getcarve.app/assets/cargo-port-quay-crane

### S.4 Gameplay coverage still needed

For a complete profession economy, the asset list must cover not only people but their workplaces, tools, raw materials, outputs, storage and delivery vehicles. Remaining detailed gaps include: realistic doctor/police/shopkeeper/fisherman/miner/farmer character variants with verified animation; tool-use clips (hammering, welding, sawing, planting, harvesting, milking, fishing, repairing, cooking, carrying); hand-held prop attachment points; profession-specific workstation machinery; and complete retail/wholesale product sets.

### S.5 Storage and acceptance boundary

Research sources and metadata are stored in this catalogue only. No binary model is claimed to have been downloaded or mirrored. The live game files remain untouched until the complete visual collection is acquired and validated as one batch.


## T. Work animations, fishing, mining production and aquatic life — research pass (2027-01-02)

This pass focuses on animation clips and complete production-chain candidates. Source descriptions are recorded as published; exact downloads and runtime validation remain pending.

### T.1 Humanoid work-animation library

| Source | Published facts | Licence / source | Project use / caveat |
|---|---|---|---|
| Marrow character animation library | 1,249 GLB animations at 30 fps; 242 everyday/work clips; categories include farming, fishing, cooking, carrying, cleaning, tools, swimming and locomotion; 79 loops | Free commercial use; no fee/credit required; https://marrowrig.com/animations/ | Strong shared animation source for work actions. Must test skeleton compatibility and deformation on the chosen XSOIL character. |
| Marrow everyday/work clips | Fishing cast, wait, bite, reel, struggle and catch; planting, watering, harvesting; digging, chopping, pickaxing, sawing and hammering; carrying and eating | https://marrowrig.com/animations/everyday/ | Directly maps to farmer, miner, builder, carpenter, fisher and food professions. Props must be attached to hands at the correct animation frame. |
| KinemIQ Harvest | 2.5 seconds; 76 frames at 30 fps; in-place; GLB/FBX/BVH; CC0 1.0 | https://kinemiq.app/animations/action-harvest/ | Useful independent harvest clip candidate; retarget and inspect feet/hand contact. |

Marrow says its auto-rigging and animation preview run locally in the browser. The tool can also create a 22-bone humanoid rig for an unrigged character, but finger bones are not generated by its auto-rigger. Existing skeletons are retained. Validate the output GLB and clip names before accepting.

### T.2 Mining and material processing

| Candidate | Published facts | Licence / source | Quality note |
|---|---|---|---|
| KernelCAD mining and mineral processing kit | 50 CC0 models; mining, underground equipment and mineral-processing plant parts | CC0; https://kernelcad.com/catalog/mining/ | Source explicitly describes these as low-poly CAD-style parts. Record as engineering/layout reference only, not approved for realistic hero visuals. |
| 3DAssets.dev Ore Processing and Haulage Plant | 56 models; 335,974 triangles total; 14.3 MB; one starter-scene GLB; metres, +Y up | CC0 1.0; https://3dassets.dev/packs/ore-processing-and-haulage-plant | Strong complete mine-to-rail production-chain candidate. Inspect each part and confirm the whole pack's appearance before approval. |
| Tevy Primary Crusher Plant | 40,950 triangles; 6.3 MB; 3 LODs; 22.55 × 14.1 × 34.36 m; two spinning flywheel nodes | CC0 1.0; https://tevy.dev/models/primary-crusher | Detailed crusher plant with mobile LOD tiers and documented moving parts. |
| Tevy Blasthole Drill Rig | 40,238 triangles; 5.6 MB; 3 LODs; 6 × 20.84 × 12 m; mast, rotary head, hydraulic rams, jacks and cab door are separate nodes | CC0 1.0; https://tevy.dev/models/blasthole-drill-rig | Detailed mining machine with articulated components. |
| Grab3D Ore Crusher Machine | 18,276 triangles; 1.8 MB GLB; 2K textures; two movable flywheel parts | CC0 1.0; https://grab3d.com/models/tools/ore-crusher-machine/ | Lighter individual crusher candidate; compare visual style with Tevy and 3DAssets.dev packs. |
| Carve Larkstone Sawmill and Quarry | 59 GLBs; 860 KB pack; animated water wheel, shed door, saws, cranes, cart and hauler | CC0 1.0; https://www.getcarve.app/assets/collections/larkstone | Explicitly low-poly; exclude from realistic close-up use. Useful only as a system/layout reference. |

### T.3 Aquatic animals and fishing environment

| Candidate | Published facts | Licence / source | Quality note |
|---|---|---|---|
| Mint marine and aquatic animals | 127 models; 1,588–19,996 triangles; GLB | CC0 1.0; https://mint.gg/free-3d-models/collection/marine-and-aquatic-animals | Good static species library: sharks, whales, pelicans, seagulls, turtles, octopus, shrimp and dolphins. Animation is not implied by the collection. |
| Polyy.AI 50 Animated Fish | 50 textured GLBs; custom skeletons; four loops per fish (idle, slow swim, fast swim, flop); 84,674–169,716 triangles full detail; free pack exposes 10 static fish only | Paid full pack; free sample models static; https://polyyai.itch.io/50-animated-fish | Full animation pack is not free; do not treat the free static subset as animated. Keep only as a possible paid option if later approved. |
| CGTrader River Fish Collection | Seven freshwater species; 72,024 triangles total; separate rigs; seamless 2-second swim-in-place at 24 fps; GLB/FBX | Paid marketplace listing; https://www.cgtrader.com/3d-models/animal/fish/river-fish-collection-7-rigged-and-animated-freshwater-fish | Strong species/animation reference but not free; exclude from free-only acquisition shortlist. |
| Grab3D Water Cycle Diorama | 36,886 triangles; 1.5 MB GLB; 2K textures; mountain, lake, river, rain cloud and sun | CC0 1.0; https://grab3d.com/models/props/water-cycle/ | Educational diorama, not a live weather/water system; consider only as a small scene prop. |
| GDevelop 3D Water pack | Nine 3D water objects including realistic water and ocean, with foam/depth fade/underwater tint | CC0; https://gdevelop.io/asset-store/free/3d-water-3d-water | Engine-specific pack; check export compatibility and whether its runtime water shader can be reproduced in Three.js before use. |

### T.4 Visual exclusions and project decisions

- Do not use low-poly KernelCAD, Carve Larkstone, voxel water, or blocky animal packs as close-up final visuals.
- Free static fish models are not a substitute for animated fish. If the budget remains zero, use a carefully selected realistic static aquatic species set and reserve animated fish for a later verified free source, or author the swim rig/clip ourselves.
- Marrow is a particularly valuable animation candidate because the same work actions can support multiple professions. It does not provide the character meshes, hand props, machine models or game logic.
- A mining production chain needs drill/excavation, hauling, crushing, screening, conveyor, stockpile, loading and rail/road logistics assets—not just a single crusher model.

### T.5 Acquisition boundary

Research only. No external GLB files have been downloaded or mirrored by this update. No game source files are changed. Every selected asset must be downloaded from its actual source, checked for licence, parsed by GLTFLoader, visually inspected and tested on Android before it can be marked accepted.


## U. Health, public services and first binary-acquisition pipeline (2027-01-02)

### U.1 Additional realistic public-service assets

| Category | Published facts | Licence / source | Notes |
|---|---|---|---|
| Doctors, nurses and medical staff | 14 realistic of 21; 18,802–19,952 triangles; GLB | CC0 1.0; https://mint.gg/free-3d-models/collection/doctors-medical-staff/realistic | Includes doctors, nurses, paramedics, surgeon and dentist. Individual pages must be checked for rig/animation; do not assume animated. |
| Doctors and nurses | 12 realistic GLBs, CC0; 18,802–19,828 triangles | https://mint.gg/free-3d-models/collection/doctors-and-nurses/realistic | Alternative curated category; compare exact model overlap before acquiring duplicates. |
| Public and civic buildings | 126 realistic of 145; 18,270–19,984 triangles; GLB | CC0 1.0; https://mint.gg/free-3d-models/collection/public-and-civic-buildings/realistic | Police station, airport terminal, schools, hospital, university and public facilities. |
| Police station interior | 18,786 triangles; 2 MB GLB; cutaway room with reception, desks and holding cell | CC0 1.0; https://mint.gg/free-3d-models/police-station-interior | Detailed interior candidate; inspect scale, back faces and material quality. |

### U.2 Explicit character style decision

Carve Everyday Cast contains 12 CC0 animated GLBs including doctor, construction worker, teacher, police officer, firefighter and nurse (approximately 3,762–5,394 triangles each). These are low-detail/stylised characters, so they are not accepted for the realism-first hero NPC set. Keep as a possible distant/background-only option if the user later accepts a style mix. https://www.getcarve.app/assets/collections/everyday-cast

### U.3 First real binary acquisition pipeline

A GitHub Actions workflow was added at `.github/workflows/acquire-first-assets.yml`. It is triggered by the workflow-file push and is intended to fetch a first small CC0 pilot batch from Tevy:
- Dairy Cow LOD0 — CC0 1.0, idle/graze/trot/walk.
- Casual Walker LOD0 — CC0 1.0, rigged; idle/walk/wave/look-around.
- Pig LOD0 — CC0 1.0; animation inventory must be checked after parsing.

The workflow downloads original GLBs, validates the GLB magic bytes, version 2 and declared file length, writes a source/licence manifest, and commits successful files to `public/assets/models/`. This is a pilot acquisition, not the complete asset library. The workflow run must complete successfully and the resulting files must still pass GLTFLoader parsing, texture/animation inspection and Android browser rendering before being marked accepted.

### U.4 Execution-environment limitation

The assistant's direct container attempted the same source downloads but DNS/network access was unavailable. The repository's GitHub Actions runner is therefore being used as the external download environment. Until the Actions run finishes and the binary files are visible in the repository, no asset is claimed as downloaded or stored. Game source files remain unchanged.


## V. First real GLB batch acquired and structurally parsed — 2027-01-02

The first pilot acquisition is complete. Three original CC0 GLB files are now stored in the repository at `public/assets/models/`:

| File | Size | Mesh / primitive | Texture refs | Skin | Animation clips |
|---|---:|---:|---:|---:|---|
| `dairy-cow-lod0.glb` | 2,066,640 bytes | 1 / 1 | 3 | 1 | idle, graze, trot, walk |
| `casual-walker-lod0.glb` | 1,789,516 bytes | 1 / 1 | 3 | 1 | idle, look_around, walk, wave |
| `pig-lod0.glb` | 1,800,964 bytes | 1 / 1 | 3 | 1 | idle, root, walk |

Acquisition workflow: GitHub Actions run `53274576401` completed successfully. The files' GLB v2 magic/header and declared lengths passed. Structural parsing was then completed by glTF-Transform with the required meshopt, mesh quantization and Khronos extensions registered; validation workflow run `53274706862` completed successfully. The parser reported one scene, 31 nodes, one mesh, one primitive, three texture references and one skin for each animal; the walker has 57 nodes with the same mesh/texture/skin counts.

Repository asset commit: `3e2b46dcd206128eb21c93e5a12b546a3ca8e16c`.
Asset directory: https://github.com/xsoilworld/xsoilworld.github.io/tree/main/public/assets/models
Manifest: https://github.com/xsoilworld/xsoilworld.github.io/blob/main/public/assets/models/manifest.json

An isolated browser preview page was added at `asset-preview.html`. It loads only the real acquired GLBs, exposes their animation clips, and supports touch orbit/zoom. It is a test page, not yet the game integration. The page uses Three.js GLTFLoader with MeshoptDecoder and KTX2Loader support.

### Validation status (do not overstate)

- [x] Original GLB files downloaded by GitHub Actions and committed to the repository.
- [x] GLB v2 header and declared file length checked.
- [x] Structural parsing completed; scenes, nodes, meshes, texture references, skins and clip names inventoried.
- [ ] Visual appearance and PBR texture fidelity inspected in the browser preview.
- [ ] Three.js browser rendering and animation playback checked on Android.
- [ ] Mobile performance (frame time, memory, draw calls) measured.
- [ ] Full visual collection for all professions, buildings, transport and production chains acquired.

The current pilot assets are accepted for the next visual/browser test stage only. They are not yet declared fully approved for the live game. `index.html` and `world-v2.js` remain unchanged; no game-code integration has been performed.


## W. Real GLB farm-world collection acquired and structurally validated — 2027-01-02

The initial placeholder scene has been replaced in `world-v2.js` with a GLB-based farm scene. The following 13 binary GLB files are stored locally in `public/assets/models/` and are referenced by the new scene:

| Category | Stored GLB assets |
|---|---|
| Human and livestock | `casual-walker-lod0.glb`, `dairy-cow-lod0.glb`, `pig-lod0.glb` |
| Farm buildings | `old-farmhouse.glb`, `grain-silo.glb`, `chicken-coop.glb`, `medieval-windmill.glb` |
| Farm machinery | `indian-farm-tractor.glb`, `farm-plow.glb` |
| Nature | `pine-tree.glb`, `oak-tree.glb`, `olive-tree.glb` |
| Crop field | `wheat-patch-lod0.glb` |

Licensing: all acquired models are listed by their publishers as CC0 1.0, permitting commercial use without attribution. Mint realistic farm building and farm/countryside collections report 20 realistic farm buildings and 127 realistic countryside models, respectively; Mint's tree collection reports 37 realistic models. Tevy's wheat field patch is CC0, 14,046 triangles, 884 KB and designed to tile edge-to-edge. Sources: https://mint.gg/free-3d-models/collection/farm-buildings/realistic ; https://mint.gg/free-3d-models/collection/farm-barn-countryside/realistic ; https://mint.gg/free-3d-tree-models ; https://tevy.dev/models/wheat-patch

Acquisition workflow `53275956621` completed successfully. GLB structural validation workflow `53276092999` completed successfully. glTF-Transform parsed all 13 files; each has one scene, one mesh and one primitive, and the expected texture references. The human has four clips (idle, look_around, walk, wave); the cow has four (idle, graze, trot, walk); the pig has three (idle, root, walk). The farm buildings, equipment, tree and wheat assets are static meshes.

The new scene loads local GLBs only for its principal farm buildings, machinery, trees, crops, player and animals; the old hand-built tree/building/player meshes and the previous competing renderer were removed from the live entry page. The world uses a textured terrain plane and a textured farm track as supporting ground surfaces. Mobile/browser visual fidelity, scale, loading time and FPS still require the user's Android check. The scene is not yet claimed as final photorealistic open-world quality.

Current main files:
- `world-v2.js`: GLB farm scene and touch/keyboard movement.
- `index.html`: gameplay UI and saved player state; legacy 3D renderer removed.
- `public/assets/models/`: all 13 local GLBs and manifests.

Remaining validation: inspect all models in the actual game on Android, confirm no GLB request failures, check object scale/placement, test animal/player animations and tractor proximity interaction, then profile mobile frame rate and memory before expanding into city, mining, factory, port, transport and profession asset sets.


## X. Expanded asset research — industry, transport, nature, market and professions (2027-01-02)

This research batch broadens the intended world beyond the city/farm starter scene. Counts below are publisher-reported catalogue counts, not files already acquired or approved for runtime.

| World system | Candidate source and reported coverage | License / format | Selection notes |
|---|---|---|---|
| Nature, rocks, plants and terrain | Stuffin3D nature: 557 assets, including 543 textured PBR models | CC0, GLB | Strong realistic vegetation/rock candidates; verify PBR maps and file weight. https://stuffin3d.com/free-nature-3d-models |
| Realistic trees | Mint tree collection: 48 models | CC0, GLB | Pine, palms, birch, cherry blossom and more; choose realistic variants only. https://mint.gg/free-3d-tree-models |
| Livestock | Mint: 116 farm animals; 97 tagged realistic | CC0, GLB | Chickens, goats, cows, sheep, pigs, horses, alpacas. Static unless clips are verified. https://mint.gg/free-3d-models/collection/farm-animals-and-livestock/realistic |
| Animated livestock | Vinish: 10 rigged animals/pets with clips | CC BY 4.0, GLB | Walk/run/eat/sleep/play/call; attribution required. https://vinish.dev/free-3d-models/premium-farm-animals-and-pets |
| Realistic profession NPCs | Mint: 132 people/profession models; 94 realistic | CC0, GLB | Pilot, mechanic, baker, police, construction, factory and office workers; rig/animation status checked per model. https://mint.gg/free-3d-models/collection/everyday-people-and-professions/realistic |
| Rigged profession workers | Vinish: 12 workers with Idle/Walk/Run | CC BY 4.0, GLB | Farmer, mechanic, chef, pilot, firefighter, nurse, courier, gardener; attribution required. https://vinish.dev/free-3d-models/workers-and-jobs |
| Grocery / market products | Mint: 107 items; 96 realistic | CC0, GLB | Milk carton, fruit, vegetables, honey, jam, packaged goods. https://mint.gg/free-3d-models/collection/grocery-and-supermarket-items/realistic |
| Food and drinks | Mint: 121 realistic food/drink models | CC0, GLB | Markets, restaurants, production and trade. https://mint.gg/free-3d-models/style/realistic/food |
| Heavy machinery | Mint: 39 construction/heavy machinery models; 36 realistic | CC0, GLB | Excavators, bulldozers, concrete mixers, cranes, forklifts. https://mint.gg/free-3d-models/collection/heavy-machinery-and-construction |
| Realistic construction | Mint: 184 models | CC0, GLB | Forklift, excavator, wheel loader, shipping container, conveyor, port crane and pumps. https://mint.gg/free-3d-models/style/realistic/construction |
| Commercial transport | Mint: 161 realistic truck/van/commercial vehicle models | CC0, GLB | Delivery vans, box trucks, semi-trucks, container trucks. https://mint.gg/free-3d-models/collection/trucks-vans-and-commercial-vehicles/realistic |
| Rail transport | Mint: 82 realistic train/transit models | CC0, GLB | Bullet train, steam locomotive, freight locomotive, station platform. https://mint.gg/free-3d-models/collection/trains-locomotives-and-transit/realistic |
| Vehicle collection | 3DAssets.dev: 36 models, cars, vans, truck, motorcycle, aircraft, helicopters and boats | CC0, GLB | Cohesive transport pack; verify per-file quality and animation. https://3dassets.dev/packs/transport-collection-hd |
| Home and interior props | Mint: 178 appliances/interior props; 169 realistic | CC0, GLB | Furniture, beds, desks, appliances and interior dressing. https://mint.gg/free-3d-models/collection/home-appliances-and-interior-props/realistic |

### Style and quality exclusions
- Kenney Nature Kit is CC0 and includes 329 GLBs, but is explicitly low-poly/flat-colour; useful for prototyping or distant LOD only, not the close-up realistic target. https://www.tyrbo.ai/free-game-assets/kenney-nature-kit
- Carve Townsfolk and voxel workers are deliberately blocky/voxel, excluded from the main realistic character set.
- Vinish rigged animal and worker packs are more detailed and animated, but CC BY 4.0 attribution must be preserved in shipped credits.
- Do not assume a catalogue listing proves animation, moving wheel, rig, scale, or PBR texture set. Verify downloaded GLB JSON structure and preview in Three.js.

### Next-stage acquisition / validation gate
The next GitHub Actions acquisition batch is designed to add industry machinery, logistics, road/rail/sea/air transport, trees, market goods and profession models into public/assets/new-world/. The expanded manifest records source, publisher licence declaration, bytes and GLB header checks. A GLB header check is only a first filter: all acquired models still require glTF structural parsing, mesh/material/texture/animation inventory, browser preview, and Android visual/performance tests before final game integration.


### X acquisition batch stored and structurally parsed — 2027-01-02

A second acquisition workflow downloaded and committed 20 additional CC0-listed GLBs into public/assets/new-world/:

- Mining/construction: excavator, bulldozer, forklift.
- Factory/port logistics: container crane, conveyor belt.
- Road freight: delivery van, semi-truck.
- Rail/sea/air: bullet train, cargo ship, airliner.
- Nature: pine tree, palm tree.
- Market inventory: green apple, milk carton, honey jar, strawberry jam.
- Professions: mechanic, doctor, construction worker, farmer.

The first 15 city/farm assets plus these 20 new assets give 35 newly acquired GLBs in public/assets/new-world/. The older 13-model pilot remains in its separate public/assets/models/ folder and is not included in the new-scene asset directory.

Acquisition workflow: https://github.com/xsoilworld/xsoilworld.github.io/actions/runs/53277688110 (success). Expanded manifest: public/assets/new-world/expanded-manifest.json. The validation workflow now parses both asset folders using glTF-Transform with Khronos extensions and meshopt registered: https://github.com/xsoilworld/xsoilworld.github.io/actions/runs/53277751456 (success). Result: 48 GLB files parsed, zero parser failures; this count includes the 13 legacy pilot GLBs and 35 new-world GLBs.

This validates GLB structure, scenes and mesh data only. It does not prove that every model looks correct in the live scene, that all textures render as intended, that characters animate, or that Android frame rate/memory are acceptable. The expanded assets are stored for the single planned integration pass; they have not all been placed into the live game scene yet.


### Additional city and agriculture coverage research — 2027-01-02

- Public/civic buildings: 145 catalogue models, 126 realistic (police, airport terminal, schools, hospital, theatre, university), CC0 GLB. https://mint.gg/free-3d-models/collection/public-and-civic-buildings/realistic
- Commercial/public buildings: 205 catalogue models, 181 realistic (bank, office, factory, supermarket), CC0 GLB. https://mint.gg/free-3d-models/collection/commercial-and-public-buildings/realistic
- Urban street props: 76 city/street props overall, including realistic traffic lights, LED street lamps, benches, bins, bus shelters and signage; CC0 GLB. https://mint.gg/free-3d-models/collection/city-and-street-props
- Realistic urban street props: 95-model realistic street-prop category including road segments, highway sections, EV chargers and traffic control; CC0 GLB. https://mint.gg/free-3d-models/style/realistic/street-props
- Crop plants: 11 farm plant models, 9 realistic (corn, cotton, grape vine, lettuce, tomato, pumpkin, rice, strawberry, wheat), CC0 GLB. https://mint.gg/free-3d-models/collection/crops-and-farm-plants/realistic
- Vegetables: 71 models, 68 realistic, CC0 GLB; includes potato, corn, carrot, tomato, cabbage, onion and more. https://mint.gg/free-3d-models/collection/vegetables/realistic
- Fresh produce: 65 models, 61 realistic, CC0 GLB. https://mint.gg/free-3d-models/collection/vegetables-herbs-produce/realistic

A further acquisition workflow adds selected public buildings, street props, crop plants and market produce. Catalogue counts are publisher-reported and do not imply all items have been acquired.


### Final expanded batch and all-library structural test — 2027-01-02

Two more acquisition batches completed successfully:
- 14 city/crop assets: apartment, bank, factory and airport buildings; bus shelter, traffic light, street light and bench; tomato and rice plants, grape vine, carrot bunch, tomato and cabbage. Workflow: https://github.com/xsoilworld/xsoilworld.github.io/actions/runs/53277835862
- 5 livestock/orchard assets: chicken, goat, horse, alpaca and oak tree. Workflow: https://github.com/xsoilworld/xsoilworld.github.io/actions/runs/53277879024

The new-world collection now contains 54 distinct GLB files. The repository-wide structural validator parsed 67 GLBs in total (54 new-world plus 13 legacy pilot files) with glTF-Transform, Khronos extensions and meshopt decoder: 67 parsed, 0 failed. Validation run: https://github.com/xsoilworld/xsoilworld.github.io/actions/runs/53278008296

The 54 new-world files are stored in public/assets/new-world/ with category-specific JSON manifests. The live game scene still uses its initial 15-model subset; the additional assets are collected and structurally parsed, but have not yet been integrated into the playable world. The next single integration pass should build district-based loading (city, farm, industry/port, logistics/rail/airport, market and professions) so Android does not need to load every high-detail GLB into memory at once. Browser visual inspection, animation verification and real-device FPS/memory checks remain required before calling the game complete.


### Browser gallery load test — 2027-01-02

The automated Playwright/Chromium test successfully opened the live 3D asset gallery and loaded all 54 new-world GLB entries one by one at a 412 × 915 mobile viewport. The workflow completed successfully: https://github.com/xsoilworld/xsoilworld.github.io/actions/runs/53279076380

This confirms that all 54 gallery entries can be fetched and loaded by the browser's Three.js GLTFLoader in the test environment. It is not a full visual-quality sign-off: model appearance, texture fidelity, correct scale/orientation, animation quality, and performance on the user's actual Android phone still require inspection. No files were removed as faulty because this test passed for all 54.


### 68-model browser gallery verification — 2027-01-02

After the Pages deployment completed, the rerun of the Playwright/Chromium gallery test passed. All 68 new-world GLB entries were loaded one by one in the mobile-sized browser viewport. Successful run: https://github.com/xsoilworld/xsoilworld.github.io/actions/runs/53279748684

The earlier 68-model test attempt had opened a stale 54-entry Pages deployment and failed only on the gallery entry count; it did not identify a broken GLB. The post-deployment rerun passed. This is browser loading verification, not yet a full art-direction, texture, animation, or physical Android performance approval.


### Verified 68-model browser test — 2027-01-02

The post-deployment Playwright/Chromium run succeeded for all 68 new-world gallery entries. The run's test step explicitly loaded all 68 entries: https://github.com/xsoilworld/xsoilworld.github.io/actions/runs/53279748684

The initial attempt against the previous Pages deployment saw 54 options and was rerun after deployment; the rerun passed. No asset was classified as broken. This confirms browser loading, not full art review or Android device performance.

### Next asset research — bridges, farm buildings and industrial production

Research found additional CC0 realistic collections: 11 realistic bridge models; 127 realistic farm/countryside models; and 24 realistic industrial machine models. Useful candidates include stone arch bridge, wooden bridge, suspension bridge, chicken coop, dairy cow shed, stone well, windmill, pig pen, CNC milling machine, hydraulic press, tunnel boring machine and wind turbine. Sources: https://mint.gg/free-3d-models/collection/bridges/realistic ; https://mint.gg/free-3d-models/collection/farm-barn-countryside/realistic ; https://mint.gg/free-3d-models/collection/industrial-machinery/realistic
