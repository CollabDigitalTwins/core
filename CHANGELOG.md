
# Changelog

All notable changes to this project will be documented in this file.

The format is based on Keep a Changelog, and this project adheres to Semantic Versioning.

## [Unreleased]

## [0.22.1] - 2026-12-07

### Changed
- `SignIn` (`@collabdt/core/components/authentication/Signin`) renders the reCAPTCHA widget only when
  `recaptchaSiteKey` is passed, instead of a blank widget. A server reply of `auth_misconfigured` (for example,
  reCAPTCHA keys missing on the server) now tells the user to ask their administrator to check the server logs.

### Fixed
- `ReportState` (`@collabdt/core/components/usage/UsagePanels`) returns its children wrapped in a fragment, so its
  published type is a plain JSX element. Apps on React 18 types failed to type-check it as a component.

### Removed
- `SignIn`'s handling of the `whitelist_invalid_credentials` code, which the server no longer sends.

## [0.22.0] - 2026-11-25

### Added
- `@collabdt/core/plugins-sdk/geocoding`: `searchAddress` and `reverseAddress` give runtime-loaded plugins the
  platform's geocoder (the configured Geocode Earth or self-hosted Pelias, falling back to public Photon/Nominatim)
  and return `PluginPlace` (`label`, `lng`, `lat`). Provider failures reject.

## [0.21.2] - 2026-11-24

### Added
- `GuidedTour`'s `sections` prop (`@collabdt/core/plugins-sdk/tour`, with the `TourSection` and `TourSections`
  types): a list button in the card's header opens a dialog of every section and its steps, searchable, to jump to
  any of them; Back to tour or Escape returns to the open step. The platform tour uses it to list the overview,
  every page's tour and the closer tours of the current page. New `GuidedTour.sections` i18n keys.

### Changed
- Platform tour copy (`PlatformTour`, en/fr/es) is shorter and no longer narrates itself ("The tour opens…").
- The plugins page is the "Plugin Library": its sidebar link reads "Library" (es "Biblioteca", fr "Bibliothèque")
  instead of "Add Plugins", also in the tour, with "Plugin Library" on hover, and its breadcrumb reads "Plugins". The message key
  `AppSidebar.addPlugins` is renamed `AppSidebar.library`.

### Fixed
- A tour card that has no room beside its target now draws above the highlight ring instead of under it, e.g. in
  the datasets menu.
- "Pick up where you left off?" never appeared for users whose browser storage was full: the last view now evicts
  the dataset and BIM spatial-structure caches to make room, as do those caches' own writes. The viewer also
  deletes cache keys no current code reads (the retired `features:` tile cache and older spatial-structure versions).
- The sidebar's support button reads "Support" on hover instead of "Contact the Team"; the now unused
  `AppSidebar.contact` message is removed.

## [0.21.1] - 2026-11-23

### Fixed
- A plugin toolbar panel taller than its dropdown no longer leaves black boxes over the map in Chrome; the dropdown
  now scrolls in a transparent inner box.

## [0.21.0] - 2026-11-23

### Added
- `Organization.defaultMapStyle` (`dbTypes`) and the `MapStyleName` enum (`Satellite`, `Streets`, `Dark`, `Positron`,
  `Maplibre`): the built-in style an organization's map opens on. Null keeps Satellite.
- `organizationDefaultMapStyle(name)` in `viewers/map/utils/mapStyleCatalog`, and an optional `fallback` argument on
  `resolveMapStyle`.
- `useOrganizationMapStyles` (`viewers/map/utils`): the organization's style catalog and the style the map shows
  from it, falling back to the organization's `defaultMapStyle`.
- `SignIn` takes an optional `onAuthError(code)`: it sees each sign-in error code, from the form or the `?error=`
  query, and returning true suppresses `SignIn`'s own message so the host can show its own.
- Last view: once the user moves the map or the BIM camera, `MapViewer` and `BimViewer` remember where it settles
  (per instance and user, in browser storage, kept 30 days). `Viewer` then offers to reopen it, through a toast,
  when an entry URL names no location. Exports `LastViewPrompt`, `useLastViewScope` and the `lastViewStore`
  helpers including `rememberView` (`viewers/shared/lastView`), `useMapLastView` (`viewers/map/utils/urlLocation`),
  `useBimLastView` (`viewers/bim/src/lib`), `withBimCameraParams` (`viewers/bim/utils/setCameraLookAt`) and a
  `LastView` i18n namespace.

### Changed
- The map store's initial `mapStyle` is `null` until the user picks one; readers fall back to the organization's
  default style.

## [0.20.0] - 2026-11-23

### Added
- Guided tours (`components/tour`): `GuidedTour` spotlights a `data-tour` anchor, an element or a centred card step
  by step and leaves the page usable. Steps take `items` (`TourItem` rows), `onEnter` (its return runs on close),
  `invite`, `shortcut` and `skip`; the tour takes `startAt`, `onFinish` and `onStepChange`. Also `useTour`,
  `browserTourStore`, `findSidebarPageLink`, `setToolbarPanel`, `--tour-*` theming with `--tour-z` for the layer,
  and a `GuidedTour` i18n namespace. `components/tour/hostTargets` also exports `findAnchor` and `anchorSelector`.
- `@collabdt/core/plugins-sdk/tour`: the same for runtime-loaded plugins.
- Open tours show one at a time and the platform tour goes first; a plugin's own tour runs from the platform tour's
  plugins section.
- `PlatformTour` in `AppSidebar`: opens once per device and from Support → Guide, walks the sidebar and a choice of
  closer tours, then continues into the tour of the page the person is on. Reopened from Guide, it starts on the
  overview while the person is still on the page they loaded, else on that page's tour, which links back to the
  overview. Branches cover each viewer, data page, side panel tab, tool, the datasets menu, settings and plugins. Strings are in a `PlatformTour` i18n namespace and
  `supportMenu.guide`.
- Live demos, each undone on leaving: map search, measuring, map and BIM settings, Hello Map install and controls,
  and placing and deleting a comment and a sensor. Where the map can reach Ottawa, the search and measure demos use
  the Carleton campus, the legend tour adds, restyles and removes Ottawa's zoning dataset, and the Datasets tour
  finds, ticks and unticks it; otherwise the legend tour shows an example legend.
- `useSidebar()` returns `guideOpen` and `setGuideOpen`. `SupportMenu` takes an optional `onOpenGuide` and shows its
  Guide item only when given one. `hooks/ui/useChangeViewer` switches viewer the way the app sidebar does;
  `settings/src/settingsTabs` exports `canSeeSettingsTab`.
- `data-tour` anchors. App shell: `sidebar`, `sidebar-interfaces`, `sidebar-viewers`, `sidebar-data`,
  `sidebar-plugins`, `sidebar-language`, `sidebar-support`, `sidebar-account`, `viewer-search`,
  `viewer-panel-toggle`, `viewer-panel`, `toolbar`, `tool-<toolId>`, `map-settings`, `legend-demo`, `bim-empty` (with
  `data-state`). Side panel: `panel-search`, `panel-tab`, `panel-file-sections`, `panel-layers-*`, `panel-comments`,
  `panel-sensors`, `panel-sensors-toolbar`, `comment-item:<id>`, `sensor-item:<id>`, `item-delete`, `section-add`,
  `sensor-type:<typeId>`, `sensor-tag:<tag>`, `sensors-add`, `settings-*`. Dialogs: `datasets`, `datasets-search`,
  `datasets-tabs`, `datasets-tab-select`, `datasets-tab-<tab>`, `datasets-list`, `dataset-apply`, `comment-input`,
  `comment-input-text`, `comment-submit`, `sensor-input`, `sensor-input-name`, `sensor-input-url`, `sensor-place`,
  `share-qr`, `share-copy`, `share-screenshot`, `share-qr-card`, `share-screenshot-card`, `confirm-action`,
  `confirm-cancel`, `measure-distance`, `measure-area`. Map legend's Layers card: `legend-applied`,
  `dataset-row:<id>`, `dataset-style`, `dataset-style-panel`, `dataset-more-style`, `dataset-remove`. Pages:
  `data-title`, `data-filters`, `data-table`, `settings-sections`, `settings-tab-<section>`, `settings-content`,
  `plugins-tabs`, `plugins-tab-<tab>`, `plugins-search`, `plugins-list`, `plugin-row-<slug>`, `plugin-install`,
  `plugin-controls`. `CollapsibleSection` and `SettingsSection` take `tourAnchor`; the BIM view cube has the
  `cdt-view-cube` class; the map Compare and Datasets buttons set `aria-expanded`; `plugin-controls` sets
  `aria-busy` while a write is in flight.

### Fixed
- Closing the add-comment or add-sensor dialog's tool while placing now ends placing, so a later double-click on the
  map no longer creates the comment or sensor.

## [0.19.0] - 2026-11-13

### Added
- File geolocation (`viewers/shared/placement/GeolocationDialog`): a "Geolocate" item on file menus for BIM models,
  point clouds, 3D models and splats. It takes coordinates in WGS 84, NAD83 / NAD83(CSRS) UTM, NAD83(CSRS) MTM,
  WGS 84 UTM or any proj4 definition, converts them with proj4, and keeps the source so "Revert to source position"
  can undo later moves. Each field has a reset button and "Reset all" restores the values the dialog opened with.
  Strings are in a new `Geolocation` i18n namespace. `FileMenuContent` shows the item only when given `onGeolocate`,
  and the caller mounts `GeolocationDialog` outside the menu.
- IFC uploads read `IfcMapConversion` and `IfcProjectedCRS` (`ui/FilesManager/src/ifcGeoreference`) and place the
  model at its georeferenced location, anchored at the IFC origin. It can still be moved, and reverted, afterwards.
- `utils/geo/georeference` (`georeferenceToPlacement`, `manualGeoreference`, `isOverridden`, `sourcePlacementPatch`,
  `hasGeoreference`) and `utils/geo/crsDefinitions` (`CRS_OPTIONS`, `registerBundledCrs`, `WGS84`).
- `georeference` option on `uploadFile`, and `buildingId` on `useFileUploadWithProgress`.
- Legend rows have show/hide, zoom to extent and remove-from-map buttons (`DatasetLayerActions`), shared with the
  Layers tab's applied list. Zooming uses `zoomToDataset` and `fitDatasetBbox` (`map/datasets/src/datasetExtent`).
- Datasets added from a URL (GeoJSON, ArcGIS, WMS, WMTS, XYZ, ArcGIS map/image services) are saved for the organization
  and reload with the page (`map/datasets/src/orgDatasetFiles`).
- Removing a building from the current organization: a "Delete Building" item in the row menu (`MoreOptions`) opens
  `Data/buildingDetails/DeleteBuildingDialog`, which shows the organization's files, sensors and comments on the
  building and can move them, and the default location, to another of its buildings first. The building record is
  deleted once no organization uses it. Strings are in a new `DeleteBuildingDialog` namespace and
  `MoreOptions.deleteBuilding`.
- `ApiAdapter.getBuildingAssociations(id)` and `ApiAdapter.removeBuilding(id, { transferToBuildingId })`, the hooks
  `useBuildingAssociations` and `useRemoveBuilding` (`hooks/buildings/buildings`), and the `BuildingAssociations` and
  `BuildingRemoval` types. `BuildingAssociations.isDefaultLocation` says whether the building is the organization's
  default map location.
- Map building focus (`map/src/BuildingFocus`): "View on Map" and "View All on Map" paint the chosen footprints amber
  (`FOCUS_COLOUR`), and Escape or a click on empty map clears them. `useBuildingFocus` focuses and clears,
  `useClearBuildingFocus` wires the clearing, and the map store has `focusedBuildings` / `SET_FOCUSED_BUILDINGS`.
- `FOCUS_DATASET_ID` (`map/src/BuildingFocus/useBuildingFocus`) names the legend dataset that holds the focused
  footprints, and `drawnFootprintColour` (`BuildingLayers/buildingColourExpression`) colours drawn footprints.
- `MapClickManager.onEmptyClick(listener)`: called when a click hits no registered layer; returns an unsubscribe.
- `utils/escapeGuard` (`shouldIgnoreEscape`): whether a page-level Escape belongs to a text field or an open
  dialog, menu or popover. `utils/buildingDisplayName`: a building's name, else its address.
- Data list header pieces: `Data/PageActions` (Add and the ⋯ menu), `Data/ResultActions` (result count, View All on
  Map, Compare), `Data/ActiveFilterChips` (removable chips per filter value), `Data/utils/filterFieldNames`
  (`getFilterFieldNames`, `hasFilterButtons`), `removeFilterValue` in `Data/utils/filterHelper`, and a `collapsed`
  prop on `FilterButtons`.

### Changed
- Placing a file on a building's footprint links it to that building without asking; the confirmation dialog is gone.
- In the BIM viewer, a 3D model, CAD drawing or splat with no scene position offers "Place" and waits to be placed
  instead of loading at the origin.
- The legend's style toggle is a caret; its X now removes the layer from the map.
- The Buildings, Sites, Infrastructure, Files and Users list header: page actions sit beside the title; below it come
  search, filters, the result count and the result actions, then a row of removable filter chips. On a phone the
  filters collapse into one "Filters" popover. Add and ⋯ stay visible while comparing.
- `MapTypes.focusedBuildings` is a new required field of the map state.
- "View on Map" and "View All on Map" replace the previous focus instead of adding another dataset each time.

### Removed
- `map/src/Placement/useBuildingLinkConfirm`, and the `Placement.linkBuilding*` strings.
- `Data/HeaderButtons`, split into `PageActions` and `ResultActions`; the `FilterButtons.srFilters` string.

### Fixed
- Moving a model or file on the map again starts from its stored position, not from where the previous Move left it.
- Datasets added through "Add dataset" now appear under Organizational and can be removed from the map; opening the
  Layers tab no longer replaces the organizational list with Martin tiles only.
- Files linked to a building from the map, through the sidebar or by placing them on its footprint, show in that
  building's BIM viewer.
- Below zoom 5 the map no longer picks a subdivision from the screen centre, so reloading a continental view stays put.
- Clearing filters unchecks the quick-filter checkboxes too.

### Migration
- Custom `ApiAdapter` implementations must add `getBuildingAssociations(id): Promise<BuildingAssociations>` and
  `removeBuilding(id, opts?): Promise<BuildingRemoval>`. Both must be scoped to the session's organization on the
  server.
- Hand-built `MapState` values must add `focusedBuildings: []`.
- `getBuildingAssociations` must also return `isDefaultLocation: boolean` (the session organization's
  `locationBuildingId` equals the building).
- Imports of `.../viewers/Data/HeaderButtons` become `PageActions` (Add, ⋯) and `ResultActions` (count, View All on
  Map, Compare) from the same folder.

## [0.18.0] - 2026-11-06

### Added
- `useFirstLoadableImage` (`hooks/useFirstLoadableImage`): returns the first image URL in a list that loads.
- `orgLogoUrl`, `orgLogoCandidates` and `CDT_LOGO` (`utils/orgLogo`) for the public `org-logos` bucket.
- `fallbacks` prop on `Logo`: URLs tried in order when `image` is missing or fails.
- `userMenuItems` prop on `AppSidebar` and `NavUser`: extra avatar-menu items, rendered between Settings and Logout.
- Upload usage (`components/usage/*`):
  - `MyUsage` and `OrganizationUsage` panels.
  - The building blocks behind them: `VolumeOverview`, `UserUsageTable`, `StatCard`, `SortHeader`, `ReportState`
    and `ExportCsvButton`.
  - Data comes from `useMyUsage` and `useOrganizationUsage` (`hooks/usage/usage`). The types are in `types/usage`.
  - Strings are in a new `UsageReport` i18n namespace (en, fr, es).
- `utils/usageFormat` (`gbFormatter`, `numberFormatter`, `relativeTime`, `monthLabel`).
- `utils/csv` (`csvCell`, `toCsv`, `downloadText`) and `utils/usageCsv` (`userUsageToCsv`).

### Fixed
- The sidebar logo tooltip shows the organization title instead of "Canada's Digital Twin"; `Logo` has no default `title`.
- `Logo` never renders a broken image: it falls back to `<org name>-logo.png|svg` in `org-logos`, then the CDT logo.
  `AuthPage` probes `<instance>-logo.png|svg` only; `.jpg`/`.jpeg` logos are no longer picked up by name.

### Changed
- Storage naming is vendor-neutral: the `minioBaseUrl` prop is now `storageBaseUrl` on `Viewer`, `Toolbar`, `SignIn`,
  `AuthPage`, `AppSidebarContent`, `Sidebar`/`SidebarProvider`, `ViewerSidebar`, `MapSidebar`, `UserSettings`,
  `SettingsContent`, `OrganizationSettingsPanel` and the map tools, and `AppConfig`'s `runtimeConfig.minioUrl` is
  `storageUrl`. Any S3-compatible object storage works.
- `map/datasets/src/minioDatasets` is now `map/datasets/src/orgFileDatasets`, and `fetchOrganizationalMinioDatasets`
  is `fetchOrganizationalFileDatasets`.
- `ApiAdapter` requires `getMyUsage()` and `getOrganizationUsage()`, which the usage hooks call.

### Migration
- Pass `storageBaseUrl` where you passed `minioBaseUrl`; there is no alias.
- Set `runtimeConfig.storageUrl` instead of `runtimeConfig.minioUrl`.
- Imports of `fetchOrganizationalMinioDatasets` from `.../datasets/src/minioDatasets` become
  `fetchOrganizationalFileDatasets` from `.../datasets/src/orgFileDatasets`.
- Implement `getMyUsage(): Promise<VolumeReport>` and `getOrganizationUsage(): Promise<UserUsageReport>` on your
  `ApiAdapter`. The organization report must be scoped and authorized on the server, from the session.

## [0.17.0] - 2026-10-23

### Added
- `category` on `PluginManifest` (`@collabdt/core/plugins-sdk`): an optional free-form grouping such as `live-data`.
  Informational only; `validateManifest` does not check it.

## [0.16.0] - 2026-10-19

### Added
- `hide()` on `usePluginDataset(id)`: what the dataset's eye toggle does, so a plugin's own switch can hide its
  dataset without taking it off the map.
- **Dataset styling.** A dataset's `style` (`DatasetStyle`) holds a `DatasetRenderer`: single colour, the features' own
  colours, categories (palette colours per distinct value, each with an optional `CategoryColour.opacity`), yes/no, a
  colour ramp, graduated classes (quantile, equal interval or Jenks, with a preset ramp the renderer remembers) or a
  heatmap. It also sets opacity, border colour and width, point size, line width and labels. `datasetStyleOf` and
  `baseColourOf` in `map/utils/datasetStyle` give an unstyled dataset the default for what it draws.
