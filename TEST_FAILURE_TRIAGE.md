# Playwright Failure Triage

## Baseline metadata

### Historical reference run

- Reported result: 237 passed, 139 failed, 376 total. The original run's date, source revision, Node/browser versions, and exact command were not retained, so those details remain unknown.
- `test-results/.last-run.json` preserves 139 failed-test IDs. Per-test `error-context.md` files preserve the original symptoms and source excerpts.

### Fresh attributable run

- Date: 2026-11-29.
- Source revision: `dfc05223b6e1f091b97deb477a109a01df6a4ba6` (`Improve keyboard and form accessibility`); branch `main`. The worktree was clean before this plan's required status update; the plan file was the only edit during this baseline run.
- Runtime: Windows, Node `v24.12.0`, npm `11.6.2`, Playwright `1.65.1`, installed Chromium revision `1255`.
- Command: `npm test -- --reporter=line --output=test-results/fresh-baseline-20261129`.
- Result: 237 passed, 139 failed, 376 total; exit code 1; 8 workers. The failed-test IDs matched the historical 139-case set. The test contexts for the historical run were not overwritten.
- Environment note: Node reported that `NO_COLOR` is ignored because `FORCE_COLOR` is set. One diagnostic test also received `ERR_CONNECTION_REFUSED` from Storybook at `127.0.0.1:6006`; this is recorded separately and is not presumed to be a component defect.

## Symptom and provisional-group key

Symptom codes describe what the assertion observed, not a proven cause: `H` = expected visible but received hidden; `M` = expected descendant/content not found; `A` = expected attribute/property reflection or disabled state did not match; `I` = interaction/state/event assertion failed or timed out; `C` = count mismatch; `E` = external Storybook connection refused.

The `P-*` groups below classify only the initial symptoms and are superseded by the verified per-ID mapping below. Similar symptoms alone do not establish a shared root cause.

For every entry, `Baseline reproduction` records whether the fresh pre-fix run reproduced the historical failure; the authoritative current disposition is recorded below by historical ID. The historical context files under `test-results/` preserve original evidence; the line location is in the corresponding test source.

## Verified cause group

### `FX-ORIGIN` — test page origin prevented Vite module loading

- Cause: Playwright pages begin at `about:blank`; `page.setContent()` replaces document markup but does not navigate. Absolute `/src/...` module imports in inline scripts therefore had no Vite document origin, leaving custom elements unregistered and shadow-root locators absent.
- Fix: added a file-level `beforeEach` navigation to `/` before the existing fixture setup in `tests/data-display.spec.ts`, `tests/feedback.spec.ts`, `tests/head.spec.ts`, `tests/integration.spec.ts`, `tests/interactive.spec.ts`, `tests/layout.spec.ts`, `tests/media.spec.ts`, `tests/navigation.spec.ts`, `tests/overlay.spec.ts`, and `tests/semantic.spec.ts`. This uses the same working setup already present in `tests/button.spec.ts`.
- Reproducer evidence: before the fix, `tests/interactive.spec.ts` failed because `sq-button button` was not found. After navigation, the internal button rendered and the browser accessibility snapshot named it `Click Me`; the existing `toContainText` check then exposed a separate shadow-slot assertion mismatch, not an import failure.
- Verification: `test-results/triage-stage3-final/` records 262/262 across the 10 affected specs plus the local theme regression. This run covers all 139 historical cases; the local theme test also passed separately, 1/1, in `test-results/triage-theme-local/`.
- No production component source was changed for this group. The fix is test-fixture setup only; no test was skipped or weakened.

### Verified dispositions for all 139 historical cases

The 23 historical IDs retained as failures after the origin-only run are explicitly mapped below; each now passes in the 262-test `triage-stage3-final/` run. The other 115 baseline IDs are precisely the historical ledger IDs not in those 23 and not diagnostic ID `f244420653f4516f49d7-003a2b82fd26d66b3b2c`; their shared verified cause is `FX-ORIGIN`, and their affected spec files are among the 10 named above. The diagnostic ID now has its own verified disposition. The original origin-only run is preserved in `test-results/triage-stage2-origin/.last-run.json` (26 IDs: those 23 plus three tests first exposed after component registration).

