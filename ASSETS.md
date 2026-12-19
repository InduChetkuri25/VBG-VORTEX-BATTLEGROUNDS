# VBG asset register

Game identity and credit — VBG • Vortex Battlegrounds, CHETKURI INDU. The repository contains an Apache-2.0 license. Third-party materials retain their own licenses.

- VBG lettering, operator and vehicle primitives, procedural environment geometry, shaders, equipment, interface, audio synthesis and animation code were created for this project. Audio runs locally through Web Audio. No sampled music, commercial game assets or hosted AI services are used.
- The vanguard.png and maps.png images in public are original AI-generated lobby and map-selection illustrations produced for this game. They are not gameplay captures, satellite images or surveys. The game renders its own geometry using elevation data.
- The world selector uses Natural Earth (public domain) distributed via world-atlas, with topojson-client (ISC). Lucide supplies UI icons (ISC and MIT). Fontsource supplies Barlow and Barlow Condensed (SIL OFL). Babylon.js is Apache-2.0 and ws is MIT. The build collects the applicable notices in dist/licenses.txt and embeds notices in the standalone file.
- VBG app icons are generated for this release. QR Code Generator by Kazuhiko Arase is MIT licensed. Each laptop archive contains the original Node.js license and third-party notices for its included Node.js runtimes. Werift is a test-only dependency.
- The elevation source subsets below are stored separately in terrain-source. Retain the upstream notices, terrain-source/COPYING, the source inputs and the conversion script with distributions of these data. The game code and input data are separate works.

## Real terrain sources

| Arena | Geographic basis | Original data |
| --- | --- | --- |
| Stormhaven | Hawaiʻi Island | NOAA GEODAS, hawaii.rda |
| Emberfall | Zion region, Utah | NASA SRTM via spDataLarge, srtm.tif |
| Frostveil | Cook Inlet region, Alaska | NOAA GEODAS, aleutians.rda |
| Shadowpeak | Vinschgau, Italy | terra example DEM, elev_vinschgau.tif |
| Neonfall | Tampa Bay region, Florida | NOAA GEODAS, florida.rda |
| Ironvale | South Wales and Bristol Channel | NOAA GEODAS, celt.rda |

NOAA Grid Extract data are from [marmap](https://github.com/cran/marmap/tree/master/data), by Eric Pante and Benoit Simon-Bouhet et al. The package is GPL-3 or later. Source information for NOAA is [NCEI](https://www.ncei.noaa.gov/maps/grid-extract/). The [SRTM raster](https://github.com/Nowosad/spDataLarge/blob/master/inst/raster/srtm.tif) is distributed in spDataLarge by Jakub Nowosad et al., CC0. The [Alpine raster](https://github.com/cran/terra/blob/master/inst/ex/elev_vinschgau.tif) is distributed with terra by Robert Hijmans et al., GPL-3 or later. Upstream package authors and versions are in terrain-source/marmap.txt and terra.txt. The corresponding terrain subsets and their derived grids are supplied under the same respective terms. Recheck distribution requirements and artwork rights before a commercial release.

The bake crops each raster, interpolates onto a 201 × 201 grid, rescales relief, caps ocean depth and quantizes heights. It preserves the zero crossing as the shoreline at the resolution of the source. NOAA grids are coarse and omit many small islands and inlets. Locations are approximate map centers. Every region is compressed into a 400-unit square with a 320-unit playable area. Building pads are leveled on land at runtime. The offshore water surface, biome, season, scenery, vegetation, structures, points of interest and weather are game interpretations. These maps are unsuitable for navigation.

To regenerate src/terrain.json, install Python 3.12 with numpy, Pillow and rdata 1.1.0, then run python bake.py inside terrain-source. The rdata warning about a missing bathy constructor is expected. Only the numeric arrays are used. No Python dependencies or map services are needed to play.

## City regions and networking

- The 172,220 city and town records are from the [GeoNames Gazetteer](https://www.geonames.org/) via [cities.json by lutangar](https://github.com/lutangar/cities.json), version 1.1.67, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Names, administrative areas, country codes and coordinates have been repacked, coordinates rounded to 0.001°. See terrain-source/globe/GEONAMES-LICENSE.
- City mode uses the 20 arc-minute ETOPO sample distributed as [Basemap example data](https://github.com/matplotlib/basemap/tree/develop/doc/examples). Elevations at this resolution characterize regions, with about 37 km between latitude samples. The coastline mask is derived from Natural Earth land at 1:10 million via world-atlas. Scan lines encode coast crossings at one-minute latitude intervals. Small islands, narrow inlets and inland waters can be missing. Coastlines and terrain can disagree at this resolution. The shoreline mask determines water, and negative heights on land are clamped before relief scaling.
- A city centers a region about 278 km north to south, reduced where necessary for coastal land. This is compressed to the game square. Regions with insufficient dry land are declined. Nearby cities can play on similar terrain. The weather, foliage, training range and structures are original game designs. Map thumbnails are biome illustrations.
- After npm ci, install cities.json@1.1.67 into a separate folder and pass the path of the installed cities.json package directory to node terrain-source/globe/prepare.mjs from the repository root to regenerate src/globe.json. Keep the packaged catalog order stable for saved city IDs.
- Numbered friend rooms use the open source PeerJS client. License notices include PeerJS, peerjs-js-binarypack, eventemitter3, WebRTC adapter, sdp and msgpack. Connection discovery uses PeerJS Cloud and its configured STUN and TURN services. Manual internet pairing uses Google STUN. No microphone, contacts or GPS permissions are used.