- Field types come from the values (`FieldProfile`, `profileFields` in `datasets/src/fieldProfile`), and id and
  coordinate fields are left out of styling. A new dataset starts from `getSourceStyle()` (ArcGIS `drawingInfo`), then
  a colour-valued property, then a single colour.
- **Complete, viewport-aware loading.** Every portal adapter pages to the end. `viewportLoader` loads a dataset whole
  when it has up to 50,000 features or the map is zoomed out past zoom 11, and otherwise per zoom-11 tile, cached in
  IndexedDB (`featureStore`); once loaded whole it serves every view. `fileIndexLoader` does the same over a GeoJSON
  file indexed in a web worker. Points cluster at every style except heatmap. `getFeatures` may return
  `LoadedFeatures` with `truncatedAt`, and the map shows a notice.
- ArcGIS line and polygon layers are fetched simplified to about one screen pixel (`maxAllowableOffset`): a whole
  overview per detail level when zoomed out, detailed tiles when zoomed in, in 100-feature pages, through
  `fetchLayerFeatures(layerUrl, info, { bbox, total, tolerance })`.
- **Load progress.** `getFeatures` takes a `FeatureRequest` with an optional `onProgress` (`LoadProgress`), and every
  adapter reports features against the expected total and bytes against the file size. Each row of the layer list
  shows a progress ring with its percentage while its dataset loads, then the feature count and size, or a warning
  with the reason it will not show. Helpers: `readJsonWithProgress`, `trackPages` and `fetchJsonOrThrow` in
  `datasets/src/http`; `formatBytes` in `utils/utils`.
- `FeatureRequest.signal`: an `AbortSignal` the map aborts when it no longer wants a load. Every adapter passes it to
  its requests, and `fetchAllPages` takes a `signal` and hands each `fetchPage` one.
- **Map services** as datasets: WMS, WMTS, ArcGIS map and image services, and XYZ tiles (`mapService` on `Dataset`,
  `mapServices.ts`, `RasterDatasetLayer`). Add them from a pasted URL, with a layer picker for WMS and WMTS. Their
  legends (`Dataset.legend`, `ServiceLegend`) come from a WMS layer's `LegendURL`, a WMTS style or an ArcGIS
  `/legend`, and WMS time steps arrive with the layer (`Dataset.wmsFrames`). Raster rows show tiles drawn out of
  tiles requested.
- Legends for every visible layer show under its row in the layer list.
- A dataset that fails to load is left out of the catalogue for an hour, one that loads with no features for a day,
  and one the publisher refuses or no longer serves (the `denied` reason) for a day (`markDatasetUnavailable`,
  `unavailableDatasetFilter`). `useUnavailableDatasetFilter()` returns a predicate that updates as datasets are marked,
  so an open catalogue drops one at once.
- `Dataset.probe?: () => Promise<void>` rejects when a dataset will predictably fail to load. Map services, ArcGIS
  layers and CKAN GeoJSON files set it; `resolveMapServiceOnce` shares one resolution between the check and the layer.
- `useAddDatasetToMap()` returns `{ addDataset, checking }`: `addDataset(dataset)` runs the probe and adds the dataset
  only when it passes, resolving to whether it was added.
- `describeLoadError(error)` in `datasets/src/loadErrors` turns a load error into a plain-language `reason`
  (`forbidden`, `notFound`, `unreachable`, `notAMap`, `tooLarge`, `noData`, `unknown`) and whether it is `permanent`.
- Friendly load messages: `DatasetLoadStatus.reason.*` and `DatasetLoadStatus.removed`, and `Datasets.checkingDataset`.
- **Incremental catalogues.** The portal fetchers take an optional `DatasetListener` (`onDatasets`) and report datasets
  as each service, page or view resolves, so the catalogue fills in while a large portal is still loading.
- CKAN packages use their best resource: ArcGIS service, WFS, DataStore, GeoJSON file, then WMS/WMTS. ArcGIS Hub
  downloads are read from their FeatureServer.
- **Saved favourites** through `useDatasetFavourites`, shared by the catalogue and the map sidebar. Needs the host to
  serve `GET`/`POST /api/datasets/favourites` and `DELETE /api/datasets/favourites/[datasetKey]`.
- Shared UI: `ProgressRing` (`showPercent`, `tone`, `size`), `LegendRows`, `ColourSwatch` and `LabelledSelect` in
  `ui/`. `LegendCard` takes `open`/`onOpenChange` to control its collapse state, and `className`.
- Shared helpers: `parseNumericValue`, `parseBooleanValue`, `isBlank` in `utils/valueParsing`; `normaliseColour` and
  `fromEsriColour` in `utils/colourUtils`; `createKeyedStore` in `utils/keyedStore`; `distinctColours` in
  `map/utils/stringToColour`; `classBreaks`, `colourRamps` and `styleExpressions` in `map/utils/`; `fetchAllPages`
  (with `onPage`); `withConcurrencyLimit` (with `onFulfilled`), `fulfilledValues` and `allFulfilledOrThrow` in
  `utils/concurrency`; `DAY_MS`, `HOUR_MS` and
  `liveKeysWithPrefix` in `datasets/src/cache`; `sortByOrder` and `reorderedDatasets` in `datasets/utils`.
- WMS legends come as data where the server offers it (GeoServer's JSON `GetLegendGraphic`, or the REST `/legend` of an
  ArcGIS-hosted WMS), drawn as labelled swatches (`ServiceLegend` items take an optional `colour`); other servers keep
  their legend image. `wmsTileTemplate` and `proxiedTileTemplate` in `datasets/src/mapServices` build WMS tile URLs.
- `sliceLegendImage` in `datasets/src/legendImage` splits a server-drawn legend of stacked swatches into entries, so an
  image-only WMS legend shows as normal-size swatches beside its labels. `LegendRowEntry.labelContent` shows such a
  label in place of text. `dismissHint` and `onHintClosed` in `utils/toastHints` tell a person closing a hint toast
  from code dismissing it.
- The catalogue filter menu lists the active filters, each with a remove button, and a **Clear all filters** item; a
  clear button also sits beside **Filters** while any is active. `datasets/src/datasetFilters` holds the filter keys,
  options and matching shared by the menu and the catalogue.

### Changed
- `Dataset.datasetType` widens to `DatasetType` (`'WMTS' | 'ArcGISRaster' | 'XYZ'` added). `getFields()` resolves to
  `DatasetField[]`, and `fields` holds `FieldProfile[]`.
- `fetchArcGISDatasets(portal, onDatasets?)`: the second argument is a `DatasetListener`, no longer `rowsPerPage`.
- `buildWmsTileUrl` lives in `datasets/src/wmsTime` and takes an optional `time`, replacing `buildWmsTimeUrl`.
- `parseTimeExtent(extent)` takes the time dimension's text and returns the frames as `string[]`.
  `fetchWmsFrames({ baseUrl, layers })` moves to `datasets/src/mapServices`.
- The URL importer adds an ArcGIS layer as a live dataset instead of downloading it, recognises a whole MapServer as a
  map service, and fetches GeoJSON URLs through the proxy when CORS blocks them.
- The applied-layers card is a compact list: one line per layer with its load status, a settings button for its
  style, and the opacity, border, size and label settings behind **More style**. Points start fully opaque.
- Cluster counts and map labels pick black or white text from their background colour for contrast.
- `defaultStyle(renderer, layerType?)` takes the layer type.
- `useDatasetsForPortals` returns `{ datasets, isLoading }`, and `useFastDatasetCache` returns `{ getFromCache }`.
- Attached file sizes use decimal units (`1.5 MB`), like the rest of the platform.
- A catalogue dataset is checked when it is added; one that would predictably fail is not added, and a short toast says
  why in plain words. A dataset that fails permanently after it was added, or loads with nothing to draw, is removed
  from the map with the same toast; a passing failure keeps its row with a plain-language warning.
- A dataset load is cancelled when a newer view supersedes it or its layer leaves the map, so pans and removed layers
  stop downloading. A cancelled load is neither an error nor cached; a failed page stops the pages still to come.
- Open-data requests go through one `/api/openDataProxy` route, and `proxiedUrl(url)` drops its provider argument.
  Hosts must serve that route; cdt-na keeps `/api/ckanProxy`, `/api/opendatasoftProxy` and `/api/socrataProxy` as
  aliases.
- The `LegendCard` header puts the count badge after the title, and the open body is bordered.
- Every toast can be dismissed with a close button on larger screens; on mobile, toasts are swiped away.
- Map building extrusions are darker: footprints with no colour of their own are a darker grey, and footprints tied to
  a database building take the previous default grey instead of near-white.
- A layer's legend shows inside its style settings, so a collapsed row is one line; service legend images keep their
  natural size so their labels stay readable.

### Removed
- `ColorType`, `DatasetField.colorType`/`layerColor`/`datasetName`, `Dataset.selectedFieldName`, and the
  `DATASET_COLOR`, `SET_DATASET_FIELDS`, `SET_SELECTED_FIELD` and `SET_FIELD_COLOR` actions.
- `addWmsToMap`, `loadVectorUrl`, `arcgisFetch.ts` (`fetchWithTimeout` moves to `datasets/src/http`), `FieldsTable`,
  `handleFavouriteDataset`, and the `rowsPerPage` option of `useDatasetsForPortals`.
- `WmsTimeExtent`, and the `legendUrl` prop of `WmsTimeControl` (the layer row shows the legend).
- `useViewportDatasetToast`; map layers report status and notices through `useReportedLoadStatus`.
- `isError`, `isValidating` and `mutate` from `useDatasetsForPortals`; `prefetch` and `clearCache` from
  `useFastDatasetCache`; `withServerCache` from `datasets/src/cache`.
- The `Datasets.failedFetchError` and `Datasets.refreshButton` messages, which nothing showed.
- The `DatasetLoadStatus.loadFailed` and `DatasetLoadStatus.empty` messages, replaced by `DatasetLoadStatus.reason.*`.
- The `Filters.countrySubdivisionLower`, `municipalityLower`, `typeLower` and `sourceLower` messages.

### Fixed
- A 3D model or BIM file placed on the map floated above the click by the terrain height: `resolveClickPlacement`
  stored the terrain elevation, which the model layers add again. A click now places it on the ground.
- CKAN fields were never typed as numbers, and Opendatasoft fields never mapped at all, so neither could be coloured
  by value.
- CKAN loaded at most 5,000 rows, Opendatasoft and Socrata 5,000 features, and ArcGIS about 20,000. Each now loads
  everything, up to a 500,000-feature cap that is reported.
- CKAN GeoJSON file resources were dropped from the catalogue.
- Whole feature collections were cached in localStorage, silently failing past its quota.
- Fields ending in "id", such as `paid` or `humid`, were hidden as identifiers.
- Hovering or opening the catalogue no longer downloads dataset details ahead of time.
- The catalogue's apply checkbox was nested inside another button.
- A WMS whose catalogue link is a static capabilities file drew nothing and showed a broken legend: tiles now come from
  the `GetMap` endpoint its capabilities name.
- Time-enabled WMS layers showed their legend twice, and their time steps failed where CORS blocked the capabilities.
- Quickly toggled favourites lost one of the toggles.
- `ColourSwatch` turned short hex colours such as `#abc` black.
- WMS layers from servers that send no `Access-Control-Allow-Origin` never drew: their tiles now go through the proxy
  when one sample tile shows the server blocks cross-origin reads.
- Raster progress froze below 100% when tiles failed with a 404 or were dropped by a pan; it now settles when the map
  goes idle, and fails only when no tile drew.
- Closing a drawing, placing or picking hint toast did nothing: the tool was still active and showed it again. Closing
  it now ends that tool, like its Cancel button.
- A hint toast re-shown soon after being dismissed (cancelling and restarting a tool) came back half off-screen with a
  close button that did nothing, because sonner revives a toast still being removed under the same id. Each run of a
  tool now uses its own hint id (`newHintId` in `utils/toastHints`).
- Toasts shown over an open dialog, sheet, popover or menu could not be clicked or closed. Clicking one now leaves
  the dialog or menu open (`keepOpenOnToast` in `utils/keepOpenOnToast`).
- An active catalogue filter could not be turned off once no listed dataset had its value (for example a **WMS** type
  filter on a portal with no WMS), so the catalogue looked empty.
- The **Subdivision** filter never listed any values, and outside English the filters read the wrong fields.
- **Add Open Data Portal** showed raw database errors. A portal that is already registered now gets a toast naming it
  and is not added. Malformed URLs, and a CKAN, ArcGIS, Opendatasoft or Socrata portal without an API URL, are refused
  before submitting. If the host refuses the portal's API, the dialog says why. The **Add Portal** button now shows
  only to users who can `create` `OpenDataPortal`, and the portal is available to their organization only. Adding a portal another organization already registered gives your organization access to that one instead of a second copy.

### Migration
- Code dispatching `DATASET_COLOR`, `SET_SELECTED_FIELD`, `SET_FIELD_COLOR` or `SET_DATASET_FIELDS` dispatches
  `UPDATE_ADDED_DATASET` with `{ datasetName, changes: { style, layerColor, fields } }`.
- Code reading `selectedFieldName` or a field's `colorType` reads `dataset.style.renderer` instead.
- Imports of `buildWmsTimeUrl` become `buildWmsTileUrl(base, layers, time)`; imports from `urlSources` of
  `buildWmsTileUrl` move to `wmsTime`.
- Calls of `fetchArcGISDatasets(portal, rowsPerPage)` drop the second argument.
- `parseTimeExtent(xml).frames` becomes `parseTimeExtent(dimensionText)`; import `fetchWmsFrames` from
  `datasets/src/mapServices` and pass `{ baseUrl, layers }`.
- Callers of `useViewportDatasetToast(name, status)` call `useReportedLoadStatus(dataset, status)`.
- Renames: `GeometryKind` becomes `GeometryFamily` (and `GeometryGroup.kind` becomes `GeometryGroup.family`);
  `LoadProgress.features`/`totalFeatures` become `featureCount`/`totalFeatureCount`, and the ready load status reports
  `featureCount`; `SourceStyle.colour` becomes `SourceStyle.layerColour`; the `ViewportDatasetNotice` i18n namespace
  becomes `DatasetLoadStatus`, so hosts overriding its messages rename the key; imports from
  `datasets/src/arcGISDatasets` move to `datasets/src/arcgisDatasets`.

## [0.15.0] - 2026-10-13

### Added
- **Colour and opacity for a whole BIM file.** The file row menu has a **Colour and opacity** item (`FileAction`
  `'appearance'`) opening the class rows' picker for every element of that model, with undo. `AppearanceSource` gains
  `'file'`, keyed by `fileNodeId(modelId)`.
- The IFC classes view can be narrowed to one loaded file, reusing the drawings' model picker.
- An element's properties lead their Identity Data with the **File** it came from.
- A switch beside the sensors search box turns every listed sensor type, or tag, on or off at once.
- **Adding a building from the map toolbar** starts from a searched address, a picked OSM footprint (stored as
  `buildingOsmId`), or a footprint drawn on the map, stored in `Building.buildingGeometry` and extruded by the new
  drawn-buildings layer. Drawing needs the host to persist a `buildingGeometry` Json column on Building.
- **Edit shape** in the database building popover reshapes a building's footprint on the map, starting from its
  stored `buildingGeometry` or the clicked OSM footprint. A building with a `buildingGeometry` is drawn from it, and
  its OSM footprint is filtered out of the 3D buildings layer. The map store gains `editingFootprint` and the
  `SET_EDITING_FOOTPRINT` action.
- Polygon drawing (sites, building footprints): drag a corner to move it, Ctrl+click an edge to insert one, and Delete
  removes the hovered corner or else the last one.
- `usePluginUser()` in `@collabdt/core/plugins-sdk/data` (type `PluginUser`): the signed-in user's `id` and `name`,
  or `null` while the session loads or when signed out. Also shimmed for runtime-loaded plugins.

- Shared helpers: `hexFromInt` / `intFromHex` in `utils/colourUtils`, `withoutUndefined` in `utils/utils`,
  `isMapFile` in `ui/FilesManager/src/fileType`, `addressFieldsFromPlace` in `map/utils/geocoder`, `hasMapApi` in
  `map/utils/hasMapApi`, and `useSensorsInView` for the sensor panels' viewer and building scope.

### Changed
- Site and building drawing share `usePolygonDraw` and `useMapToolSession`; the map's click popups are paused while
  either is drawing or picking.
- Deleting a file revalidates every building's and site's file list, not only the one the caller named.
- New buildings start with `buildingStoreyNum: 1`, and a drawn footprint without storeys extrudes one storey.
- Drawn footprints are only drawn from zoom 14 and within the camera's padded view.
- Footprints tied to a database building, drawn or OSM, are a lighter grey (`ASSIGNED_COLOUR`) than the rest of the 3D
  buildings, and an OSM footprint whose building has `buildingStoreyNum` is extruded by its storeys, not the tile height.
- BIM spatial-structure and IFC-class rows no longer select on click: clicking a row expands it, and a new select
  button on the row's right does the selecting. `BimTreeControls.onNodeClick` is renamed `onNodeSelect`.
- Picking an element in the 3D view needs a quick press that stays put, so orbiting or panning no longer opens the
  properties menu.

### Removed
- Ghost mode from the BIM UI: the **Ghost** render mode in settings and the **Ghost** item in BIM file row menus. The
  `GhostMode` component stays for programmatic use such as the IDS checker. The `RenderMode.ghost` message is gone.

### Fixed
- Drawn building footprints never appeared because their layer waited for `isStyleLoaded()`, which stays false while
  tiles stream in.
- Closing a footprint on its first corner no longer leaves the Finish/Cancel toast up while the building saves.
- The map toolbar's building tool no longer leaves the page unresponsive after its dialog closes.
- A model added on the map and linked to a building shows in that building's BIM viewer File tab.
- Deleting a BIM model from its map context menu deletes it. Deleting one anywhere, the sidebar included, removes it
  from the map.
- Comparing sensors only reaches what the sidebar lists: map sensors on the map, the open building's in the BIM viewer.
  `sensorsInView` in `components/ui/Sensors/sensorScope` holds the shared filter.
- The sensor comparison bar chart scrolls inside the dialog instead of growing past it with many sensors.
- Element properties are read from the model the selection came from, so two loaded files sharing a local id no longer
  show each other's attributes.

## [0.14.0] - 2026-10-09.

### Added
- **Plugin data follows a moved model.** `BimToolProps.modelPlacement.watch(watcher)` tells a plugin about every
  confirmed move or turn of a model (`ModelPlacementChange`: `mapPoint`, `elevationChange`, `rotated`), so outlines it
  keeps in world coordinates move with it. Before a turn, core asks each watcher's `turnWarning` and shows any it returns
  in a confirmation dialog; declining keeps the model where it was. Covers the placement editor and project north.
  Core's `ModelPlacementWatchers` component; `PlacementTarget.confirmCommit` lets a target veto a changed placement.