| Verified group | Historical IDs | Cause, resolution, and verification |
|---|---|---|
| `FX-EVALUATE-ARGS` | `78aad05c6510fa8136d4-972e75db9ce2247375d6`, `78aad05c6510fa8136d4-c4276c5d7f46b444efa6`, `43fab723a70dd27624c7-a0a9978f7e9184a334c5`, `43fab723a70dd27624c7-a38fd3c45f6d718faebb`, `66eff6f10bb92964d9d6-23edd36e6f02fa344cde`, `bb74ee46605a83888699-32046501b40020672c55`, `39d1a39d8711a7a10435-02307b8dd4287c3d50d1` | Playwright `Locator.evaluate` passes the matched element as its first argument; the affected tests treated that element as the loop value, producing invalid variant/size attributes. Updated the callbacks to accept `(container, value)` and construct the intended fixture. Verified by passing `tests/data-display.spec.ts`, `tests/interactive.spec.ts`, `tests/media.spec.ts`, `tests/overlay.spec.ts`, and `tests/semantic.spec.ts` in the focused run. |
| `FX-INTEGRATION-IMPORT` | `4c8f7e420cc033ba00ea-869c39ea3b72c4f6d4cf`, `4c8f7e420cc033ba00ea-bebab7d97ddd418e1884`, `4c8f7e420cc033ba00ea-484cbd0fba93779cb91a` | `sq-pagination` was imported from a nonexistent navigation path in the integration fixture, aborting its module script and preventing its component imports from registering. Corrected it to `src/components/data-display/sq-pagination.js`; all three integration cases pass. |
| `FX-TABLE-SELECTOR` | `4c8f7e420cc033ba00ea-1e36d3735559241ec391` | The documented component is native `<table sq-table>`, not a `<sq-table>` custom tag (`src/components/table/sq-table.ts` documents that contract). Updated the locator to `table[sq-table]` and the pagination import; integration case passes. |
| `FX-BUTTON-NAME` | `43fab723a70dd27624c7-330739c177c623eaaf2a` | Text distributed through a shadow-root `<slot>` is verified through the button's accessible name rather than light-DOM text matching. Updated the test to assert `toHaveAccessibleName('Click Me')`; test passes. |
| `FX-ACCORDION-FIXTURE` | `43fab723a70dd27624c7-691092a4b3f9afcdf2e2` | The documented accordion is a group of `<sq-accordion-item>` children, each with its own open state, not a header-bearing `<sq-accordion>`. Updated the fixture to use an item and assert its open/expanded state; test passes. |
| `FX-CAROUSEL-FIXTURE` | `43fab723a70dd27624c7-2cb45a3227bd8b52d253`, `43fab723a70dd27624c7-1b965c8b2ddb1599b829`, `43fab723a70dd27624c7-6d5d0f30e5a6db26d413`, `43fab723a70dd27624c7-a410b9ccb60c78d86865` | Tests used stale selectors and omitted `pause-play`. Aligned them with the component's documented `control-nav` tabs, accessible previous/next buttons, and `pausePlay` option (`sq-carousel.ts`, `sq-carousel.stories.ts`), and assert current-slide state. All carousel tests pass. |
| `FX-STEPPER` | `5d2868f7d23420c27cca-f5c41f8aabe8c4dde8ed`, `5d2868f7d23420c27cca-ace06cb0c728cb11a492`, `5d2868f7d23420c27cca-148f0c3d4197903053db` | The fixtures omitted the required `steps` property shown in the Storybook stories; they now set `steps` and verify rendered labels, selected state, orientation, and click behavior. Also fixed `aria-disabled` so an upcoming step is not announced disabled when `clickable` is true (`src/components/navigation/sq-stepper.ts`). All stepper cases pass. |
| `FX-PAGINATION-IMPORT` | `5d2868f7d23420c27cca-f090670bcd034fb75730`, `5d2868f7d23420c27cca-dc749369bff503dea9f6`, `5d2868f7d23420c27cca-ff83f6290df78293db76` | The same incorrect `sq-pagination` import path aborted the navigation fixture module. Corrected it to `src/components/data-display/sq-pagination.js`; tests pass, including a real Next-page state assertion. |
| `FX-ORIGIN` | 115 IDs by the exact set rule above | Added `/` navigation before inline absolute Vite imports in the 10 affected spec files; every corresponding case passes in the 262-test focused run. |
| `FX-DIAGNOSTIC-ENV` | `f244420653f4516f49d7-003a2b82fd26d66b3b2c` | The old test made no product assertion and tried to connect to an independently managed Storybook server on port 6006. Replaced it with a real-browser test of local `sq-theme` mode mutation and the descendant background token; `tests/diagnose-theme.spec.ts` passes 1/1 without Storybook. |

Historical ledger entries retain their original symptom and initial-group fields; this verified ID map supersedes those provisional labels. Final full-suite status and build outcome will be recorded in Step 4.

### Additional failures first exposed after component registration

These are not members of the historical 139-case set, but are retained so the final suite is reconciled rather than merely restoring the old total.

| Current test ID | Test title and location | Current symptom | Disposition |
|---|---|---|---|
| `43fab723a70dd27624c7-5d2d7cb02d6cf36dac97` | `tests/interactive.spec.ts` — `sq-button` supports icon slot | Initial icon-slot assertion fails after the custom element loads | Resolved: `sq-button` now always renders its named slot and hides it only when empty; regression passes |
| `5d2868f7d23420c27cca-c4747e080038c02d7609` | `tests/navigation.spec.ts` — `sq-tabs` tab panels show/hide correctly | Panel visibility assertion fails | Resolved: fixture uses `slot="panel"` and verifies selection-driven visibility; regression passes |
| `bb74ee46605a83888699-b290bb2a003c647bf765` | `tests/overlay.spec.ts` — `sq-dialog` renders dialog | Closed/default dialog visibility assertion fails | Resolved: test now opens it and asserts the dialog role/open state; focused spec passes |

### Additional test-contract alignment (not a failure)

`tests/integration.spec.ts:183` now assigns `sq-nav` to the explicit `slot="default"` consumed by `sq-header` (`src/components/semantic/sq-header.ts`) and uses anchors for breadcrumb items. Its test ID `4c8f7e420cc033ba00ea-74265fda1a4806847ee3` was not in the 26 failures from `test-results/triage-stage2-origin/.last-run.json`; this is a contract-alignment improvement, not a claimed failure resolution.

## Per-failure ledger