- A registry plugin not yet shared with the current organization gets an **Install in this organization** button
  (`RegistryActions.installHere(slug)`) that shares it and switches it on in one step.
- `ConfirmDialog` in `@collabdt/core/plugins-sdk/components` and `toast` (`success` / `error` / `info`) in
  `@collabdt/core/plugins-sdk/ui`, both in the runtime shims for mounted plugins.
- Setting project north shows a toast when it is saved, or when saving fails.
- **Floorplan surface for plugins.** `BimToolProps.floorplan` (`PluginFloorplan`) lists the storeys and the open one,
  opens and closes plans, projects the open storey's vector lines (`generateLines`, `hasLines`), lets the user draw a
  rectangle or polygon on the plan (`drawShape`, snapping to those lines' corners and edges), draws the plugin's own filled and
  labelled shapes on it (`setOverlay` / `clearOverlay`, kept per plugin) and reads IFCSPACE floor outlines
  (`getSpaceFootprints`). Types in `@collabdt/core/plugins-sdk/bimViewer`.
- **Reshaping an outline on a floorplan.** `PluginFloorplan.editShape(points)` lets the user drag an outline's
  corners and edges (snapping to plan lines unless Alt is held), Ctrl+click an edge, or the plan after the selected
  corner, to add one, and press Delete to remove the selected one. It resolves on Enter or `finishEditingShape()`;
  `cancelDrawing()` and Esc drop it. `isEditingShape` reports it. Core's `FloorplanTool.editor` (`PlanShapeEditor`).
- `PluginFloorplan.frame(points)` fits the open plan's view to an outline with a margin, such as a space a list
  links to. Core's `FloorplanTool.framePoints`.
- **Clickable plan overlays.** `setOverlay(shapes, { onShapeClick })` brightens the shape under the pointer, shows a
  pointer cursor and reports the clicked shape's id. A click that ends a pan does not count.
- `PlanOverlayOptions.replacesSpaces` names the IFC spaces an overlay redraws; the plan hides their own room fill, X
  and name tag while that overlay is set, even one with no shapes, so a plugin can switch its rooms off without the
  IFC rooms showing through. `SpaceOverlayHandle.setHidden(localIds)` hides single rooms.
- `BimToolProps.buildingId` and `BimToolProps.appearance`, so a runtime-loaded BIM tool knows its building and can
  colour elements without the compiled-in `usePluginBimAppearance`.
- **Custom `data.pages`.** A registration with `component` instead of `useRows` / `columns` keeps core's page frame
  and title and renders the plugin's own content below them. Types: `DataPageTable`, `DataPageCustom`;
  `DataPageRegistration` is their union.
- **`@collabdt/core/plugins-sdk/charts`**: the host's Recharts and shadcn chart wrappers for plugins. Its runtime
  shim is `lazy`, so the host loads Recharts only when a plugin imports it. `RuntimeShim.lazy` marks such shims.
- `FloorplanTool.sketch` (`PlanSketch`) and `FloorplanTool.overlay` (`PluginPlanOverlay`).
- `isEditableTarget(target)` in `utils/utils`: whether a keystroke is aimed at a text field rather than the page.
- **Project north for BIM models.** A model's `fileRotationZ` is its project north, in radians about the vertical
  axis, added on top of its placement turn (`fileRotationY`). The model is turned by it in the scene, so its grid
  runs along world X and Z and a floorplan opens square to the screen. The floorplan compass sets it from a typed
  angle or a two-click line, and the BIM file menu's new **Set project north** (`FileAction` `'projectNorth'`,
  `useFileActions({ onProjectNorth })`) picks a model edge in the 3D view, snapping and highlighting it as the
  dimension tool does. Both save it to the file. `FloorplanTool`
  gains `pickNorthLine()` and `refreshModel(modelId)`.

### Changed
- `ConfirmDialog`'s `isDeleting` is optional and defaults to `false`.
- **Removing a shared registry plugin.** The Plugins page no longer fails on a plugin still shared with organizations:
  a platform admin confirms a dialog naming how many lose access, and the removal wipes the data those organizations
  stored in it after downloading it as a CSV backup. `RegistryActions.removePlugin(slug, { force })` resolves with
  `{ backup?: { fileName, contents } }`.
- The floorplan **Spaces** layer (IFCSPACE fills, X and names) is on by default once a storey's plan lines are generated.
- **Drawing on a floorplan** (plugin sketches and the true-north line now share one tool): the system crosshair
  cursor tracks the mouse, and a marker shows where a point snaps to a plan-line corner (square) or edge (diamond);
  holding Alt places points without snapping. A rectangle
  rubber-bands from its first corner and a polygon draws live as corners are placed; click-click or click-and-drag
  both work. Left-click only places points, and the sketch's clicks no longer select elements underneath.
  Right-click, Enter or a double-click closes a polygon, Backspace undoes a corner, Esc cancels, and Enter, Space
  and Esc no longer also press the focused button.
- **Floorplan and elevation navigation works like CAD**: middle-drag always pans, left-drag pans when not drawing,
  and wheel zoom anchors on the cursor with no easing lag, so the plan stays pinned under the pointer.
  Opening a plan fits the storey on screen instead of keeping whatever scale the 3D view had; generating its lines
  afterwards leaves the camera where the user put it.
- **Floorplans render in Basic mode** (no shadows or ambient occlusion); closing the plan restores the previous mode.
- **Floorplans show furniture.** Furniture, specialty equipment (building element proxies), sanitary fixtures, doors,
  windows and railings under the cut are painted with the fill colour, outlined by their plan lines, instead of
  being hidden.
- **Cut walls read as solid on a floorplan.** Walls, columns and curtain-wall parts the section cuts are capped with
  the cut colour (now `0x333333`), whichever storey they are filed under; the cut colour picker recolours the cap too.
- Floor slabs hide the lines of whatever hangs below them on a plan, without drawing slab joints as lines of their
  own, and a plan captures only 10 cm below its floor instead of 0.5 m, so the ceiling beneath no longer shows through.
- **The BIM viewer stays mounted** after its first visit, hidden while another page shows, so switching to a data
  page and back keeps the loaded models, camera and open floorplan, as the map viewer already did. Visited plugin
  data pages are kept the same way. File previews (`SimpleBimViewer`) now use their own BIM store.
- `useBimViewer()` now needs a plugin scope, since its result is bound to the calling plugin. The BIM toolbar uses
  the new `useBimToolHostProps()`, whose `forPlugin(pluginId)` the toolbar host calls once per plugin tool.
- The floorplan compass sets the open model's project north instead of turning only the camera; floorplans now
  always open at azimuth 0. The `ViewSection.trueNorth*` strings read "Project north", and a DXF export is no
  longer rotated to the screen.
- Moving a BIM model reads and saves only its placement turn (`fileRotationY`), leaving project north alone.

### Removed
- `FloorplanTool.northAngle`, `setNorthAngle`, `onNorthAngleChanged` and `startPickNorth`: the view angle was
  never saved. Project north lives on the file as `fileRotationZ`.
- `addItemsProjectionByClass` from `lib/drawingProjection`; `addItemsProjectionByClassOccluded` takes its place and
  gains an optional `occluderIds` argument for items that hide edges without drawing their own.

### Fixed
- The black cap where a clipping plane or the section box cuts a model stayed where the model was before it was
  moved, turned or given a project north. Every section cut now follows the model's placement.
- A room's X on the floorplan Spaces layer stays inside its fill for L-shaped and other non-rectangular rooms.
- Floorplans cut at the wrong height on models whose storey `Elevation` attributes sit in a different frame from
  the geometry. Storeys are now placed where their walls and columns actually stand, keeping the attribute spacing.
- A storey's plan lists only the elements under it in the spatial structure, including furniture and equipment
  placed in its rooms, read from `getSpatialStructure`
  instead of the `ContainedInStructure` relation, which some models leave unindexed.
- Moving or turning a BIM model with the placement editor re-projects its floorplans, so the plan lines and the
  Spaces layer follow the model instead of staying where it was. A second move from the same properties panel
  reports only its own change to `modelPlacement` watchers, not the total since the panel opened.
- The floorplan sketch preview never drew past its first point (three.js no longer grows an existing
  `BufferGeometry` in `setFromPoints`), so clicks looked ignored.
- Snap targets refresh when plan lines finish projecting mid-sketch.
- A BIM model's stored placement and project north are applied as it is added to the scene, not after the camera
  fit. Plugins reading the model on load (such as IFC space footprints) saw it unturned at the origin.
  `LoadModels.load` takes the placement as an optional third argument.
- Labels on the BIM viewer (markers, room tags) no longer draw over dialogs and popovers opened on top of it.
- Text a runtime-loaded plugin supplies in its manifest `messages` (a data page title and breadcrumb, dialog titles,
  viewer tab labels) showed the raw key, since only compiled-in manifests reach the i18n catalog. Lookups now fall
  back to the loaded manifest's messages in the active locale, then English.
- Chart legends (`ChartLegendContent`) wrap and truncate long labels, with the full label as a tooltip, instead of
  overflowing the chart container.

### Migration
- A `registryActions` override adds `installHere(slug)` and resolves `removePlugin` with `{}` (or `{ backup }`).
- A host that renders plugin BIM tools itself switches from `useBimViewer()` to `useBimToolHostProps()`.
- A host that serves the plugin runtime publishes `sdkCharts` as a loader (`() => import('@collabdt/core/plugins-sdk/charts')`)
  and regenerates its shims so `lazy` ones `await` it.
- Code that called `FloorplanTool.setNorthAngle` or `startPickNorth` saves `fileRotationZ` on the model's file
  instead, or calls `pickNorthLine()` and turns the model itself; read the angle off the file, not the tool.
- Calls to `addItemsProjectionByClass(drawing, modelId, ids)` become
  `addItemsProjectionByClassOccluded(drawing, components, modelId, ids)`.

## [0.13.3] - 2026-10-05.

### Added
- `apply()` and `remove()` on `usePluginDataset(id)` in `@collabdt/core/plugins-sdk/data`: the Datasets menu's
  own tick and untick for one of the calling plugin's `map.datasets`, so a plugin's own switch and the menu
  always agree. `apply()` shows a hidden dataset again rather than adding it twice.

## [0.13.2] - 2026-10-03.

### Added
- **`map.datasets` plugin capability.** A plugin lists a dataset in the Datasets menu and the map sidebar's
  Layers tab: under Live Data with `live: true`, otherwise under Organizational for the viewer's own
  organization. Core draws a `wms` or `geojson` `source`; without one, the plugin's own `map.layers` draws it.
  Types: `DatasetRegistration`, `PluginDatasetSource`, `PluginFeatureCollection` in `@collabdt/core/plugins-sdk`.
- `usePluginDataset(id)` in `@collabdt/core/plugins-sdk/data`: whether a plugin's dataset is applied and visible,
  so its layer and legend draw only while a user has it on the map.
- `Dataset.drawnByPlugin`: the slug of the plugin drawing a dataset, which core's open-data layers skip.
- `LegendRegistration.dataset`: names one of the plugin's `map.datasets`, and the legend then nests under that
  dataset's row in the applied-layers card, where the row's switch shows and hides the layer.
- `LegendRow.visible` and `LegendRow.onVisibleChange`: a row with the callback gets a switch.
- `controls` in a legend's `useLegend` result: the plugin's own inputs, rendered under its rows.

### Changed
- **Map legends live in the applied-layers card.** Plugin legends on the map stack inside the bottom-left
  applied-layers card, which now also appears when only a legend is active; the separate map legend card is gone.
  The BIM viewer keeps its `ViewerLegendHost` card.
- A legend flagged `unavailable` keeps its rows under the banner, so the last counts stay readable.
- A legend flagged `unavailable` also raises a warning toast (`MapLegend.feedUnavailableToast`), once per legend,
  so an unreachable feed is not just an empty layer.
- A time-enabled WMS dataset's play button, scrubber and legend image nest under its row in the applied-layers
  card instead of a separate floating card, styled with the UI kit. `WmsTimeControl` takes `initialTime`.

### Fixed
- Opening a plugin dataset's details in the Datasets menu no longer errors: the Url row falls back to
  `information`, and is left out when a dataset has neither.

### Removed
- **The built-in Live Weather Radar dataset** and `NEXT_PUBLIC_GEOMET_WMS_URL`. The Live Data tab lists only portals
  marked live and plugin datasets; the radar ships as the `weather-radar` plugin.

### Migration
- A deployment that relied on the radar enables the `weather-radar` plugin for its organizations.

## [0.13.1] - 2026-10-02.

### Added
- `ALWAYS_AVAILABLE_VIEWERS` in `@collabdt/core/core/utils/appContent`: the map, plugins and settings viewers,
  which every organization has whatever its `appContent` lists.

### Changed
- `resolveAppContent` always includes the map, plugins and settings viewers, not only the map.
- The organization setup form no longer shows a locked Map checkbox, so `map` is no longer submitted in
  `appContent`.

### Removed
- The `OrganizationConfig.viewerMap` message, which only labelled that checkbox.

### Fixed
- **The Plugins page and Settings open for every organization.** `isViewerAllowed` refused any viewer missing
  from a non-empty `appContent`. Organizations whose list predates `plugins` or `settings` saw the sidebar entry,
  but clicking it left them on the map, sometimes with the `?viewer=` parameter flipping back and forth.

## [0.13.0] - 2026-10-02.

### Added
- Shared plugin registry on the Plugins page, for the dev team. The host app answers `GET /api/plugins/registry`
  with `configured: true` for dev-team members only, and everyone else sees the page as before.
  - Each plugin's row shows its registry state (not published, update ready, published, registry ahead, name
    taken). Expanding a mounted plugin's row publishes it, or says why it can't.
  - A "Registry" tab lists the published registry plugins, including ones this organization has no copy of,
    with a Mine filter. Owners can remove a version or a plugin.
  - Platform admins get a "Visible to" column: a searchable organization picker that grants the latest version.
    The expanded row lists the organizations with access, pins each to a version or the latest, and revokes.
  - Publishing and removing a version or plugin each ask for confirmation. A retired version can be deleted for
    good, which frees its version number.
  - If the registry fails to load, the dev team sees the Registry tab with the reason instead of losing the tab.
  - After a registry write, the page re-reads the plugins shared with this organization and says what changed
    ("… is now shared with your organization", a re-pinned version, a revoked share), so nothing waits for a reload.
- New types in `@collabdt/core/core/components/viewers/plugins/types`: `RegistryPlugin`, `RegistryVersion`,
  `RegistryGrant`, `RegistryState`, `RegistryOrganization` and the `RegistryActions` port.
  `RegistryActions.setGrant(slug, organizationId, pinnedVersion)` takes `null` for the latest version.
- Promoting registry plugins between deployments by package file.
  - Each published version has an **Export** button that downloads `<slug>-<version>.cdtplugin.json`.
  - Platform admins get an **Import package** button on the Registry tab. Its confirmation shows the version,
    `hostApi` and sha256 before publishing.
  - `RegistryActions.exportPackage(slug, version)` and `RegistryActions.importPackage(pkg)` back them.
    They default to the host's `GET …/versions/<version>/package` and `POST /api/plugins/registry/import`.
  - A mounted plugin's publish strip has an **Export** button too, so a local build can be promoted without
    publishing it to the dev registry first. `RegistryActions.exportMountedPackage(slug)` backs it and defaults
    to the host's `GET /api/plugins/registry/mounted/<slug>/package`. It shows only where `canPublishFromDisk` is set.
  - `RegistryState.viewer.canPublishFromDisk`: publishing a mounted build is offered only when the host sets it,
    so staging and production never show it. If it is missing, publishing from disk is off.
  - `PluginRegistry` i18n keys `emptyImport`, `exportPackage`, `exportPackageLabel`, `toastExported`,
    `toastExportFailed`, `importPackage`, `importInvalidFile`, `importTitle`, `importDescription`,
    `importFacts`, `importConfirm`, `toastImported` and `toastImportFailed` (en/es/fr).
- `PluginsManager` takes an optional `registryActions` prop. It defaults to the host's `/api/plugins/registry/*` routes.
- `PluginListing.registryVersion`. A plugin shared with the organization through the registry shows a
  "Shared v{version}" badge in the Registry column.
- `@collabdt/core/plugins-sdk/semver`: `compareVersions`, `highestVersion` and `isValidVersion`, the semver rules
  the registry applies. Use them anywhere a version is compared, so the page and the host never disagree.
- Uninstalling a plugin asks for confirmation, from the expanded row and from the collapsed row's Install checkbox.
- `PluginRegistry` i18n namespace (en/es/fr), plus `PluginsPage.trustRegistry`, `tabInstalled`, `tabNotInstalled`,
  `tabNotInstalledHint`, `emptyNotInstalled`, `uninstallTitle`, `uninstallDescription`, `uninstallConfirm`,
  `cancel`, `columnPlugin`, `columnVersion`, `columnStatus`, `columnRun`, `columnInstall`, `columnEnable`,
  `columnVisibleTo`, `columnRegistry`, `visibleToCount`, `sortBy`, `toggleDetails`, `notInOrg`, `tabAll`,
  `tabRunning`, `emptyRunning`, `quickInstalled`, `quickOrgEnabled` and `quickUserRun`.
- Sortable Plugins table headers: Name, Status, Run, Install, Enable and Visible to cycle ascending, descending
  and unsorted.

### Changed
- **`ViewerNames.extensions` is renamed `ViewerNames.plugins`** (value `'plugins'`), so the Plugins page is
  `?viewer=plugins`. The host database renames the enum value in place.
- The Plugins page shows one compact row per plugin, expanded for its details and controls, so a plugin that is
  both in the organization and in the registry appears once. Tabs filter the rows into "All", "Running",
  "Installed", "Not installed" (admins) and "Registry" (dev team), each with a count.
  A collapsed row has a Run checkbox for everyone, Install and Enable checkboxes for organization admins, and a
  running plugin's name is bold. A Run checkbox the viewer can't change is disabled, with the reason as its
  tooltip. The Registry column appears only when some plugin has a registry state to show. The table always fits its
  container: when it is too narrow, the Version, Registry, Visible to, Enable, Install and Status columns drop in
  that order, leaving the name and Run, and their controls stay in the expanded row.
- `MountedPlugin.mountPath` is optional, and `MountedPlugin` gains `source` and `registryVersion`, because
  `/api/plugins/mounted` also lists registry plugins granted to the organization.
- The "Not installed" tab's hint covers plugins shared with the organization as well as mounted ones.
- `RegistryState.configured` is true only for the dev team. The type no longer suggests an organization admin
  gets a read-only registry, and `RegistryState.error` is documented as the dev team's load failure.
- The Plugins page says "install" instead of "add", to match the Install column. The button now reads
  "Install to organization", the status badge reads "Not installed", and `PluginsPage.trustHeading`,
  `trustWarning`, `toastInstalled`, `toastUninstalled`, `quickInstalled`, `tabNotInstalledHint` and `emptyAdmin`
  follow suit (en/es/fr).

### Removed
- `PluginsPage.intro`: the Plugins page no longer shows an intro line under its title.
- `PluginsPage.countPlugins`, which nothing rendered.
- `PluginsPage.sectionAvailable`, `sectionFound` and `sectionFoundHint`, renamed `tabInstalled`, `tabNotInstalled`
  and `tabNotInstalledHint` to match the tabs they label.

### Fixed
- The Plugins page no longer shows organization controls (Add to organization, Install, Enable, Let people
  choose) to roles that can edit the organization but not its plugins, such as User. They failed on save.
  Controls now follow the `PluginInstallation` and `PluginUserSetting` permissions only, as the API does.
- A Viewer is no longer told they can turn an optional plugin on or off themselves. New
  `PluginsPage.orgReadOnlyOnAskAdmin` and `orgReadOnlyOffAskAdmin` strings tell them to ask an administrator.

### Migration
- Replace `ViewerNames.extensions` with `ViewerNames.plugins`, and any stored or linked `'extensions'` viewer
  value with `'plugins'`.
- If you override Plugins page messages, rename `PluginsPage.sectionAvailable` to `tabInstalled`,
  `sectionFound` to `tabNotInstalled` and `sectionFoundHint` to `tabNotInstalledHint`, and drop `countPlugins`.

## [0.12.2] - 2026-09-28

### Changed
- `lucide-react` peer dependency raised from `>=0.500.0` to `>=1.45.0`, so plugins can name any icon up to 1.45
  by string (e.g. `Houses`). A name missing from the installed version still renders the `Puzzle` fallback.

### Migration
- Upgrade `lucide-react` to `>=1.45.0` in the consuming app.

## [0.12.1] - 2026-09-28

### Added
- The map viewer flies to the most specific location in its URL, in this order:
  `lat`+`lng` > `bbox` > `buildingId` > `address` > `site` > `municipality` > `countrySubdivision` > `country`.
  A level that is missing, invalid or unresolvable falls back to the next broader one.
- `@collabdt/core/core/components/viewers/map/utils/geocoding`: `searchPlace(level, name, context)` returns
  the first result restricted to that level's category (Pelias structured search, falling back to Nominatim),
  so `municipality=quebec` finds Québec City rather than the province. Parent values disambiguate: the country comes
  from `country`, else the `countrySubdivision` prefix (`CA-ON` → `CA`), else the organization. The first of up to five
  candidates that lies inside the requested subdivision wins, so `municipality=London&countrySubdivision=CA-ON` never
  lands in England. When no candidate fits, the map moves up a level.
- `@collabdt/core/core/components/viewers/map/utils/urlLocation/*`: `presentLevels`, `resolveLocationTarget`,
  `flyAndSyncUrl`, `writeLocationParams` and `useUrlFlyTo`.
- `handleLocationSelect` accepts an `onMoveEnd` option, called once the fly it starts has settled.

### Changed
- After a URL fly, a geocoder pick or a Location Settings pick, the URL is rewritten with the full location:
  `lat`, `lng`, `zoom`, `bearing`, `pitch`, `bbox`, and `country` / `countrySubdivision` / `municipality` /
  `address`. Every other param (`buildingId`, `site`, `viewer`, the BIM `camX`…`tarZ`) is left untouched, and commas
  stay literal (`bbox=w,s,e,n`, not `%2C`). Place names finer than the level flown to are removed. The geocoder no longer hardcodes
  `zoom=18`, and it now writes the URL even when the result has no municipality.
- A map URL without `lat`/`lng` starts from the organization's default view, then flies to its target.

### Fixed
- Map share links (`shareMapTool`, `useShareUrl`) start from the current URL and replace only the map-location
  params, so `buildingId` and the BIM camera survive sharing.
- A shared BIM camera (`camX`…`tarZ`) is applied even when a coordinate is `0`. It used to fall back to the
  default view.
- Changing `buildingId` (selecting a building or switching viewer) drops `camX`…`tarZ`, so one building's camera
  never positions another. `withBuildingId(params, id)` is exported from `viewers/bim/src/lib/buildingLocationParams`.
- Camera subdivision tracking no longer reverts the URL about a second after a fly. It writes `countrySubdivision`
  into the live URL with `history.replaceState` instead of `router.replace`, which used to re-render the page on the
  server on every subdivision change.

## [0.12.0] - 2026-09-26

### Added
- `@collabdt/core/core/utils/geo/wktToGeometry`: `wktToGeometry(wkt)` parses 2D WKT (Point, LineString,
  Polygon and their Multi forms; Z/M dropped) into GeoJSON, or returns `null` for EMPTY, collections and
  malformed text. Server-safe.
- `@collabdt/core/core/utils/geo/reprojectGeometry`: `createLonLatProjector({ sourceCrs, sourceProj4Def })`
  builds a projector to EPSG:4326 (a proj4 definition wins over the code; neither means lon/lat) and throws
  `UnknownCrsError` for a code proj4 does not ship. `reprojectGeometry(geometry, project)` returns `null` when
  a position lands outside lon/lat range. Server-safe.
- `DbFile` georeferencing and transform fields, all optional: `fileTransformX/Y/Z`, `fileRotationX/Y/Z`,
  `fileScale`, `fileSourceUp` (`SourceUpAxis`), `fileProjectedCRS`, `sourceProj4Def`, `mapConversionEastings`,
  `mapConversionNorthings`, `mapConversionOrthogonalHeight`, `mapConversionXAxisAbscissa`,
  `mapConversionXAxisOrdinate`, `mapConversionScale`, `pointCloudProjection`, `georeferenceSource`
  (`GeoreferenceSource`), `datasetProvider` (`DatasetProvider`) and `datasetSource`. The existing `x/y/z`,
  `bimRotation`, `scale` and `pointCloudTransform` fields are unchanged.
- Enums `DatasetProvider`, `SourceUpAxis` and `GeoreferenceSource`, also exported from `@collabdt/core/core/types`.
- `DbFile.countrySubdivision` (ISO 3166-2, e.g. `CA-NS`) and `DbFile.municipality`, both optional.
  An organizational dataset row that sets them fills the dataset's `countrySubdivision` and `municipality`,
  so the Layers tab's Subdivision and Municipality filters apply to it.
- `Dataset.viewport` (`DatasetViewport`, `{ minZoom }`, also exported from `@collabdt/core/core/types`) marks a
  dataset too large to load whole. The map fetches it per view with `getFeatures({ bbox, zoom })` after every
  settled pan or zoom, fetches nothing below `minZoom`, and shows a short "zoom in" or load-error toast. An
  organizational dataset row opts in with `minZoom` in its description JSON; its URL then gets `?bbox=w,s,e,n`.
- i18n namespace `ViewportDatasetNotice` (`zoomIn`, `loadFailed`) in en, es and fr.
- `viewers/shared/placement/fileTransform`: `readFileTransform`, `fileTransformPatch`, `hasFileTransform` and
  `FileTransformColumns`, the one mapping between a scene placement and the transform columns.

### Changed
- BIM and map placement now read and write the typed transform columns. Models, DXFs and fragment models
  persist `fileTransformX/Y/Z`, `fileRotationY` (yaw) and `fileScale`, and point clouds and splats persist all
  transform columns plus `fileSourceUp`. The map viewer's model scale is `fileScale`. `MapPlacementRecord.scale`
  is renamed `fileScale`.
- `readPlacement`, `readSplatPlacement` and `applyModelPlacement` take the transform columns instead of
  `pointCloudTransform` / `x`, `y`, `z`, `bimRotation`, and `placementPatch` returns column fields.
- `uploadFile` writes its `x`, `y`, `z` and `scale` arguments to `fileTransformX/Y/Z` and `fileScale`, and takes
  `sourceUp` in place of `pointCloudTransform`.

### Deprecated
- `DbFile.x`, `y`, `z`, `bimRotation`, `scale` and `pointCloudTransform`. Core no longer reads or writes them.

### Removed
- `PLACEMENT_VERSION` from `pointCloudPlacementStore`; the columns need no format version.

### Migration
- The host database needs the new File columns, backfilled from the legacy ones, before upgrading, or every
  placed file loads at the origin.
- Code that read `file.x/y/z`, `bimRotation`, `scale` or `pointCloudTransform` reads the matching
  `fileTransform*`, `fileRotationY`, `fileScale` or `readPlacement(file)` instead. A caller passing
  `pointCloudTransform` to `uploadFile` passes `x`, `y`, `z`, `scale` and `sourceUp`.

## [0.11.2] - 2026-09-21

### Added
- `PlacementTarget.applyDrag(object)`, an optional hook a target implements when a gizmo drag
  arrives in different units from its own placement. `PlacementCore` calls it in place of
  `apply(objectToPlacement(root))`. Targets that omit it are unaffected.
- `mapPlacementGeo` and `mapGizmoCamera` in
  `@collabdt/core/core/components/viewers/map/src/Placement/*`, the two pieces a placement gizmo
  needs on the map. `mapPlacementGeo` converts between a scene-space `PointCloudPlacement` and the
  `lat/lng/elevation/rotation` columns a map file stores; `mapGizmoCamera` rebuilds a real
  `PerspectiveCamera` from maplibre's per-frame clip matrix, so `TransformControls` and `Raycaster`
  can work inside a custom layer. Also `mapPlacementTarget` and `useMapPlacementTarget`, the map's
  `PlacementTarget`: unlike the BIM one it moves the layer's own anchor — the file's
  `lng/lat/elevation` — and returns the subject to the scene origin, because that is what a map
  file's columns store. Nothing renders a gizmo yet.
- `useFileIntake` in `@collabdt/core/core/components/viewers/shared/intake/useFileIntake` — one
  upload path for every viewer. It converts the kinds that need it, reports every phase through the
  shared task store, and writes whichever columns the caller's placement uses: `x/y/z` in a 3D
  scene, `lat/lng/elevation/rotation` on the map. `buildingId` is optional, so a map file can belong
  to no building, and point clouds route to an injected converter because they upload through a
  service rather than directly.