| Historical ID | Test title and location | Original symptom | Baseline reproduction | Initial symptom group | Affected files | Step-1 resolution snapshot |
|---|---|---|---|---|---|---|
| `78aad05c6510fa8136d4-1c8a1f8a27fd264e6ed6` | `tests/data-display.spec.ts:16` — `sq-tag` renders tag with label | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-tag.ts` | Pending |
| `78aad05c6510fa8136d4-972e75db9ce2247375d6` | `tests/data-display.spec.ts:27` — `sq-tag` supports all variants | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-tag.ts` | Pending |
| `78aad05c6510fa8136d4-c4276c5d7f46b444efa6` | `tests/data-display.spec.ts:42` — `sq-tag` supports all sizes | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-tag.ts` | Pending |
| `78aad05c6510fa8136d4-187512dd9e112a348cfd` | `tests/data-display.spec.ts:57` — `sq-tag` removable tag shows close button | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-tag.ts` | Pending |
| `78aad05c6510fa8136d4-8bba0ec8ad581a5b8cc4` | `tests/data-display.spec.ts:68` — `sq-tag` clickable tag fires click event | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-tag.ts` | Pending |
| `78aad05c6510fa8136d4-feb7f292484ff09de911` | `tests/data-display.spec.ts:79` — `sq-tag` disabled tag is not interactive | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-tag.ts` | Pending |
| `78aad05c6510fa8136d4-7200ca1d5da3a9314465` | `tests/data-display.spec.ts:142` — `sq-badge` dot variant shows dot | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-badge.ts` | Pending |
| `78aad05c6510fa8136d4-c4f5056b1a320190768f` | `tests/data-display.spec.ts:162` — `sq-badge` count property displays number | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-badge.ts` | Pending |
| `78aad05c6510fa8136d4-8cef1fb556fc783486a4` | `tests/data-display.spec.ts:186` — `sq-avatar` renders avatar with initials | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-avatar.ts` | Pending |
| `78aad05c6510fa8136d4-f16a836d78ef52ef5662` | `tests/data-display.spec.ts:197` — `sq-avatar` supports different sizes | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-avatar.ts` | Pending |
| `78aad05c6510fa8136d4-25eefcf443b05928ed6b` | `tests/data-display.spec.ts:211` — `sq-avatar` supports different shapes | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-avatar.ts` | Pending |
| `78aad05c6510fa8136d4-e2b9a465d7491f5dc262` | `tests/data-display.spec.ts:225` — `sq-avatar` supports different variants | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-avatar.ts` | Pending |
| `78aad05c6510fa8136d4-de221a73d6153b652090` | `tests/data-display.spec.ts:253` — `sq-timeline` renders timeline | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-timeline.ts` | Pending |
| `78aad05c6510fa8136d4-e3296867b3896f5bda10` | `tests/data-display.spec.ts:297` — `sq-tree` renders tree component | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-tree.ts` | Pending |
| `78aad05c6510fa8136d4-d250b1d2e262f470531d` | `tests/data-display.spec.ts:307` — `sq-tree` supports selection modes | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-tree.ts` | Pending |
| `78aad05c6510fa8136d4-fe158e43c84747d6a68d` | `tests/data-display.spec.ts:321` — `sq-tree` shows checkboxes when enabled | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-tree.ts` | Pending |
| `78aad05c6510fa8136d4-73967291ff976acdaf64` | `tests/data-display.spec.ts:332` — `sq-tree` shows search when enabled | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-tree.ts` | Pending |
| `78aad05c6510fa8136d4-e2c7abd439f67a548f52` | `tests/data-display.spec.ts:343` — `sq-tree` expand-all expands all nodes | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-tree.ts` | Pending |
| `78aad05c6510fa8136d4-692eeeb9ca57953f4bae` | `tests/data-display.spec.ts:402` — `sq-timetree` renders with nodes | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-timetree.ts` | Pending |
| `78aad05c6510fa8136d4-2469c5f44919a73373f1` | `tests/data-display.spec.ts:412` — `sq-timetree` renders with nodes array | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-timetree.ts` | Pending |
| `78aad05c6510fa8136d4-5083906cebf133f2fbbd` | `tests/data-display.spec.ts:430` — `sq-timetree` renders with branches | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-timetree.ts` | Pending |
| `78aad05c6510fa8136d4-124d87132abd9ec466c0` | `tests/data-display.spec.ts:452` — `sq-timetree` shows branch legend | M | Reproduced | P-RENDER | test; `src/components/data-display/sq-timetree.ts` | Pending |
| `78aad05c6510fa8136d4-51deb2ebd19a1d0b7086` | `tests/data-display.spec.ts:473` — `sq-timetree` supports node variants | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-timetree.ts` | Pending |
| `78aad05c6510fa8136d4-899ee9630b342f3f4a66` | `tests/data-display.spec.ts:492` — `sq-timetree` renders node with description | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-timetree.ts` | Pending |
| `78aad05c6510fa8136d4-3545cc0f5071ec35c37b` | `tests/data-display.spec.ts:509` — `sq-timetree` supports dense mode | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-timetree.ts` | Pending |
| `78aad05c6510fa8136d4-481b6d78d1b1440ac313` | `tests/data-display.spec.ts:533` — `sq-timetree` renders SVG connectors between nodes | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-timetree.ts` | Pending |
| `78aad05c6510fa8136d4-394ffdc15d913413bd64` | `tests/data-display.spec.ts:551` — `sq-timetree` supports merge target nodes | H | Reproduced | P-RENDER | test; `src/components/data-display/sq-timetree.ts` | Pending |
| `f244420653f4516f49d7-003a2b82fd26d66b3b2c` | `tests/diagnose-theme.spec.ts:3` — diagnose storybook theme switching | E | Reproduced | P-ENV | test; Storybook server at `127.0.0.1:6006` | Pending |
| `eccc8495635fa8823817-398d064ef2d87be33c5b` | `tests/feedback.spec.ts:65` — `sq-alert` dismissed alert is hidden | I | Reproduced | P-INTERACTION | test; `src/components/feedback/sq-alert.ts` | Pending |
| `0f5a47523bd5a53814d5-be0e89e1cd81e0def1fa` | `tests/head.spec.ts:16` — `sq-head-elements` renders documentation card | H | Reproduced | P-RENDER | test; `src/components/head/sq-head-elements.ts` | Pending |
| `0f5a47523bd5a53814d5-6aa370d5f391ff112884` | `tests/head.spec.ts:26` — `sq-head-elements` displays heading | H | Reproduced | P-RENDER | test; `src/components/head/sq-head-elements.ts` | Pending |
| `0f5a47523bd5a53814d5-ce76e4ba924a03a25255` | `tests/head.spec.ts:37` — `sq-head-elements` displays description paragraph | H | Reproduced | P-RENDER | test; `src/components/head/sq-head-elements.ts` | Pending |
| `0f5a47523bd5a53814d5-ce080523b0f28a7bd887` | `tests/head.spec.ts:47` — `sq-head-elements` displays document structure category | H | Reproduced | P-RENDER | test; `src/components/head/sq-head-elements.ts` | Pending |
| `0f5a47523bd5a53814d5-e86f7972385f9ed4b7cd` | `tests/head.spec.ts:58` — `sq-head-elements` displays metadata category | H | Reproduced | P-RENDER | test; `src/components/head/sq-head-elements.ts` | Pending |
| `0f5a47523bd5a53814d5-25535029ca6596861905` | `tests/head.spec.ts:69` — `sq-head-elements` displays element tags | H | Reproduced | P-RENDER | test; `src/components/head/sq-head-elements.ts` | Pending |
| `0f5a47523bd5a53814d5-d5f1d97a3de16391d726` | `tests/head.spec.ts:79` — `sq-head-elements` displays all categories | C | Reproduced | P-RENDER | test; `src/components/head/sq-head-elements.ts` | Pending |
| `0f5a47523bd5a53814d5-ff3c8e3a4e7b56bcde25` | `tests/head.spec.ts:103` — `sq-head-elements` renders with CSS custom properties | H | Reproduced | P-RENDER | test; `src/components/head/sq-head-elements.ts` | Pending |
| `4c8f7e420cc033ba00ea-869c39ea3b72c4f6d4cf` | `tests/integration.spec.ts:53` — complete form with validation and submission | H | Reproduced | P-RENDER | test; `src/components/form/sq-textarea.ts`, `src/components/form/sq-form.ts` | Pending |
| `4c8f7e420cc033ba00ea-1e36d3735559241ec391` | `tests/integration.spec.ts:130` — data table with pagination | M | Reproduced | P-RENDER | test; `src/components/table/sq-table.ts`, `src/components/navigation/sq-pagination.ts` | Pending |
| `4c8f7e420cc033ba00ea-bebab7d97ddd418e1884` | `tests/integration.spec.ts:269` — flex layout with badges and avatars | H | Reproduced | P-RENDER | test; `src/components/layout/sq-divider.ts`, `src/components/data-display/sq-badge.ts`, `src/components/data-display/sq-avatar.ts` | Pending |
| `4c8f7e420cc033ba00ea-484cbd0fba93779cb91a` | `tests/integration.spec.ts:306` — progress and spinner loading states | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-progress.ts`, `src/components/interactive/sq-spinner.ts` | Pending |
| `43fab723a70dd27624c7-330739c177c623eaaf2a` | `tests/interactive.spec.ts:16` — `sq-button` renders with default properties | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-button.ts` | Pending |
| `43fab723a70dd27624c7-a0a9978f7e9184a334c5` | `tests/interactive.spec.ts:30` — `sq-button` supports all variants | A | Reproduced | P-API | test; `src/components/interactive/sq-button.ts` | Pending |
| `43fab723a70dd27624c7-a38fd3c45f6d718faebb` | `tests/interactive.spec.ts:47` — `sq-button` supports all sizes | A | Reproduced | P-API | test; `src/components/interactive/sq-button.ts` | Pending |
| `43fab723a70dd27624c7-bacfe3eac1e2c6b173c1` | `tests/interactive.spec.ts:64` — `sq-button` disabled state prevents clicks | A | Reproduced | P-API | test; `src/components/interactive/sq-button.ts` | Pending |
| `43fab723a70dd27624c7-3805cb92d410ae0df392` | `tests/interactive.spec.ts:74` — `sq-button` loading state shows spinner | M | Reproduced | P-RENDER | test; `src/components/interactive/sq-button.ts` | Pending |
| `43fab723a70dd27624c7-3bee4098cdae75fa5e84` | `tests/interactive.spec.ts:87` — `sq-button` click event is dispatched | I | Reproduced | P-INTERACTION | test; `src/components/interactive/sq-button.ts` | Pending |
| `43fab723a70dd27624c7-691092a4b3f9afcdf2e2` | `tests/interactive.spec.ts:197` — `sq-accordion` toggles on click | I | Reproduced | P-INTERACTION | test; `src/components/interactive/sq-accordion.ts` | Pending |
| `43fab723a70dd27624c7-186351c05b55b645f027` | `tests/interactive.spec.ts:236` — `sq-switch` renders in unchecked state by default | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-switch.ts` | Pending |
| `43fab723a70dd27624c7-c6b3376566ea9c5202f4` | `tests/interactive.spec.ts:246` — `sq-switch` can be checked via property | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-switch.ts` | Pending |
| `43fab723a70dd27624c7-fd07ed188d7881605df1` | `tests/interactive.spec.ts:256` — `sq-switch` toggles on click | I | Reproduced | P-INTERACTION | test; `src/components/interactive/sq-switch.ts` | Pending |
| `43fab723a70dd27624c7-98408f4f0fd2290fdd9e` | `tests/interactive.spec.ts:267` — `sq-switch` disabled state prevents interaction | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-switch.ts` | Pending |
| `43fab723a70dd27624c7-513b0c5c237459c37582` | `tests/interactive.spec.ts:325` — `sq-progress` renders with default value | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-progress.ts` | Pending |
| `43fab723a70dd27624c7-8f439ee2021a6fc44e06` | `tests/interactive.spec.ts:335` — `sq-progress` displays correct progress value | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-progress.ts` | Pending |
| `43fab723a70dd27624c7-9b0d7026e102dd882373` | `tests/interactive.spec.ts:345` — `sq-progress` shows label when enabled | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-progress.ts` | Pending |
| `43fab723a70dd27624c7-92d5c2a9830f411393ee` | `tests/interactive.spec.ts:355` — `sq-progress` supports indeterminate state | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-progress.ts` | Pending |
| `43fab723a70dd27624c7-e2069c7aff6fa35f5595` | `tests/interactive.spec.ts:379` — `sq-meter` renders meter element | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-meter.ts` | Pending |
| `43fab723a70dd27624c7-a4076a5de7800402bcfc` | `tests/interactive.spec.ts:389` — `sq-meter` supports custom min/max values | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-meter.ts` | Pending |
| `43fab723a70dd27624c7-51bd7f49601cb274e3ef` | `tests/interactive.spec.ts:481` — `sq-skeleton` renders skeleton placeholder | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-skeleton.ts` | Pending |
| `43fab723a70dd27624c7-da803f0c549bf5985698` | `tests/interactive.spec.ts:491` — `sq-skeleton` supports custom dimensions | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-skeleton.ts` | Pending |
| `43fab723a70dd27624c7-2cb45a3227bd8b52d253` | `tests/interactive.spec.ts:576` — `sq-carousel` shows dot navigation | C | Reproduced | P-RENDER | test; `src/components/interactive/sq-carousel.ts` | Pending |
| `43fab723a70dd27624c7-1b965c8b2ddb1599b829` | `tests/interactive.spec.ts:592` — `sq-carousel` navigates to next slide on next button click | I | Reproduced | P-INTERACTION | test; `src/components/interactive/sq-carousel.ts` | Pending |
| `43fab723a70dd27624c7-6d5d0f30e5a6db26d413` | `tests/interactive.spec.ts:611` — `sq-carousel` navigates to previous slide on prev button click | I | Reproduced | P-INTERACTION | test; `src/components/interactive/sq-carousel.ts` | Pending |
| `43fab723a70dd27624c7-a410b9ccb60c78d86865` | `tests/interactive.spec.ts:649` — `sq-carousel` shows pause/play button when auto-play is enabled | M | Reproduced | P-RENDER | test; `src/components/interactive/sq-carousel.ts` | Pending |
| `43fab723a70dd27624c7-877776370d0b96e6e0dc` | `tests/interactive.spec.ts:664` — `sq-carousel` shows slide counter | M | Reproduced | P-RENDER | test; `src/components/interactive/sq-carousel.ts` | Pending |
| `43fab723a70dd27624c7-32d2d685f0ab7e78ba72` | `tests/interactive.spec.ts:726` — `sq-clipboard` renders with default label | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-clipboard.ts` | Pending |
| `43fab723a70dd27624c7-35a1f7886e6fbc8bb257` | `tests/interactive.spec.ts:737` — `sq-clipboard` renders with custom label | M | Reproduced | P-RENDER | test; `src/components/interactive/sq-clipboard.ts` | Pending |
| `43fab723a70dd27624c7-41f1f8a9ce1668c235af` | `tests/interactive.spec.ts:747` — `sq-clipboard` clicking copies text and shows feedback | I | Reproduced | P-INTERACTION | test; `src/components/interactive/sq-clipboard.ts` | Pending |
| `43fab723a70dd27624c7-f039abb630a090ae8b30` | `tests/interactive.spec.ts:760` — `sq-clipboard` emits copy event on click | I | Reproduced | P-INTERACTION | test; `src/components/interactive/sq-clipboard.ts` | Pending |
| `43fab723a70dd27624c7-c7b1d5604bcda773ca56` | `tests/interactive.spec.ts:785` — `sq-clipboard` resets to copy state after feedback duration | I | Reproduced | P-INTERACTION | test; `src/components/interactive/sq-clipboard.ts` | Pending |
| `43fab723a70dd27624c7-d7074c37c9055bdb19c5` | `tests/interactive.spec.ts:800` — `sq-clipboard` renders with copy icon | M | Reproduced | P-RENDER | test; `src/components/interactive/sq-clipboard.ts` | Pending |
| `43fab723a70dd27624c7-98a74b73f811c2f8039e` | `tests/interactive.spec.ts:824` — `sq-split-button` renders with default label | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-split-button.ts` | Pending |
| `43fab723a70dd27624c7-f759061e7c6a395024b0` | `tests/interactive.spec.ts:835` — `sq-split-button` renders with variant styles | H | Reproduced | P-RENDER | test; `src/components/interactive/sq-split-button.ts` | Pending |
| `43fab723a70dd27624c7-9987f34447508feb8f2c` | `tests/interactive.spec.ts:886` — `sq-split-button` opens dropdown on arrow button click | I | Reproduced | P-INTERACTION | test; `src/components/interactive/sq-split-button.ts` | Pending |
| `43fab723a70dd27624c7-ccfc52405e02e68a904a` | `tests/interactive.spec.ts:920` — `sq-split-button` renders dropdown options | M | Reproduced | P-RENDER | test; `src/components/interactive/sq-split-button.ts` | Pending |
| `43fab723a70dd27624c7-fd7cc5b4483423adac36` | `tests/interactive.spec.ts:939` — `sq-split-button` emits select event on option click | I | Reproduced | P-INTERACTION | test; `src/components/interactive/sq-split-button.ts` | Pending |
| `43fab723a70dd27624c7-8f03a090fc6a3ec9e2bb` | `tests/interactive.spec.ts:971` — `sq-split-button` closes dropdown after option selection | I | Reproduced | P-INTERACTION | test; `src/components/interactive/sq-split-button.ts` | Pending |
| `43fab723a70dd27624c7-bd68a0ed0481be3bdd51` | `tests/interactive.spec.ts:990` — `sq-split-button` renders divider in menu | M | Reproduced | P-RENDER | test; `src/components/interactive/sq-split-button.ts` | Pending |
| `43fab723a70dd27624c7-865a04c6ac5c1b61fb45` | `tests/interactive.spec.ts:1010` — `sq-split-button` disables menu items | M | Reproduced | P-RENDER | test; `src/components/interactive/sq-split-button.ts` | Pending |
| `9f98fd8c8d1538f5ebbb-6176bab8f1ec6fcdeee9` | `tests/layout.spec.ts:129` — `sq-divider` renders horizontal divider by default | H | Reproduced | P-RENDER | test; `src/components/layout/sq-divider.ts` | Pending |
| `9f98fd8c8d1538f5ebbb-4c5f7de202c8d1c32eca` | `tests/layout.spec.ts:139` — `sq-divider` supports vertical orientation | H | Reproduced | P-RENDER | test; `src/components/layout/sq-divider.ts` | Pending |
| `9f98fd8c8d1538f5ebbb-abd2805426712b96595e` | `tests/layout.spec.ts:149` — `sq-divider` inset option adds margin | H | Reproduced | P-RENDER | test; `src/components/layout/sq-divider.ts` | Pending |
| `66eff6f10bb92964d9d6-ef3162430f24660e8bae` | `tests/media.spec.ts:16` — `sq-audio` renders audio player | H | Reproduced | P-RENDER | test; `src/components/media/sq-audio.ts` | Pending |
| `66eff6f10bb92964d9d6-3cab708292a4960ce0f8` | `tests/media.spec.ts:26` — `sq-audio` shows controls when enabled | H | Reproduced | P-RENDER | test; `src/components/media/sq-audio.ts` | Pending |
| `66eff6f10bb92964d9d6-23edd36e6f02fa344cde` | `tests/media.spec.ts:36` — `sq-audio` supports different variants | H | Reproduced | P-RENDER | test; `src/components/media/sq-audio.ts` | Pending |
| `66eff6f10bb92964d9d6-ada847f7ed97e3715a0c` | `tests/media.spec.ts:51` — `sq-audio` supports loop property | H | Reproduced | P-RENDER | test; `src/components/media/sq-audio.ts` | Pending |
| `66eff6f10bb92964d9d6-6d959b3f9bbc1ae1667a` | `tests/media.spec.ts:61` — `sq-audio` supports muted property | H | Reproduced | P-RENDER | test; `src/components/media/sq-audio.ts` | Pending |
| `66eff6f10bb92964d9d6-0b26245c3b5a431160bf` | `tests/media.spec.ts:71` — `sq-audio` supports downloadable option | H | Reproduced | P-RENDER | test; `src/components/media/sq-audio.ts` | Pending |
| `66eff6f10bb92964d9d6-f84a006cbdc4382dcee6` | `tests/media.spec.ts:96` — `sq-video` renders video player | H | Reproduced | P-RENDER | test; `src/components/media/sq-video.ts` | Pending |
| `66eff6f10bb92964d9d6-de92a9f1a0847e9bdccf` | `tests/media.spec.ts:106` — `sq-video` shows controls when enabled | H | Reproduced | P-RENDER | test; `src/components/media/sq-video.ts` | Pending |
| `66eff6f10bb92964d9d6-47c6b91c273fc2470cd6` | `tests/media.spec.ts:116` — `sq-video` supports poster image | H | Reproduced | P-RENDER | test; `src/components/media/sq-video.ts` | Pending |
| `66eff6f10bb92964d9d6-917aca4906336d1a22b5` | `tests/media.spec.ts:126` — `sq-video` supports loop property | H | Reproduced | P-RENDER | test; `src/components/media/sq-video.ts` | Pending |
| `66eff6f10bb92964d9d6-adcf8c42dc47e76f46b8` | `tests/media.spec.ts:136` — `sq-video` supports muted property | H | Reproduced | P-RENDER | test; `src/components/media/sq-video.ts` | Pending |
| `66eff6f10bb92964d9d6-0ff6343bdcad75993787` | `tests/media.spec.ts:146` — `sq-video` supports playsinline property | H | Reproduced | P-RENDER | test; `src/components/media/sq-video.ts` | Pending |
| `66eff6f10bb92964d9d6-22e4858055a4071e5d61` | `tests/media.spec.ts:170` — `sq-image` renders image with src | H | Reproduced | P-RENDER | test; `src/components/media/sq-image.ts` | Pending |
| `66eff6f10bb92964d9d6-b70605733494d19b8eb8` | `tests/media.spec.ts:180` — `sq-image` supports custom dimensions | H | Reproduced | P-RENDER | test; `src/components/media/sq-image.ts` | Pending |
| `66eff6f10bb92964d9d6-b38b9c7662e40dcccb83` | `tests/media.spec.ts:190` — `sq-image` supports different object-fit values | H | Reproduced | P-RENDER | test; `src/components/media/sq-image.ts` | Pending |
| `66eff6f10bb92964d9d6-2854b99132a880a5a3f9` | `tests/media.spec.ts:204` — `sq-image` lazy loading is enabled by default | H | Reproduced | P-RENDER | test; `src/components/media/sq-image.ts` | Pending |
| `66eff6f10bb92964d9d6-068beb69200d79f2ad0b` | `tests/media.spec.ts:228` — `sq-iframe` renders iframe with src | H | Reproduced | P-RENDER | test; `src/components/media/sq-iframe.ts` | Pending |
| `66eff6f10bb92964d9d6-cf10d0f32962a9591449` | `tests/media.spec.ts:238` — `sq-iframe` supports different aspect ratios | H | Reproduced | P-RENDER | test; `src/components/media/sq-iframe.ts` | Pending |
| `66eff6f10bb92964d9d6-00c4a147db4a26670052` | `tests/media.spec.ts:252` — `sq-iframe` supports sandbox attribute | H | Reproduced | P-RENDER | test; `src/components/media/sq-iframe.ts` | Pending |
| `66eff6f10bb92964d9d6-de2921106982b30f8ebd` | `tests/media.spec.ts:276` — `sq-album-cover` renders album cover | H | Reproduced | P-RENDER | test; `src/components/media/sq-album-cover.ts` | Pending |
| `66eff6f10bb92964d9d6-645e56126c21f6c0d7b6` | `tests/media.spec.ts:286` — `sq-album-cover` supports different sizes | H | Reproduced | P-RENDER | test; `src/components/media/sq-album-cover.ts` | Pending |
| `66eff6f10bb92964d9d6-bfea8f03ebf2aa77e68f` | `tests/media.spec.ts:300` — `sq-album-cover` supports different shapes | H | Reproduced | P-RENDER | test; `src/components/media/sq-album-cover.ts` | Pending |
| `66eff6f10bb92964d9d6-e881c3c786c20cfa0f30` | `tests/media.spec.ts:314` — `sq-album-cover` shows play overlay on hover | H | Reproduced | P-RENDER | test; `src/components/media/sq-album-cover.ts` | Pending |
| `66eff6f10bb92964d9d6-79a4df178f88f313a4e2` | `tests/media.spec.ts:324` — `sq-album-cover` shows now-playing indicator | H | Reproduced | P-RENDER | test; `src/components/media/sq-album-cover.ts` | Pending |
| `66eff6f10bb92964d9d6-ae6cfcc35a1478107be8` | `tests/media.spec.ts:348` — `sq-song-row` renders song row | H | Reproduced | P-RENDER | test; `src/components/media/sq-song-row.ts` | Pending |
| `66eff6f10bb92964d9d6-5636b7e47ffb3982fd8e` | `tests/media.spec.ts:358` — `sq-song-row` shows playing state | H | Reproduced | P-RENDER | test; `src/components/media/sq-song-row.ts` | Pending |
| `66eff6f10bb92964d9d6-61207c1e8853bc7da8cf` | `tests/media.spec.ts:368` — `sq-song-row` shows liked state | H | Reproduced | P-RENDER | test; `src/components/media/sq-song-row.ts` | Pending |
| `66eff6f10bb92964d9d6-314f9bd0cf68fd33de30` | `tests/media.spec.ts:378` — `sq-song-row` shows album column when enabled | H | Reproduced | P-RENDER | test; `src/components/media/sq-song-row.ts` | Pending |
| `66eff6f10bb92964d9d6-892039bd6e1134f1a390` | `tests/media.spec.ts:402` — `sq-equalizer` renders equalizer | H | Reproduced | P-RENDER | test; `src/components/media/sq-equalizer.ts` | Pending |
| `66eff6f10bb92964d9d6-04bba88b2e54726e51d7` | `tests/media.spec.ts:412` — `sq-equalizer` supports custom bar count | H | Reproduced | P-RENDER | test; `src/components/media/sq-equalizer.ts` | Pending |
| `66eff6f10bb92964d9d6-57d99d47911d955bbcf4` | `tests/media.spec.ts:422` — `sq-equalizer` supports different variants | H | Reproduced | P-RENDER | test; `src/components/media/sq-equalizer.ts` | Pending |
| `66eff6f10bb92964d9d6-528779f0954d4b5d6c8b` | `tests/media.spec.ts:436` — `sq-equalizer` paused state stops animation | H | Reproduced | P-RENDER | test; `src/components/media/sq-equalizer.ts` | Pending |
| `5d2868f7d23420c27cca-de265b8ec9e8aad19398` | `tests/navigation.spec.ts:16` — `sq-tabs` renders tabs with first tab active | H | Reproduced | P-RENDER | test; `src/components/navigation/sq-tabs.ts` | Pending |
| `5d2868f7d23420c27cca-cfff64f5ee84172bfa36` | `tests/navigation.spec.ts:32` — `sq-tabs` switches tabs on click | I | Reproduced | P-INTERACTION | test; `src/components/navigation/sq-tabs.ts` | Pending |
| `5d2868f7d23420c27cca-bbfc33378ae6a2b298f9` | `tests/navigation.spec.ts:48` — `sq-tabs` supports pill variant | H | Reproduced | P-RENDER | test; `src/components/navigation/sq-tabs.ts` | Pending |
| `5d2868f7d23420c27cca-4b51bae34a41b0996a2a` | `tests/navigation.spec.ts:63` — `sq-tabs` tab with badge shows count | M | Reproduced | P-RENDER | test; `src/components/navigation/sq-tabs.ts` | Pending |
| `5d2868f7d23420c27cca-013d2814f1bcfe80f000` | `tests/navigation.spec.ts:275` — `sq-link` external link opens in new tab | A | Reproduced | P-API | test; `src/components/navigation/sq-link.ts` | Pending |
| `5d2868f7d23420c27cca-83041f0b937d78368336` | `tests/navigation.spec.ts:285` — `sq-link` download link triggers download | A | Reproduced | P-API | test; `src/components/navigation/sq-link.ts` | Pending |
| `5d2868f7d23420c27cca-f5c41f8aabe8c4dde8ed` | `tests/navigation.spec.ts:309` — `sq-stepper` renders stepper with steps | H | Reproduced | P-RENDER | test; `src/components/navigation/sq-stepper.ts` | Pending |
| `5d2868f7d23420c27cca-ace06cb0c728cb11a492` | `tests/navigation.spec.ts:319` — `sq-stepper` supports vertical orientation | H | Reproduced | P-RENDER | test; `src/components/navigation/sq-stepper.ts` | Pending |
| `5d2868f7d23420c27cca-148f0c3d4197903053db` | `tests/navigation.spec.ts:329` — `sq-stepper` clickable steps allow navigation | H | Reproduced | P-RENDER | test; `src/components/navigation/sq-stepper.ts` | Pending |
| `5d2868f7d23420c27cca-f090670bcd034fb75730` | `tests/navigation.spec.ts:353` — `sq-pagination` renders pagination controls | H | Reproduced | P-RENDER | test; `src/components/navigation/sq-pagination.ts` | Pending |
| `5d2868f7d23420c27cca-dc749369bff503dea9f6` | `tests/navigation.spec.ts:363` — `sq-pagination` shows page info when enabled | H | Reproduced | P-RENDER | test; `src/components/navigation/sq-pagination.ts` | Pending |
| `5d2868f7d23420c27cca-ff83f6290df78293db76` | `tests/navigation.spec.ts:373` — `sq-pagination` navigates to next page on click | H | Reproduced | P-RENDER | test; `src/components/navigation/sq-pagination.ts` | Pending |
| `5d2868f7d23420c27cca-1ee9f1b08469505fcde3` | `tests/navigation.spec.ts:397` — `sq-menu-divider` renders as horizontal separator | H | Reproduced | P-RENDER | test; `src/components/navigation/sq-menu-divider.ts` | Pending |
| `5d2868f7d23420c27cca-cce9e122f31e760325f2` | `tests/navigation.spec.ts:407` — `sq-menu-divider` renders `hr` with separator role | H | Reproduced | P-RENDER | test; `src/components/navigation/sq-menu-divider.ts` | Pending |
| `5d2868f7d23420c27cca-d3a8da88a4aa57245b30` | `tests/navigation.spec.ts:420` — `sq-menu-divider` renders within a menu context | H | Reproduced | P-RENDER | test; `src/components/navigation/sq-menu-divider.ts` | Pending |
| `5d2868f7d23420c27cca-74645407e1a7da9640c5` | `tests/navigation.spec.ts:436` — `sq-menu-divider` applies CSS custom properties | H | Reproduced | P-RENDER | test; `src/components/navigation/sq-menu-divider.ts` | Pending |
| `bb74ee46605a83888699-e9b7705b3e6894a0de73` | `tests/overlay.spec.ts:88` — `sq-dropdown` renders dropdown | H | Reproduced | P-RENDER | test; `src/components/overlay/sq-dropdown.ts` | Pending |
| `bb74ee46605a83888699-27f5ccb35ecbe49caba8` | `tests/overlay.spec.ts:108` — `sq-dropdown` supports custom dimensions | H | Reproduced | P-RENDER | test; `src/components/overlay/sq-dropdown.ts` | Pending |
| `bb74ee46605a83888699-bdeb4fd52787f11f7e3c` | `tests/overlay.spec.ts:118` — `sq-dropdown` disabled state prevents interaction | H | Reproduced | P-RENDER | test; `src/components/overlay/sq-dropdown.ts` | Pending |
| `bb74ee46605a83888699-32046501b40020672c55` | `tests/overlay.spec.ts:186` — `sq-drawer` supports different positions | A | Reproduced | P-API | test; `src/components/overlay/sq-drawer.ts` | Pending |
| `39d1a39d8711a7a10435-02307b8dd4287c3d50d1` | `tests/semantic.spec.ts:116` — `sq-nav` supports different variants | A | Reproduced | P-API | test; `src/components/semantic/sq-nav.ts` | Pending |
| `39d1a39d8711a7a10435-75e31be5c8bc69cdd23f` | `tests/semantic.spec.ts:484` — `sq-th` sets programmatic align property | A | Reproduced | P-API | test; `src/components/semantic/sq-th.ts` | Pending |
| `39d1a39d8711a7a10435-cac8adcf1f2092b3bdcf` | `tests/semantic.spec.ts:502` — `sq-th` sets programmatic sort property | A | Reproduced | P-API | test; `src/components/semantic/sq-th.ts` | Pending |
| `39d1a39d8711a7a10435-fc02167cae131e222ba7` | `tests/semantic.spec.ts:621` — `sq-td` sets programmatic align property | A | Reproduced | P-API | test; `src/components/semantic/sq-td.ts` | Pending |
| `39d1a39d8711a7a10435-957503ba9431dc577e95` | `tests/semantic.spec.ts:639` — `sq-td` sets programmatic truncate property | A | Reproduced | P-API | test; `src/components/semantic/sq-td.ts` | Pending |