- `MarkerProgressRing` and `UploadProgressRing` accept a `tone`: `onPrimary` (the default, a filled
  pin) or `onSurface` (a light pin like the map's), so the ring is visible on both.
- `uploadFile` accepts `lat`, `lng`, `elevation`, `rotation` and `recordType`, and no longer requires
  a `buildingId`. Omitting it writes a record attached to no building.
- `partitionBySection(files)` in `ui/FilesManager/src/fileType`, the section bucketing both sidebars
  share. The BIM viewer's `partitionFileTab` now applies its own filter and delegates to it.
- `extensionOfName(name)` in `ui/FilesManager/src/fileType`, the lowercased trailing extension of
  a file name, keeping `.copc.laz` whole.

### Changed
- The map's File tab is split into the same four sections the BIM sidebar uses — BIM, Models,
  Point clouds and Files — instead of lumping models, scans and documents together under one
  Files list. Each section has its own add button, accepted types and progress bar. The BIM
  section carries the IFC logo and the point clouds section a point grid, so the three 3D
  sections are told apart at a glance rather than all showing a cube.
- **The map viewer uploads through the same code as the BIM viewer.** Adding a file to the map used
  to run its own presigned-upload with no progress reporting, and the sidebar sections each tracked a
  percentage of their own. All of it now goes through `useFileIntake` and the shared task store, so
  one upload drives the toast, the sidebar progress bar and the ring on the pin at once — the
  behaviour the BIM viewer already had. Uploads from the map also get organization-wide unique names,
  which they did not before.
- `useFileUploadWithProgress` is a thin wrapper over `useFileIntake`. Its surface is unchanged, and
  it gains a `existingNames` option. A failure now reaches the user as a toast naming the cause,
  and `onUploadError` receives an error naming the file rather than the transport failure.
- `useBimFileIntake` is a thin wrapper over `useFileIntake` that supplies a scene-space placement.
  Its surface and behaviour are unchanged.
- `pointCloudPlacementStore` moved to `viewers/shared/pointcloud/`; the BIM path re-exports it.
- `PlacementActionsCard` offers `view` and `download` as opt-in actions, and takes a `labels`
  map in place of `hideLabel` so a caller translates every entry it offers.
- The map places files and BIM models with the same stack as the BIM viewer: a right-click opens
  the placement card, and the chosen mode opens the shared transform gizmo with a panel of typed
  fields. The card offers only what the file can save, and never `download`, matching the BIM
  viewer's menu.
- The map's File tab sections are resizable, and a collapsed one shrinks to its header and sinks
  below the open ones.
- A finished placement on the map reports itself in a toast, the same message the BIM viewer
  already showed, through the new `usePlacementCommitToasts`.
- `PlacementPanel` lifts a worded axis caption above its field instead of overlaying it. `X/Y/Z`
  is unchanged; the map's `lng/lat/elev` no longer crops the value or sits on top of it.
- The upload ring sizes and places itself with inline styles rather than utility classes, so it
  draws at the pin's size in any consumer build. It is always a ring around the pin now: the `fit`
  prop and `MarkerRingFit` are gone. The map's file pin keeps its own outline under it, and is a
  circle again (`rounded-full`, not an arbitrary radius).
- A BIM model with no building can be put on the map, and one with nowhere to draw asks for a
  point: a double-click places it at that ground position and elevation, and links it to the
  building whose footprint it landed on. `PlaceOnMap` takes a `gesture`, reports the building it
  resolved, and writes elevation alongside the coordinates.
- Putting a BIM model on the map marks its row visible, so a viewer that gates loading on
  `isVisible` will load it.
- `useFileUploadHandler` files every upload the way the viewers expect: an IFC and the fragments it
  converts into carry the `bim-file` tag, and an upload is visible unless the caller says otherwise.
  The map's building popover passed neither, so a model uploaded there never loaded itself.
- `iconForFile` in `utils/fileIconsUtils` is the one rule for which icon a file gets. `getFileIcon`
  and the map's `FileIcon` were two overlapping tables that disagreed; both now read it, and each
  has gained what only the other knew: GIS vectors, energy files, the rest of the media extensions,
  and the openBIM sidecars. Where they disagreed, a loaded model reads as an axis rather than a box
  (the box is the BIM section's), a drawing as a drafting compass, and a spreadsheet as a
  spreadsheet rather than a table.
- The building popover always shows its BIM toggle, and a toggle that cannot be flipped says why:
  the building has no model yet, or its files could not be loaded. The row used to disappear
  entirely when that fetch failed. New `BuildingTools` keys: `noBimFile`, `bimFilesUnavailable`.
- A finished link says so: "Linked …" on success, and a failure says the model was placed but not
  linked rather than passing in silence. New `Placement` keys: `linkedToBuilding`, `linkFailed`.
- A right-click reaches a BIM model through the model itself. The invisible 40px square at each
  model's anchor is gone — a second model's square covered the first's, so that menu became
  unreachable. A BIM model is picked by the fragments engine, which is the only thing that knows
  its streamed geometry; `hitTestLayerScene` and `ndcOfEvent` in `viewers/map/utils/layerRaycast`
  are the shared raycast for a plain 3D model.
- A placement that lands on a building's footprint asks before it files the model under that
  building, in the dialog a delete uses. Linking is the default answer; declining places the model
  exactly where it was dropped and leaves it unattached. New `Placement` keys: `linkBuildingTitle`,
  `linkBuildingBody`, `linkBuildingConfirm`, `linkBuildingCancel`.
- `ConfirmDialog` takes `title`, `description`, `confirmLabel`, `cancelLabel` and `tone`, so a
  question that destroys nothing can use it without reading as a delete. Every field defaults to
  the delete wording, so existing callers are unchanged.
- The map's add-file tool records the terrain elevation under the double-click, and resolves the
  building under it, rather than placing everything at zero and unattached.
- A file placed with the map's add-file tool joins the store that draws its kind: a converted BIM
  model goes to the BIM store, so it appears on the map instead of being filed as a plain pin that
  nothing renders. The tool also stands the popovers down while its crosshair is up.
- The map's popovers close when the map is panned, orbited or zoomed under them, and
  `MapClickManager.setSuspended` silences them while another gesture owns the map — without it the
  popover a first click opened swallowed the second click of a placement.
- An animated model on the map offers the animation card in its menu, with the same clip, play and
  speed controls the BIM viewer has. A model with clips used to play all of them at once and had no
  controls at all; it now plays the first, as the BIM viewer does.
- `AnimationPanel` and `modelAnimation` moved to `viewers/shared/placement/`, where the new
  `applyAnimationTo` runs one clip at its speed for every viewer. The BIM paths re-export both.
- `SECTION_ICONS` and `iconForFile` in `ui/FilesManager/src/fileType`: one icon per file section,
  so the sidebars and the placement menus cannot disagree. The map's BIM and Models sections now
  read the same as the BIM viewer's.
- `TransformControls`' rotation rings draw as whole circles, matching the pickers that were always
  whole. The panel's yaw field stops at a full turn either way.

### Removed
- `MarkerProgressRing`'s `fit` prop and the `MarkerRingFit` type. The ring has one size.
- `EditPosition` and `EditPositionProps` from `viewers/map/src/MapLayers/src/EditPosition`. The
  map uses the same placement stack as the BIM viewer.
- The `BimEditPosition` and `EditFilePosition` i18n namespaces. Only `positionAcceptedToast` is
  still used; it moved to `Placement` and the rest went with the editor.

### Migration
- Replace `hideLabel="..."` with `labels={{ hide: '...' }}` on `PlacementActionsCard`.
- Replace `<EditPosition file=... mode=... />` with `<MapPlacementHost file=... is3D=... anchor=...
  preview=... onRepaint=... onDone=... />` from `viewers/map/src/Placement/MapPlacementHost`. The
  host owns the gizmo and the card; the caller supplies the anchor and a preview sink.
- `extractPositionAndRotation` moved to `viewers/map/src/Placement/mapPlacementGeo`.
- Read `positionAcceptedToast` from the `Placement` namespace.
- Drop `fit` from `MarkerProgressRing` and `UploadProgressRing`; the ring is always drawn around
  the marker.

### Added
- `Building.buildingGeometry`, an optional drawn outline, and the `BuildingGeometry` type: a
  WGS84 GeoJSON `Polygon`, outer ring first, every ring closed. Nothing writes it yet.
- `isBuildingGeometry`, `ringToBuildingGeometry` and `buildingGeometryToRing` in
  `viewers/map/src/MapLayers/src/BuildingLayers/buildingGeometry`. `isBuildingGeometry` is the
  write guard for a column Prisma types only as `Json`, and caps ring count and positions so an
  oversized payload cannot be stored.
- `@collabdt/core/core/components/viewers/shared/placement/*` — the placement editor's
  viewer-independent half, so a second viewer can drive the same edit. `PlacementCore` is the
  session engine with no OBC or world dependency, `TransformGizmo` is the three.js
  `TransformControls` wrapper behind a `TransformGizmoHost` (camera, canvas, scene, drag lock),
  `PlacementEvent` is the `OBC.Event` slice the core needs, and `usePlacementState` mirrors a
  session into React. `PlacementPanel`, `NumberField`, `placementTarget`, `placementCapabilities`,
  `placementAxes`, `uniformScale`, `markerActions`, `contextMenuGesture`, `placementToastMessage`
  and `objectTarget` now live here too.
- `PlacementPanel` accepts `positionLabels`, `positionSteps` and `positionDecimals`, so a viewer
  whose position is not scene metres can caption the row and give it a workable step. The map reads
  the row as lng/lat/elevation, where a tenth-of-a-metre step and three decimals are useless.

### Changed
- An uploaded file's name is now disambiguated against every file in the uploader's organization
  rather than only the target building's, so a second `tower.ifc` is stored as `tower (1).ifc`
  wherever it is uploaded. The BIM viewer still resolves scene objects to database records by
  name; organization-wide uniqueness is what keeps that resolution unambiguous.
- `BimState.editingBimModel` is now `editingBimModelId` and `BimState.bimModelName` is now
  `bimModelId`; both hold `String(file.id)`. The `EDIT_BIM_MODEL_BY_NAME` action is renamed
  `EDIT_BIM_MODEL_BY_ID`, and `REMOVE_BIM_FROM_MAP` takes `bimModelId`.
- `PlacementEditor` is now a thin OBC adapter over `PlacementCore`, and `GizmoController` a thin
  world-bound subclass of `TransformGizmo`. Both keep their existing surface and behaviour;
  `PlacementEditor` still owns the pivot raycast and pick-source registry, which need a world.
- `PlacementMode` is declared in `placementTarget` alongside `PlacementCapabilities`, and
  re-exported from `PlacementEditor` as before.

### Deprecated
- The `viewers/bim/src/Placement/*` paths for the modules listed above now re-export from
  `viewers/shared/placement/*`. They keep working this release.

### Fixed
- **A file whose name is already taken on the map now loads.** Adding the same IFC to two
  buildings left the second model invisible: the map's BIM layer keyed its maplibre layer, its
  fragments `modelId` and its live-edit records by file *name*, so the second model hit an
  `if (map.getLayer(name)) return` guard and was never created. Identity on the map path is now
  the file id throughout (`bim-model-<id>`). Dragging one of two same-named 3D models also moved
  the other, for the same reason, in `CustomModelLayer`.
- **A file added to the map no longer leaves a nameless ghost row in the sidebar.** When the
  re-read of the new record failed, `FileAdder` still dispatched `ADD_FILE` with an id-only
  object, which reached the store as a `DbFile` with no name, type or size. It now dispatches
  only the real record and otherwise lets the `files` revalidation bring it in.
- **The pin for a file being placed on the map now shows the upload ring and the file's own
  icon.** It rendered `LoadingSpinner` instead of an icon, inside a hard-coded 24px box that a
  36px pin and its ring overflowed, so the old spinner and a displaced ring were drawn at once.
  `FileIcon` no longer accepts `'uploading'` as an extension; pass the real one.

### Migration
- Rename the three BIM store members if you dispatch them directly: `editingBimModel` ->
  `editingBimModelId`, `bimModelName` -> `bimModelId`, `EDIT_BIM_MODEL_BY_NAME` ->
  `EDIT_BIM_MODEL_BY_ID`. All three now carry a file id as a string, not a file name. Note that
  `MapState` has its own unrelated `REMOVE_BIM_FROM_MAP` keyed on `modelId`, which is unchanged.
- Import the moved modules from `viewers/shared/placement/...`. `PlacementEditor`,
  `GizmoController`, `usePlacementSession` and `PlacementEditorHost` are unchanged and need no
  edit. `PlacementEditorSetup.createGizmo` is still optional; `PlacementCoreSetup.createGizmo`,
  its equivalent on the new core, is required because the core has no world to build a default from.


## [0.11.1]

> 0.11.0 was left staged on the registry by a failed publish and can never be claimed. This
> release carries its contents unchanged; no 0.11.0 exists on npm.

### Added
- A clipping plane can be turned into a drawing from the clipping tool's menu. The new view appears
  under Layers -> Drawings -> **Custom**, previews instantly, generates its lines on demand and
  exports to DXF like any elevation; deleting the source plane disposes it. `ElevationEntry` gains
  an optional `label` (a display name overriding the translated direction) and `planeKey` (a
  back-reference to the source plane), and `ElevationsTool` gains `addFromPlane(plane, label)`.
- `ClippingPlanes` now publishes its planes: a `planes` accessor returning `ClippingPlaneInfo[]`
  (`key`, `normal`, `point`, all copies), an `onChanged` event carrying the new list on every add,
  delete, undo/redo and drag, and `planeAtCursor()` for the plane under the pointer.
- `FloorplanTool.resetAll()` and `ElevationsTool.resetAll()`: building-scoped teardown that
  deactivates the view, disposes every drawing and resets the true-north angle, while keeping the
  tools subscribed to model load and delete so the same instance serves the next building.
- **Hide from view** in the BIM viewport right-click menu, for a loaded model, a DXF drawing, a
  point cloud or a splat. Each kind hides the way its own sidebar row does, and the visibility is
  persisted, so the row and the scene cannot drift apart.
- A **Splat budget** slider in the Gaussian splats settings panel, the splat analogue of the
  point budget. `SplatRenderSettings` gains `lodSplatCount`, and the new `SplatSettings.splatBudget`
  key is in all three catalogues.
- Gaussian splats are now placed with the crosshair on upload, like 3D models and DXF
  drawings, instead of always landing at the world origin. The position persists to the same
  `pointCloudTransform` column the placement gizmo already writes.
- In BIM placing mode, **Enter** drops the file at the world origin and **Escape** cancels.
  Escape previously worked only when re-placing an already-uploaded file, and there was no
  keyboard way to accept the origin.
- `uniqueFileName(name, existingNames)` in `@collabdt/core/utils` — the point-cloud-only
  `uniquePointCloudName` now delegates to it.
- **Gaussian splat support in the BIM viewer.** `.ply`, `.spz`, `.splat`, `.ksplat` and `.sog`
  files upload, render and place alongside the BIM model, using
  [Spark](https://sparkjs.dev) (`@sparkjsdev/spark`, MIT) as a new runtime dependency. Splats
  are a new `'splat-file'` type listed inside the existing **Models** sidebar section — no new
  section — and are moved, rotated and uniformly scaled with the existing placement gizmo.
  A `Gaussian splats` settings panel exposes per-splat opacity, detail (`maxSh`) and a debug
  tint, plus the renderer-wide 2D-splat mode and blur.
  New modules: `components/viewers/shared/splat/*`, `components/viewers/bim/src/Splats/*`,
  `components/viewers/bim/src/Placement/targets/splatTarget` and `useSplatTarget`.
- `PlacementEditor.registerPickSource()` / `unregisterPickSource()`, so more than one kind of
  scene object can offer itself to the placement raycast without the last caller of `setup()`
  clobbering the rest.
- **Loaded 3D models, DXF drawings and splats now hover and select in the BIM viewer**, the
  same as a fragment element, and a click on empty space clears the selection. A new
  `Selection` component takes ownership of the canvas pointer from the `Highlighter` (which
  gains an `ownsPointer` flag for exactly this handoff) and picks the nearest hit across
  fragments, scene objects and splats through one shared raycast. Point clouds are picked but
  deliberately excluded from hover and selection. New modules: `Selection/index.ts`,
  `Selection/sceneObjectHighlight.ts` (the cyan overlay for a model or drawing, reparented
  under its target so it inherits root motion and skeletal animation), `Selection/selectionState.ts`,
  `lib/pickAtPointer.ts` and `lib/highlightMaterials.ts` (the hover/selected materials shared
  between the highlighter and the new overlay).
- `BimSplats` gains `setHighlight()` / `highlightOf()`, tinting a splat for hover or selection
  without disturbing the recolor the user picked, and `boundsOf()`, its world-space bounding
  box derived from the splat's own centres (`SplatMesh` has no geometry for `Box3.setFromObject`
  to walk).
- **The properties panel now shows the selected model, drawing or splat's file record** as an
  Identity Data group (name, type, extension, size, upload date, description) and an editable
  Position section (position, rotation, and scale where the target supports it), reusing the
  same placement gizmo as the sidebar. The element list now sits below the property groups.
  New modules: `propertiesMenu/src/fileIdentityGroup.ts`, `propertiesMenu/src/PositionSection.tsx`
  and `Placement/placementAxes.ts`. New `PropertiesMenu` i18n namespace in `en`, `es` and `fr`.
- Fit now frames the selected splat or object instead of falling back to the whole scene.
- **An attribution control in the BIM viewer**, crediting Three.js, That Open Company, Potree
  and Spark with a link to each project, behind a `Powered by:` label that `useIsMobile()`
  drops below 768px to keep the pill off a phone's viewport. It is a copy of MapLibre's
  compact attribution control — same geometry, icon, typography and bottom-right placement —
  so the two viewers credit their dependencies identically. New module
  `components/viewers/bim/src/BimAttribution` and a new `BimAttribution` i18n namespace in
  `en`, `es` and `fr`. The That Open renderer's own logo is switched off now that the control
  carries the credit.

### Changed
- Turning a clipping plane into a drawing is now an explicit two-step pick. The clipping menu item
  appears once at least one plane exists, arms a picking mode with an on-screen instruction, and the
  next click on a plane creates the drawing; Escape cancels. The **Custom** tab under Layers ->
  Drawings only appears once a custom drawing exists, and a custom drawing can be renamed from its
  row — the name is session-only and reaches the DXF export. `ElevationsTool` gains
  `rename(id, label)`, and `ViewSectionList` gains optional `renameLabel` / `onRename` props.
- The BIM viewer's empty-state card now offers every 3D file type — BIM model, point cloud, splat,
  3D model and CAD — instead of `.ifc` and `.frag` alone, and routes the picked file through the
  same intake as the sidebar, so a point cloud lands in the point-cloud path and a model in the
  model path. The accept list is generated from `ACCEPT_FOR_TYPE`, not hand-written.
- The empty-state card is shown only when a building holds no 3D file at all. A building with a
  point cloud or a 3D model but no BIM model now opens straight into the scene.
- Opening a floorplan no longer waits for its vector lines. Activation now stops once the model is
  recoloured, clipped and framed, which is immediate; the lines are generated by a new **Generate
  lines** action on the active drawing card, and a storey whose lines already exist still shows them
  at once. `FloorplanTool` gains `generateLines(id)`, and `ViewSectionList` gains the optional
  `generateLinesLabel` / `canGenerateLines` / `onGenerateLines` props.
- Opening an elevation no longer waits for its vector lines either. The clipped model is shown
  immediately as the preview and the lines come from the same **Generate lines** action;
  `ElevationsTool` gains `generateLines(id)`. The whole-model cull moved out of activation and into
  the line pass, where it belongs — it exists so the projection paints onto an empty scene.
- Section-box drag handles are now coloured by axis — X red, Y green, Z blue, following
  three.js's own axis convention — instead of all six being blue. The wireframe shell is
  unchanged.
- The BIM model now starts loading before point clouds, splats, 3D models and DXF drawings.
  The others still load in parallel with each other, they just no longer compete with the
  fragment fetch for the first bytes. `BimState` gains `fragmentsStarted`, with the
  `SET_FRAGMENTS_STARTED` action.
- `resolveViewportTarget()` takes a `splat` hit and can return `kind: 'splat'`.
- `BimState` gains `splatIds`, with the `SET_SPLAT_IDS` and `TOGGLE_SPLAT` actions.
- `BimState` gains `sceneSelection`, with the `SET_SCENE_SELECTION` action; `SelectionSync`
  publishes it alongside the existing fragment `selection`.
- `FragmentHit` gains an optional `localId`, so a fragment pick can carry which element was hit.
- `useViewportContextMenu()` now requires a `splatIds: string[]` third argument, the store's
  splat-visibility list, so it can close the menu when its splat is switched off.
- Splat placements persist to the existing `File.pointCloudTransform` column, whose shape
  already matched. No schema change.
- The canvas shows a crosshair cursor while "pick pivot" waits for its double-click, for every
  kind of placement target rather than splats alone.
- Gaussian splats now build a level-of-detail tree. `SparkRenderer` enabled LOD already, but
  the meshes never opted in, so there was nothing to traverse; they are now created with
  `lod: true`. Left unset, the budget stays Spark's own per-device target (500K on WebXR up
  to 2.5M on desktop) rather than a hard-coded constant.
- `camera-controls` (`>=3.1.2`) is now declared as an optional `peerDependency`. It was always
  required at runtime by `@thatopen/components`, which imports it directly; core just never said
  so, and a clean install without it fails to load the BIM viewer.

### Migration
- A consumer that installs `@thatopen/components` must also install `camera-controls`. Package
  managers that warn on unmet peers were already asking for it, so most deployments already have
  it and need no change.
- `SplatRenderSettings` gains an optional `lodSplatCount`. `settings()` now reports the budget
  in force rather than `undefined`, so a consumer reading it back gets Spark's per-device
  default until something overrides it. No action needed unless you assert on the exact object.
- The pin for a file that is still uploading now draws a ring that fills to the upload
  percentage, with its own icon in the middle, instead of an indeterminate spinner. Phases that
  report no percentage (conversion) spin a short arc, so the ring never sits frozen at 0%.

### Migration
- The `BimLoadingState.noBIMLoaded` message key is renamed to `BimLoadingState.no3DLoaded`, and
  `BimLoadingState.helpText` is reworded. A deployment overriding either key must rename its
  override.

### Changed
- Every placement edit now reports itself the same way, whatever the object is. A finished move,
  rotation or scale raises a toast naming the action — "Moved", "Rotated", "Scaled" — for 3D models,
  DXF drawings, point clouds and splats alike; models and drawings previously saved and failed in
  silence, while clouds and splats each carried their own copy of the toast and always said
  "position" whichever handle you had dragged. A Done that moved nothing, and a Cancel, now write
  nothing and say nothing. `PlacementEditor.accept()` and `cancel()` return a promise, skip a
  commit that would store what is already stored, and trigger `onCommitted` once the write settles,
  with an added `ok` telling success from failure. The `Placement.saved` message is replaced by
  `movedFile`, `rotatedFile` and `scaledFile`.

### Fixed
- A 3D model's or DXF drawing's scale now survives a reload. It is stored in `File.scale`, which
  nothing was writing: the placement gizmo committed only position and yaw, the upload card's scale
  was dropped on confirm, and the API adapter left the column out of every file it returned, so a
  scaled object came back at 1 (or, for a DXF, at its millimetre default). Point clouds and splats
  were never affected — they carry their scale inside `pointCloudTransform`. `uploadFile` takes an
  optional `scale`, and `useBimFileIntake().submit` takes it as a third argument, routing it into
  the transform for a splat and into the column for everything else.
- The 3D model now follows the camera into a floorplan or elevation instead of staying frozen behind
  the drawing at a viewpoint that could not line up with it. The effect composer's base and
  ambient-occlusion passes keep the camera they were built with, so switching the world camera to an
  orthographic projection left them shading the scene through the perspective camera the controls no
  longer drive, while the edge pass read the live camera and drew its lines somewhere else entirely.
  The composer is now repointed at the world camera whenever the projection changes.
- Entering a floorplan or elevation no longer leaves the 3D view frozen where it was. camera-controls
  advances an animated move only on rendered frames and the BIM renderer draws on demand, so the
  camera transition never ran and its promise never settled — which also left activation awaiting
  `fitToBox` forever, so the drawing's progress bar never finished. Camera transitions in the drawing
  views now keep the renderer awake until they complete, the way walk mode already did.
- A file hidden from the BIM viewport right-click menu now shows as hidden in the sidebar's file
  list. The list's row state kept a local toggle forever, so a visibility change written by anyone
  else was ignored for any row it had already seen.
- The model now lines up under a floorplan's or elevation's lines. First Person navigation and an
  orthographic lens each refuse the other — `CameraNavigation.canUse` rejects First Person while
  orthographic, and OBC's `ProjectionManager.setOrthoCamera` returns silently while in First
  Person — so opening a drawing from walk mode left the camera in perspective. Aimed straight down
  it draws the flat projected lines correctly while giving the model receding faces, which read as
  the two being misaligned. A drawing view now leaves First Person through `CameraNavigation`
  (so its walk loop and published state stay in step, rather than being changed behind its back),
  verifies the projection actually switched, restores the previous mode on exit once the lens is
  back to perspective, and warns instead of silently drawing a perspective plan.
- Floorplan and elevation drawings no longer stay in the scene after switching buildings without
  first exiting the view, including when a drawing is still being generated. Nothing was scoped to
  the building: the viewer's components outlive it, and freeing a drawing depended on a model-delete
  event that an in-flight projection could race past, orphaning a finished drawing that no teardown
  path could still reach.
- A building with no BIM model could only be given `.ifc` and `.frag` files from the viewer's
  empty-state card, which was the only upload affordance it offered.
- The BIM model is visible again behind a floorplan or elevation drawing, so the white slab fill and
  the grey cut regions read under the lines. Hiding every 3D root also hid the fragment models,
  which *are* the drawing's fill; point clouds, splats and loaded 3D models are still hidden.
- A floorplan's projected lines no longer pick up the ceiling of the storey below. The cut volume
  was 3 m deep from a plane 1.5 m above the floor, reaching a metre past the lower clip plane; it
  now bottoms out exactly at that plane, and the two are derived from shared constants so they
  cannot drift apart again.
- Dragging the placement gizmo while placing a freshly uploaded file now updates the rotation,
  position and scale fields live. The gizmos on the upload path never emitted a change back into
  the placement card, so the numbers and the object diverged until Enter or Escape. Re-placing an
  already-uploaded file was already correct and is unchanged.
- **Fit** now frames a selected gaussian splat instead of the whole scene. Switching splats to
  Spark's LOD moved every splat centre into `lodSplats`, leaving `getBoundingBox` reporting an
  empty box, so `BimSplats.boundsOf` returned null and the camera fell through to fitting
  everything. Bounds are now read from the LOD centres when the mesh's own array is empty, and an
  empty box is no longer cached.
- The 3D scene no longer shows through a floorplan or elevation drawing. The BIM model was only
  clipped to a slab-thick band rather than hidden, and point clouds, splats and loaded 3D models
  were not touched at all, so all of it stayed on screen behind the drawing — plainly in
  perspective once the camera moved. `ChromeController` now hides every piece of 3D content while
  a drawing is active and restores exactly the visibility each root had on exit, alongside the
  cursor, highlighter, gizmo and lighting it already managed. The drawing carries its own cut
  lines and fills, so the plan itself is unaffected.
- Clipping planes and the clipping box now cut gaussian splats, which previously ignored
  them. Splats render through Spark's own shader, outside three.js's clipping pass, so the
  cut is applied with Spark's `SplatEdit` signed-distance fields; splat meshes are now
  created with `editable: true`. One scene-level edit cuts every splat, including any loaded
  after the planes were set. `SplatEngine` gains `setClippingPlanes(planes)`: Spark collects
  an edit by `instanceof`, so the edit has to be built from the same dynamically imported
  copy of Spark the loader already owns. The planes are reconciled by value once per frame,
  not on `onClippingPlanesUpdated` alone — OBC drags a section plane by mutating the same
  `THREE.Plane` in place and fires no event, so anything holding a reference follows for free
  while a snapshot silently freezes. Unchanged planes early-out, so the per-frame cost is a
  string compare.
- Deleting from the viewport context menu now unloads the file from the scene and reports the
  delete, matching the sidebar. The menu deletes four kinds of target but only ever removed the
  one held by the scene-object registry, so a BIM model, point cloud or splat stayed on screen
  after its record was gone; it also showed no success toast. Both paths now go through one
  `useSceneUnload()`.
- The hover and selection highlight on an animated 3D model no longer freezes at the bind pose
  while the model moves. The overlay is a clone, so a node an `AnimationMixer` drives left it
  behind; each cloned mesh now claims its source's world matrix before it renders.
- Adding a 3D model or splat from the sidebar now opens the placement crosshair, the same as
  adding it from the toolbar. The two entry points had separate implementations and only the
  toolbar consulted the placement rules; both now route through one shared decision.
- The "add file" card reappeared after dropping a file into the scene. Finishing a placement
  cleared the tool but not the panel's own adding mode, so the drop target came straight back.
- A file still uploading now shows a spinning placeholder pin rather than its final icon, and
  a splat's placeholder is removed once the real splat takes over.
- Loaded 3D models now cast and receive shadows, like BIM elements. Flat DXF drawings and
  scene markers are deliberately excluded. Gaussian splats and point clouds still cannot cast
  shadows — they render outside three.js's shadow pass.
- The BIM viewer's grid no longer appears and then disappears while the scene loads. It is
  created hidden; the Settings toggle turns it on.
- Uploading a file whose name is already taken now stores it as `plan (1).dxf` instead of a
  second `plan.dxf`. Duplicate names previously bound scene objects to the wrong database
  record, because placement and the viewport menu resolve an object to its file by name.
- The viewport context menu stayed open, still anchored to a stale screen position or file,
  after a camera move, a file deletion, a file being hidden, or pressing Escape. It now closes
  on all four.
- A splat uploaded while the viewer was open stayed switched off until a reload. The seed only
  ran once per building, so a file that appeared afterwards was never added to `splatIds`; the
  reconcile now claims each splat id once and switches on any that arrives visible.
- Splats failed to load with `Unknown file type`. Assets are stored under an extensionless
  UUID, so Spark could not infer a decoder from the download URL and the streaming decoder was
  built before any bytes arrived. The type now comes from the file's `extension` column.
- "Edit position" on a splat switched it off instead of on: it asked the registry whether the
  splat was loaded, then dispatched `TOGGLE_SPLAT`, so a splat that was on but still loading
  was toggled away. It now asks the store, which is what the scene reconciles from.
- The viewport context menu could not place a splat — it had no `'splat'` branch, so it built
  a model target whose object lookup never resolves a splat and the gizmo never appeared.

### Removed
- **Download** is gone from the BIM file rows and the viewer context menu — it is no longer offered
  for plain files, loaded models or splats. Download remains available elsewhere in the files UI.
- `dropsAtOrigin` from the placement capabilities module. It was unreferenced, and its claim
  that splats are origin-only no longer describes the viewer.

### Migration
- `resolveViewportTarget()` now requires a `splat` property on its input. Pass `splat: null`
  where there is no splat pick.

## [0.10.1] - 2026-09-11

### Security
- **`maplibre-gl` is now required at `^6.9.0`, which closes CVE-2026-85061 (CVSS 9.6).**
  `DOM.sanitize()` in every version up to and including 6.4.0 walked the live `NamedNodeMap`
  returned by `elem.attributes` while removing entries from it, so the indexes shifted and an
  adjacent dangerous attribute was skipped. Two consecutive ones let an `onload` or `ontoggle`
  survive sanitization and run when the attribution control wrote the string into `innerHTML`.
  Attribution text comes from the style document, so any deployment that renders a third-party
  or user-supplied style was one map load away from script execution in the viewer's session.
  Fixed upstream in 6.4.1.

### Added
- **Overlapping map features now open one popup with a switcher instead of only the topmost.**
  Clicking where several interactive layers overlap collects every hit into a `popupStack`
  on the map store (`SET_POPUP_STACK`, `SET_POPUP_INDEX`) and renders them through a single
  `MapPopupStack`, with a `‹ 2 of 5 · Building ›` header when there is more than one. Entries
  are ordered by `MapLayerClickPriority`, deduplicated by id and capped at 10 per click.
  Clusters contribute one entry listing their contents with a zoom-to-expand button. New
  `MapPopupStack` message namespace in `en`, `es` and `fr`.
- `PopupEntry` and `PopupStack` in `…/types/map`, the descriptor a layer returns from its
  click resolver.
- An optional `header` slot on `Sensor`, `Comment` and `MapFeaturePopoverMenu`, so the popup
  switcher renders inside the body's own card. The slot also carries the popup's single close
  button: a body that receives a `header` hides its own, so every map popup closes the same way.
- **A 3D-buildings toggle in the map settings panel.** New `show3dBuildings` on the map store
  (default `true`) with an `UPDATE_SHOW_3D_BUILDINGS` action, a `BuildingVisibility` control
  under Map Style, and a `MapCustomization.buildings3d` message in `en`, `es` and `fr`.
  Switching it off hides the layer, which also takes it out of hit-testing.
- `TERRAIN_SPEC` from `…/map/utils/mapStyleSpec` and `SUBDIVISION_LINE_OPACITY` from
  `…/map/src/MapLayers/src/CountryLayer`, so a consumer overriding either can reuse the same values.
- `writeModelMatrix` in `@collabdt/core/core/components/viewers/map/utils/modelMatrix` builds the
  model-to-mercator matrix for a three.js custom layer, replacing the
  `map.transform.getMatrixForModel` that maplibre 6 removed. It writes into a caller-owned
  `Matrix4` so a render loop allocates nothing.

### Changed
- `resolveBounds` (`…/viewers/map/utils/validateBounds`) now returns flat bounds
  `[minLng, minLat, maxLng, maxLat] | undefined` instead of `LngLatBoundsLike`, normalising a
  nested `[[minLng, minLat], [maxLng, maxLat]]` input to that shape. Nested bounds and
  `LngLatBounds` instances are not assignable to the map's `maxBounds` prop under
  `maplibre-gl@6`. Its `fallbackBounds` parameter takes the same flat tuple.
- **`SiteContextMenu` is renamed `SiteMenu`**, along with its file, its props type and its
  i18n namespace. It is anchored by the map popup rather than the cursor, so the
  "context menu" name was misleading; its `x` / `y` props are gone with the fixed
  positioning they drove. See Migration.
- **`MapClickManager.register` now takes a `PopupResolver` that returns `PopupEntry[]`, not a
  side-effecting `ClickCallback`.** Clicks collect entries from every layer that was hit rather
  than stopping at the highest-priority one, so `MapLayerClickPriority` orders the stack instead
  of deciding which single layer wins. `registerLegacy` keeps the old callback contract for
  handlers that own their own UI, and `MapLayerClickPriority.ActiveTool` is still exclusive:
  a click while a tool is active opens nothing. See Migration.
- maplibre 6 is ESM-only and no longer inlines its tile-parsing worker the way 5 did; the
  worker now ships as a separate `maplibre-gl-worker.mjs` chunk that has to be resolvable at
  runtime. See Migration.
- **`maplibre-gl` moves from `^5.0.0` to `^6.9.0` in `peerDependencies`.** A consumer has to
  upgrade in lockstep; the new range cannot be satisfied by any release still carrying the
  advisory above.
- **`react-map-gl` moves from `^8.0.0` to `^8.1.3` in `peerDependencies`.** maplibre 6 removed
  the internal `map.transform` property — `Map` now composes a `Camera` instead of extending it —
  and react-map-gl read it on every camera event. Versions below 8.1.3 therefore throw
  `Cannot read properties of undefined (reading 'center')` on any pan, zoom or `flyTo`; 8.1.3
  reads the public getters instead.
- **The country-subdivision border fades out above zoom 9 and stops drawing at 10.** The
  subdivision fill is unchanged and still hit-tests at every zoom, so camera tracking and hover
  keep resolving `countrySubdivision` with no border on screen.
- Map-level pointer listeners use `mouseout`. In maplibre 6 `mouseenter` and `mouseleave` are
  layer-scoped events and require a layer id, so they never fired when bound to the map itself.

### Fixed
- **Streets no longer draws buildings twice.** Basemaps such as maptiler `streets-v2` extrude
  the `building` source-layer themselves, so the basemap's own extrusion is dropped before
  `maptiler-3d-buildings` is added and only ours renders.
- **Terrain is removed while the globe projection is active.** The globe has no fog matrix, so
  maplibre logged `calculateFogMatrix is not supported on globe projection` and drew a terrain
  pass that produced nothing. Terrain is restored when the map returns to mercator.
- `MapHoverManager.destroy()` removed a `mouseenter` listener it had never registered, leaving
  its `mousemove` handler bound to the map for the life of the page.

### Removed
- The `global-borders-region` layer. Its `admin_level` 3–4 lines drew a second province border
  on top of the subdivision outline; the subdivision layer is the org-coloured, hover-aware one,
  and `global-borders-country` still draws country outlines.

### Migration
- A caller of `resolveBounds` that relied on its nested input coming back unchanged now receives
  the flattened equivalent, and a `fallbackBounds` passed as a nested array or a `LngLatBounds`
  must be written flat.
- Rename any import of `SiteContextMenu` to `SiteMenu` (the file moves from
  `SiteContextMenu.tsx` to `SiteMenu.tsx`, and `SiteContextMenuProps` becomes `SiteMenuProps`).
  Drop the `x` / `y` props. A message catalog that overrides the `SiteContextMenu` namespace
  must rename that key to `SiteMenu`, or its overrides fall back to the bundled strings.
- **A custom map layer that called `mapClickManager.register` must return `PopupEntry[]`
  instead of opening its own `<Popup>`.** Build the descriptor in the layer so `render` keeps
  that layer's state and hooks:
  ```ts
  mapClickManager.register(LAYER_ID, MapLayerClickPriority.BuildingLayersClickPriority,
    (e, hits) => hits.map(feature => ({
      id: `${LAYER_ID}:${feature.id}`,
      layerId: LAYER_ID,
      priority: MapLayerClickPriority.BuildingLayersClickPriority,
      title: feature.properties.name ?? 'Feature',
      coordinates: [e.lngLat.lng, e.lngLat.lat],
      render: header => <MyPopupBody header={header} feature={feature} />,
    })))
  ```
  `render` receives the stack's switcher bar and must place it **inside** its own card, so
  per-card chrome (the sensor ring, a coloured border) wraps the bar too. `Sensor`, `Comment`
  and `MapFeaturePopoverMenu` take it as a new optional `header` prop.
  `id` is the dedup key, so a layer drawn as several maplibre layers (fill + outline) must
  produce the same id for the same feature. A body that reads live data should render a
  component rather than capture values in the closure, which is built once per click.
  Registrations that open their own UI and consume the click — an active tool, for example —
  move to `registerLegacy` with no other change.
- Upgrade `maplibre-gl` to `^6.9.0` and regenerate your lockfile in the same commit. Bumping
  `package.json` alone leaves the vulnerable version resolved and the advisory open.
- Upgrade `react-map-gl` to `^8.1.3` at the same time. The two are not independent: maplibre 6
  with react-map-gl 8.1.1 or earlier crashes on the first camera movement.
- **Call `setWorkerUrl()` once, at application startup.** maplibre 6 loads tile parsing from a
  separate worker chunk, and under a bundler `import.meta.url` does not resolve into the module
  graph, so its own `defaultWorkerUrl()` returns an empty string and no tiles load. The URL is
  bundler-specific, so this package does not guess it. On Next.js, copy both
  `maplibre-gl-worker.mjs` and its sibling `maplibre-gl-shared.mjs` out of `maplibre-gl/dist`
  into `public/maplibre/` from a pre-build script, then point at the served path:
  ```ts
  import { setWorkerUrl } from 'maplibre-gl'
  setWorkerUrl('/maplibre/maplibre-gl-worker.mjs')
  ```
  The worker imports that sibling on its first line, and Turbopack does not emit it beside a
  hashed worker asset, so the `new URL('maplibre-gl/dist/maplibre-gl-worker.mjs',
  import.meta.url)` form that works under plain webpack fails there. Vite instead wants
  `import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'`.
- maplibre 6 drops its default export. `import maplibregl from 'maplibre-gl'` becomes
  `import * as maplibregl from 'maplibre-gl'`, and the same for `import type`.
- `map.transform.getMatrixForModel` is gone. A custom layer that builds its own model matrix
  should call `writeModelMatrix(out, lngLat, altitude)` instead.
- A map-level `map.on('mouseleave', fn)` or `map.on('mouseenter', fn)` must become
  `map.on('mouseout', fn)` / `map.on('mousemove', fn)`, or pass a layer id to keep the old event.

## [0.10.0] - 2026-09-10
### Added
- **The File tab's sections can be reordered by press-and-hold.** Holding a section header
  (icon + title) for 400ms lifts it; dragging moves it between the other sections and
  releasing commits the new order. `Alt+ArrowUp`/`Alt+ArrowDown` on a focused header does the
  same from the keyboard, and `Escape` abandons a drag. The order lives in `MenusState` as
  `fileTabSectionOrder`, so it survives tab switches for the session but not a reload.
  New `SET_FILE_TAB_SECTION_ORDER` action; a payload that is not a permutation of the four
  sections is ignored rather than dropping a section from the tab.
- `CollapsibleSection` takes `dragHandleProps` and `isReordering`, and its header is now a
  focusable `role="button"` that toggles on Enter/Space.

### Changed
- **Empty File tab sections collapse and sink to the bottom.** A section with no items starts
  closed and sorts below the populated ones, keeping its relative order; opening one keeps it
  open, and it returns to its own slot once it holds a file.
- The File tab's default section order is now BIM, Point clouds, Models, Files.

### Fixed
- **A `.las`, `.laz` or `.e57` added through the BIM viewer's Add to BIM toolbar was never
  recognised as a point cloud.** The tool had its own upload path that wrote every file as
  `type: 'bim-file'` through the generic presigned route, so a `las`/`laz` got no point cloud
  record and no conversion job, and its row was filed under Models. `e57` was in neither the
  point-cloud nor the surveyed extension set, so it was offered click-to-place instead of
  dropping at origin. The same blanket `type: 'bim-file'` also filed placed PDFs and images
  under Models. `useFilePlacement` now routes every upload through the same `useBimFileIntake`
  hook the rest of the BIM viewer uses, and its own `toast.loading` spinner is gone in favour of
  the shared upload progress bar.
- File classification reads the extension before the stored `type`, so rows the old path
  mis-stamped re-file themselves correctly with no backfill.
- **A point cloud created through `/api/point-cloud` never appeared in the BIM viewer.**
  Classification was by extension alone, and the converter records no extension.
  `isPointCloudFile` now accepts either signal — `type === 'point-cloud-file'` or a cloud
  extension — matching what `BuildingsTools` already did, so existing rows need no backfill.
  The BIM branch of the File tab likewise accepts `type === 'bim-file'` alongside ifc/frag.
  Separately, the source format now travels from the picker through the proxy to the
  converter, which stores it on the record and in the object key, so an E57 keeps its
  extension for the worker to read.

- **A plugin tool that sets `stayActive` now keeps working after its panel is closed.**
  The plugin host put a plugin's whole component inside the toolbar dropdown, and a
  dropdown throws its contents away when it closes — so the plugin's cleanup ran and
  whatever it had added to the map was removed. Core's own stay-active tools were never
  affected, because they keep their work in the component the toolbar mounts and put only
  menu items inside the dropdown. A stay-active plugin now gets a panel the host owns:
  the plugin stays mounted and only the panel around it is hidden while closed.
  `ToolbarSubmenu` is unchanged, so every other tool behaves exactly as before, and
  plugin tools that do not set `stayActive` keep the existing dropdown. No plugin needs
  editing to pick this up.

### Added
- **Point clouds are uploaded and converted from the BIM viewer's File tab.** The Point
  Clouds section gained an upload button, an upload progress bar and a conversion progress
  bar, plus per-row recovery for the two ways the pipeline fails: re-run conversion when the
  object uploaded but never converted, and re-upload when the upload itself died.
  New `viewers/shared/pointcloud/pointCloudConversion` holds `createPointCloud`,
  `startConversion` and `watchConversion`; `viewers/bim/src/PointClouds/usePointCloudIntake`
  drives the state machine. `createPointCloud` takes the source extension as its second
  argument, ahead of `buildingId`.
- **E57 is accepted alongside LAS and LAZ.** Rendering an E57 also needs the converter
  service to transcode it, which ships separately.
- **A camera tool for the BIM viewer**, in the Settings tab rather than the toolbar, split
  per control the way the existing settings blocks are — `NavigationMode`, `WalkSettings`,
  and a `useCameraNavigation` hook both share:
  `CameraNavigation` exposes orbit and walk navigation modes, a walk speed, and an elevation
  lock with the height editable in metres. Movement is WASD or the arrow keys, with Q and E
  for down and up; deliberate vertical input re-bases the lock rather than being cancelled by
  it. Walk mode is refused under an orthographic projection and falls back to orbit if the
  projection changes mid-walk.
- An octree bounding-box toggle in the BIM point cloud settings, via a new
  `showBoundingBoxes` field on `PointCloudAppearance`.
- `isPointCloudFile`, `isPointCloudExtension`, `POINT_CLOUD_ACCEPT`,
  `POINT_CLOUD_EXTENSIONS`, `stripPointCloudExtension` and `uniquePointCloudName` in
  `viewers/bim/src/PointClouds/pointCloudFiles`.
- i18n keys in the `PointCloudManagement`, `PointCloudSettings` and `CameraSettings`
  namespaces, plus `FileItemComponent.addModelTitle` and `ViewerSidebar.resizeSectionsLabel`,
  for en, es and fr.
- **`FileType`**, the file taxonomy — `bim-file`, `point-cloud-file`, `3d-file`, `cad-file`,
  `media-file`, `document-file`, `file` — with `typeOfFile`, `typeOfRecord`,
  `EXTENSIONS_FOR_TYPE`, `ACCEPT_FOR_TYPE` and `SECTION_FOR_TYPE` in
  `ui/FilesManager/src/fileType`. `3d-file` is exactly what `ModelManager` can load — `glb`,
  `gltf`, `obj`, `fbx`, `dae` — and every 3D check in the BIM viewer now derives from it, so
  the picker cannot advertise a format the loader refuses. `3ds`, `ply` and `stl` are not in
  it and classify as plain files.
- **COPC** (`.copc.laz`) is accepted for upload. A COPC file is a LAZ 1.4 file, so
  PotreeConverter reads it directly; `normalizePointCloudFormat` tells the converter `laz`.
- **One shared upload progress bar** for every file kind and both phases — `converting` and
  `uploading` — rendered in both the toast and the destination sidebar section:
  `UploadProgressBar`, the `uploadProgress` task store, and `useBimFileIntake` as the single
  router.
- `performUploadFile` takes an optional `onProgress`, switching the PUT to XHR so any caller can
  report progress.
- A **BIM** section at the top of the BIM File tab for ifc/frag.
- `SceneObjectRegistry.resetForBuilding(buildingId)`, an idempotent per-building scene reset:
  the first call only records the id, only a later, genuine change clears the scene, and a
  `null`/`undefined` building is a no-op. Every sidebar section now drives the reset without
  the second wiping what the first seeded.
- `useResizableSections` in `ui/ViewerSidebar`, the draggable-separator layout for N
  collapsible sections, extracted from the Layers tab so the File tab could use it too.

### Changed
- The render mode and perspective/orthographic switches moved from their own settings blocks
  into the new Camera section, so every camera control sits together — render mode first.
  `RenderMode` and `ToggleProjection` are unchanged and are now rendered by `CameraSettings`.
- The BIM File tab lists a point cloud as soon as it exists, not only once converted, so an
  in-flight or failed conversion is visible instead of falling into the generic Files list.
  An unconverted row offers only info and delete.
- `uploadFileWithProgress` is typed, and no longer sends an empty `Content-Type` header for
  a file whose type the browser cannot determine — which MinIO rejects on a presigned PUT.
- `BimPointCloudsSetup` requires an `apiBase`, and `BimPointClouds` exposes it as
  `apiBase`, so the upload panel and the loader cannot disagree about the service base.
- The File tab is four **resizable** sections — BIM (`Box`, ifc/frag), Models (`FileAxis3d`,
  3D geometry), Point Clouds (`Grip`), Files (`FileText`, CAD/media/documents), separated by a
  draggable divider (`useResizableSections`) instead of three fixed ones. 3D geometry moved
  out of Files.
- `Progress` is themed (`bg-muted` track, `bg-primary` indicator) rather than a white indicator
  on a grey track, and accepts `value={null}` for an indeterminate bar.
- `capabilitiesForFile` and `dropsAtOrigin` are derived from `FileType` and no longer keep their
  own extension lists.
- `getFileIcon` resolves by `FileType` before falling back to the extension, so a converted
  point cloud — whose record carries no extension — keeps its point-cloud icon instead of a
  generic one; `e57` and `copc` are recognised extensions in the fallback too.
- A point cloud that finishes converting is marked visible automatically, instead of staying
  in the scene list unseen until toggled on by hand.
- The Add-file card in the BIM viewer closes as soon as a picked file needs no placement
  (a point cloud, IFC or fragments file), instead of staying open with nothing left to do.

### Removed
- `Upload.finalising`, and the `finalising` member of `UploadPhase`. The phase was set and the
  task ended in the same tick, so it never rendered.
- **The standalone Potree point-cloud viewer, in full.** The BIM viewer renders point clouds
  through `potree-core` and no longer needs the vendored Potree 1.x globals. Gone:
  `components/viewers/pointcloud/`, `store/PointCloud/` (and its `PointCloudProvider`),
  `plugins/sdk/pointCloudViewer` (`usePointCloudViewer`, `PointCloudToolProps`), the
  `pointcloud` member of `ViewerNames`, the `pointcloud.tools` plugin capability, and the
  `MeasurePointCloudTool`, `PerformanceSettings`, `PointCloudLoadingState` and
  `pointcloudToolbarTools` i18n namespaces.
- The `potree` and `potree-cdt` dependencies. `potree-core` stays — it is what the BIM
  viewer uses. Consumers can drop the `copyPotree` postinstall step and the
  `public/vendors/potree` directory it maintained.
- The map popover's "open point cloud" building action, which now duplicates "open BIM viewer".
- `@collabdt/plugin-kit`: the `./types/pointcloud` subpath, `pointcloud.tools`, and
  `pointcloud` from `PluginViewerTarget` and `PluginViewerName`. `CapabilityRegistry` and
  `PluginContext` lose their third type parameter.
- `create-cdt-plugin`: the point-cloud surface and its `ExamplePointcloud` template.
- `selectPointCloudFiles` from `viewers/bim/src/PointClouds/pointCloudFiles`. Nothing used
  it once the File tab began routing by type and extension.

### Migration
- `LayersTab.resizeSectionsLabel` moved to `ViewerSidebar.resizeSectionsLabel`, since two tabs
  now share the separator. A consumer overriding that key must move it.
- Any caller of `BimPointClouds.setup()` must pass `apiBase`, the same value it already
  passes to `createHttpPointCloudSource`:
  ```ts
  const apiBase = resolvePointCloudApiBase(pointcloudApiUrl)
  clouds.setup({ world, apiBase, source: createHttpPointCloudSource(apiBase) })
  ```
- Replace `selectPointCloudFiles(files)` with `files.filter(isRenderablePointCloud)`.
- A consumer overriding the `PointCloudAppearance` object wholesale must add
  `showBoundingBoxes`; partial patches through `setAppearance` are unaffected.
- Remove `node ./build_potree/copyPotree.js` from your `postinstall`, drop the
  `potree-cdt` dependency, and delete `public/vendors/potree`. Nothing regenerates it.
- `?viewer=pointcloud` links now fall back to the map with the parameter stripped, which
  `Viewer` already did for any viewer an organization has not enabled. Point clouds are
  reached through the BIM viewer.
- `SidebarProvider` / `Sidebar` and `ViewerSidebar` no longer take `pointcloudApiUrl`;
  `Viewer` still does, and that is the path the BIM viewer's clouds use.
- A plugin registering `pointcloud.tools` must move to `bim.tools`. A `viewer.tabs` or
  `viewer.legends` contribution naming `pointcloud` should drop it — the host warns and
  renders nothing. Bind `CapabilityRegistry`/`PluginContext` type parameters positionally
  as `<MapProps, BimProps, Legend>`.
- Organizations with `pointcloud` in `appContent` need it removed from that column; an
  unrecognized entry is ignored, so this is tidying rather than a break.
- `usePointCloudUpload` is now `usePointCloudIntake` and no longer returns `state`; progress is
  read from the shared store with `useUploadTasks('pointClouds')`.
  ```ts
  const { upload, convert, busy } = usePointCloudIntake({ apiBase, buildingId, existingNames })
  const tasks = useUploadTasks('pointClouds')
  ```
- `useFilePlacement` gained a trailing `onDone` callback, called once a file is placed or
  needs no placement at all — pass a handler that closes your Add-file card. Its sixth
  argument is now the object returned by `useBimFileIntake`, not `uploadFile`.
- Mount `<UploadProgressToasts />` once inside the viewer tree for progress toasts to appear.

## [0.9.0] - 2026-09-08

Consolidates the work previously tagged locally as 0.9.0 through 0.11.1. Those tags were
never pushed and never published, so they were collapsed into this single release.
A minor bump rather than a patch: the removals below are breaking, and under 0.x a caret
range keeps a consumer on 0.8.x until they opt in.

### Added
- **Point clouds render inside the BIM viewer.** A BIM scene can now load Potree point
  clouds alongside its IFC models, through `potree-core` rather than the vendored Potree
  build the standalone viewer uses. New `components/viewers/shared/pointcloud/` holds what
  both viewers need — `pointCloudApi`, `pointCloudLoader`, `pointCloudSource`,
  `pointCloudRegistry`, `pointCloudAppearance`, `pointCloudCentroid`, `pointCloudPivot`,
  `pointCloudPlacement` and `pointCloudTransform`. The BIM side lives in
  `viewers/bim/src/PointClouds/`.
- The BIM sidebar gained a Point Clouds section in the File tab and a point cloud block in
  the Settings tab, with opacity wired to the same setting the standalone viewer reads.
- Measurements and clipping work against point cloud geometry in the BIM viewer.
  `ClippingBoxes`, `clipBox` and `cutStyle` add box clipping next to the existing planes,
  and `scenePicker` picks across model and point cloud content in one pass.
- A control to centre a point cloud's centroid on the scene origin, and pivot handling
  through `pointCloudPivot`.
- **Render modes with sun and shadows.** `renderMode`, `bimLighting`, `solarPosition`,
  `sunPath`, `sunRig`, `SunPath` and `ShadowEnroller` drive a shadowed render mode from a
  real solar position; `createBimWorld` and `modelBounds` centralize world setup.
- **The viewer derives its location from the building it is showing.**
  `BuildingLocationSync`, `buildingLocationParams` and `useViewerLocation` replace an
  assumed location, so the sun path is correct for the model on screen.
- The BIM search bar selects a building rather than only filtering: `searchBuildings`,
  `useSelectBuilding` and `useOptionListKeys`. Switching building clears the spatial
  structure and floorplans belonging to the previous one.
- A pivot indicator (`PivotIndicator`) and camera limits (`CameraLimits`, `cameraLimits`),
  with viewer state pulled out into `bimViewerState`.
- **One placement editor for everything placed in a BIM scene.**
  `viewers/bim/src/Placement/` — `PlacementEditor`, `PlacementEditorHost`,
  `PlacementPanel`, `NumberField`, `placementTarget`, `resolveViewportTarget`,
  `placementCapabilities`, `uniformScale`, `markerActions`, `usePlacementSession`,
  `useViewportContextMenu` and per-kind targets under `targets/` — replaces the separate
  per-kind placement UIs. `PlacementActionsCard` is its entry point in the files manager.
- `DbFile` gained `bimRotation`, `pointCloudTransform` and `scale`.
- **Files carry their own scene membership.** `isVisible` on a file record now decides whether the
  BIM viewer loads it, and the sidebar's Hide/Show entry persists the choice. A building with ten
  models can keep the architectural and structural ones in the scene and leave the eight
  superseded versions listed but unloaded, and the choice survives a reload.
- `useUpdateFile` in the file hooks: `updateFileById(id, patch)` for lists where any row can
  mutate, which `useFile`'s single-id mutation key cannot express.
- `useFileVisibility(buildingId)` — `setVisible` and `setVisibleMany`, which write the
  `filesByBuilding` cache optimistically so the viewer's load effects see the new value in the
  same tick, and roll back if the request fails.
- `shouldPersistVisibility` on `useFileActions`, a predicate so a section can opt its rows in. It
  is off by default: for an IDS run or a BCF import `view` means "apply", not "in the scene".
- `LoadModels.unload(modelId)`, and `load` now returns the model it loaded. Both go through a
  per-model queue, so a load that follows a dispose waits for it instead of seeing the outgoing
  model and skipping its own work.
- `SET_POINT_CLOUD_IDS` on the BIM store, to seed the list from the file records. `TOGGLE_POINT_CLOUD`
  is not idempotent, so a seed that ran twice would have switched every cloud back off.
- `SpatialStructure.forgetModel`, which drops a model's tree but keeps its cached copy, so a model
  switched back on does not rebuild one it already has.
- `dropsAtOrigin` in `Placement/placementCapabilities`, naming the files whose coordinates
  are already surveyed — IFC, fragments and point clouds. Adding one of these no longer arms
  the crosshair: it uploads at the model origin, since asking where to put a survey of the
  building is meaningless.
- IFC conversion reports real progress. `IfcToFragments.loadFromFile` and
  `convertIfcToFragmentsFile` take an optional `onProgress(fraction)`, fed by the importer's
  own `progressCallback`, and the upload toast now counts up instead of sitting silent for
  the minutes a large IFC takes. `onLoadingStateChanged` carries an optional `progress`.
- `useFileUploadHandler` i18n namespace gained `convertingIfc` and `uploadingConverted`.
- Adding an IFC through the add-to-BIM toolbar now converts it to fragments first, as the
  sidebar's Models upload already did. That path previously stored the raw `.ifc`, which
  `LoadModels` cannot read, so the file uploaded but never appeared.

### Changed
- The DXF loader restores depth state after drawing (`restoreDepthState`), and
  `disposeObject3D`, `needsMarker` and `sceneContent` factor out scene bookkeeping that
  was inline in the viewer.
- Point cloud defaults changed for use inside a BIM scene.
- The spatial structure no longer opens on a bare `IFCBUILDING`. A building that carries no name
  and wraps a single child is dropped from the tree, so the level with the real building name
  leads. A named building, or a nameless one grouping several storeys, is kept — that level still
  says something.
- Floorplans and Elevations take an IFC-file filter, shown next to the drawing count, so the levels
  of several files loaded for the same building no longer read as one list. The two views share the
  selection, and the control appears only once more than one file is loaded. New
  `ViewSection.allIfcFiles` i18n key.
- Switching building now clears placed objects and point clouds along with the models. Only the
  fragments were disposed before, so a GLB or DXF from the previous building stayed in the scene,
  and the sidebar's own cleanup could not be relied on because it unmounts with the panel.
- The spatial-tree cache key moved to `v3`, since `v2` entries hold the wrapper level that is now
  dropped.
- A BIM scene loads only the files whose `isVisible` is `true`. `false` and `null` do not load, and
  a building whose models are all switched off now opens as an empty scene rather than showing the
  "no BIM files" upload prompt.
- Hiding a BIM model unloads it rather than making it invisible, so its spatial tree, IFC classes,
  floorplans and elevations go with it, and its bounds stop inflating the shadow framing and camera
  fit. Switching it back on reloads it at its stored placement without reframing the camera.
- A double-click that hits no geometry now places the file at the world origin rather than
  doing nothing. In the add-to-BIM flow the ground-plane fallback still applies whenever
  there is a model to miss; with an empty scene the click carries no position at all.
- Selecting a building now writes `zoom=18` alongside `lat`/`lng` in the URL, so switching
  to the map viewer opens framed on that building instead of at the organization's default
  zoom. The zoom is cleared, like the coordinates, for a building with no location.

### Fixed
- **Restored the whole of 0.8.2, which no release since had carried.** 0.9.0 was tagged on a
  branch that forked before 0.8.2, so the production tile fix was silently reverted: MapTiler
  requests were signed with the shared demo key again, which is honoured on localhost only and
  earns a 403 anywhere else. `maptilerKeyForRequest` and `isLocalhostOrigin` are back, the
  country and building layers skip the request instead of making one that cannot succeed,
  `MapTilerKeyNotice` explains the degraded state on screen, and `SUBDIVISION_LINE_WIDTH` is
  again a single zoom ramp branching on hover in its outputs rather than a nested zoom curve
  MapLibre rejects.
- Removing a 3D model no longer leaks GPU memory. `ModelManager.remove` detached the model and
  freed nothing, and `disposeObject3D` freed geometry and materials but not the textures they
  reference, which `Material.dispose` does not cascade to. Both now free geometry, materials and
  every texture, and the animation mixer's root is uncached. `disposeThreeScene` shares the one
  implementation instead of keeping a second copy.
- The viewport menu now opens on an animated model. `SkinnedMesh.raycast` tests a bounding
  sphere three computes once and never refreshes, so a playing model drifted out of the sphere
  cached at its first pick and every later right-click missed it. `pickSceneObject` recomputes
  the skinned bounds before casting; a still `Mesh` was never affected, which is why only
  animated models were unpickable.
- A BIM file uploaded into an open viewer now appears in the scene without a reload.
  `nextBimViewerState` returns null once `hasLoadedModels` is set, so the one effect that
  loaded models never ran again and a newly uploaded IFC sat in the sidebar unloaded.
  `BimLoadingState` now loads any file the fragments list does not already hold, separately
  from the first-batch state machine so the loading card does not reopen over a scene in use.
- The animation card can be opened for a model added in the current session. `ModelManager`
  gained the `rekey` that `AddDxf` already had, so a model uploaded through add-to-BIM moves
  from its temporary id to its file id. Without it `getClips` looked up the file id, found
  nothing, and the menu offered no animate action until the page was reloaded.

### Removed
- The standalone point cloud alignment tool — `AlignPointCloudTool`,
  `AlignPointCloudPanel`, `PointCloudAlignment`, `useBimPointCloudAlignment` — and
  `Position3DCard`. Both are superseded by the placement editor.

### Migration
- `isVisible` defaults to `false`, and no backfill ships with this release, so a database written
  before it has every file at `false` or `null` and those BIM scenes will open empty. Switch the
  models on from the sidebar, or set the flag for the records that should load:
  `UPDATE "File" SET "isVisible" = true WHERE extension IN ('ifc', 'frag');`
- A consumer reading `file.isVisible` should compare with `=== true`. `!== false` now reads a
  never-set flag as visible, which no longer matches what the viewer loads.

## [0.8.2] - 2026-08-26

### Added
- `MapTilerKeyNotice`, an on-screen notice when the deployment has no MapTiler key of its
  own and the map is running on the shared demo key.

### Fixed
- Map tiles did not appear in production. Subdivision line width is now pinned by a test.

## [0.8.1] - 2026-08-26

### Fixed
- The map falls back to MapTiler's public demo token when no key is configured, instead of
  requesting tiles with an empty key.
- The runtime shim registry listed SDK modules that no longer matched the real SDK surface.

## [0.8.0] - 2026-08-26

### Added
- **A deployment can supply its own MapTiler key.** `mapStyleSpec` builds the satellite and
  streets styles programmatically instead of fetching a hosted style URL, so a deployment
  without a key degrades to Esri World Imagery and Terrarium terrain rather than failing to
  draw. `MAPTILER_PLACEHOLDER_KEY` keeps localhost working with no account.
- Country layer subdivisions respond to the camera and to hover, through
  `useCameraSubdivision` and `useSubdivisionHover`.

### Changed
- The authentication page renders the deployment's logo.

## [0.7.0] - 2026-08-24

### Changed
- **The built-in example plugins now use the same layout as an external one.** `hello-bim`
  and `hello-map` moved their sources under `src/`, matching what `create-cdt-plugin`
  scaffolds, so an author porting a built-in plugin out of core moves files rather than
  rearranging them.
- `@collabdt/plugin-kit` is now a dependency of core, so the host and the kit share one
  copy of the externals list rather than two that can drift.

### Removed
- The scaffolder's `registration` module. Registering a built-in plugin is handled by the
  scaffold step directly.

## [0.6.0] - 2026-08-20

### Added
- `create-cdt-plugin` gained `labels`, `viewers` and `nextSteps`: the CLI names the viewer
  a surface belongs to and prints the remaining manual steps after scaffolding.
- `pluginIcon` resolves a manifest's icon string to a rendered icon in one place, for
  toolbar tools, viewer tabs and data pages alike.

## [0.5.4] - 2026-08-19

### Added
- **A data surface for plugins.** `plugins/sdk/data` and the kit's `types/data.ts` let a
  plugin read platform data through the SDK, reachable as
  `@collabdt/core/plugins-sdk/data`.

## [0.5.3] - 2026-08-17

Includes 0.5.2, which was tagged but not published.

### Added
- **Example plugin bodies for all four surfaces.** `create-cdt-plugin` scaffolds dialog,
  page, tab and layer examples for both built-in and external plugins, not just a toolbar
  tool. `hello-map` and `hello-bim` were rewritten against the same surfaces.
- `plugin-kit` ships `types/ui.ts` so a plugin can type against core's UI components
  without installing Radix.
- An AI-attribution guard: `scripts/check-ai-attribution.mjs`, a `commit-msg` hook and a CI
  workflow reject `Co-Authored-By` trailers naming an AI assistant. `yarn hooks:install`
  points git at `.githooks`.

### Changed
- `Organization.suspended` appeared twice in `dbTypes` — once optional and once required.
  The optional one is gone; the required `suspended: boolean` added in 0.5.1 stands.

## [0.5.1] - 2026-08-14

Includes 0.5.0, which was tagged but not published.

### Added
- **Plugins are a supported boundary, not an internal folder.** `@collabdt/core/plugins-sdk`
  and `@collabdt/core/plugins-sdk/*` are new package exports. Core owns the runtime shim
  registry (`PLUGIN_RUNTIME_SHIMS`, `PLUGIN_EXTERNALS`), so a host generates import maps
  from core rather than from its own copy of the list.
- Two new packages under `packages/`: `@collabdt/plugin-kit`, a tsup preset plus per-surface
  types with a build-time guard that fails a plugin bundling `three`, `react` or any other
  host library; and `create-cdt-plugin`, which scaffolds a built-in or external plugin for
  any of the four surfaces.
- Plugin-owned storage, so a plugin persists its own state without the host knowing its
  shape.

### Changed
- **`extensions` is now `plugins` throughout.** `ExtensionsManager` → `PluginsManager`,
  `ExtensionCard` → `PluginCard`, `useExtensionsData` → `usePluginsData`; the folder
  `components/viewers/extensions/` → `components/viewers/plugins/`; the i18n namespace
  `Extensions` → `PluginsPage`. `useExtensionListings` is gone, replaced by
  `usePluginsData` and `pluginStatus`. There are no deprecated aliases.
- `Organization` gained a required `suspended: boolean`.

### Fixed
- **A GeoJSON dataset mixing geometry types only drew one of them.** The open-data layer
  chose how to draw a whole collection from the geometry type of its first feature, so a
  file starting with a polygon drew its polygons and silently dropped its points. Features
  are grouped by geometry type and each group gets its own source and layer set; layer ids
  are unchanged, and points keep their own source so clustering still works.
- **Organizations could not see their own datasets.** The lookup that mapped a URL path to
  an organization knew only five of them, so any organization added later fell through to a
  shared default; it now takes the instance organization directly. Uploaded datasets were
  also never stamped with their organization, and the visibility filter drops anything with
  none recorded.
- **An organizational dataset would list but not draw.** Uploads store under the owning
  organization while the read side rebuilt the storage path from the organization in the
  web address, so viewing another instance asked storage for a file never written there.
  `useOrganizationalDatasets` keeps the two apart: the owning organization builds the path,
  the address-derived one decides what the viewer may see.
- Enabling an organization database takes effect immediately instead of after a refresh.

### Migration
- `import { ExtensionsManager } from '@collabdt/core/components/viewers/extensions'` →
  `import { PluginsManager } from '@collabdt/core/components/viewers/plugins'`. Rename the
  `Extensions` message namespace to `PluginsPage`.
- Anything constructing an `Organization` must now supply `suspended`.

## [0.4.8] - 2026-08-01

Includes 0.4.6 and 0.4.7, which were tagged but not published.

### Added
- **A classification visibility tab in BIM Layers.** IFC classes can be shown, hidden and
  recoloured individually, from the class list or from the spatial tree.
- IFC spaces are included in generated floorplans.

### Changed
- The viewer sidebar architecture is centralized: tab composition lives in one place rather
  than being rebuilt per viewer.
- Topography and rooms are hidden on load. Both are volumetric and hid everything behind
  them; they can be turned back on from the layers tab.

### Fixed
- The clipping plane is sized to the model instead of an arbitrary constant, and carries
  on-screen instructions.

### Removed
- Dead point cloud code left behind by the viewer rewrite.

## [0.4.5] - 2026-07-31

### Changed
- **`InfoSidebar` is now `ViewerSidebar`.** The component, its folder
  (`components/ui/InfoSidebar/` → `components/ui/ViewerSidebar/`) and its i18n
  namespace were renamed; `InfoSidebarContainer` is replaced by
  `ViewerSidebarShell`. There is no deprecated alias.

  **Migration:** `import { InfoSidebar } from '@collabdt/core/components/ui'` →
  `import { ViewerSidebar } from '@collabdt/core/components/ui'`, and the deep path
  `@collabdt/core/components/ui/InfoSidebar` → `.../ui/ViewerSidebar`. If you
  override messages, rename the `InfoSidebar` namespace (one key,
  `resizeHandleLabel`) to `ViewerSidebar`. The `useSidebar()` API is unchanged —
  `toggleInfoSidebar`, `openInfo` and `setOpenInfo` keep their names.
- **The sidebar tab strip shows icons.** Each tab is an icon with its label
  underneath, and the labels drop out when the strip is too narrow to render them
  legibly. Previously the strip was text-only and truncated to ambiguous stubs
  ("Se..." for both Sensors and Settings) on a narrow or mobile sidebar.
- Tabs are now a proper `role="tablist"` of `<button role="tab">` elements with
  `aria-selected`, `aria-controls`, roving `tabIndex` and Left/Right/Home/End
  keyboard navigation. They were plain `<div onClick>` elements that could not take
  keyboard focus.

### Added
- **`ViewerSidebarShell`** — the shared sidebar chrome (header, tab strip, active
  panel). A viewer now declares `ViewerSidebarTab[]` (`{ id, content, enabled? }`)
  instead of reimplementing the selected-tab wiring; the BIM, map and point cloud
  sidebars each dropped to roughly 25 lines.
- **`ViewerSidebarPanel`** — the shared tab-body wrapper, with `variant`
  (`'sections' | 'scroll'`) and an optional `search` slot that replaces the
  hand-rolled search field each tab carried.
- **`SIDEBAR_TAB_META`** — icon and i18n key per `SidebarTabType`, declared once
  rather than repeated in three `TabSelector` copies.
- **`useCompactTabStrip`** (with pure `isCompactWidth`) — measures the tab strip
  with a `ResizeObserver` so the compaction also applies when the user drags the
  desktop sidebar narrow, which a viewport media query cannot detect.
- Shared `SensorsTab` and `CommunicationTab` under `components/ui/ViewerSidebar/`.
  The BIM and map copies of `SensorsTab` were byte-identical; `CommunicationTab`
  now takes an optional `topics` node, which the BIM viewer uses for BCF topics.

### Fixed
- **Blank sidebar after a viewer switch.** `selectedTab` persists in the Menus
  store, so switching from the map to the point cloud viewer while Sensors or
  Layers was active left every tab guard false — an empty panel with no tab
  highlighted. The shell now falls back to the first available tab and syncs the
  store.
- **Tabs for content the user cannot read are hidden** rather than shown and empty.
  In the map the permission check guarded the panel body, not the tab button, so
  e.g. a user without `read Comment` could select Comments and see nothing.
- Removed a stray `point` class from all three settings panels, and switched them
  from `h-full` to a flex-sized panel so a long settings list scrolls inside the
  sidebar instead of overflowing it.

## [0.4.0] - 2026-07-27

> **⚠️ Upgrading from 0.3.2 or earlier?** The breaking sensor change (readings are
> fetched from `Sensor.url` instead of MinIO) landed in **0.3.3** — follow that
> entry's Migration before upgrading. 0.4.0 itself is additive apart from one
> removed marker style constant, listed under Removed.

### Added
- **Multi-sensor comparison.** `SensorComparisonChart` and `SensorMultiSeriesChart`
  plot several sensors on shared axes, fed by `useSensorSeriesMulti` (polls each
  series independently) and `sensorSeriesRows` (`mergeSeriesRows`,
  `rowsValueDomain`) for aligning them into one row set.
- **Value-driven colours.** `sensorColour` (`colourForValue`, `rampStops`,
  `resolveRamp`, `resolveDomain`, `observedDomain`, `domainTicks`,
  `gradientStopsForYDomain`), `sensorValueColours` (`latestValues`, `readingsKey`)
  and `utils/colourUtils` (`parseHex`, `toHex`, `lerpHex`, `withAlpha`). A sensor's
  current reading now drives its marker halo, its row swatch and the chart gradient.
- **Legends.** `SensorLegend` renders in both the BIM and map viewers over the new
  shared `LegendCard`; `MapLegendHost` was rebuilt on the same card, and its title
  moved from a hardcoded string to the `MapLegend` i18n namespace.
- `sensorScope` (`sensorsInScope`, `tagsForScope`, `tagsOf`) scopes the legend and
  sibling halos to the focused sensor's tags.
- New optional props: `CollapsibleSensorItem` gains `onSelect`, `isFocused`,
  `valueColour` and `valueText`; `Sensor` gains `haloColour` and `onSelect`;
  `utils/markerUtils` gains `sensorRingShadow`.
- `SensorChart` draws a value axis whose gradient follows the ramp domain.
- New `SensorLegend`, `SensorDetail` and `MapLegend` i18n namespaces (~38 strings
  per locale, en/fr/es).

### Removed
- `markerStyleHighlight` from
  `components/viewers/bim/src/tools/AddToBim/src/markerUtils`. Marker highlight is
  now an inline `box-shadow` from `sensorRingShadow` / `commentRingShadow`, because
  a ring colour derived from a live reading cannot be expressed as a Tailwind
  class. `markerStyle` (layout only) stays.

### Deprecated
- `bimToolbarTools()` and `mapToolbarTools()` are renamed to `useBimToolbarTools()`
  and `useMapToolbarTools()`. Both call `useTranslations`, so they are hooks and must
  run during render; the old names still work as deprecated aliases.

### Fixed
- A pending BIM sensor marker now carries an `authorId`, so the author gate in
  `propsMapper` type-checks.
- Clipboard write in the share tool no longer swallows failures in an unreachable
  `try/catch` (the rejection is asynchronous), and the sharing flow continues when
  the clipboard is unavailable.
- `useCaptureScreenshot` resolves `null` instead of hanging forever when base64
  encoding of the captured blob fails.
- Hooks in `Toolbar`, `SettingsButton`, `DatabaseBuildingPopover`, `CompareDialog`
  and `FieldRenderer` now run unconditionally, so switching viewer/property no
  longer shifts hook order.
- Numeric "equals" filters in data tables match again when the cell value is a
  numeric string, and file details "view building" resolves its numeric building id.
- CSV export and data-table search render structured values as JSON instead of
  `[object Object]`.
- `MarkerManager` drag/escape listeners are stable arrow properties, so
  `off`/`removeEventListener` actually detach them.

## [0.3.3] - 2026-07-24

> **⚠️ Breaking change, shipped in a PATCH by mistake** (documented here after the
> fact). **Sensor readings are now fetched from `Sensor.url` directly instead of
> from MinIO.** Sensors whose `url` holds a MinIO object key stop loading until the
> field is updated to a full endpoint URL. See Migration below.

### Added
- `useSensorSeries` + `parseSensorSeries`: fetch a sensor's endpoint, parse CSV or
  OGC SensorThings JSON into epoch-ms points, extract STA metadata (unit, category
  labels), and re-poll at the sensor's `updateFrequency` (floored at 1s), keeping
  the last good series when a poll fails.
- `SensorDetailDialog`: expandable detail view with range presets, a navigator
  brush and zone-aware times, reachable from the sidebar item, the map popup and
  the BIM 3D card. `SensorInput` previews a data URL (format, unit, point count)
  on blur. Sensor surfaces gained the comment-style action row (edit/delete/expand)
  and tag editing.
- Display-timezone support: `utils/timeUtils` gains `detectTimeZone`,
  `formatInZone`, `offsetZoneFromLongitude` and `resolveDefaultTimeZone`
  (browser-first, DST-correct, with a location-derived default); `AppConfig` state
  gains the selected zone; `TimeZoneSelect` ships standalone (not yet wired into
  the detail dialog).
- Shared BIM marker framework under `components/viewers/shared/markers/`
  (`useMarkerLayerBim`, `BimMarkerCluster`, `computeMarkerLookAt`, `types`), now
  backing both comment and sensor markers, plus sensor focus / pending-action state
  in the Menus reducer.
- `sensorRange`: pure time-range bounds, filter and index helpers for the brush.

### Changed
- **`Sensor.url` is now a fetchable endpoint.** Sensor cards, sidebar items, map
  popups and BIM markers all read it directly; the `minioBaseUrl` prop chain behind
  sensor data is gone. Previously the URL was built as
  `${minioBaseUrl}/sensors/${sensor.url}`.
- **Removed the `minioBaseUrl` prop** from `CollapsibleSensorItem`, `MapViewer` and
  `MapLayers`. `Viewer` and `SidebarProvider` still accept it (files and BIM models
  still use it).
- **`SensorChart`'s `sensorData` prop changed shape** from
  `{ time: string; value: number }[]` to `{ t: number; value: number }[]` (epoch
  ms). New optional props: `unit`, `valueLabels`, `timeZone`, `showBrush`,
  `brushStartIndex`, `brushEndIndex`, `onBrushChange`.
- **Store state gained required fields.** `AppConfigState` adds `displayTimeZone`
  and `displayTimeZoneUserSet` (plus `SET_DISPLAY_TIME_ZONE` /
  `SET_DEFAULT_TIME_ZONE` actions); `MenusState` adds `focusedSensorId`,
  `sensorFocusRequestId` and `pendingSensorAction`. Apps using core's `AppProvider`
  need no change; anything constructing those state objects itself (custom
  providers, tests) must add the fields.
- Comment marker internals moved into the shared marker framework. The old modules
  keep default re-export shims, but the `ClusterMember`, `Vec3` and `LookAt` types
  now come from `components/viewers/shared/markers/`, and `computeCommentLookAt` is
  an alias of `computeMarkerLookAt`.
- `formatTimestamp` takes an optional `timeZone` argument (backwards compatible).

### Fixed
- Series are sorted ascending by time; the chart tooltip shows the hovered time
  (dot indicator so the top label renders); duplicate close button removed from the
  map popup.

### Migration
1. For every existing sensor, set `url` to a full, browser-reachable endpoint that
   returns CSV or OGC SensorThings JSON (matching its `dataFormat`) — e.g. an
   `.../Observations?$select=phenomenonTime,result` URL. Keys that used to resolve
   against `minioBaseUrl` no longer work.
2. The endpoint is fetched from the browser, so it must allow CORS from the app
   origin.
3. Drop `minioBaseUrl` where it was passed to `MapViewer`, `MapLayers` or
   `CollapsibleSensorItem`.
4. If you render `SensorChart` yourself, map your series to `{ t, value }` with `t`
   in epoch milliseconds.

## [0.3.2] - 2026-07-23

### Added
- BIM comment markers cluster by screen space (`clusterMarkersByScreenSpace` +
  `BimCommentCluster` bubble), so overlapping pins collapse into a count that fans
  out on hover.
- `CommentActionButtons`: shared reply/edit/delete action row for comment cards.
- `commentCameraUtils` (`computeCommentLookAt`): focusing a comment flies the
  camera to a framing that keeps the marker in view.
- Resizable info sidebar via the `useResizableSidebarWidth` hook, with a labelled
  drag handle (new `InfoSidebar` i18n namespace) and comment placement hints
  (`clickPlusHint`, `doubleClickZoom`).

### Changed
- ESLint tier 4 rules (typed correctness + React component-library guards) plus a
  `no-console` cleanup pass across core.

## [0.3.1] - 2026-07-21

### Added
- `eslint.config.mjs`: the balanced all-warn base config plus tier 1 (zero-dep
  bug-catchers) and tier 3 (import hygiene, `import/no-cycle`, `import/order`).
  Landing them included a repo-wide autofix sweep, which is why the diff is large
  and almost entirely import ordering.

### Fixed
- Mobile layout: sidebar and `Select` sizing, a rebuilt
  `NonDatabaseBuildingPopover`, and `globals.css` viewport rules.

## [0.3.0] - 2026-07-16

> **⚠️ Breaking change** (released as a 0.x MINOR bump per our versioning policy —
> 0.x minors may break; no `major`/`!` marker). `@collabdt/core` now owns and ships
> its own i18n messages. **Consuming apps must upgrade in lockstep:** an app that
> imports `@collabdt/core/messages` will not resolve against core < 0.3.0, and an
> app still on 0.2.x will not pick up core's strings. See Migration below.

### Added
- i18n message catalogs shipped with the package: `src/core/i18n/messages/{en,fr,es}.json`,
  exported as `coreMessages` through a new `@collabdt/core/messages` entry point.
- Build copies JSON message assets into `dist` so the catalogs ship with the package.

### Changed
- Every translation namespace used by core components (115 in `en.json`) now lives in
  core instead of the consuming app — `AppSidebar`, `Signin`, `Datasets`,
  `mapToolbarTools`, and the rest. Contributors can add a core component and its
  en/fr/es strings in a single PR, with nothing to coordinate downstream.

### Fixed
- `resetPassword` was missing its French and Spanish translations (English fallback
  only); now translated with full en/fr/es key parity.

### Migration
Merge core messages under your app catalog (app wins on key conflicts; core English
backfills any locale a key hasn't been translated into):

```ts
import { coreMessages } from '@collabdt/core/messages'
import deepmerge from 'deepmerge'

// in your next-intl getRequestConfig:
messages: deepmerge.all([
  coreMessages.en,
  coreMessages[locale] ?? {},
  appMessages, // your app-only strings, if any
])
```

## Template for new entries
0.1.1 - 2019-09-03
Added

    New features go here in a bullet list

Changed

    Changes to existing functionality go here in a bullet list

Deprecated

    Mark features soon-to-be removed in a bullet list

Removed

    Features that have been removed in a bullet list

Fixed

    Bug fixes in a bullet list

Security

    Changes/fixes related to security vulnerabilities in a bullet list

0.1.0 - 2019-09-02
Added

    Initial add of the thing