The `Pending` values in the Step-1 resolution snapshot above are historical placeholders; the verified ID mapping is authoritative, and no baseline case remains pending after final verification.

## Final verification and closure

- Full suite: `npm test -- '--reporter=line' '--output=test-results/final-full-20261129'` — 376 passed, 0 failed, 376 total; exit code 0; Chromium; 8 workers.
- Focused coverage: all 262 tests across the ten affected specs and the local theme regression passed. The former external Storybook refusal is no longer part of the test; its former test ID now verifies local theme mode and descendant token behavior.
- Build: `npm run build` — `tsc` passed and Vite built 90 modules; exit code 0.
- `git diff --check` passed. Git printed only Windows line-ending conversion notices for modified test files.
- Disposition: all 139 historical failures now pass; the 23 residual cases have explicit ID-level causes and verification above, the remaining 115 map to `FX-ORIGIN`, and the one Storybook diagnostic case is explicitly reclassified as an environment-bound debug test and replaced with a local regression. Three non-baseline tests exposed after component registration were corrected and pass; the separate header-slot test update is documented as contract alignment, not a failure. No skips, disabled tests, weakened assertions, or removals were used.
- Runtime-only warning: Node reports `NO_COLOR` is ignored when `FORCE_COLOR` is set; it did not affect test or build results.

## Closure criteria

- All shared cause groups above are tied to the individual historical IDs; symptom similarity alone was not used to assign a cause.
- Each of the 139 baseline rows has a verified cause group or explicit environment reclassification, affected paths, resolution, and focused/full-suite evidence.
- The fresh full Chromium suite and production build both pass; no unresolved failures remain and no test was skipped, weakened, or removed.