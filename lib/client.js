window.__ModuleLoader__.load({
	id: "dsh-glass-dream",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		let _deepseek_ai_dsh_client_store = require("@deepseek-ai/dsh-client-store");
		//#region \0dsh-css:D:\Hermes Work\deepseek-harness\packages\client\ui-aqua\src\client\AquaPluginCard.module.css.mjs
		const css$3 = ".EG3s1W_card{border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);border-radius:12px;flex-direction:column;padding:16px;display:flex}.EG3s1W_head{justify-content:space-between;align-items:center;gap:16px;display:flex}.EG3s1W_text{flex-direction:column;gap:2px;min-width:0;display:flex}.EG3s1W_title{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:500;line-height:22px}.EG3s1W_description{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}.EG3s1W_toggle{border:1px solid var(--dsw-alias-border-l2);height:28px;color:var(--dsw-alias-label-primary);cursor:pointer;background:0 0;border-radius:14px;flex:none;align-items:center;gap:6px;padding:0 10px 0 6px;font-size:12px;line-height:18px;display:inline-flex}.EG3s1W_toggle:hover{background:var(--dsw-alias-interactive-bg-hover)}.EG3s1W_toggle[aria-pressed=true]{background:var(--dsw-alias-state-business-tertiary);color:var(--dsw-alias-state-business-primary);border-color:#0000}.EG3s1W_check{justify-content:center;align-items:center;width:16px;height:16px;display:inline-flex}";
		const tagId$3 = "dsh-glass-dream/AquaPluginCard.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$3) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-glass-dream";
			tag.dataset.pluginCss = tagId$3;
			tag.textContent = css$3;
			document.head.appendChild(tag);
		}
		var AquaPluginCard_module_css_default = {
			"check": "EG3s1W_check",
			"head": "EG3s1W_head",
			"title": "EG3s1W_title",
			"toggle": "EG3s1W_toggle",
			"description": "EG3s1W_description",
			"card": "EG3s1W_card",
			"text": "EG3s1W_text"
		};
		//#endregion
		//#region src/client/AquaPluginCard.tsx
		/**
		* Aqua card registered into the Plugins settings section's configurable tab
		* (`settings.plugin.item`): the master on/off switch — name, description, and
		* one toggle, in the section's card language. Every other knob lives in the
		* General settings' Appearance row, so the card stays the same shape as the
		* other plugin cards.
		*/
		/**
		* Render the Aqua plugin card.
		* @param props - composed slot props.
		* @returns the card list item.
		*/
		function AquaPluginCard(props) {
			const { t, setEnabled, useStore } = props;
			const enabled = useStore((s) => s.enabled);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", {
				className: AquaPluginCard_module_css_default.card,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: AquaPluginCard_module_css_default.head,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AquaPluginCard_module_css_default.text,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AquaPluginCard_module_css_default.title,
							children: t("aqua.title")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AquaPluginCard_module_css_default.description,
							children: t("aqua.description")
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: AquaPluginCard_module_css_default.toggle,
						"aria-pressed": enabled,
						onClick: () => {
							setEnabled(!enabled);
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: AquaPluginCard_module_css_default.check,
							children: enabled && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCheckOutline16, {})
						}), enabled ? t("aqua.enable") : t("aqua.disable")]
					})]
				})
			});
		}
		//#endregion
		//#region \0dsh-css:D:\Hermes Work\deepseek-harness\packages\client\ui-aqua\src\client\AquaAppearanceRow.module.css.mjs
		const css$2 = ".VYJBRq_group{border-bottom:1px solid var(--dsw-alias-border-l2);flex-direction:column;gap:14px;padding:8px 0 16px;display:flex}.VYJBRq_subGroup{flex-direction:column;gap:8px;display:flex}.VYJBRq_subTitle{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:600;line-height:20px}.VYJBRq_controls{flex-direction:column;gap:10px;display:flex}.VYJBRq_row{align-items:center;gap:10px;display:flex}.VYJBRq_rowLabel{width:92px;color:var(--dsw-alias-label-secondary);flex:none;font-size:12px;line-height:18px}.VYJBRq_inlineLabel{color:var(--dsw-alias-label-secondary);flex:none;font-size:12px;line-height:18px}.VYJBRq_rowHint{color:var(--dsw-alias-label-tertiary);margin-top:-4px;margin-left:102px;font-size:12px;line-height:18px}.VYJBRq_groupHint{color:var(--dsw-alias-label-tertiary);margin-top:-4px;font-size:12px;line-height:18px}.VYJBRq_knobHint{color:var(--dsw-alias-label-tertiary);margin-top:-4px;margin-left:102px;font-size:12px;line-height:18px}.VYJBRq_toggle,.VYJBRq_toggleOn{border:1px solid var(--dsw-alias-border-l2);height:28px;color:var(--dsw-alias-label-primary);cursor:pointer;background:0 0;border-radius:14px;align-items:center;gap:6px;padding:0 10px 0 6px;font-size:12px;line-height:18px;display:inline-flex}.VYJBRq_toggle:hover{background:var(--dsw-alias-interactive-bg-hover)}.VYJBRq_toggleOn{background:var(--dsw-alias-state-business-tertiary);color:var(--dsw-alias-state-business-primary);border-color:#0000}.VYJBRq_check{justify-content:center;align-items:center;width:16px;height:16px;display:inline-flex}.VYJBRq_knob{align-items:center;gap:10px;display:flex}.VYJBRq_knobLabel{width:92px;color:var(--dsw-alias-label-secondary);flex:none;font-size:12px;line-height:18px}.VYJBRq_slider{min-width:0;accent-color:var(--dsw-alias-state-business-primary);flex:1}.VYJBRq_numberWrap{flex:none;align-items:center;gap:4px;display:inline-flex}.VYJBRq_number{border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);width:56px;height:26px;color:var(--dsw-alias-label-primary);text-align:right;border-radius:8px;padding:0 6px;font-size:12px;line-height:18px}.VYJBRq_number::-webkit-outer-spin-button,.VYJBRq_number::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}.VYJBRq_unit{width:18px;color:var(--dsw-alias-label-tertiary);flex:none;font-size:12px;line-height:18px}.VYJBRq_segmented{border:1px solid var(--dsw-alias-border-l2);border-radius:8px;display:inline-flex;overflow:hidden}.VYJBRq_seg,.VYJBRq_segActive{height:26px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;padding:0 12px;font-size:12px;line-height:18px}.VYJBRq_seg+.VYJBRq_seg,.VYJBRq_segActive+.VYJBRq_seg,.VYJBRq_seg+.VYJBRq_segActive{border-left:1px solid var(--dsw-alias-border-l2)}.VYJBRq_segActive{background:var(--dsw-alias-state-business-tertiary);color:var(--dsw-alias-state-business-primary)}.VYJBRq_wallpaperPick{align-items:center;gap:10px;display:flex}.VYJBRq_fileInput{display:none}.VYJBRq_pickButton{border:1px solid var(--dsw-alias-border-l2);height:26px;color:var(--dsw-alias-label-primary);cursor:pointer;background:0 0;border-radius:8px;padding:0 12px;font-size:12px;line-height:18px}.VYJBRq_pickButton:hover{background:var(--dsw-alias-interactive-bg-hover)}.VYJBRq_deleteButton{border:1px solid var(--dsw-alias-border-l2);height:26px;color:var(--dsw-alias-label-error);cursor:pointer;background:0 0;border-radius:8px;padding:0 12px;font-size:12px;line-height:18px}.VYJBRq_deleteButton:hover{background:var(--dsw-alias-interactive-bg-hover)}";
		const tagId$2 = "dsh-glass-dream/AquaAppearanceRow.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$2) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-glass-dream";
			tag.dataset.pluginCss = tagId$2;
			tag.textContent = css$2;
			document.head.appendChild(tag);
		}
		var AquaAppearanceRow_module_css_default = {
			"unit": "VYJBRq_unit",
			"toggle": "VYJBRq_toggle",
			"subGroup": "VYJBRq_subGroup",
			"knob": "VYJBRq_knob",
			"controls": "VYJBRq_controls",
			"groupHint": "VYJBRq_groupHint",
			"slider": "VYJBRq_slider",
			"subTitle": "VYJBRq_subTitle",
			"row": "VYJBRq_row",
			"rowHint": "VYJBRq_rowHint",
			"number": "VYJBRq_number",
			"toggleOn": "VYJBRq_toggleOn",
			"segmented": "VYJBRq_segmented",
			"group": "VYJBRq_group",
			"seg": "VYJBRq_seg",
			"segActive": "VYJBRq_segActive",
			"wallpaperPick": "VYJBRq_wallpaperPick",
			"rowLabel": "VYJBRq_rowLabel",
			"fileInput": "VYJBRq_fileInput",
			"deleteButton": "VYJBRq_deleteButton",
			"knobHint": "VYJBRq_knobHint",
			"numberWrap": "VYJBRq_numberWrap",
			"inlineLabel": "VYJBRq_inlineLabel",
			"check": "VYJBRq_check",
			"pickButton": "VYJBRq_pickButton",
			"knobLabel": "VYJBRq_knobLabel"
		};
		//#endregion
		//#region src/client/AquaControls.tsx
		/**
		* Shared controls for the Aqua General-settings appearance row: the Knob
		* (stepless slider + number box), a two-option Segmented picker, and the
		* wallpaper file reader. Kept in one file so the row stays a single surface.
		*/
		/** Render one knob row. */
		function Knob({ label, value, min, max, step, unit, onChange }) {
			const clamp = (n) => Math.min(max, Math.max(min, Number.isFinite(n) ? n : min));
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
				className: AquaAppearanceRow_module_css_default.knob,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: AquaAppearanceRow_module_css_default.knobLabel,
						children: label
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "range",
						className: AquaAppearanceRow_module_css_default.slider,
						min,
						max,
						step,
						value,
						onChange: (e) => {
							onChange(clamp(Number(e.target.value)));
						}
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: AquaAppearanceRow_module_css_default.numberWrap,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "number",
							className: AquaAppearanceRow_module_css_default.number,
							min,
							max,
							step,
							value,
							onChange: (e) => {
								onChange(clamp(Number(e.target.value)));
							}
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: AquaAppearanceRow_module_css_default.unit,
							children: unit
						})]
					})
				]
			});
		}
		/** Render a two-button segmented picker. */
		function Segmented({ label, value, options, onSelect }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: AquaAppearanceRow_module_css_default.segmented,
				role: "group",
				"aria-label": label,
				children: options.map((option) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: option.id === value ? AquaAppearanceRow_module_css_default.segActive : AquaAppearanceRow_module_css_default.seg,
					"aria-pressed": option.id === value,
					onClick: () => {
						onSelect(option.id);
					},
					children: option.label
				}, option.id))
			});
		}
		/** Read a file, downscale to ≤1920px, and return a compact JPEG data URL. */
		async function fileToDataUrl(file) {
			const raw = await new Promise((resolve, reject) => {
				const reader = new FileReader();
				reader.onload = () => {
					resolve(String(reader.result));
				};
				reader.onerror = () => {
					reject(reader.error);
				};
				reader.readAsDataURL(file);
			});
			const image = await new Promise((resolve, reject) => {
				const im = new Image();
				im.onload = () => {
					resolve(im);
				};
				im.onerror = () => {
					reject(/* @__PURE__ */ new Error("image load failed"));
				};
				im.src = raw;
			});
			const scale = Math.min(1, 1920 / Math.max(image.width, image.height));
			const w = Math.max(1, Math.round(image.width * scale));
			const h = Math.max(1, Math.round(image.height * scale));
			const canvas = document.createElement("canvas");
			canvas.width = w;
			canvas.height = h;
			const ctx = canvas.getContext("2d");
			if (ctx === null) return raw;
			ctx.drawImage(image, 0, 0, w, h);
			return canvas.toDataURL("image/jpeg", .82);
		}
		//#endregion
		//#region src/client/wallpaper-store.ts
		/**
		* Large wallpaper storage: videos too big for localStorage (its ~5MB quota)
		* go into IndexedDB as raw blobs, while the setting keeps a tiny `idb:<id>`
		* marker. On boot the layer loads the blob, wraps it in an object URL and
		* hands it to the <video> element — no quota trouble, survives restarts.
		*/
		const DB_NAME = "dsh-aqua-media";
		const STORE = "wallpaper";
		const DB_VERSION = 1;
		/** Fixed key holding the File System Access handle (the browser's remembered
		*  file authorization — the closest the web allows to "remember the path"). */
		const HANDLE_KEY = "videoHandle";
		function openDb() {
			return new Promise((resolve, reject) => {
				const request = indexedDB.open(DB_NAME, DB_VERSION);
				request.onupgradeneeded = () => {
					const db = request.result;
					if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
				};
				request.onsuccess = () => {
					resolve(request.result);
				};
				request.onerror = () => {
					reject(request.error ?? /* @__PURE__ */ new Error("indexedDB open failed"));
				};
			});
		}
		function tx(db, mode) {
			return db.transaction(STORE, mode).objectStore(STORE);
		}
		/** Store a blob and return its `idb:<id>` marker ('' on failure → caller
		*  falls back to the data-URL path). */
		async function saveVideoBlob(blob) {
			try {
				const db = await openDb();
				const id = `v${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
				await new Promise((resolve, reject) => {
					const request = tx(db, "readwrite").put(blob, id);
					request.onsuccess = () => {
						resolve();
					};
					request.onerror = () => {
						reject(request.error ?? /* @__PURE__ */ new Error("blob put failed"));
					};
				});
				db.close();
				return `idb:${id}`;
			} catch {
				return "";
			}
		}
		/** Load a stored blob by id (null when absent). */
		async function loadVideoBlob(id) {
			try {
				const db = await openDb();
				const blob = await new Promise((resolve, reject) => {
					const request = tx(db, "readonly").get(id);
					request.onsuccess = () => {
						resolve(request.result);
					};
					request.onerror = () => {
						reject(request.error ?? /* @__PURE__ */ new Error("blob get failed"));
					};
				});
				db.close();
				return blob ?? null;
			} catch {
				return null;
			}
		}
		/** Drop a stored blob (ignores failures). */
		async function deleteVideoBlob(id) {
			try {
				const db = await openDb();
				await new Promise((resolve) => {
					const request = tx(db, "readwrite").delete(id);
					request.onsuccess = () => {
						resolve();
					};
					request.onerror = () => {
						resolve();
					};
				});
				db.close();
			} catch {}
		}
		/** Persist a File System Access handle so the next visit can re-read the
		*  ORIGINAL file without the user picking it again. */
		async function saveVideoHandle(handle) {
			try {
				const db = await openDb();
				await new Promise((resolve, reject) => {
					const request = tx(db, "readwrite").put(handle, HANDLE_KEY);
					request.onsuccess = () => {
						resolve();
					};
					request.onerror = () => {
						reject(request.error ?? /* @__PURE__ */ new Error("handle put failed"));
					};
				});
				db.close();
				return true;
			} catch {
				return false;
			}
		}
		/** Load the remembered file handle (null when absent or storage fails). */
		async function loadVideoHandle() {
			try {
				const db = await openDb();
				const handle = await new Promise((resolve, reject) => {
					const request = tx(db, "readonly").get(HANDLE_KEY);
					request.onsuccess = () => {
						resolve(request.result);
					};
					request.onerror = () => {
						reject(request.error ?? /* @__PURE__ */ new Error("handle get failed"));
					};
				});
				db.close();
				return handle ?? null;
			} catch {
				return null;
			}
		}
		//#endregion
		//#region src/client/AquaAppearanceRow.tsx
		/**
		* Aqua row registered into the General settings section
		* (`settings.general.item`, right under Appearance): every glass knob — mode
		* (mica / compatibility), blur/frost (mica mode only), fluid color,
		* background brightness, the backdrop source picker, and the wallpaper
		* picker with its two knobs. Every
		* write goes straight through to the layer, so the skin moves live. The
		* controls follow the Appearance cubes directly (no row title of their own),
		* and the whole row renders nothing while the master switch in the Plugins
		* section is off.
		*/
		/**
		* Render the Aqua appearance row.
		* @param props - composed slot props.
		* @returns the General section row.
		*/
		function AquaAppearanceRow(props) {
			const { t, setMode, setBlur, setFrost, setFluidHue, setFluidDepth, setBgBrightness, setBackground, setWallpaper, setWhale, setCritters, setMesh, setSpotlight, setPress, setWallpaperBlur, setWallpaperFrost, setVideoBlur, setVideoBrightness, authorizeVideo, useStore } = props;
			const enabled = useStore((s) => s.enabled);
			const mode = useStore((s) => s.mode);
			const blur = useStore((s) => s.blur);
			const frost = useStore((s) => s.frost);
			const fluidHue = useStore((s) => s.fluidHue);
			const fluidDepth = useStore((s) => s.fluidDepth);
			const bgBrightness = useStore((s) => s.bgBrightness);
			const dark = useStore((s) => s.dark);
			const background = useStore((s) => s.background);
			const whale = useStore((s) => s.whale);
			const critters = useStore((s) => s.critters);
			const mesh = useStore((s) => s.mesh);
			const spotlight = useStore((s) => s.spotlight);
			const press = useStore((s) => s.press);
			const wallpaper = useStore((s) => s.wallpaper);
			const wallpaperBlur = useStore((s) => s.wallpaperBlur);
			const wallpaperFrost = useStore((s) => s.wallpaperFrost);
			const videoBlur = useStore((s) => s.videoBlur);
			const videoBrightness = useStore((s) => s.videoBrightness);
			const fileRef = (0, react.useRef)(null);
			const videoRef = (0, react.useRef)(null);
			const isVideoWallpaper = wallpaper.startsWith("data:video/") || wallpaper.startsWith("idb:") || wallpaper.startsWith("fsa:");
			/** Pick a video. Chromium: File System Access — the browser remembers the
			*  file authorization, so later visits re-read the ORIGINAL file with no
			*  storage copy. Other browsers fall back to the plain file input. */
			const pickVideo = () => {
				if (window.showOpenFilePicker !== void 0) (async () => {
					try {
						const [handle] = await window.showOpenFilePicker({
							multiple: false,
							types: [{
								description: "Video",
								accept: { "video/*": [
									".mp4",
									".webm",
									".ogg",
									".mov",
									".m4v",
									".mkv"
								] }
							}]
						});
						if (handle === void 0) return;
						setBackground("wallpaper");
						if (await saveVideoHandle(handle)) setWallpaper(`fsa:${handle.name}`);
						else {
							const file = await handle.getFile();
							saveVideoBlob(file).then((id) => {
								if (id !== "") setWallpaper(id);
								else fileToDataUrl(file).then(setWallpaper);
							});
						}
					} catch {}
				})();
				else videoRef.current?.click();
			};
			/** 选择视频 click: an fsa: video with stale permission re-authorizes in
			*  one click (no picker); anything else opens the picker. */
			const onChooseVideo = () => {
				if (wallpaper.startsWith("fsa:")) (async () => {
					const handle = await loadVideoHandle();
					if (handle !== null) try {
						const permission = await handle.queryPermission({ mode: "read" });
						if (permission === "granted") {
							authorizeVideo();
							return;
						}
						if (permission === "prompt") {
							if (await handle.requestPermission({ mode: "read" }) === "granted") {
								authorizeVideo();
								return;
							}
						}
					} catch {}
					pickVideo();
				})();
				else pickVideo();
			};
			const bgMin = dark ? 0 : 50;
			const bgMax = dark ? 50 : 100;
			const bgDisplay = Math.min(bgMax, Math.max(bgMin, bgBrightness));
			if (!enabled) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: AquaAppearanceRow_module_css_default.group,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AquaAppearanceRow_module_css_default.subGroup,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AquaAppearanceRow_module_css_default.subTitle,
							children: t("aqua.mode")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AquaAppearanceRow_module_css_default.controls,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: AquaAppearanceRow_module_css_default.row,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Segmented, {
									label: t("aqua.mode"),
									value: mode,
									options: [{
										id: "mica",
										label: t("aqua.modeMica")
									}, {
										id: "compat",
										label: t("aqua.modeCompat")
									}],
									onSelect: setMode
								})
							})
						})]
					}),
					mode === "mica" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AquaAppearanceRow_module_css_default.subGroup,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AquaAppearanceRow_module_css_default.subTitle,
							children: t("aqua.materialGroup")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AquaAppearanceRow_module_css_default.controls,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Knob, {
								label: t("aqua.blur"),
								value: blur,
								min: 0,
								max: 40,
								step: .5,
								unit: "px",
								onChange: setBlur
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Knob, {
								label: t("aqua.frost"),
								value: frost,
								min: 0,
								max: 100,
								step: 1,
								unit: "%",
								onChange: setFrost
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AquaAppearanceRow_module_css_default.subGroup,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AquaAppearanceRow_module_css_default.subTitle,
							children: t("aqua.background")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AquaAppearanceRow_module_css_default.controls,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: AquaAppearanceRow_module_css_default.row,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Segmented, {
										label: t("aqua.background"),
										value: background,
										options: [{
											id: "fluid",
											label: t("aqua.backgroundFluid")
										}, {
											id: "wallpaper",
											label: t("aqua.backgroundWallpaper")
										}],
										onSelect: setBackground
									})
								}),
								background === "fluid" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Knob, {
									label: t("aqua.fluidHue"),
									value: fluidHue,
									min: 0,
									max: 360,
									step: 1,
									unit: "°",
									onChange: setFluidHue
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Knob, {
									label: t("aqua.fluidDepth"),
									value: fluidDepth,
									min: 0,
									max: 100,
									step: 1,
									unit: "%",
									onChange: setFluidDepth
								})] }),
								background === "wallpaper" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: AquaAppearanceRow_module_css_default.row,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: AquaAppearanceRow_module_css_default.rowLabel,
											children: t("aqua.wallpaper")
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: AquaAppearanceRow_module_css_default.wallpaperPick,
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
													ref: fileRef,
													type: "file",
													accept: "image/*",
													className: AquaAppearanceRow_module_css_default.fileInput,
													onChange: (e) => {
														const file = e.target.files?.[0];
														if (file !== void 0) {
															setBackground("wallpaper");
															fileToDataUrl(file).then(setWallpaper);
														}
														e.target.value = "";
													}
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
													ref: videoRef,
													type: "file",
													accept: "video/mp4,video/webm,video/ogg,video/quicktime",
													className: AquaAppearanceRow_module_css_default.fileInput,
													onChange: (e) => {
														const file = e.target.files?.[0];
														if (file !== void 0) {
															setBackground("wallpaper");
															saveVideoBlob(file).then((id) => {
																if (id !== "") setWallpaper(id);
																else fileToDataUrl(file).then(setWallpaper);
															});
														}
														e.target.value = "";
													}
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													className: AquaAppearanceRow_module_css_default.pickButton,
													onClick: () => {
														fileRef.current?.click();
													},
													children: t("aqua.chooseImage")
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													className: AquaAppearanceRow_module_css_default.pickButton,
													onClick: onChooseVideo,
													children: t("aqua.chooseVideo")
												}),
												wallpaper !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													className: AquaAppearanceRow_module_css_default.deleteButton,
													onClick: () => {
														setWallpaper("");
													},
													children: t("aqua.deleteWallpaper")
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: AquaAppearanceRow_module_css_default.knobHint,
										children: t("aqua.wallpaperHint")
									}),
									!isVideoWallpaper && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Knob, {
										label: t("aqua.wallpaperBlur"),
										value: wallpaperBlur,
										min: 0,
										max: 40,
										step: .5,
										unit: "px",
										onChange: setWallpaperBlur
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Knob, {
										label: t("aqua.wallpaperFrost"),
										value: wallpaperFrost,
										min: 0,
										max: 100,
										step: 1,
										unit: "%",
										onChange: setWallpaperFrost
									})] }),
									isVideoWallpaper && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Knob, {
											label: t("aqua.videoBlur"),
											value: videoBlur,
											min: 0,
											max: 40,
											step: .5,
											unit: "px",
											onChange: setVideoBlur
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Knob, {
											label: t("aqua.videoBrightness"),
											value: videoBrightness,
											min: 0,
											max: 100,
											step: 1,
											unit: "%",
											onChange: setVideoBrightness
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: AquaAppearanceRow_module_css_default.knobHint,
											children: t("aqua.videoHint")
										})
									] })
								] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Knob, {
									label: t("aqua.bgBrightness"),
									value: bgDisplay,
									min: bgMin,
									max: bgMax,
									step: 1,
									unit: "%",
									onChange: setBgBrightness
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: AquaAppearanceRow_module_css_default.knobHint,
									children: t(dark ? "aqua.bgBrightnessHintDark" : "aqua.bgBrightnessHintLight")
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AquaAppearanceRow_module_css_default.subGroup,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AquaAppearanceRow_module_css_default.subTitle,
							children: t("aqua.decorAmbient")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AquaAppearanceRow_module_css_default.controls,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: AquaAppearanceRow_module_css_default.row,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: AquaAppearanceRow_module_css_default.rowLabel,
										children: t("aqua.whale")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: whale ? AquaAppearanceRow_module_css_default.toggleOn : AquaAppearanceRow_module_css_default.toggle,
										"aria-pressed": whale,
										onClick: () => {
											setWhale(!whale);
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: AquaAppearanceRow_module_css_default.check,
											children: whale && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCheckOutline16, {})
										}), whale ? t("aqua.enable") : t("aqua.disable")]
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: AquaAppearanceRow_module_css_default.row,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: AquaAppearanceRow_module_css_default.rowLabel,
										children: t("aqua.critters")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: critters ? AquaAppearanceRow_module_css_default.toggleOn : AquaAppearanceRow_module_css_default.toggle,
										"aria-pressed": critters,
										onClick: () => {
											setCritters(!critters);
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: AquaAppearanceRow_module_css_default.check,
											children: critters && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCheckOutline16, {})
										}), critters ? t("aqua.enable") : t("aqua.disable")]
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: AquaAppearanceRow_module_css_default.row,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: AquaAppearanceRow_module_css_default.rowLabel,
										children: t("aqua.mesh")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: mesh ? AquaAppearanceRow_module_css_default.toggleOn : AquaAppearanceRow_module_css_default.toggle,
										"aria-pressed": mesh,
										onClick: () => {
											setMesh(!mesh);
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: AquaAppearanceRow_module_css_default.check,
											children: mesh && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCheckOutline16, {})
										}), mesh ? t("aqua.enable") : t("aqua.disable")]
									})]
								})
							]
						})]
					}),
					mode === "mica" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AquaAppearanceRow_module_css_default.subGroup,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AquaAppearanceRow_module_css_default.subTitle,
							children: t("aqua.decorHover")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AquaAppearanceRow_module_css_default.controls,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: AquaAppearanceRow_module_css_default.row,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: AquaAppearanceRow_module_css_default.rowLabel,
									children: t("aqua.spotlight")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: spotlight ? AquaAppearanceRow_module_css_default.toggleOn : AquaAppearanceRow_module_css_default.toggle,
									"aria-pressed": spotlight,
									onClick: () => {
										setSpotlight(!spotlight);
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: AquaAppearanceRow_module_css_default.check,
										children: spotlight && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCheckOutline16, {})
									}), spotlight ? t("aqua.enable") : t("aqua.disable")]
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: AquaAppearanceRow_module_css_default.row,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: AquaAppearanceRow_module_css_default.rowLabel,
									children: t("aqua.press")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: press ? AquaAppearanceRow_module_css_default.toggleOn : AquaAppearanceRow_module_css_default.toggle,
									"aria-pressed": press,
									onClick: () => {
										setPress(!press);
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: AquaAppearanceRow_module_css_default.check,
										children: press && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCheckOutline16, {})
									}), press ? t("aqua.enable") : t("aqua.disable")]
								})]
							})]
						})]
					})
				]
			});
		}
		//#endregion
		//#region src/client/settings-store.ts
		/**
		* Aqua row slot store: a mirror of the layer's state (enable flag plus the
		* knobs and the backdrop source). The plugin's apply-world change listener is
		* the only writer; the row component reads via props.useStore.
		*/
		/**
		* Declares the Aqua row state and write surface.
		* @returns the store handle.
		*/
		function createAquaRowStore() {
			return (0, _deepseek_ai_dsh_client_store.defineStore)({
				init: () => ({
					enabled: true,
					mode: "mica",
					blur: 20,
					frost: 7,
					fluidHue: 12,
					fluidDepth: 25,
					bgBrightness: 50,
					dark: false,
					background: "fluid",
					wallpaper: "",
					whale: true,
					critters: true,
					mesh: true,
					spotlight: true,
					press: true,
					wallpaperBlur: 0,
					wallpaperFrost: 0,
					videoBlur: 6,
					videoBrightness: 45,
					revision: -1
				}),
				actions: { sync: (d, next, revision) => {
					if (revision <= d.revision) return;
					d.enabled = next.enabled;
					d.mode = next.mode;
					d.blur = next.blur;
					d.frost = next.frost;
					d.fluidHue = next.fluidHue;
					d.fluidDepth = next.fluidDepth;
					d.bgBrightness = next.bgBrightness;
					d.dark = next.dark;
					d.background = next.background;
					d.wallpaper = next.wallpaper;
					d.whale = next.whale;
					d.critters = next.critters;
					d.mesh = next.mesh;
					d.spotlight = next.spotlight;
					d.press = next.press;
					d.wallpaperBlur = next.wallpaperBlur;
					d.wallpaperFrost = next.wallpaperFrost;
					d.videoBlur = next.videoBlur;
					d.videoBrightness = next.videoBrightness;
					d.revision = revision;
				} }
			});
		}
		//#endregion
		//#region src/client/locales.ts
		/** `settings.aqua` namespace dictionaries (the settings-row copy). */
		/** Dictionary namespace owned by this plugin. */
		const NS = "settings.aqua";
		/** Simplified Chinese dictionary (the key-set source of truth). */
		const zh = {
			"aqua.title": "玻璃主题",
			"aqua.description": "全局玻璃质感，云母/兼容双模式，模糊度、磨砂度、背景与颜色都可自由调节",
			"aqua.enable": "开启",
			"aqua.disable": "关闭",
			"aqua.mode": "模式",
			"aqua.modeMica": "云母效果",
			"aqua.modeCompat": "兼容模式",
			"aqua.materialGroup": "玻璃材质",
			"aqua.decorAmbient": "环境装饰",
			"aqua.decorHover": "悬停效果",
			"aqua.whale": "粒子鲸鱼",
			"aqua.critters": "小鱼",
			"aqua.mesh": "网状交互",
			"aqua.spotlight": "鼠标辉光",
			"aqua.press": "悬停下压",
			"aqua.blur": "玻璃模糊度",
			"aqua.frost": "磨砂度",
			"aqua.fluidHue": "色调",
			"aqua.fluidDepth": "颜色深浅",
			"aqua.bgBrightness": "背景亮度",
			"aqua.bgBrightnessHintDark": "深色模式：0 压暗至纯黑，50 原样",
			"aqua.bgBrightnessHintLight": "浅色模式：50 原样，100 提亮至纯白",
			"aqua.background": "背景",
			"aqua.backgroundFluid": "流体",
			"aqua.backgroundWallpaper": "壁纸",
			"aqua.wallpaper": "壁纸",
			"aqua.wallpaperHint": "浅色壁纸用浅色模式，深色壁纸用深色模式⚠️",
			"aqua.chooseImage": "选择图片",
			"aqua.chooseVideo": "选择视频",
			"aqua.deleteWallpaper": "删除",
			"aqua.wallpaperBlur": "壁纸模糊度",
			"aqua.wallpaperFrost": "壁纸磨砂度",
			"aqua.videoBlur": "视频模糊度",
			"aqua.videoBrightness": "视频亮度",
			"aqua.videoHint": "⚠️视频会自动压暗以保证文字清晰，可用模糊度和亮度调节；刷新后未自动播放时点一下“选择视频”即可恢复"
		};
		/** English dictionary. */
		const en = {
			"aqua.title": "Glass theme",
			"aqua.description": "Global glassmorphism with mica/compatibility modes — blur, frost, backdrop, and color all adjustable",
			"aqua.enable": "On",
			"aqua.disable": "Off",
			"aqua.mode": "Mode",
			"aqua.modeMica": "Mica",
			"aqua.modeCompat": "Compatibility",
			"aqua.materialGroup": "Glass material",
			"aqua.decorAmbient": "Ambient",
			"aqua.decorHover": "Hover effects",
			"aqua.whale": "Particle whale",
			"aqua.critters": "Fish",
			"aqua.mesh": "Interactive mesh",
			"aqua.spotlight": "Cursor glow",
			"aqua.press": "Hover tilt",
			"aqua.blur": "Glass blur",
			"aqua.frost": "Frost",
			"aqua.fluidHue": "Hue",
			"aqua.fluidDepth": "Color depth",
			"aqua.bgBrightness": "Background brightness",
			"aqua.bgBrightnessHintDark": "Dark mode: 0 fades to pure black, 50 is unchanged",
			"aqua.bgBrightnessHintLight": "Light mode: 50 is unchanged, 100 brightens to pure white",
			"aqua.background": "Backdrop",
			"aqua.backgroundFluid": "Fluid",
			"aqua.backgroundWallpaper": "Wallpaper",
			"aqua.wallpaper": "Wallpaper",
			"aqua.wallpaperHint": "Use light mode for light wallpapers, dark mode for dark wallpapers ⚠️",
			"aqua.chooseImage": "Choose image",
			"aqua.chooseVideo": "Choose video",
			"aqua.deleteWallpaper": "Delete",
			"aqua.wallpaperBlur": "Wallpaper blur",
			"aqua.wallpaperFrost": "Wallpaper frost",
			"aqua.videoBlur": "Video blur",
			"aqua.videoBrightness": "Video brightness",
			"aqua.videoHint": "⚠️ The video is dimmed automatically to keep text readable — adjust blur and brightness here; if it does not play after a reload, click \"Choose video\" once to restore access"
		};
		//#endregion
		//#region src/client/critters.ts
		/**
		* Ambient marine-life scene: the markup the layer injects behind the app
		* frame — brand-fish silhouettes drifting, a shrimp or two crawling the
		* bottom, rising bubbles, twinkling plankton. Positions, sizes, and
		* per-critter timing ride inline styles; the motion itself lives in
		* aqua.module.css (and silences under prefers-reduced-motion).
		*/
		/** The DeepSeek brand fish silhouette (exact figma extract, scaled down). */
		const FISH_PATH = "M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z";
		/** A small shrimp: curved body, tail fan, two antenna strokes. (Retired — the
		*  scene ships fish, bubbles, and plankton only.) */
		/** One inline-svg critter. */
		function svg(critter, viewBox, width, style, body) {
			return `<svg data-aqua-critter="${critter}" viewBox="${viewBox}" width="${width}" style="${style}" aria-hidden="true">${body}</svg>`;
		}
		function fish(style, width) {
			return svg("fish", "0 0 23.16 17.04", width, style, `<path d="${FISH_PATH}" fill="currentColor"/>`);
		}
		function fishLeft(style, width) {
			return svg("fish-left", "0 0 23.16 17.04", width, style, `<path d="${FISH_PATH}" fill="currentColor"/>`);
		}
		function bubble(style, size) {
			return svg("bubble", "0 0 8 8", size, style, "<circle cx=\"4\" cy=\"4\" r=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/>");
		}
		function plankton(style) {
			return svg("plankton", "0 0 3 3", 3, style, "<circle cx=\"1.5\" cy=\"1.5\" r=\"1.5\" fill=\"currentColor\"/>");
		}
		/**
		* The complete ambient scene markup: one fixed, click-transparent container
		* the layer prepends to <body> while enabled and removes on disable. The
		* deepseek.com fluid shader canvas forms the board; marine life rides over it.
		*/
		const AMBIENT_SCENE = [
			"<canvas data-dsh-aqua-fluid-canvas></canvas>",
			fish("top:22%;left:58%;animation-duration:9s", 30),
			fishLeft("top:36%;left:10%;animation-duration:14s;animation-delay:-4s", 20),
			fish("top:64%;left:76%;animation-duration:19s;animation-delay:-9s;opacity:0.55", 14),
			bubble("bottom:8%;left:9%;animation-duration:8s", 7),
			bubble("bottom:5%;left:13%;animation-duration:10s;animation-delay:2.5s", 5),
			bubble("bottom:10%;left:17%;animation-duration:9s;animation-delay:5s", 6),
			bubble("bottom:9%;left:82%;animation-duration:11s;animation-delay:1.5s", 8),
			bubble("bottom:6%;left:87%;animation-duration:8s;animation-delay:4s", 5),
			plankton("top:14%;left:42%;animation-delay:-1s"),
			plankton("top:32%;left:70%;animation-delay:-3s"),
			plankton("top:72%;left:18%;animation-delay:-2s"),
			plankton("top:56%;left:86%;animation-delay:-4s")
		].join("");
		/** Build the ambient container element (or reuse an existing one). */
		function ensureAmbientScene() {
			const existing = document.querySelector("[data-dsh-aqua-ambient]");
			if (existing !== null) return existing;
			const holder = document.createElement("div");
			holder.innerHTML = `<div data-dsh-aqua-ambient aria-hidden="true">${AMBIENT_SCENE}</div>`;
			const node = holder.firstElementChild;
			if (!(node instanceof HTMLElement)) throw new Error("ui-aqua: ambient scene markup failed to parse");
			document.body.prepend(node);
			if (document.querySelector("[data-dsh-aqua-wallpaper-layer]") === null) {
				const wallpaper = document.createElement("div");
				wallpaper.setAttribute("data-dsh-aqua-wallpaper", "");
				wallpaper.setAttribute("data-dsh-aqua-wallpaper-layer", "");
				wallpaper.setAttribute("aria-hidden", "true");
				wallpaper.innerHTML = "<img data-dsh-aqua-wallpaper-img alt=\"\"><video data-dsh-aqua-wallpaper-video loop playsinline preload=\"auto\"></video>";
				document.body.prepend(wallpaper);
			}
			return node;
		}
		/** Remove the ambient container wherever it lives. */
		function removeAmbientScene() {
			for (const node of document.querySelectorAll("[data-dsh-aqua-ambient]")) node.remove();
			for (const node of document.querySelectorAll("[data-dsh-aqua-wallpaper-layer]")) node.remove();
		}
		/** Add the page edge-fade bands (5px gradient blur over the chat content). */
		function ensurePageFades() {
			if (document.querySelector("[data-dsh-aqua-fade]") !== null) return;
			const top = document.createElement("div");
			top.setAttribute("data-dsh-aqua-fade", "top");
			top.setAttribute("aria-hidden", "true");
			const bottom = document.createElement("div");
			bottom.setAttribute("data-dsh-aqua-fade", "bottom");
			bottom.setAttribute("aria-hidden", "true");
			document.body.appendChild(top);
			document.body.appendChild(bottom);
		}
		/** Remove the edge-fade bands. */
		function removePageFades() {
			for (const el of document.querySelectorAll("[data-dsh-aqua-fade]")) el.remove();
		}
		//#endregion
		//#region src/client/fluid-shader.ts
		/** The exact default parameter set shipped by the site. */
		const SITE_FLUID_PARAMS = {
			mouseRadius: .22,
			mouseStrength: 1.1,
			decay: .96,
			distortBoost: 1.35,
			noiseBoost: 0,
			swirlBoost: .45,
			speed: 14,
			distortion: 20,
			swirl: 12,
			swirlIterations: 8,
			scale: .5,
			rotation: -5,
			proportion: 50,
			softness: 100,
			shapeScale: 10,
			offsetX: 0,
			offsetY: 65,
			color1: "#8AA3D6",
			color2: "#FFFFFF",
			color3: "#FFFFFF"
		};
		const VERTEX_SHADER = `#version 300 es
in vec4 a_position;
out vec2 vUv;
void main() {
  vUv = a_position.xy * 0.5 + 0.5;
  gl_Position = a_position;
}
`;
		const FLOW_SHADER = `#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D u_prev;
uniform vec2 u_mouse;
uniform vec2 u_velocity;
uniform float u_brushRadius;
uniform float u_brushStrength;
uniform float u_decay;
out vec4 fragColor;

void main() {
  vec4 prev = texture(u_prev, vUv);

  prev.r *= u_decay;
  prev.gb = mix(vec2(0.5), prev.gb, u_decay);

  float dist = distance(vUv, u_mouse);

  float influence = exp(-dist * dist / (u_brushRadius * u_brushRadius * 0.5));
  influence = max(0.0, influence - 0.01);

  float speed = length(u_velocity);
  float presenceStrength = u_brushStrength * 0.3;
  float velBonus = min(speed * 3.0, 0.7) * u_brushStrength;
  float totalStrength = presenceStrength + velBonus;

  prev.r = max(prev.r, influence * totalStrength);
  float blendAmt = influence * min(totalStrength, 0.4) * 0.3;
  prev.g = mix(prev.g, clamp(u_velocity.x * 2.0 + 0.5, 0.0, 1.0), blendAmt);
  prev.b = mix(prev.b, clamp(u_velocity.y * 2.0 + 0.5, 0.0, 1.0), blendAmt);

  fragColor = prev;
}
`;
		const DISPLAY_SHADER = `#version 300 es
precision mediump float;
in vec2 vUv;
uniform float u_time;
uniform float u_pixelRatio;
uniform vec2 u_resolution;
uniform float u_scale;
uniform float u_rotation;
uniform vec4 u_color1, u_color2, u_color3;
uniform float u_colorCount;
uniform float u_proportion;
uniform float u_softness;
uniform float u_shape;
uniform float u_shapeScale;
uniform float u_distortion;
uniform float u_swirl;
uniform float u_swirlIterations;
uniform vec2 u_offset;
uniform sampler2D u_flowmap;
uniform float u_distortBoost;
uniform float u_noiseBoost;
uniform float u_swirlBoost;
out vec4 fragColor;

#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846

vec2 rotate(vec2 uv, float th) { return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv; }
float random(vec2 st) { return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123); }
float noise(vec2 st) {
  vec2 i = floor(st); vec2 f = fract(st);
  float a = random(i), b = random(i + vec2(1,0)), c = random(i + vec2(0,1)), d = random(i + vec2(1,1));
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}

vec3 blend_multi(float mixer, float softness) {
  float edge = 1.0 - softness;
  vec3 col = u_color1.rgb;
  if (u_colorCount > 1.5) { col = mix(col, u_color2.rgb, smoothstep(0.0 + 0.35*edge, 0.7 - 0.35*edge, mixer)); }
  if (u_colorCount > 2.5) { col = mix(col, u_color3.rgb, smoothstep(0.3 + 0.35*edge, 1.0 - 0.35*edge, mixer)); }
  return col;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  float t = .5 * u_time;
  float ns = .0005 + .006 * u_scale;
  uv -= .5; uv *= (ns * u_resolution); uv = rotate(uv, u_rotation * .5 * PI);
  uv /= u_pixelRatio; uv += .5; uv += u_offset;

  vec2 fragUV = gl_FragCoord.xy / u_resolution.xy;
  vec4 flow = texture(u_flowmap, fragUV);
  float influence = flow.r;
  vec2 flowDir = (flow.gb - 0.5) * 2.0;

  float n1 = noise(uv + t), n2 = noise(uv*2. - t);
  float angle = n1 * TWO_PI;

  float totalDistortion = u_distortion + influence * u_distortBoost;
  uv.x += 4. * totalDistortion * n2 * cos(angle);
  uv.y += 4. * totalDistortion * n2 * sin(angle);

  uv += flowDir * influence * 0.15;

  if (influence > 0.001) {
    float localNoise = noise(uv * 2.0 + t * 1.5);
    uv += influence * u_noiseBoost * vec2(cos(localNoise * TWO_PI), sin(localNoise * TWO_PI));
  }

  float iters = ceil(clamp(u_swirlIterations, 1., 30.));
  float swirlAmt = clamp(u_swirl, 0., 2.) + influence * u_swirlBoost;
  for (float i = 1.; i <= 30.0; i++) {
    if (i > iters) break;
    uv.x += swirlAmt / i * cos(t + i*1.5*uv.y);
    uv.y += swirlAmt / i * cos(t + i*1.*uv.x);
  }

  float proportion = clamp(u_proportion, 0., 1.);
  vec2 cuv = uv * (.5 + 3.5 * u_shapeScale);
  float shape = .5 + .5 * sin(cuv.x) * cos(cuv.y);
  float mixer = shape + .48 * sign(proportion - .5) * pow(abs(proportion - .5), .5);
  vec3 col = blend_multi(mixer, clamp(u_softness, 0., 1.));
  fragColor = vec4(col, 1.0);
}
`;
		function hexToRgb(value) {
			const hex = value.replace("#", "");
			return [
				parseInt(hex.slice(0, 2), 16) / 255,
				parseInt(hex.slice(2, 4), 16) / 255,
				parseInt(hex.slice(4, 6), 16) / 255
			];
		}
		/**
		* Mount the fluid simulation on a canvas and run it until disposed.
		* @param canvas - full-size canvas element (CSS-sized by the ambient layer).
		* @param params - simulation parameters (site defaults are the natural input).
		* @returns the live handle.
		*/
		function attachFluidShader(canvas, params, quality) {
			const renderQuality = quality || {};
			let gl = null;
			try {
				gl = canvas.getContext("webgl2", {
					alpha: true,
					premultipliedAlpha: false,
					powerPreference: "low-power"
				});
			} catch {
				gl = null;
			}
			if (gl === null) return {
				ready: false,
				setParams: () => {},
				stir: () => {},
				dispose: () => {}
			};
			const compile = (type, source) => {
				const shader = gl.createShader(type);
				if (shader === null) return null;
				gl.shaderSource(shader, source);
				gl.compileShader(shader);
				if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
					console.error("ui-aqua fluid shader:", gl.getShaderInfoLog(shader));
					return null;
				}
				return shader;
			};
			const link = (fragment) => {
				const vertex = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
				const frag = compile(gl.FRAGMENT_SHADER, fragment);
				if (vertex === null || frag === null) return null;
				const program = gl.createProgram();
				if (program === null) return null;
				gl.attachShader(program, vertex);
				gl.attachShader(program, frag);
				gl.linkProgram(program);
				if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
					console.error("ui-aqua fluid link:", gl.getProgramInfoLog(program));
					return null;
				}
				return program;
			};
			const flowProgram = link(FLOW_SHADER);
			const displayProgram = link(DISPLAY_SHADER);
			if (flowProgram === null || displayProgram === null) return {
				ready: false,
				setParams: () => {},
				stir: () => {},
				dispose: () => {}
			};
			const flow = {
				prev: gl.getUniformLocation(flowProgram, "u_prev"),
				mouse: gl.getUniformLocation(flowProgram, "u_mouse"),
				velocity: gl.getUniformLocation(flowProgram, "u_velocity"),
				brushRadius: gl.getUniformLocation(flowProgram, "u_brushRadius"),
				brushStrength: gl.getUniformLocation(flowProgram, "u_brushStrength"),
				decay: gl.getUniformLocation(flowProgram, "u_decay")
			};
			const display = {
				time: gl.getUniformLocation(displayProgram, "u_time"),
				pixelRatio: gl.getUniformLocation(displayProgram, "u_pixelRatio"),
				resolution: gl.getUniformLocation(displayProgram, "u_resolution"),
				scale: gl.getUniformLocation(displayProgram, "u_scale"),
				rotation: gl.getUniformLocation(displayProgram, "u_rotation"),
				offset: gl.getUniformLocation(displayProgram, "u_offset"),
				color1: gl.getUniformLocation(displayProgram, "u_color1"),
				color2: gl.getUniformLocation(displayProgram, "u_color2"),
				color3: gl.getUniformLocation(displayProgram, "u_color3"),
				colorCount: gl.getUniformLocation(displayProgram, "u_colorCount"),
				proportion: gl.getUniformLocation(displayProgram, "u_proportion"),
				softness: gl.getUniformLocation(displayProgram, "u_softness"),
				shape: gl.getUniformLocation(displayProgram, "u_shape"),
				shapeScale: gl.getUniformLocation(displayProgram, "u_shapeScale"),
				distortion: gl.getUniformLocation(displayProgram, "u_distortion"),
				swirl: gl.getUniformLocation(displayProgram, "u_swirl"),
				swirlIterations: gl.getUniformLocation(displayProgram, "u_swirlIterations"),
				flowmap: gl.getUniformLocation(displayProgram, "u_flowmap"),
				distortBoost: gl.getUniformLocation(displayProgram, "u_distortBoost"),
				noiseBoost: gl.getUniformLocation(displayProgram, "u_noiseBoost"),
				swirlBoost: gl.getUniformLocation(displayProgram, "u_swirlBoost")
			};
			const quadBuffer = gl.createBuffer();
			gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
				-1,
				-1,
				1,
				-1,
				-1,
				1,
				1,
				1
			]), gl.STATIC_DRAW);
			const bindQuad = (program) => {
				const position = gl.getAttribLocation(program, "a_position");
				gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
				gl.enableVertexAttribArray(position);
				gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
			};
			const makeTarget = (width, height, initial) => {
				const tex = gl.createTexture();
				if (tex === null) throw new Error("ui-aqua fluid: texture allocation failed");
				gl.bindTexture(gl.TEXTURE_2D, tex);
				if (initial !== void 0) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, initial);
				else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
				const fbo = gl.createFramebuffer();
				gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
				gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
				gl.bindFramebuffer(gl.FRAMEBUFFER, null);
				return {
					fbo,
					tex
				};
			};
			let width = 0;
			let height = 0;
			let flowWidth = 0;
			let flowHeight = 0;
			let flip = false;
			let current = { ...params };
			const pointer = {
				x: .5,
				y: .5,
				smoothX: .5,
				smoothY: .5,
				vx: 0,
				vy: 0,
				svx: 0,
				svy: 0
			};
			const FLUID_PIXEL_BUDGET = Math.max(4e5, Number(renderQuality.pixelBudget) || 24e5);
			const fitFluidSize = () => {
				const ratio = Math.min(window.devicePixelRatio || 1, Math.max(1, Number(renderQuality.dprCap) || 1.5));
				const cw = Math.max(1, canvas.clientWidth || 1);
				const ch = Math.max(1, canvas.clientHeight || 1);
				let scale = ratio;
				const px = cw * ch * scale * scale;
				if (px > FLUID_PIXEL_BUDGET) scale *= Math.sqrt(FLUID_PIXEL_BUDGET / px);
				return { width: Math.max(1, Math.round(cw * scale)), height: Math.max(1, Math.round(ch * scale)) };
			};
			const initialSize = fitFluidSize();
			width = initialSize.width;
			height = initialSize.height;
			canvas.width = width;
			canvas.height = height;
			flowWidth = Math.round(width / 4);
			flowHeight = Math.round(height / 4);
			const initial = new Uint8Array(flowWidth * flowHeight * 4);
			for (let i = 0; i < flowWidth * flowHeight; i += 1) {
				initial[4 * i] = 0;
				initial[4 * i + 1] = 128;
				initial[4 * i + 2] = 128;
				initial[4 * i + 3] = 255;
			}
			let targetA = makeTarget(flowWidth, flowHeight, initial);
			let targetB = makeTarget(flowWidth, flowHeight, initial);
			const coarse = window.matchMedia("(hover: none), (pointer: coarse)").matches;
			const ua = navigator;
			const windows = ua.userAgentData ? ua.userAgentData.platform === "Windows" : navigator.userAgent.includes("Windows");
			const onMouseMove = (event) => {
				const rect = canvas.getBoundingClientRect();
				pointer.x = (event.clientX - rect.left) / rect.width;
				pointer.y = 1 - (event.clientY - rect.top) / rect.height;
			};
			if (!coarse && !windows) window.addEventListener("mousemove", onMouseMove);
			const start = performance.now();
			let raf = 0;
			let previous = 0;
			const fpsCap = Math.max(1, Number(renderQuality.fps) || 30);
			const step = 1e3 / fpsCap;
			const renderFrame = (now) => {
				const nextSize = fitFluidSize();
				const nextWidth = nextSize.width;
				const nextHeight = nextSize.height;
				if (nextWidth !== width || nextHeight !== height) {
					width = nextWidth;
					height = nextHeight;
					canvas.width = width;
					canvas.height = height;
				}
				const p = current;
				const s = pointer;
				s.svx *= .94;
				s.svy *= .94;
				s.smoothX += (s.x - s.smoothX) * .12;
				s.smoothY += (s.y - s.smoothY) * .12;
				s.svx += ((s.x - s.smoothX) * .5 - s.svx) * .15;
				s.svy += ((s.y - s.smoothY) * .5 - s.svy) * .15;
				const read = flip ? targetA : targetB;
				const write = flip ? targetB : targetA;
				flip = !flip;
				gl.bindFramebuffer(gl.FRAMEBUFFER, write.fbo);
				gl.viewport(0, 0, flowWidth, flowHeight);
				gl.useProgram(flowProgram);
				bindQuad(flowProgram);
				gl.activeTexture(gl.TEXTURE0);
				gl.bindTexture(gl.TEXTURE_2D, read.tex);
				gl.uniform1i(flow.prev, 0);
				gl.uniform2f(flow.mouse, s.smoothX, s.smoothY);
				gl.uniform2f(flow.velocity, s.svx, s.svy);
				gl.uniform1f(flow.brushRadius, p.mouseRadius);
				gl.uniform1f(flow.brushStrength, p.mouseStrength);
				gl.uniform1f(flow.decay, p.decay);
				gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
				gl.bindFramebuffer(gl.FRAMEBUFFER, null);
				gl.viewport(0, 0, width, height);
				gl.useProgram(displayProgram);
				bindQuad(displayProgram);
				gl.activeTexture(gl.TEXTURE0);
				gl.bindTexture(gl.TEXTURE_2D, write.tex);
				gl.uniform1i(display.flowmap, 0);
				const time = (performance.now() - start) * .001 * (p.speed / 100);
				gl.uniform1f(display.time, time);
				gl.uniform1f(display.pixelRatio, window.devicePixelRatio || 1);
				gl.uniform2f(display.resolution, width, height);
				gl.uniform1f(display.scale, p.scale);
				gl.uniform1f(display.rotation, p.rotation / 90);
				gl.uniform2f(display.offset, p.offsetX / 100, p.offsetY / 100);
				const c1 = hexToRgb(p.color1 || "#2E58A4");
				const c2 = hexToRgb(p.color2 || "#D2E2EE");
				const c3 = hexToRgb(p.color3 || "#FFFFFF");
				gl.uniform4f(display.color1, c1[0], c1[1], c1[2], 1);
				gl.uniform4f(display.color2, c2[0], c2[1], c2[2], 1);
				gl.uniform4f(display.color3, c3[0], c3[1], c3[2], 1);
				gl.uniform1f(display.colorCount, 3);
				gl.uniform1f(display.proportion, p.proportion / 100);
				gl.uniform1f(display.softness, p.softness / 100);
				gl.uniform1f(display.shape, 0);
				gl.uniform1f(display.shapeScale, p.shapeScale / 100);
				gl.uniform1f(display.distortion, p.distortion / 100);
				gl.uniform1f(display.swirl, p.swirl / 50);
				gl.uniform1f(display.swirlIterations, p.swirlIterations);
				gl.uniform1f(display.distortBoost, p.distortBoost);
				gl.uniform1f(display.noiseBoost, p.noiseBoost);
				gl.uniform1f(display.swirlBoost, p.swirlBoost);
				gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
			};
			const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			let onScreen = true;
			let parked = true;
			let disposed = false;
			const canRun = () => !disposed && !reducedMotion && !document.hidden && onScreen && canvas.isConnected;
			const stopLoop = () => { if (raf !== 0) { cancelAnimationFrame(raf); raf = 0; } };
			const kick = () => {
				if (raf !== 0 || !canRun()) return;
				parked = false;
				previous = 0;
				raf = requestAnimationFrame(frame);
			};
			const frame = (now) => {
				raf = 0;
				if (!canRun()) { parked = true; return; }
				if (previous !== 0 && now - previous < step) { raf = requestAnimationFrame(frame); return; }
				previous = previous === 0 ? now : now - (now - previous) % step;
				renderFrame(now);
				raf = requestAnimationFrame(frame);
			};
			const wake = () => {
				if (disposed) return;
				if (!canRun()) { stopLoop(); parked = true; return; }
				if (parked) { parked = false; previous = 0; renderFrame(performance.now()); }
				kick();
			};
			const onVisibility = () => wake();
			let io = null;
			if (typeof IntersectionObserver !== "undefined") {
				io = new IntersectionObserver(function (entries) {
					for (const e of entries) if (e.target === canvas) onScreen = e.isIntersecting;
					wake();
				}, { threshold: 0 });
				io.observe(canvas);
			}
			document.addEventListener("visibilitychange", onVisibility);
			const handle = {
				ready: true,
				setParams: (next) => {
					current = { ...next };
				},
				stir: (x, y, vx, vy) => {
					pointer.x += (x - pointer.x) * .35;
					pointer.y += (y - pointer.y) * .35;
					pointer.svx += (vx - pointer.svx) * .3;
					pointer.svy += (vy - pointer.svy) * .3;
				},
				dispose: () => {
					if (disposed) return;
					disposed = true;
					stopLoop();
					document.removeEventListener("visibilitychange", onVisibility);
					if (io !== null) { io.disconnect(); io = null; }
					window.removeEventListener("mousemove", onMouseMove);
					try {
						if (targetA) { if (targetA.fbo) gl.deleteFramebuffer(targetA.fbo); if (targetA.tex) gl.deleteTexture(targetA.tex); targetA = null; }
						if (targetB) { if (targetB.fbo) gl.deleteFramebuffer(targetB.fbo); if (targetB.tex) gl.deleteTexture(targetB.tex); targetB = null; }
						if (flowProgram) gl.deleteProgram(flowProgram);
						if (displayProgram) gl.deleteProgram(displayProgram);
						const lose = gl.getExtension("WEBGL_lose_context");
						if (lose) lose.loseContext();
					} catch (e) {}
				}
			};
			if (reducedMotion) {
				renderFrame(performance.now());
			} else {
				wake();
			}
			return handle;
		}
		//#endregion
		//#region src/client/fluid-tones.ts
		/** hsl(h, s, l) → #rrggbb. */
		function hsl(h, s, l) {
			const c = (1 - Math.abs(2 * l - 1)) * s;
			const x = c * (1 - Math.abs(h / 60 % 2 - 1));
			const m = l - c / 2;
			let r = 0;
			let g = 0;
			let b = 0;
			if (h < 60) {
				r = c;
				g = x;
			} else if (h < 120) {
				r = x;
				g = c;
			} else if (h < 180) {
				g = c;
				b = x;
			} else if (h < 240) {
				g = x;
				b = c;
			} else if (h < 300) {
				r = x;
				b = c;
			} else {
				r = c;
				b = x;
			}
			const toHex = (v) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
			return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
		}
		/**
		* Palette for the given hue (0-360) and depth (0-100), per scheme.
		* The depth ramp is piecewise: the lower half sweeps from the absolute
		* extreme — pure black in dark mode, the deep saturated shade (e.g. #8B0000
		* for red) in light mode — up to the shipped mid look; the upper half
		* sweeps from mid to pale (#FFCCCB for red). Stepless HSL interpolation.
		*/
		function fluidToneColors(dark, hue, depth) {
			const h = ((hue + 217) % 360 + 360) % 360;
			const d = Math.min(1, Math.max(0, depth / 100));
			const ramp = (deep, mid, pale) => d < .5 ? deep + (mid - deep) * d / .5 : mid + (pale - mid) * (d - .5) / .5;
			if (dark) return {
				color1: hsl(h, .85, ramp(0, .46, .62)),
				color2: hsl(h, .9, ramp(0, .305, .45)),
				color3: hsl(h, .5, ramp(0, .075, .1))
			};
			return {
				color1: hsl(h, 1, ramp(.27, .45, .9)),
				color2: hsl(h, .55, .86),
				color3: hsl(h, .25, .955)
			};
		}
		//#endregion
		//#region src/client/fluid-interactions.ts
		/** Normalized shader-space coordinates for one canvas. */
		function uv(canvas, clientX, clientY) {
			const rect = canvas.getBoundingClientRect();
			return {
				x: rect.width <= 0 ? .5 : (clientX - rect.left) / rect.width,
				y: rect.height <= 0 ? .5 : 1 - (clientY - rect.top) / rect.height
			};
		}
		/**
		* Attach the button ripple listeners.
		* @param targets - the fluid handle and its canvas.
		* @returns disposer removing every listener.
		*/
		function attachFluidInteractions(targets) {
			const { main, mainCanvas } = targets;
			const lastStir = /* @__PURE__ */ new WeakMap();
			const ripples = /* @__PURE__ */ new Set();
			const stirButton = (button, strength) => {
				const now = performance.now();
				if (now - (lastStir.get(button) ?? 0) < 160) return;
				lastStir.set(button, now);
				const rect = button.getBoundingClientRect();
				const point = uv(mainCanvas, rect.left + rect.width / 2, rect.top + rect.height / 2);
				main.stir(point.x, point.y, 0, -strength);
			};
			/** Slow radial ripple: a ring of gentle outward stirs expanding from the
			*  click point. Radius eases from zero so the influence creeps outward. */
			const ripple = (cx, cy) => {
				const rect = mainCanvas.getBoundingClientRect();
				if (rect.width <= 0 || rect.height <= 0) return;
				const ux = (cx - rect.left) / rect.width;
				const uy = 1 - (cy - rect.top) / rect.height;
				const start = performance.now();
				const duration = 1500;
				const maxRadius = 120;
				const count = 8;
				const step = () => {
					const t = performance.now() - start;
					if (t > duration) return;
					const k = t / duration;
					const radius = maxRadius * k * k;
					const strength = .05 * (1 - k);
					const spin = .4 * k;
					for (let i = 0; i < count; i += 1) {
						const angle = i / count * Math.PI * 2 + spin;
						const px = ux + radius * Math.cos(angle) / rect.width;
						const py = uy + radius * Math.sin(angle) / rect.height;
						main.stir(px, py, Math.cos(angle) * strength, -Math.sin(angle) * strength);
					}
					const id = requestAnimationFrame(step);
					ripples.add(id);
				};
				const id = requestAnimationFrame(step);
				ripples.add(id);
			};
			const onPointerOver = (event) => {
				const button = event.target?.closest?.("button");
				if (button !== void 0 && button !== null) stirButton(button, .04);
			};
			const onClick = (event) => {
				const button = event.target?.closest?.("button");
				if (button === void 0 || button === null) return;
				const now = performance.now();
				if (now - (lastStir.get(button) ?? 0) < 500) return;
				lastStir.set(button, now);
				const rect = button.getBoundingClientRect();
				ripple(rect.left + rect.width / 2, rect.top + rect.height / 2);
			};
			document.addEventListener("pointerover", onPointerOver, { capture: true });
			document.addEventListener("click", onClick, { capture: true });
			return () => {
				for (const id of ripples) cancelAnimationFrame(id);
				ripples.clear();
				document.removeEventListener("pointerover", onPointerOver, { capture: true });
				document.removeEventListener("click", onClick, { capture: true });
			};
		}
		//#endregion
		//#region src/client/seam-stamper.ts
		const SEAMS = [
			{
				attribute: "data-dsh-frame",
				selector: ":has(> [class*=\"sidebarCol\"])"
			},
			{
				attribute: "data-dsh-sidebar-root",
				selector: "[class*=\"sidebarCol\"] [class*=\"root\"]",
				first: true
			},
			{
				attribute: "data-dsh-surface",
				selector: "button[class*=\"newSession\"]"
			},
			{
				attribute: "data-dsh-trajectory",
				selector: "[data-conversation-composer-overlay]"
			},
			{
				attribute: "data-dsh-details",
				selector: "[class*=\"detailsCol\"] [class*=\"root\"]",
				first: true
			},
			{
				attribute: "data-dsh-inputbar",
				selector: ":has(> [data-composer-card])"
			},
			{
				attribute: "data-dsh-add",
				selector: "[data-composer-card] [class*=\"add\"]"
			},
			{
				attribute: "data-dsh-stats",
				selector: "[data-slot=\"conversation.composer.dock\"] [class*=\"root\"]"
			},
			{
				attribute: "data-dsh-aqua-spot",
				selector: "header",
				first: true
			},
			{
				attribute: "data-dsh-aqua-spot",
				selector: "[class*=\"sidebarCol\"]",
				first: true
			},
			{
				attribute: "data-dsh-aqua-spot",
				selector: "[data-dsh-inputbar]"
			},
			{
				attribute: "data-dsh-aqua-spot",
				selector: "[data-dsh-trajectory]"
			},
			{
				attribute: "data-dsh-aqua-spot",
				selector: "[data-dsh-surface]"
			},
			{
				attribute: "data-dsh-wordmark",
				selector: "[class*=\"sidebarCol\"] [class*=\"brand\"]",
				first: true
			}			,
			{
				attribute: "data-dsh-hovercard",
				selector: ".KGxpjW_card"
			},
			{
				attribute: "data-dsh-hovercard-title",
				selector: ".KGxpjW_card [class*=\"hoverTitle\"]"
			},
			{
				attribute: "data-dsh-hovercard-path",
				selector: ".KGxpjW_card [class*=\"hoverPath\"]"
			},
			{
				attribute: "data-dsh-hovercard-time",
				selector: ".KGxpjW_card [class*=\"hoverTime\"]"
			},
			{
				attribute: "data-dsh-hovercard-status",
				selector: ".KGxpjW_card [class*=\"hoverStatus\"]"
			},
			{
				attribute: "data-dsh-hovercard-copied",
				selector: ".KGxpjW_card .KGxpjW_copied"
			},
			{
				attribute: "data-dsh-sidebar-col",
				selector: "[class*=\"sidebarCol\"]"
			},
			{
				attribute: "data-dsh-details-col",
				selector: "[class*=\"detailsCol\"]"
			},
			{
				attribute: "data-dsh-new-session",
				selector: "button[class*=\"newSession\"]"
			}
		];
		function stamp(seam) {
			if (seam.first) {
				const el = document.querySelector(seam.selector);
				if (el !== null && !el.hasAttribute(seam.attribute)) el.setAttribute(seam.attribute, "");
				return;
			}
			for (const el of document.querySelectorAll(seam.selector)) if (!el.hasAttribute(seam.attribute)) el.setAttribute(seam.attribute, "");
		}
		function stampAll() {
			for (const seam of SEAMS) stamp(seam);
		}
		/**
		* Stamp the seams once, then keep them stamped as React remounts nodes.
		* @returns a disposer that disconnects the observer.
		*/
		function startSeamStamper() {
			stampAll();
			const observer = new MutationObserver(() => {
				stampAll();
			});
			observer.observe(document.documentElement, {
				childList: true,
				subtree: true
			});
			return () => {
				observer.disconnect();
			};
		}
		//#endregion
		//#region src/client/whale.ts
		/**
		* Particle whale: the deepseek.com/harness hero's centerpiece fish rendered
		* as particles — a faithful 2D port of the site's `HeroDigitileR3F` (chunk
		* 776) minus three.js. The 24×18 brand-fish SVG is sampled onto a 60×60
		* luminance grid, the particles scatter, then assemble into the silhouette
		* with the site's drift / tail-sway / light-shading / pointer-push math.
		* Additive canvas blending + `mix-blend-mode: screen` (as on the site).
		*/
		const WHALE_SVG = `<svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746V14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z" fill="#FFFFFF"/>
</svg>`;
		/** Sampling grid side (the site uses 60). */
		const GRID = 60;
		/** World units per grid cell (the site: (n - 30) * 0.18). */
		const UNIT = .18;
		/** Fixed light position (the whale's lightParams: x/y/z with followX). */
		const LIGHT_X = 4.5;
		const LIGHT_Y = 5.5;
		const LIGHT_RANGE = 14;
		const SHADE_MIN = .2;
		/** Site: shadeMax: 0.4 * P.shadeMax where P.shadeMax = 2.79. */
		const SHADE_MAX = .4 * 2.79;
		const FOLLOW_X = 1.05;
		const LOOSE = 1;
		/** Mouse params (DIGITILE_MOUSE_DEFAULTS). */
		const MOUSE_RADIUS = 4.9;
		const MOUSE_STRENGTH = .8;
		const MOUSE_DECAY = .2;
		const MOUSE_DISTORT = 5;
		/** Render cadence, matching the site's FPS prop. */
		const FPS$1 = 30;
		/** Camera viewport height in world units (z 18, fov 50). */
		const WORLD_H = 36 * Math.tan(50 * Math.PI / 360);
		/** Cheap per-particle hash noise in [-0.5, 0.5] (site's fract(sin) jitter). */
		function hash(n) {
			const s = Math.sin(n * 12.9898) * 43758.5453;
			return s - Math.floor(s) - .5;
		}
		/**
		* Mount the particle whale into `host` (the ambient scene) and start the
		* engine. The wrapper is centered on the MAIN column — the `[data-phase]`
		* conversation area, i.e. everything right of the sidebar — not the whole
		* viewport.
		* @param host - the container the whale wrapper is appended to.
		* @param dark - resolved scheme at mount (white particles on dark, gray on light).
		* @returns the handle.
		*/
		function mountWhale(host, dark) {
			const holder = document.createElement("div");
			holder.setAttribute("data-dsh-aqua-whale", "");
			holder.setAttribute("data-scheme", dark ? "dark" : "light");
			const canvas = document.createElement("canvas");
			canvas.setAttribute("aria-hidden", "true");
			holder.appendChild(canvas);
			host.appendChild(holder);
			const ctx = canvas.getContext("2d");
			if (ctx === null) {
				holder.remove();
				return {
					setDark: () => {},
					dispose: () => {}
				};
			}
			const reduced = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
			const particles = [];
			let raf = 0;
			let disposed = false;
			let startedAt = performance.now();
			let darkMode = dark;
			let mouseWorld = {
				x: 0,
				y: 0
			};
			let dpr = 1;
			let scale = 1;
			let width = 0;
			let height = 0;
			/** Center the wrapper on the main column (viewports minus the sidebar). */
			const positionHost = () => {
				const rect = document.querySelector("[data-phase]")?.getBoundingClientRect();
				const r = rect !== void 0 && rect.width > 0 ? rect : {
					left: 0,
					top: 0,
					width: window.innerWidth,
					height: window.innerHeight
				};
				const size = Math.round(Math.max(220, Math.min(660, window.innerHeight * .76, r.width * .8)));
				const left = Math.round(r.left + r.width / 2);
				const top = Math.round(r.top + r.height / 2);
				if (holder.style.width !== `${size}px`) holder.style.width = `${size}px`;
				if (holder.style.height !== `${size}px`) holder.style.height = `${size}px`;
				if (holder.style.left !== `${left}px`) holder.style.left = `${left}px`;
				if (holder.style.top !== `${top}px`) holder.style.top = `${top}px`;
			};
			/** Keep the canvas backing store in step with the holder box. */
			const resize = () => {
				positionHost();
				const rect = holder.getBoundingClientRect();
				width = Math.max(1, rect.width);
				height = Math.max(1, rect.height);
				dpr = Math.min(window.devicePixelRatio || 1, 1.5);
				canvas.width = Math.max(1, Math.round(width * dpr));
				canvas.height = Math.max(1, Math.round(height * dpr));
				scale = height / WORLD_H;
			};
			/** Sample the fish SVG onto the 60×60 grid and build the particle set. */
			const sample = (img) => {
				const off = document.createElement("canvas");
				off.width = GRID;
				off.height = GRID;
				const octx = off.getContext("2d");
				if (octx === null) return;
				octx.fillStyle = "#000";
				octx.fillRect(0, 0, GRID, GRID);
				const fit = Math.min(GRID / img.width, GRID / img.height);
				const w = img.width * fit;
				const h = img.height * fit;
				octx.drawImage(img, (GRID - w) / 2, (GRID - h) / 2, w, h);
				const data = octx.getImageData(0, 0, GRID, GRID).data;
				const lum = new Float32Array(GRID * GRID);
				for (let i = 0; i < GRID * GRID; i++) lum[i] = (.299 * data[4 * i] + .587 * data[4 * i + 1] + .114 * data[4 * i + 2]) / 255;
				const hasBrightNeighbor = (x, y) => {
					for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
						if (dx === 0 && dy === 0) continue;
						const nx = x + dx;
						const ny = y + dy;
						if (nx < 0 || ny < 0 || nx >= GRID || ny >= GRID) continue;
						if (lum[ny * GRID + nx] > .2) return true;
					}
					return false;
				};
				for (let e = 0; e < GRID; e++) for (let n = 0; n < GRID; n++) {
					const a = lum[e * GRID + n];
					if (a <= .2 || !hasBrightNeighbor(n, e)) continue;
					const x = (n - GRID / 2) * UNIT;
					const y = (GRID / 2 - e) * UNIT;
					let edge = 0;
					for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
						if (dx === 0 && dy === 0) continue;
						const nx = n + dx;
						const ny = e + dy;
						if (nx < 0 || ny < 0 || nx >= GRID || ny >= GRID || lum[ny * GRID + nx] <= .2) edge++;
					}
					const phi = Math.random() * Math.PI * 2;
					const theta = Math.acos(2 * Math.random() - 1);
					const rad = 3 * (.4 + .6 * Math.random());
					particles.push({
						x,
						y,
						opacity: a,
						edge: edge / 8,
						sx: Math.sin(theta) * Math.cos(phi) * rad,
						sy: Math.sin(theta) * Math.sin(phi) * rad,
						sz: Math.cos(theta) * rad * .5
					});
				}
			};
			/** Draw one frame at the given assembly progress (0..1). */
			const draw = (assembly, time) => {
				if (width === 0 || height === 0) resize();
				ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
				ctx.clearRect(0, 0, width, height);
				ctx.globalCompositeOperation = "lighter";
				const targetX = mouseWorld.x;
				const targetY = mouseWorld.y;
				const lightX = LIGHT_X + targetX * FOLLOW_X;
				const lightY = LIGHT_Y;
				const mouseRadius = MOUSE_RADIUS;
				const strength = MOUSE_STRENGTH;
				const size = Math.max(1.1, .06 * scale * dpr);
				const breathe = .15 * Math.sin(.4 * time);
				for (let i = 0; i < particles.length; i++) {
					const p = particles[i];
					const loose = LOOSE * (.25 + .75 * p.edge) * assembly;
					let px = p.x + hash(i) * .05 * loose;
					let py = p.y + hash(i * 1.37 + 7) * .05 * loose;
					px += Math.sin(time * .5 + i * .53) * .06 * loose;
					py += Math.cos(time * .42 + i * .71) * .06 * loose;
					const tail = smoothstep(.5, 4.5, p.x) * LOOSE * assembly;
					py += Math.sin(time * 1.1 - p.x * .7) * .1 * tail;
					px += Math.cos(time * .9 - p.x * .55) * .06 * tail;
					px = p.sx + (px - p.sx) * assembly;
					py = p.sy + (py - p.sy) * assembly;
					if (assembly > .8) {
						const mouseEffect = (assembly - .8) * 5;
						const mx = px - targetX;
						const my = py - targetY;
						const dist = Math.sqrt(mx * mx + my * my);
						if (dist < mouseRadius && dist > .001) {
							const t = 1 - dist / mouseRadius;
							const force = t * t * t * mouseEffect * strength;
							const angle = Math.sin(i * .37 + time * .5) * MOUSE_DISTORT;
							const ca = Math.cos(angle);
							const sa = Math.sin(angle);
							const ux = mx / dist;
							const uy = my / dist;
							const rx = ux * ca - uy * sa;
							const ry = ux * sa + uy * ca;
							px += rx * force * 2;
							py += ry * force * 2;
						}
					}
					const ldx = px - lightX;
					const ldy = py - lightY;
					const lit = Math.min(1, Math.max(0, 1 - Math.sqrt(ldx * ldx + ldy * ldy) / LIGHT_RANGE));
					const vLight = SHADE_MIN + SHADE_MAX * lit * lit;
					const glow = smoothstep(8, 0, Math.sqrt(px * px + py * py)) * .3 * assembly;
					const baseAlpha = .45 + .3 * assembly;
					const shimmer = Math.sin(time * 1.5 + px * 5 + py * 3) * .1 + .9;
					const alpha = p.opacity * (baseAlpha + glow) * shimmer * Math.min(vLight, 1);
					const br = darkMode ? .75 : .42;
					const bg = darkMode ? .8 : .44;
					const bb = darkMode ? .9 : .47;
					const r = Math.min(255, Math.round((br * assembly + glow * .2) * vLight * 255));
					const g = Math.min(255, Math.round((bg * assembly + glow * .3) * vLight * 255));
					const b = Math.min(255, Math.round((bb * assembly + glow * .5) * vLight * 255));
					if (alpha <= .004) continue;
					ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
					const sx = width / 2 + px * scale - size / 2;
					const sy = height / 2 - (py + breathe) * scale - size / 2;
					ctx.fillRect(sx, sy, size, size);
				}
				ctx.globalCompositeOperation = "source-over";
			};
			function smoothstep(a, b, t) {
				const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
				return x * x * (3 - 2 * x);
			}
			let mouseNdc = {
				x: 0,
				y: 0
			};
			const onMove = (event) => {
				const rect = holder.getBoundingClientRect();
				if (rect.width === 0 || rect.height === 0) return;
				mouseNdc = {
					x: (event.clientX - rect.left) / rect.width * 2 - 1,
					y: -((event.clientY - rect.top) / rect.height * 2 - 1)
				};
			};
			window.addEventListener("pointermove", onMove, { passive: true });
			const start = () => {
				if (disposed) return;
				let last = performance.now();
				const step = (now) => {
					if (disposed) return;
					if (now - last < 1e3 / FPS$1) {
						raf = requestAnimationFrame(step);
						return;
					}
					last = now - (now - last) % (1e3 / FPS$1);
					positionHost();
					const elapsed = (now - startedAt) / 1e3;
					const raw = Math.min(1, Math.max(0, (elapsed - .3) / 2.5));
					const assembly = smoothstep(0, 1, 1 - Math.pow(1 - raw, 3));
					const targetX = mouseNdc.x * WORLD_H / 2;
					const targetY = mouseNdc.y * WORLD_H / 2;
					mouseWorld.x += (targetX - mouseWorld.x) * MOUSE_DECAY;
					mouseWorld.y += (targetY - mouseWorld.y) * MOUSE_DECAY;
					draw(assembly, elapsed);
					raf = requestAnimationFrame(step);
				};
				raf = requestAnimationFrame(step);
			};
			resize();
			window.addEventListener("resize", resize);
			const img = new Image();
			img.onload = () => {
				if (disposed) return;
				sample(img);
				resize();
				if (reduced) {
					mouseWorld = {
						x: 0,
						y: 0
					};
					draw(1, 2);
					window.setTimeout(() => {
						if (disposed) return;
						resize();
						draw(1, 2);
					}, 600);
				} else start();
			};
			img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(WHALE_SVG)}`;
			return {
				setDark: (dark) => {
					if (darkMode === dark) return;
					darkMode = dark;
					holder.setAttribute("data-scheme", dark ? "dark" : "light");
					if (reduced && particles.length > 0) draw(1, 2);
				},
				dispose: () => {
					disposed = true;
					cancelAnimationFrame(raf);
					window.removeEventListener("pointermove", onMove);
					window.removeEventListener("resize", resize);
					holder.remove();
				}
			};
		}
		//#endregion
		//#region src/client/mesh.ts
		/**
		* Interactive mesh: the deepseek.com/harness hero's dot-grid decoration —
		* a 90px grid of dots with spring physics that repel from the pointer
		* (radius 140px), the grid lines stretching with them. Faithful port of the
		* site's `h()` grid component (30fps, dpr ≤ 2, idle-pause). Rendered inside
		* the ambient scene behind the app content; pointer-events pass through.
		*/
		const SPACING = 90;
		const REPEL_RADIUS = 140;
		const REPEL_FORCE = 30;
		const SPRING = .05;
		const DAMPING = .85;
		const LINE_GAP = 10;
		const MIN_LINE_DIST = 20;
		const LINE_COLOR = "rgba(60, 100, 160, ";
		const DOT_COLOR = "rgba(60, 100, 160, ";
		const LINE_ALPHA = .1;
		const DOT_ALPHA = .2;
		const FPS = 30;
		/**
		* Mount the interactive mesh into `host` (the ambient scene).
		* @param host - the container the mesh canvas is appended to.
		* @returns the handle.
		*/
		function mountMesh(host) {
			const canvas = document.createElement("canvas");
			canvas.setAttribute("data-dsh-aqua-mesh", "");
			canvas.setAttribute("aria-hidden", "true");
			host.appendChild(canvas);
			const ctx = canvas.getContext("2d");
			if (ctx === null) {
				canvas.remove();
				return { dispose: () => {} };
			}
			const reduced = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
			const coarse = typeof matchMedia !== "undefined" && matchMedia("(hover: none), (pointer: coarse)").matches;
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			let dots = [];
			let cols = 0;
			let rows = 0;
			let w = 0;
			let h = 0;
			let raf = 0;
			let disposed = false;
			let idle = false;
			let visible = true;
			let resizeTimer = 0;
			const mouse = {
				x: NaN,
				y: NaN
			};
			const build = () => {
				cols = Math.ceil(w / SPACING) + 1;
				rows = Math.ceil(h / SPACING) + 1;
				const startX = (w - (cols - 1) * SPACING) / 2;
				const startY = (h - (rows - 1) * SPACING) / 2;
				dots = [];
				for (let ry = 0; ry < rows; ry++) for (let rx = 0; rx < cols; rx++) {
					const x = startX + SPACING * rx;
					const y = startY + SPACING * ry;
					dots.push({
						restX: x,
						restY: y,
						x,
						y,
						vx: 0,
						vy: 0
					});
				}
			};
			const resize = () => {
				const cw = canvas.clientWidth;
				const ch = canvas.clientHeight;
				if (cw === w && ch === h) return;
				w = cw;
				h = ch;
				canvas.width = Math.max(1, Math.round(w * dpr));
				canvas.height = Math.max(1, Math.round(h * dpr));
				ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
				window.clearTimeout(resizeTimer);
				resizeTimer = window.setTimeout(build, 150);
			};
			resize();
			build();
			const wake = () => {
				if (!idle) return;
				idle = false;
				if (raf === 0) raf = requestAnimationFrame(frame);
			};
			const onMove = (event) => {
				if (reduced || coarse) return;
				mouse.x = event.clientX;
				mouse.y = event.clientY;
				wake();
			};
			if (!reduced && !coarse) window.addEventListener("pointermove", onMove, { passive: true });
			let last = 0;
			const frame = (now) => {
				raf = 0;
				if (disposed) return;
				if (!visible || now - last < 1e3 / FPS) {
					raf = requestAnimationFrame(frame);
					return;
				}
				last = now - (now - last) % (1e3 / FPS);
				const cw = canvas.clientWidth;
				const ch = canvas.clientHeight;
				if (cw !== w || ch !== h) resize();
				ctx.clearRect(0, 0, w, h);
				const mx = mouse.x;
				const my = mouse.y;
				let maxV = 0;
				for (const dot of dots) {
					if (!Number.isNaN(mx) && !Number.isNaN(my)) {
						const dx = dot.x - mx;
						const dy = dot.y - my;
						const dist = Math.sqrt(dx * dx + dy * dy);
						if (dist < REPEL_RADIUS && dist > .1) {
							const force = (1 - dist / REPEL_RADIUS) * REPEL_FORCE;
							const nx = dx / dist;
							const ny = dy / dist;
							dot.vx += nx * force * .1;
							dot.vy += ny * force * .1;
						}
					}
					const sx = dot.restX - dot.x;
					const sy = dot.restY - dot.y;
					dot.vx += SPRING * sx;
					dot.vy += SPRING * sy;
					dot.vx *= DAMPING;
					dot.vy *= DAMPING;
					dot.x += dot.vx;
					dot.y += dot.vy;
					const v = Math.abs(dot.vx) + Math.abs(dot.vy);
					if (v > maxV) maxV = v;
				}
				ctx.strokeStyle = `${LINE_COLOR}${LINE_ALPHA})`;
				ctx.lineWidth = .5;
				for (let ry = 0; ry < rows; ry++) for (let rx = 0; rx < cols - 1; rx++) {
					const a = dots[ry * cols + rx];
					const b = dots[ry * cols + rx + 1];
					const dx = b.x - a.x;
					const dy = b.y - a.y;
					const dist = Math.sqrt(dx * dx + dy * dy);
					if (dist < MIN_LINE_DIST) continue;
					const ux = dx / dist;
					const uy = dy / dist;
					ctx.beginPath();
					ctx.moveTo(a.x + LINE_GAP * ux, a.y + LINE_GAP * uy);
					ctx.lineTo(b.x - LINE_GAP * ux, b.y - LINE_GAP * uy);
					ctx.stroke();
				}
				for (let ry = 0; ry < rows - 1; ry++) for (let rx = 0; rx < cols; rx++) {
					const a = dots[ry * cols + rx];
					const b = dots[(ry + 1) * cols + rx];
					const dx = b.x - a.x;
					const dy = b.y - a.y;
					const dist = Math.sqrt(dx * dx + dy * dy);
					if (dist < MIN_LINE_DIST) continue;
					const ux = dx / dist;
					const uy = dy / dist;
					ctx.beginPath();
					ctx.moveTo(a.x + LINE_GAP * ux, a.y + LINE_GAP * uy);
					ctx.lineTo(b.x - LINE_GAP * ux, b.y - LINE_GAP * uy);
					ctx.stroke();
				}
				ctx.fillStyle = `${DOT_COLOR}${DOT_ALPHA})`;
				for (const dot of dots) {
					let r = 1.8;
					let alpha = DOT_ALPHA;
					if (!Number.isNaN(mx) && !Number.isNaN(my)) {
						const dx = dot.x - mx;
						const dy = dot.y - my;
						const dist = Math.sqrt(dx * dx + dy * dy);
						const near = Math.max(0, 1 - dist / REPEL_RADIUS);
						r = 1.8 + 2 * near;
						alpha = DOT_ALPHA + .4 * near;
					}
					ctx.globalAlpha = alpha;
					const size = 2 * r;
					ctx.fillRect(dot.x - r, dot.y - r, size, size);
				}
				ctx.globalAlpha = 1;
				if (maxV < .01) idle = true;
				else raf = requestAnimationFrame(frame);
			};
			if (reduced || coarse) {
				resize();
				ctx.clearRect(0, 0, w, h);
				ctx.strokeStyle = `${LINE_COLOR}${LINE_ALPHA})`;
				ctx.lineWidth = .5;
				for (let ry = 0; ry < rows; ry++) for (let rx = 0; rx < cols - 1; rx++) {
					const a = dots[ry * cols + rx];
					const b = dots[ry * cols + rx + 1];
					ctx.beginPath();
					ctx.moveTo(a.x + LINE_GAP, a.y);
					ctx.lineTo(b.x - LINE_GAP, b.y);
					ctx.stroke();
				}
				for (let ry = 0; ry < rows - 1; ry++) for (let rx = 0; rx < cols; rx++) {
					const a = dots[ry * cols + rx];
					const b = dots[(ry + 1) * cols + rx];
					ctx.beginPath();
					ctx.moveTo(a.x, a.y + LINE_GAP);
					ctx.lineTo(b.x, b.y - LINE_GAP);
					ctx.stroke();
				}
				ctx.fillStyle = `${DOT_COLOR}${DOT_ALPHA})`;
				for (const dot of dots) ctx.fillRect(dot.x - 1.8, dot.y - 1.8, 3.6, 3.6);
			} else {
				raf = requestAnimationFrame(frame);
				const observer = new IntersectionObserver(([entry]) => {
					visible = entry.isIntersecting;
					if (visible) wake();
				}, { threshold: 0 });
				observer.observe(canvas);
				return { dispose: () => {
					disposed = true;
					cancelAnimationFrame(raf);
					window.clearTimeout(resizeTimer);
					observer.disconnect();
					window.removeEventListener("pointermove", onMove);
					canvas.remove();
				} };
			}
			return { dispose: () => {
				disposed = true;
				cancelAnimationFrame(raf);
				window.clearTimeout(resizeTimer);
				window.removeEventListener("pointermove", onMove);
				canvas.remove();
			} };
		}
		//#endregion
		//#region src/client/spot-core.ts
		/**
		* Spot geometry + overlay maintenance, shared by the spotlight/tilt
		* controller (spotlight.ts).
		*
		* A "spot" is a floating-glass pane stamped with `data-dsh-aqua-spot` by the
		* seam-stamper. One injected overlay lives inside a spot:
		* `data-dsh-aqua-glow` — the cursor glow surface (geometry set by the hover
		* controller; the radial fill lives in the stylesheet). It is re-attached
		* after React re-renders wipe it (one shared MutationObserver).
		*/
		/** Seam attribute marking a floating-glass pane as a spotlight target. */
		const SPOT_ATTR = "data-dsh-aqua-spot";
		/** Attribute on the injected glow overlay div. */
		const GLOW_ATTR = "data-dsh-aqua-glow";
		/** Marker set on a pane while the pointer is inside it. */
		const ON_ATTR = "data-spot-on";
		/** Selector matching every stamped pane. */
		const SPOT_SELECTOR = `[${SPOT_ATTR}]`;
		/** Nearest stamped pane from an event target (null when outside all panes). */
		function closestSpot(target) {
			return target instanceof Element ? target.closest(SPOT_SELECTOR) : null;
		}
		/** Every stamped pane in document order. */
		function spotElements() {
			return Array.from(document.querySelectorAll(SPOT_SELECTOR));
		}
		/**
		* The visible glass region of a pane (viewport rect). The fused
		* composer+stats spot is the wider invisible inputbar wrapper — its glass is
		* the union of the composer card and the docked stats band, so the wrapper's
		* side gutters stay outside every effect.
		*/
		function visualRect(spot) {
			if (spot.querySelector("[data-composer-card]") !== null) {
				const r0 = spot.querySelector("[data-composer-card]").getBoundingClientRect();
				const stats = spot.querySelector("[data-dsh-stats]");
				if (stats === null) return r0;
				const r1 = stats.getBoundingClientRect();
				const left = Math.min(r0.left, r1.left);
				const top = Math.min(r0.top, r1.top);
				return new DOMRect(left, top, Math.max(r0.right, r1.right) - left, Math.max(r0.bottom, r1.bottom) - top);
			}
			return spot.getBoundingClientRect();
		}
		/** Is the pointer over the visible glass of the pane? */
		function inside(visual, clientX, clientY) {
			return clientX >= visual.left && clientX <= visual.right && clientY >= visual.top && clientY <= visual.bottom;
		}
		/** Offset-chain position of `el` within `ancestor` (both boxes), in the
		*  UNTRANSFORMED layout space — offsetLeft/offsetTop ignore transforms, so
		*  this stays exact while the pane is tilted. */
		function localTopLeft(el, ancestor) {
			let x = 0;
			let y = 0;
			let node = el;
			while (node !== null && node !== ancestor) {
				x += node.offsetLeft;
				y += node.offsetTop;
				node = node.offsetParent;
			}
			return {
				x,
				y
			};
		}
		/**
		* The visible glass region of a pane in the pane's own local space
		* (untransformed — safe to measure while tilted). For the fused
		* composer+stats spot this is the union of the composer card and the docked
		* stats band; for the other panes it is the pane's own box.
		*/
		function glassLocalRect(spot) {
			const card = spot.querySelector("[data-composer-card]");
			if (card === null) return {
				left: 0,
				top: 0,
				width: spot.offsetWidth,
				height: spot.offsetHeight
			};
			const cardPos = localTopLeft(card, spot);
			let left = cardPos.x;
			let top = cardPos.y;
			let right = left + card.offsetWidth;
			let bottom = top + card.offsetHeight;
			const stats = spot.querySelector("[data-dsh-stats]");
			if (stats !== null) {
				const statsPos = localTopLeft(stats, spot);
				left = Math.min(left, statsPos.x);
				top = Math.min(top, statsPos.y);
				right = Math.max(right, statsPos.x + stats.offsetWidth);
				bottom = Math.max(bottom, statsPos.y + stats.offsetHeight);
			}
			return {
				left,
				top,
				width: right - left,
				height: bottom - top
			};
		}
		/** Ensure the pane carries exactly one glow overlay div. */
		function ensureGlow(spot) {
			let glow = spot.querySelector(`:scope > [${GLOW_ATTR}]`);
			if (glow === null) {
				glow = document.createElement("div");
				glow.setAttribute(GLOW_ATTR, "");
				glow.setAttribute("aria-hidden", "true");
				spot.appendChild(glow);
			}
			return glow;
		}
		/**
		* One shared observer + resize feed: keeps the glow divs glued to the panes
		* through React re-renders and notifies the caller of DOM/layout changes
		* (the caller coalesces the callbacks).
		* @returns a disposer that removes every injected glow div.
		*/
		function startOverlayKeeper(onChange) {
			const tick = () => {
				for (const spot of spotElements()) ensureGlow(spot);
				onChange();
			};
			tick();
			const observer = new MutationObserver(tick);
			observer.observe(document.documentElement, {
				childList: true,
				subtree: true
			});
			window.addEventListener("resize", tick, { passive: true });
			return () => {
				observer.disconnect();
				window.removeEventListener("resize", tick);
				for (const glow of document.querySelectorAll(`[${GLOW_ATTR}]`)) glow.remove();
			};
		}
		//#endregion
		//#region src/client/spotlight.ts
		/**
		* Cursor spotlight glow + geometric tilt: the deepseek.com/harness
		* feature-card hover interactions, ported onto the floating glass panes.
		*
		* Two effects ride the same hover marker (`data-spot-on`):
		* - a blue radial glow that follows the cursor — a `data-dsh-aqua-glow`
		*   overlay inside each pane whose inline background a JS pointermove
		*   writes (`radial-gradient(180px at Xpx Ypx, rgba(120,170,255,.15),
		*   transparent 70%)`, official values). The glow sits BEHIND the glass
		*   (z-index -1) so it diffuses through the translucent surface and never
		*   covers content;
		* - a cursor-driven rigid tilt written inline per pointermove, the official
		*   card's exact recipe (sign-verified from its inline transform):
		*   `perspective(800px) rotateX(θx) rotateY(θy) scale(1.01)` with
		*   θx = −k·Δy, θy = +k·Δx — the edge under the cursor sinks, the far edge
		*   lifts (cursor right ⇒ right sinks; cursor top ⇒ top sinks), ≈1° at the
		*   pane edge, 0.1s ease-out transition;
		*
		* Port notes:
		* - the sidebar NEVER tilts (its settings overlay renders inside the column
		*   and a running transform would re-anchor it — the panel traps at the
		*   column width); it keeps the glow;
		* - the fused composer+stats spot is the wider invisible inputbar wrapper:
		*   the hover region, glow geometry and tilt pivot are computed against the
		*   VISIBLE glass (see visualRect / glassLocalRect in spot-core.ts), so the
		*   wrapper's side gutters never respond;
		* - the tilt rides a short CSS transition and reduced motion skips it;
		* - geometry is measured ONCE per hover session in untransformed local space
		*   (offset-based — immune to the pane's own rotation) and refreshed on
		*   DOM/layout changes, so the per-frame path does zero layout reads.
		*
		* Two html-attribute gates from the layer's settings: `data-dsh-aqua-spotlight`
		* (glow) and `data-dsh-aqua-press` (tilt). Hover tracking runs when EITHER is
		* on. The glow divs are maintained by spot-core's overlay keeper, independent
		* of the toggles.
		*/
		/** html attribute the layer uses to switch the glow effect (its toggle). */
		const SPOTLIGHT_ATTRIBUTE = "data-dsh-aqua-spotlight";
		/** html attribute the layer uses to switch the tilt effect (its toggle). */
		const PRESS_ATTRIBUTE = "data-dsh-aqua-press";
		/** Glow radius, px — matches the official card. */
		const GLOW_RADIUS = 220;
		/** Fallback glow color (the CSS var is normally provided by the stylesheet). */
		const GLOW_FALLBACK = "rgba(90, 215, 255, 0.14)";
		/** Tilt magnitude at the pane edge, radians (≈1° — perceptible but gentle). */
		const TILT_MAX = .0175;
		/** Tilt perspective distance, px (official value). */
		const TILT_PERSPECTIVE = 800;
		/** Ease-back settle time (ms) — must outlast the CSS transform transition. */
		const SETTLE_MS = 240;
		/** The glow is live only while its gate attribute is on <html>. */
		function glowGated() {
			return document.documentElement.hasAttribute(SPOTLIGHT_ATTRIBUTE);
		}
		/** The tilt is live only while its gate attribute is on <html>. */
		function tiltGated() {
			return document.documentElement.hasAttribute(PRESS_ATTRIBUTE);
		}
		/** Hover tracking runs when EITHER effect is enabled. */
		function hoverGated() {
			return glowGated() || tiltGated();
		}
		/** Whether the tilt may run on this pane right now. */
		function tiltable(spot) {
			if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
			if (spot.querySelector("[data-composer-card]") !== null) return false;
			if (spot.matches("[data-dsh-sidebar-col]") && document.querySelector("[role=\"dialog\"]") !== null) return false;
			return true;
		}
		/**
		* Attach the delegated pointer feeds. Everything is document-level: no
		* per-pane listeners, and the rAF merge collapses pointermove bursts to one
		* style write per frame.
		* @returns a disposer that drops listeners, overlays, and inline styles.
		*/
		function startSpotlight() {
			/** The hovered pane (cleared on leave). */
			let current = null;
			/** Geometry for the hovered pane. */
			let session = null;
			let raf = 0;
			let refreshRaf = 0;
			/** Panes currently carrying a JS-written transform (wipe only those). */
			const tilted = /* @__PURE__ */ new WeakSet();
			/** Pending ease-back removal timers per pane (leave → neutral → cleanup). */
			const settle = /* @__PURE__ */ new Map();
			/** Ease a pressed pane back to neutral, then drop the inline transform. */
			const easeBack = (spot) => {
				if (!tilted.has(spot)) return;
				tilted.delete(spot);
				spot.style.transform = `perspective(${TILT_PERSPECTIVE}px) rotateX(0rad) rotateY(0rad) scale(1)`;
				const id = window.setTimeout(() => {
					settle.delete(spot);
					spot.style.removeProperty("transform");
					spot.style.removeProperty("transform-origin");
				}, SETTLE_MS);
				settle.set(spot, id);
			};
			/** Drop every effect this controller wrote onto a pane. */
			const clearSpot = (spot) => {
				spot.removeAttribute(ON_ATTR);
				if (current === spot) {
					current = null;
					session = null;
				}
				const glow = spot.querySelector(`:scope > [${GLOW_ATTR}]`);
				if (glow !== null) glow.style.removeProperty("background-image");
				easeBack(spot);
			};
			/** Capture (or refresh) the hover geometry; sets the glow overlay box. */
			const measure = (spot) => {
				const visual = visualRect(spot);
				const local = glassLocalRect(spot);
				const glow = glowGated() ? ensureGlow(spot) : null;
				if (glow !== null) {
					glow.style.left = `${local.left}px`;
					glow.style.top = `${local.top}px`;
					glow.style.width = `${local.width}px`;
					glow.style.height = `${local.height}px`;
				}
				return {
					spot,
					visual,
					local,
					glow
				};
			};
			/** Write the glow gradient and/or the tilt transform for the pointer position. */
			const paint = (s, clientX, clientY) => {
				if (raf !== 0) return;
				raf = requestAnimationFrame(() => {
					raf = 0;
					const { spot, visual, local } = s;
					if (!inside(visual, clientX, clientY)) {
						clearSpot(spot);
						return;
					}
					let glow = s.glow;
					if (glow === null && glowGated()) {
						s = session = measure(spot);
						glow = s.glow;
					}
					if (glow !== null) if (glowGated()) glow.style.backgroundImage = `radial-gradient(${GLOW_RADIUS}px at ${clientX - visual.left}px ${clientY - visual.top}px, var(--dsh-aqua-spot-color, ${GLOW_FALLBACK}), transparent 70%)`;
					else glow.style.removeProperty("background-image");
					if (tiltGated() && tiltable(spot)) {
						const dx = Math.min(.5, Math.max(-.5, (clientX - visual.left) / visual.width - .5));
						const dy = Math.min(.5, Math.max(-.5, (clientY - visual.top) / visual.height - .5));
						const tiltMax = spot.hasAttribute("data-dsh-trajectory") ? TILT_MAX * .5 : TILT_MAX;
						spot.style.transformOrigin = `${local.left + local.width / 2}px ${local.top + local.height / 2}px`;
						spot.style.transform = `perspective(${TILT_PERSPECTIVE}px) rotateX(${tiltMax * -2 * dy}rad) rotateY(${tiltMax * 2 * dx}rad) scale(1.01)`;
						tilted.add(spot);
					} else if (tilted.has(spot)) easeBack(spot);
				});
			};
			const onMove = (event) => {
				if (!hoverGated()) return;
				const spot = closestSpot(event.target);
				if (spot === null || session?.spot !== spot) return;
				paint(session, event.clientX, event.clientY);
			};
			const onOver = (event) => {
				if (!hoverGated()) return;
				const spot = closestSpot(event.target);
				if (spot === null) return;
				if (spot.matches("[data-dsh-sidebar-col]") && document.querySelector("[role=\"dialog\"]") !== null) return;
				const next = measure(spot);
				if (!inside(next.visual, event.clientX, event.clientY)) return;
				const id = settle.get(spot);
				if (id !== void 0) {
					clearTimeout(id);
					settle.delete(spot);
				}
				spot.setAttribute(ON_ATTR, "");
				current = spot;
				session = next;
				paint(next, event.clientX, event.clientY);
			};
			const onOut = (event) => {
				const spot = closestSpot(event.target);
				if (spot === null || spot !== current) return;
				if (session !== null && inside(session.visual, event.clientX, event.clientY)) return;
				clearSpot(spot);
			};
			const keeper = startOverlayKeeper(() => {
				for (const spot of spotElements()) {
					if (!spot.matches("[data-dsh-sidebar-col]")) continue;
					if (spot.querySelector("[role=\"dialog\"]") === null) continue;
					spot.removeAttribute(ON_ATTR);
					const id = settle.get(spot);
					if (id !== void 0) {
						clearTimeout(id);
						settle.delete(spot);
					}
					tilted.delete(spot);
					spot.style.setProperty("transition", "none");
					spot.style.removeProperty("transform");
					spot.style.removeProperty("transform-origin");
					spot.offsetWidth;
					spot.style.removeProperty("transition");
					if (current === spot) {
						current = null;
						session = null;
					}
				}
				if (session === null || refreshRaf !== 0) return;
				refreshRaf = requestAnimationFrame(() => {
					refreshRaf = 0;
					if (session !== null) session = measure(session.spot);
				});
			});
			document.addEventListener("pointermove", onMove, { passive: true });
			document.addEventListener("pointerover", onOver, { passive: true });
			document.addEventListener("pointerout", onOut, { passive: true });
			return () => {
				document.removeEventListener("pointermove", onMove);
				document.removeEventListener("pointerover", onOver);
				document.removeEventListener("pointerout", onOut);
				keeper();
				if (raf !== 0) cancelAnimationFrame(raf);
				if (refreshRaf !== 0) cancelAnimationFrame(refreshRaf);
				for (const id of settle.values()) clearTimeout(id);
				settle.clear();
				for (const spot of spotElements()) {
					spot.removeAttribute(ON_ATTR);
					if (tilted.has(spot)) {
						tilted.delete(spot);
						spot.style.removeProperty("transform");
						spot.style.removeProperty("transform-origin");
					}
				}
			};
		}
		//#endregion
		//#region src/client/theme-layer.ts
		/** html attribute selecting the Aqua layer: CSS hooks and ambient effects. */
		const AQUA_ATTRIBUTE = "data-dsh-aqua";
		/** localStorage key carrying the layer enable flag. */
		const AQUA_ENABLED_KEY = "dsh.ui-aqua.enabled";
		/** The layer's identity in the theme override stack (inspection-visible). */
		const OVERRIDE_SOURCE = "dsh-glass-dream";
		const FONT_STACK = "'Space Grotesk Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif";
		/** Scheme-invariant override value (applied to both palettes). */
		const both = (value) => ({
			light: value,
			dark: value
		});
		/**
		* Alias-token override layer: the deep-sea palette. Every value is a
		* `{ light, dark }` pair so the layer stays legible when the user switches
		* the Appearance preference — dark is deep-sea navy, light is cool white-blue.
		*/
		const AQUA_TOKEN_OVERRIDES = {
			"--dsw-font-family": both(FONT_STACK),
			"--dsw-alias-bg-base": { light: "transparent", dark: "transparent" },
			"--dsw-alias-bg-layer-1": {
				light: "#FFFFFF",
				dark: "#111A27"
			},
			"--dsw-alias-bg-layer-2": {
				light: "#ECF2FA",
				dark: "#162130"
			},
			"--dsw-alias-bg-layer-3": {
				light: "#E2EBF7",
				dark: "#1C2A3D"
			},
			"--dsw-alias-bg-overlay": {
				light: "#DCE7F4",
				dark: "#22334A"
			},
			"--dsw-alias-bg-module-platform": {
				light: "#FFFFFF",
				dark: "#111A27"
			},
			"--dsw-alias-bg-multi-select": {
				light: "#FFFFFF",
				dark: "#162130"
			},
			"--dsw-alias-bg-skeleton": {
				light: "rgba(19, 45, 83, 0.08)",
				dark: "rgba(148, 180, 220, 0.12)"
			},
			"--dsw-alias-bg-mask-1": {
				light: "rgba(19, 37, 62, 0.3)",
				dark: "rgba(4, 8, 14, 0.55)"
			},
			"--dsw-alias-bg-mask-2": {
				light: "rgba(19, 37, 62, 0.12)",
				dark: "rgba(4, 8, 14, 0.25)"
			},
			"--dsw-alias-bg-mask-3": {
				light: "rgba(19, 37, 62, 0.3)",
				dark: "rgba(4, 8, 14, 0.5)"
			},
			"--dsw-alias-bg-mask-drop": {
				light: "rgba(244, 248, 253, 0.72)",
				dark: "rgba(12, 18, 27, 0.7)"
			},
			"--dsw-alias-border-l1": {
				light: "rgba(19, 45, 83, 0.08)",
				dark: "rgba(148, 180, 220, 0.08)"
			},
			"--dsw-alias-border-l2": {
				light: "rgba(19, 45, 83, 0.14)",
				dark: "rgba(148, 180, 220, 0.15)"
			},
			"--dsw-alias-border-l2-darkmode-thin": {
				light: "rgba(19, 45, 83, 0.1)",
				dark: "rgba(148, 180, 220, 0.1)"
			},
			"--dsw-alias-border-l3": {
				light: "rgba(19, 45, 83, 0.22)",
				dark: "rgba(148, 180, 220, 0.24)"
			},
			"--dsw-alias-border-l4": {
				light: "rgba(19, 45, 83, 0.32)",
				dark: "rgba(148, 180, 220, 0.34)"
			},
			"--dsw-alias-border-inverted": {
				light: "rgba(19, 45, 83, 0.06)",
				dark: "rgba(148, 180, 220, 0.12)"
			},
			"--dsw-alias-border-inverted2": {
				light: "rgba(19, 45, 83, 0.08)",
				dark: "rgba(148, 180, 220, 0.08)"
			},
			"--dsw-alias-label-primary": {
				light: "#13243E",
				dark: "#EAF2FC"
			},
			"--dsw-alias-label-secondary": {
				light: "#40597A",
				dark: "#AFC3DC"
			},
			"--dsw-alias-label-tertiary": {
				light: "#5D7696",
				dark: "#8399B5"
			},
			"--dsw-alias-label-caption": {
				light: "#7E93AC",
				dark: "#6B829F"
			},
			"--dsw-alias-label-dimmed": {
				light: "#C9D4E2",
				dark: "#4E5F76"
			},
			"--dsw-alias-label-primary-bluish": {
				light: "#2E5EB8",
				dark: "#BFD6F6"
			},
			"--dsw-alias-label-primary-dimmed": {
				light: "#1E3556",
				dark: "#D7E3F4"
			},
			"--dsw-alias-label-primary-inverted": {
				light: "#FFFFFF",
				dark: "#162130"
			},
			"--dsw-alias-label-primary-foreground": {
				light: "#FFFFFF",
				dark: "#FFFFFF"
			},
			"--dsw-alias-brand-primary": {
				light: "#13243E",
				dark: "#EAF2FC"
			},
			"--dsw-alias-brand-text": {
				light: "#13243E",
				dark: "#EAF2FC"
			},
			"--dsw-alias-brand-primary-invert": {
				light: "#FFFFFF",
				dark: "#0C121B"
			},
			"--dsw-alias-brand-primary-new-colorprimary-new-color": {
				light: "#3F76D8",
				dark: "#6E9BE8"
			},
			"--dsw-alias-state-business-primary": {
				light: "#3F76D8",
				dark: "#6E9BE8"
			},
			"--dsw-alias-state-business-tertiary": {
				light: "#DCE9FB",
				dark: "#1D2C44"
			},
			"--dsw-alias-state-success-tertiary": {
				light: "#DDF3E4",
				dark: "#12271C"
			},
			"--dsw-alias-state-warn-tertiary": {
				light: "#FCEED6",
				dark: "#2A2416"
			},
			"--dsw-alias-button-primary-fill": {
				light: "#3F76D8",
				dark: "#4A7FD9"
			},
			"--dsw-alias-button-primary-hover": {
				light: "#5C8DE0",
				dark: "#5E8FE6"
			},
			"--dsw-alias-button-primary-dimmed": {
				light: "#DCE9FB",
				dark: "#162130"
			},
			"--dsw-alias-button-info-fill": {
				light: "#3F76D8",
				dark: "#6E9BE8"
			},
			"--dsw-alias-button-info-hover": {
				light: "#5C8DE0",
				dark: "#7FA8EF"
			},
			"--dsw-alias-button-elevated-fill": {
				light: "#FFFFFF",
				dark: "#162130"
			},
			"--dsw-alias-button-floating-fill": {
				light: "#FFFFFF",
				dark: "#162130"
			},
			"--dsw-alias-button-floating-hover": {
				light: "#F0F5FB",
				dark: "#1C2A3D"
			},
			"--dsw-alias-button-contrast-fill": {
				light: "#26364D",
				dark: "#EAF2FC"
			},
			"--dsw-alias-button-ghost-active-fill": {
				light: "#DCE7F4",
				dark: "#1C2A3D"
			},
			"--dsw-alias-button-ghost-active-hover": {
				light: "#E9F0F8",
				dark: "#162130"
			},
			"--dsw-alias-button-ghost-active-border": {
				light: "#8FA3BC",
				dark: "#6B829F"
			},
			"--dsw-alias-interactive-bg-hover": {
				light: "rgba(63, 118, 216, 0.08)",
				dark: "rgba(126, 164, 223, 0.1)"
			},
			"--dsw-alias-interactive-bg-hover-accent": {
				light: "rgba(63, 118, 216, 0.14)",
				dark: "rgba(126, 164, 223, 0.2)"
			},
			"--dsw-alias-interactive-bg-active": {
				light: "rgba(63, 118, 216, 0.2)",
				dark: "rgba(126, 164, 223, 0.26)"
			},
			"--dsw-alias-interactive-bg-hover-danger": {
				light: "rgba(236, 19, 19, 0.05)",
				dark: "rgba(242, 90, 90, 0.14)"
			},
			"--dsw-alias-interactive-bg-hover-solid": {
				light: "#F0F5FB",
				dark: "#1C2A3D"
			},
			"--dsw-alias-markdown-code-block": {
				light: "#F0F5FB",
				dark: "#0D141F"
			},
			"--dsw-alias-markdown-code-block-banner": {
				light: "#F5F8FD",
				dark: "#121B29"
			},
			"--dsw-alias-markdown-inline-code": {
				light: "#E4EDF8",
				dark: "#172334"
			},
			"--dsw-alias-markdown-citation": {
				light: "#EAF1F9",
				dark: "#1A2534"
			},
			"--dsw-alias-markdown-tag": {
				light: "#E4EDF8",
				dark: "#162130"
			},
			"--dsw-alias-markdown-placeholder": {
				light: "#EAF1F9",
				dark: "#131D2B"
			},
			"--dsw-alias-markdown-code-segment-selected": {
				light: "#FFFFFF",
				dark: "#1C2A3D"
			},
			"--dsw-alias-markdown-code-segment-unselected": {
				light: "#F0F5FB",
				dark: "#0F1723"
			},
			"--dsw-alias-scrollbar-bg-l1": {
				light: "rgba(63, 118, 216, 0.28)",
				dark: "rgba(126, 164, 223, 0.28)"
			},
			"--dsw-alias-scrollbar-bg-l2": {
				light: "rgba(63, 118, 216, 0.4)",
				dark: "rgba(126, 164, 223, 0.36)"
			},
			"--dsw-alias-scrollbar-hover-l1": {
				light: "rgba(63, 118, 216, 0.5)",
				dark: "rgba(126, 164, 223, 0.44)"
			},
			"--dsw-alias-scrollbar-hover-l2": {
				light: "rgba(63, 118, 216, 0.6)",
				dark: "rgba(126, 164, 223, 0.52)"
			},
			"--dsw-specific-sidebar-fill": {
				light: "transparent",
				dark: "transparent"
			},
			"--dsw-specific-sidebar-nav-item-active": {
				light: "#DEE9F8",
				dark: "#1B283A"
			},
			"--dsw-specific-sidebar-nav-item-hover": {
				light: "#E9F0F8",
				dark: "#15202F"
			},
			"--dsw-specific-sidebar-nav-item-active-accent": {
				light: "#3F76D8",
				dark: "#6E9BE8"
			},
			"--dsw-specific-input-major": {
				light: "#FFFFFF",
				dark: "#101927"
			},
			"--dsw-specific-login-input": {
				light: "#F0F5FB",
				dark: "#0D141F"
			},
			"--dsw-specific-menu": {
				light: "#EAF1F9",
				dark: "#162130"
			},
			"--dsw-specific-selector": {
				light: "#EAF1F9",
				dark: "#1C2A3D"
			},
			"--dsw-specific-bubble": {
				light: "#F0F5FC",
				dark: "#121C2A"
			},
			"--dsw-specific-bubble-highlight": {
				light: "#DCE9FB",
				dark: "#1A283A"
			},
			"--dsw-specific-tip": {
				light: "#EAF1F9",
				dark: "#131D2B"
			},
			"--dsw-alias-toast-bg": {
				light: "#1B3256",
				dark: "#1C2A3D"
			},
			"--dsw-alias-tooltip-bg": {
				light: "#13243E",
				dark: "#162130"
			},
			"--dsw-shadow-lv1": {
				light: "0 2px 4px rgba(19, 45, 83, 0.06)",
				dark: "0 2px 4px rgba(2, 6, 14, 0.5)"
			},
			"--dsw-shadow-lv1-blur": {
				light: "0 4px 12px rgba(19, 45, 83, 0.05)",
				dark: "0 4px 12px rgba(2, 6, 14, 0.4)"
			},
			"--dsw-shadow-lv2": {
				light: "0 4px 12px rgba(19, 45, 83, 0.05), 0 2px 8px rgba(19, 45, 83, 0.06)",
				dark: "0 4px 12px rgba(2, 6, 14, 0.4), 0 2px 8px rgba(2, 6, 14, 0.35)"
			},
			"--dsw-shadow-lv3": {
				light: "0 0 1px rgba(19, 45, 83, 0.08), 0 12px 32px rgba(19, 45, 83, 0.12)",
				dark: "0 0 1px rgba(2, 6, 14, 0.6), 0 12px 32px rgba(2, 6, 14, 0.55)"
			}
		,
			"--dsw-alias-bg-document-preview": { light: "#EAF1FA", dark: "#0F1B2D" },
			"--dsw-alias-bg-document-selection": { light: "rgba(63, 118, 216, 0.28)", dark: "rgba(110, 155, 232, 0.34)" },
			"--dsw-alias-label-document-preview": { light: "#40597A", dark: "#AFC3DC" },
			"--dsw-alias-card-fill": { light: "rgba(255, 255, 255, 0.62)", dark: "rgba(21, 34, 54, 0.72)" },
			"--dsw-alias-card-fill-hover": { light: "rgba(255, 255, 255, 0.82)", dark: "rgba(30, 47, 74, 0.82)" },
			"--dsw-alias-card-tile-fill": { light: "rgba(233, 242, 253, 0.7)", dark: "rgba(120, 160, 230, 0.08)" },
			"--dsw-alias-hovercard-bg": { light: "#1B2A44", dark: "#16283F" },
			"--dsw-alias-hovercard-label-primary": { light: "#F2F7FF", dark: "#F0F6FF" },
			"--dsw-alias-hovercard-label-secondary": { light: "#C7D8EF", dark: "#C4D6EE" },
			"--dsw-alias-hovercard-label-tertiary": { light: "#9DB6D8", dark: "#93AACB" },
			"--dsw-alias-hovercard-state-done": { light: "#B9A7FF", dark: "#B9A7FF" },
			"--dsw-alias-hovercard-state-error": { light: "#FF8A8A", dark: "#FF8A8A" },
			"--dsw-alias-menu-group-header-fill": { light: "rgba(228, 237, 249, 0.94)", dark: "rgba(20, 32, 50, 0.94)" },
			"--dsw-alias-toast-action": { light: "#9CC1FF", dark: "#9CC1FF" },
			"--dsw-alias-toast-label": { light: "#F2F7FF", dark: "#F0F6FF" },
			"--dsw-alias-tooltip-key-bg": { light: "rgba(20, 36, 62, 0.18)", dark: "rgba(148, 180, 220, 0.18)" },
			"--dsw-alias-tooltip-label": { light: "#F2F7FF", dark: "#F0F6FF" },
			"--dsw-alias-turn-trigger-bg": { light: "rgba(63, 118, 216, 0.08)", dark: "rgba(126, 164, 223, 0.08)" },
			"--dsw-alias-turn-trigger-bg-hover": { light: "rgba(63, 118, 216, 0.16)", dark: "rgba(126, 164, 223, 0.16)" },
			"--dsw-alias-button-tool-bar-fill": { light: "rgba(30, 58, 108, 0.55)", dark: "rgba(22, 38, 64, 0.62)" },
			"--dsw-alias-button-tool-bar-fill-invisible": { light: "rgba(30, 58, 108, 0.35)", dark: "rgba(22, 38, 64, 0.42)" },
			"--dsw-alias-button-tool-bar-hover": { light: "rgba(30, 58, 108, 0.72)", dark: "rgba(34, 58, 94, 0.78)" },
			"--dsw-alias-illustration-surface": { light: "#DCE9FB", dark: "#1C2E48" },
			"--dsw-alias-illustration-background": { light: "#EEF5FE", dark: "#16263D" },
			"--dsw-alias-illustration-backing": { light: "#C7D9F2", dark: "#22385A" },
			"--dsw-alias-illustration-detail": { light: "#8FAAD0", dark: "#4F72A3" },
			"--dsw-alias-illustration-inset": { light: "#DCE9FB", dark: "#1C2E48" },
			"--dsw-alias-illustration-shadow": { light: "#DCE9FB", dark: "#16263D" },
			"--dsw-alias-appearance-selected-fill": { light: "#DCE9FB", dark: "#1D2C44" },
			"--dsw-alias-appearance-selected-border": { light: "#7A93B8", dark: "#6E9BE8" },
			"--dsw-alias-bg-mask-photo": { light: "rgba(8, 14, 26, 0.88)", dark: "rgba(4, 8, 16, 0.86)" },
			"--dsw-alias-code-diff-added": { light: "rgba(52, 199, 120, 0.12)", dark: "rgba(65, 201, 119, 0.12)" },
			"--dsw-alias-code-diff-deleted": { light: "rgba(242, 90, 90, 0.12)", dark: "rgba(242, 90, 90, 0.12)" },
			"--dsw-alias-file-diff-added-bg": { light: "#E6F4EA", dark: "#2E5A44" },
			"--dsw-alias-file-diff-added-gutter": { light: "#F0F8F2", dark: "#1E3A2D" },
			"--dsw-alias-file-diff-added-marker": { light: "#2E9D62", dark: "#4FC98A" },
			"--dsw-alias-file-diff-deleted-bg": { light: "#FCE9E6", dark: "#5A3230" },
			"--dsw-alias-file-diff-deleted-gutter": { light: "#FDF1EF", dark: "#3A2020" },
			"--dsw-alias-file-diff-deleted-marker": { light: "#D05252", dark: "#F27A7A" },
			"--dsw-alias-state-error-primary": { light: "#D94A4A", dark: "#F26A6A" },
			"--dsw-alias-state-error-secondary": { light: "#EE7A7A", dark: "#FF9A9A" },
			"--dsw-alias-state-success-primary": { light: "#2FA86B", dark: "#3FC985" },
			"--dsw-alias-state-success-secondary": { light: "#5CC48D", dark: "#6EDCA5" },
			"--dsw-alias-state-done-primary": { light: "#7C5CE0", dark: "#B39DFF" },
			"--dsw-alias-state-idle-primary": { light: "#9AA9BD", dark: "#6F859F" },
			"--dsw-alias-state-warn-primary": { light: "#D9952F", dark: "#F2B04C" },
			"--dsw-alias-state-warn-secondary": { light: "#E8B45A", dark: "#F7CE86" },
			"--dsw-alias-state-warn-label": { light: "#A86B1F", dark: "#E8B36A" },
			"--dsw-alias-switch-thumb": { light: "#FFFFFF", dark: "#D7E6FA" },
			"--dsw-specific-sidebar-glass-fill": { light: "rgba(255, 255, 255, 0.55)", dark: "rgba(148, 180, 220, 0.10)" },
			"--dsw-specific-sidebar-glass-hover": { light: "rgba(255, 255, 255, 0.3)", dark: "rgba(148, 180, 220, 0.18)" },
			"--dsw-specific-sidebar-glass-collapsed-fill": { light: "transparent", dark: "transparent" },
			"--dsw-specific-sidebar-glass-collapsed-hover": { light: "rgba(63, 118, 216, 0.10)", dark: "rgba(126, 164, 223, 0.12)" },
			"--dsw-alias-onboarding-card-fill": { light: "rgba(255, 255, 255, 0.62)", dark: "rgba(18, 30, 48, 0.72)" },
			"--dsw-alias-onboarding-secondary-fill": { light: "rgba(220, 233, 251, 0.5)", dark: "rgba(28, 44, 68, 0.6)" }
		};
		/**
		* Compatibility-mode token set: the same palette as the floating mode, but
		* every surface token turns translucent, so the fluid/wallpaper backdrop
		* shows through the STOCK layout. This is what makes the material generic —
		* any plugin that consumes the shared design tokens gets the glass for free.
		*/
		const COMPAT_SURFACE_OVERRIDES = {
			"--dsw-alias-bg-layer-1": {
				light: "rgba(255, 255, 255, 0.86)",
				dark: "rgba(17, 28, 46, 0.84)"
			},
			"--dsw-alias-bg-layer-2": {
				light: "rgba(236, 242, 250, 0.86)",
				dark: "rgba(21, 35, 56, 0.84)"
			},
			"--dsw-alias-bg-layer-3": {
				light: "rgba(226, 235, 247, 0.84)",
				dark: "rgba(28, 46, 72, 0.84)"
			},
			"--dsw-alias-bg-overlay": {
				light: "rgba(220, 231, 244, 0.9)",
				dark: "rgba(26, 42, 66, 0.88)"
			},
			"--dsw-alias-bg-module-platform": {
				light: "rgba(255, 255, 255, 0.86)",
				dark: "rgba(17, 28, 46, 0.84)"
			},
			"--dsw-alias-bg-multi-select": {
				light: "rgba(255, 255, 255, 0.86)",
				dark: "rgba(21, 35, 56, 0.84)"
			},
			"--dsw-specific-menu": {
				light: "rgba(234, 241, 249, 0.94)",
				dark: "rgba(18, 30, 50, 0.92)"
			},
			"--dsw-specific-selector": {
				light: "rgba(234, 241, 249, 0.9)",
				dark: "rgba(24, 40, 64, 0.88)"
			},
			"--dsw-specific-bubble": {
				light: "rgba(240, 245, 252, 0.86)",
				dark: "rgba(20, 34, 54, 0.84)"
			},
			"--dsw-specific-bubble-highlight": {
				light: "rgba(220, 233, 251, 0.86)",
				dark: "rgba(30, 48, 76, 0.84)"
			},
			"--dsw-specific-tip": {
				light: "rgba(234, 241, 249, 0.9)",
				dark: "rgba(20, 33, 52, 0.89)"
			},
			"--dsw-specific-input-major": {
				light: "rgba(255, 255, 255, 0.88)",
				dark: "rgba(16, 26, 42, 0.86)"
			},
			"--dsw-specific-login-input": {
				light: "rgba(240, 245, 251, 0.88)",
				dark: "rgba(13, 22, 36, 0.86)"
			},
			"--dsw-alias-markdown-code-block": {
				light: "rgba(240, 245, 251, 0.86)",
				dark: "rgba(14, 23, 38, 0.84)"
			},
			"--dsw-alias-markdown-code-block-banner": {
				light: "rgba(245, 248, 253, 0.9)",
				dark: "rgba(21, 33, 52, 0.88)"
			},
			"--dsw-alias-markdown-inline-code": {
				light: "rgba(228, 237, 248, 0.86)",
				dark: "rgba(26, 40, 62, 0.84)"
			},
			"--dsw-alias-markdown-citation": {
				light: "rgba(234, 241, 249, 0.88)",
				dark: "rgba(26, 39, 60, 0.84)"
			},
			"--dsw-alias-markdown-tag": {
				light: "rgba(228, 237, 248, 0.86)",
				dark: "rgba(24, 38, 58, 0.84)"
			},
			"--dsw-alias-markdown-placeholder": {
				light: "rgba(234, 241, 249, 0.88)",
				dark: "rgba(20, 33, 52, 0.84)"
			},
			"--dsw-alias-toast-bg": {
				light: "rgba(27, 50, 86, 0.95)",
				dark: "rgba(24, 38, 60, 0.94)"
			},
			"--dsw-alias-tooltip-bg": {
				light: "rgba(19, 36, 62, 0.95)",
				dark: "rgba(20, 32, 52, 0.94)"
			}
		};
		/** Compatibility token layer: the palette plus the translucent surfaces. */
		const COMPAT_TOKEN_OVERRIDES = {
			...AQUA_TOKEN_OVERRIDES,
			...COMPAT_SURFACE_OVERRIDES
		};
		/** Read the persisted enable flag (absent storage means on). */
		function readEnabled() {
			try {
				const raw = localStorage.getItem(AQUA_ENABLED_KEY);
				return raw === null ? true : raw !== "false" && raw !== "0";
			} catch {
				return true;
			}
		}
		/** Persist the enable flag (storage failures keep the in-memory state). */
		function writeEnabled(value) {
			try {
				localStorage.setItem(AQUA_ENABLED_KEY, String(value));
			} catch {}
		}
		/** Shipped defaults — what a first-time install sees (the tuned look). */
		const SETTINGS_DEFAULTS = {
			mode: "mica",
			blur: 20,
			frost: 7,
			bgBrightness: 50,
			background: "fluid",
			wallpaper: "",
			whale: true,
			critters: true,
			mesh: true,
			spotlight: true,
			press: true,
			fluidHue: 12,
			fluidDepth: 25,
			wallpaperBlur: 0,
			wallpaperFrost: 0,
			videoBlur: 6,
			videoBrightness: 45,
			menuOpacity: 34,
			menuBlur: 0,
			pointerStrength: 100,
			fluidQuality: "auto"
		};
		/** Numeric knob keys and their localStorage names. */
		const NUMERIC_KEYS = {
			blur: "dsh.ui-aqua.blur",
			frost: "dsh.ui-aqua.frost",
			fluidHue: "dsh.ui-aqua.fluidHue",
			fluidDepth: "dsh.ui-aqua.fluidDepth",
			bgBrightness: "dsh.ui-aqua.bgBrightness",
			wallpaperBlur: "dsh.ui-aqua.wallpaperBlur",
			wallpaperFrost: "dsh.ui-aqua.wallpaperFrost",
			videoBlur: "dsh.ui-aqua.videoBlur",
			videoBrightness: "dsh.ui-aqua.videoBrightness",
			menuOpacity: "dsh.ui-aqua.menuOpacity",
			menuBlur: "dsh.ui-aqua.menuBlur",
			pointerStrength: "dsh.ui-aqua.pointerStrength"
		};
		const MODE_KEY = "dsh.ui-aqua.mode";
		const BACKGROUND_KEY = "dsh.ui-aqua.background";
		const WALLPAPER_KEY = "dsh.ui-aqua.wallpaper";
		const WHALE_KEY = "dsh.ui-aqua.whale";
		const CRITTERS_KEY = "dsh.ui-aqua.critters";
		const MESH_KEY = "dsh.ui-aqua.mesh";
		const SPOTLIGHT_KEY = "dsh.ui-aqua.spotlight";
		const PRESS_KEY = "dsh.ui-aqua.press";
		const FLUID_QUALITY_KEY = "dsh.ui-aqua.fluidQuality";
		const PRESET_KEY = "dsh.ui-aqua.preset";
		/**
		* Built-in theme presets. `hue` is the REAL rendered hue in degrees; the
		* renderer applies a +217° offset (see fluidToneColors), so the persisted
		* slider value is derived via presetSliderHue(). Earlier builds stored raw
		* slider numbers here, which made every preset render the wrong colour
		* (晨雾 turned lime, 深海 turned chartreuse, 极光 turned red, 暖昼 turned blue).
		*/
		const AQUA_PRESETS = {
			mist: { label: "晨雾", hint: "冷调薄雾 · 通透轻盈", hue: 202, blur: 24, frost: 10, fluidDepth: 26, bgBrightness: 56, radius: 18, menuOpacity: 38, menuBlur: 2, accent: { base: { light: "#3D7EB6", dark: "#4488C2" }, hover: { light: "#4A8AC2", dark: "#4F92CC" }, soft: { light: "#DCEBF8", dark: "#1A2E44" }, hoverBg: { light: "rgba(61, 126, 182, 0.14)", dark: "rgba(94, 159, 216, 0.20)" }, selBg: { light: "rgba(61, 126, 182, 0.26)", dark: "rgba(94, 159, 216, 0.32)" } } },
			ocean: { label: "深海", hint: "深海军蓝 · 浓郁沉稳", hue: 219, blur: 32, frost: 16, fluidDepth: 74, bgBrightness: 30, radius: 16, menuOpacity: 32, menuBlur: 0, accent: { base: { light: "#1D5A9E", dark: "#2A73BE" }, hover: { light: "#2A6FBA", dark: "#3C86D0" }, soft: { light: "#D6E5F7", dark: "#142B45" }, hoverBg: { light: "rgba(29, 90, 158, 0.14)", dark: "rgba(77, 143, 214, 0.20)" }, selBg: { light: "rgba(29, 90, 158, 0.26)", dark: "rgba(77, 143, 214, 0.32)" } } },
			aurora: { label: "极光", hint: "翡翠青绿 · 紫晕流光", hue: 160, blur: 28, frost: 12, fluidDepth: 60, bgBrightness: 42, radius: 20, menuOpacity: 34, menuBlur: 0, accent: { base: { light: "#15806C", dark: "#16836E" }, hover: { light: "#1B9179", dark: "#1E9A82" }, soft: { light: "#D5F2EA", dark: "#12332C" }, hoverBg: { light: "rgba(21, 128, 108, 0.14)", dark: "rgba(47, 174, 147, 0.20)" }, selBg: { light: "rgba(21, 128, 108, 0.24)", dark: "rgba(47, 174, 147, 0.30)" } } },
			warm: { label: "暖昼", hint: "暖阳琥珀 · 柔和奶油", hue: 32, blur: 24, frost: 8, fluidDepth: 38, bgBrightness: 60, radius: 14, menuOpacity: 40, menuBlur: 2, accent: { base: { light: "#A85C18", dark: "#B4641C" }, hover: { light: "#BC6C22", dark: "#C27428" }, soft: { light: "#FBE7CF", dark: "#3A2817" }, hoverBg: { light: "rgba(168, 92, 24, 0.14)", dark: "rgba(217, 138, 58, 0.20)" }, selBg: { light: "rgba(168, 92, 24, 0.24)", dark: "rgba(217, 138, 58, 0.30)" } } },
			obsidian: { label: "玄夜", hint: "深空烟玻璃 · 高对比棱镜边光（自动切深色）", scheme: "dark", hue: 258, blur: 34, frost: 18, fluidDepth: 68, bgBrightness: 40, radius: 26, menuOpacity: 34, menuBlur: 2, accent: { base: { light: "#3E6E9E", dark: "#3C7FB8" }, hover: { light: "#4E83B8", dark: "#4E96D4" }, soft: { light: "#DCE8F4", dark: "#10263A" }, hoverBg: { light: "rgba(62, 110, 158, 0.14)", dark: "rgba(93, 155, 214, 0.20)" }, selBg: { light: "rgba(62, 110, 158, 0.26)", dark: "rgba(93, 155, 214, 0.32)" } } }
		};
		/** Knobs a preset owns; editing any of them manually switches back to custom. */
		const PRESET_KNOBS = ["blur", "frost", "fluidHue", "fluidDepth", "bgBrightness", "menuOpacity", "menuBlur"];
		/** Persisted slider-unit hue for a preset's true rendered hue. */
		function presetSliderHue(preset) {
			return ((Math.round(preset.hue) - 217) % 360 + 360) % 360;
		}
		/** Resolve the persisted preset name ("" when absent or unknown). */
		function readPresetName() {
			try {
				const value = localStorage.getItem(PRESET_KEY) || "";
				return Object.prototype.hasOwnProperty.call(AQUA_PRESETS, value) ? value : "";
			} catch {
				return "";
			}
		}
		/** Numeric knob values a preset writes. */
		function presetValues(preset) {
			return {
				blur: preset.blur,
				frost: preset.frost,
				fluidHue: presetSliderHue(preset),
				fluidDepth: preset.fluidDepth,
				bgBrightness: preset.bgBrightness,
				menuOpacity: preset.menuOpacity,
				menuBlur: preset.menuBlur
			};
		}
		/** Accent-token overrides derived from a preset's accent palette. */
		function presetAccentTokens(accent) {
			return {
				"--dsw-alias-button-primary-fill": accent.base,
				"--dsw-alias-button-primary-hover": accent.hover,
				"--dsw-alias-button-primary-dimmed": accent.soft,
				"--dsw-alias-state-business-primary": accent.base,
				"--dsw-alias-state-business-tertiary": accent.soft,
				"--dsw-alias-brand-primary-new-colorprimary-new-color": accent.base,
				"--dsw-specific-sidebar-nav-item-active-accent": accent.base,
				"--dsw-alias-interactive-bg-hover-accent": accent.hoverBg,
				"--dsw-alias-bg-document-selection": accent.selBg,
				"--dsw-alias-appearance-selected-border": accent.base
			};
		}
		/** Explicit ranges for every numeric setting. */
		const SETTING_RANGES = {
			blur: [0, 40],
			frost: [0, 100],
			fluidHue: [0, 360],
			fluidDepth: [0, 100],
			bgBrightness: [0, 100],
			wallpaperBlur: [0, 40],
			wallpaperFrost: [0, 100],
			videoBlur: [0, 40],
			videoBrightness: [0, 100],
			menuOpacity: [30, 100],
			menuBlur: [0, 40],
			pointerStrength: [0, 200]
		};
		/** Clamp a numeric knob into its sane range (integers; invalid -> default). */
		function clampSetting(key, value) {
			const range = SETTING_RANGES[key] || [0, 360];
			const n = typeof value === "number" ? value : Number(value);
			if (!Number.isFinite(n)) return SETTINGS_DEFAULTS[key];
			return Math.round(Math.min(range[1], Math.max(range[0], n)));
		}
		/** Parse a stored boolean defensively. */
		function readBoolean(key, fallback = true) {
			try {
				const raw = localStorage.getItem(key);
				if (raw === null) return fallback;
				if (raw === "true" || raw === "1") return true;
				if (raw === "false" || raw === "0") return false;
				return fallback;
			} catch {
				return fallback;
			}
		}
		/** Read the fluid render quality tier. */
		function readFluidQuality() {
			try {
				const raw = localStorage.getItem(FLUID_QUALITY_KEY);
				return raw === "saver" || raw === "high" ? raw : "auto";
			} catch {
				return "auto";
			}
		}
		function writeFluidQuality(value) {
			try { localStorage.setItem(FLUID_QUALITY_KEY, value); } catch {}
		}
		/** One-time migration of older/alternate key names into the current keys. */
		const LEGACY_SETTING_KEYS = {
			"dsh.ui.aqua.mode": MODE_KEY,
			"dsh.ui.aqua.background": BACKGROUND_KEY,
			"dsh.ui.aqua.wallpaper": WALLPAPER_KEY,
			"dsh.ui.aqua.blur": NUMERIC_KEYS.blur,
			"dsh.ui.aqua.frost": NUMERIC_KEYS.frost,
			"dsh.ui.aqua.fluidHue": NUMERIC_KEYS.fluidHue,
			"dsh.ui.aqua.fluidDepth": NUMERIC_KEYS.fluidDepth,
			"dsh.ui.aqua.bgBrightness": NUMERIC_KEYS.bgBrightness,
			"dsh.ui-aqua.fluid-hue": NUMERIC_KEYS.fluidHue,
			"dsh.ui-aqua.fluid-depth": NUMERIC_KEYS.fluidDepth,
			"dsh.ui-aqua.bg-brightness": NUMERIC_KEYS.bgBrightness
		};
		function migrateLegacySettings() {
			try {
				for (const oldKey of Object.keys(LEGACY_SETTING_KEYS)) {
					const newKey = LEGACY_SETTING_KEYS[oldKey];
					const raw = localStorage.getItem(oldKey);
					if (raw === null) continue;
					if (localStorage.getItem(newKey) === null) localStorage.setItem(newKey, raw);
					localStorage.removeItem(oldKey);
				}
				localStorage.removeItem("dsh.ui-aqua.tilt");
				localStorage.removeItem("dsh.ui-aqua.lens");
				localStorage.removeItem("dsh.ui-aqua.fluidTone");
			} catch {}
		}
		/**
		* One-time repair for preset values saved by versions ≤1.2.1, where the
		* hue offset was not applied. Re-aligns the owned knobs of the active preset.
		*/
		function migratePresetSettings() {
			const FLAG = "dsh.glassdream.preset-v2";
			try {
				if (localStorage.getItem(FLAG) === "1") return;
				const name = readPresetName();
				if (name) {
					const values = presetValues(AQUA_PRESETS[name]);
					for (const key of Object.keys(values)) localStorage.setItem(NUMERIC_KEYS[key], String(clampSetting(key, values[key])));
					localStorage.setItem("dsh.ui-aqua.radius", String(AQUA_PRESETS[name].radius));
				}
				localStorage.setItem(FLAG, "1");
			} catch {}
		}
		/** Read one numeric knob from localStorage (absent/parse failure means the default). */
		function readSetting(key) {
			try {
				const raw = localStorage.getItem(NUMERIC_KEYS[key]);
				return raw === null ? SETTINGS_DEFAULTS[key] : clampSetting(key, Number(raw));
			} catch {
				return SETTINGS_DEFAULTS[key];
			}
		}
		/** Persist one numeric knob (storage failures keep the in-memory state). */
		function writeSetting(key, value) {
			try {
				localStorage.setItem(NUMERIC_KEYS[key], String(value));
			} catch {}
		}
		/** Read the backdrop source ('fluid' or 'wallpaper'). */
		function readBackground() {
			try {
				return localStorage.getItem(BACKGROUND_KEY) === "wallpaper" ? "wallpaper" : "fluid";
			} catch {
				return "fluid";
			}
		}
		/** Persist the backdrop source. */
		function writeBackground(value) {
			try {
				localStorage.setItem(BACKGROUND_KEY, value);
			} catch {}
		}
		/** Read the rendering mode ('mica' or 'compat'; legacy 'float'/'liquid'
		*  values migrate to 'mica'). */
		function readMode() {
			try {
				if (localStorage.getItem(MODE_KEY) === "compat") return "compat";
				return "mica";
			} catch {
				return "mica";
			}
		}
		/** Persist the rendering mode. */
		function writeMode(value) {
			try {
				localStorage.setItem(MODE_KEY, value);
			} catch {}
		}
		/** Read the wallpaper data URL (absent/oversized means empty). */
		function readWallpaper() {
			try {
				return localStorage.getItem(WALLPAPER_KEY) ?? "";
			} catch {
				return "";
			}
		}
		/** Persist the wallpaper data URL (quota failures keep it in memory only). */
		function writeWallpaper(value) {
			try {
				localStorage.setItem(WALLPAPER_KEY, value);
			} catch {}
		}
		/** Read the particle-whale flag (absent means on). */
		function readWhale() {
			return readBoolean(WHALE_KEY, true);
		}
		/** Persist the particle-whale flag. */
		function writeWhale(value) {
			try {
				localStorage.setItem(WHALE_KEY, String(value));
			} catch {}
		}
		/** Read the critters flag (absent means on). */
		function readCritters() {
			return readBoolean(CRITTERS_KEY, true);
		}
		/** Persist the critters flag. */
		function writeCritters(value) {
			try {
				localStorage.setItem(CRITTERS_KEY, String(value));
			} catch {}
		}
		/** Read the interactive-mesh flag (absent means on). */
		function readMesh() {
			return readBoolean(MESH_KEY, true);
		}
		/** Persist the interactive-mesh flag. */
		function writeMesh(value) {
			try {
				localStorage.setItem(MESH_KEY, String(value));
			} catch {}
		}
		/** Read the cursor-spotlight flag (absent means on). */
		function readSpotlight() {
			return readBoolean(SPOTLIGHT_KEY, true);
		}
		/** Persist the cursor-spotlight flag. */
		function writeSpotlight(value) {
			try {
				localStorage.setItem(SPOTLIGHT_KEY, String(value));
			} catch {}
		}
		/** Read the hover-press flag (absent means on). */
		function readPress() {
			return readBoolean(PRESS_KEY, true);
		}
		/** Persist the hover-press flag. */
		function writePress(value) {
			try {
				localStorage.setItem(PRESS_KEY, String(value));
			} catch {}
		}
		/** Current scheme from the presenter-owned body attribute. */
		function activeScheme() {
			return document.body.hasAttribute("data-ds-dark-theme") ? "dark" : "light";
		}
		/**
		* Owns the Aqua layer lifecycle: reads the durable enable flag, and applies /
		* retracts every layer on change. Cross-tab flips arrive through the storage
		* event; every subscription and mounted effect are released when the plugin
		* fiber is disposed.
		*/
		var AquaLayer = class {
			enabled = false;
			settings = { ...SETTINGS_DEFAULTS };
			/** Resolved palette scheme: dark = the brightness knob darkens, light = it brightens. */
			dark = false;
			tokenDisposer;
			mainFluid;
			interactionDisposer;
			fluidRetryTimer;
			fluidRetryAttempt = 0;
			fluidRecovery;
			themeListener;
			seamDisposer;
			spotlightDisposer;
			whaleHandle;
			meshHandle;
			/** Object URL of the current large-video wallpaper (revoked on replace). */
			videoObjectUrl;
			/** IndexedDB id backing the current object URL (guards against reloads). */
			videoBlobId;
			ctx;
			/**
			* @param ctx - owning client context.
			*/
			constructor(ctx) {
				this.ctx = ctx;
				ctx.effect(() => {
					const onStorage = (event) => {
						if (event.key === "dsh.ui-aqua.enabled") {
							this.enabled = readEnabled();
							this.sync();
						}
						const key = event.key;
						if (key !== null && (key in NUMERIC_KEYS || key === BACKGROUND_KEY || key === WALLPAPER_KEY || key === MODE_KEY || key === WHALE_KEY || key === CRITTERS_KEY || key === MESH_KEY || key === SPOTLIGHT_KEY || key === PRESS_KEY || key === FLUID_QUALITY_KEY)) {
							this.reloadSettings();
							if (this.enabled) {
								this.applySettings();
								this.applyTokens();
								this.applyFluidPalettes();
								this.syncWhale();
							}
						}
					};
					window.addEventListener("storage", onStorage);
					this.themeListener = this.ctx.on("theme/change", () => {
						this.dark = this.resolveScheme();
						this.whaleHandle?.setDark(this.dark);
						if (this.enabled) {
							this.applySettings();
							this.applyFluidPalettes();
						}
					});
					return () => {
						window.removeEventListener("storage", onStorage);
						this.themeListener?.();
						this.themeListener = void 0;
						this.unmount();
					};
				}, "ui-aqua: layer lifecycle");
				this.enabled = readEnabled();
				this.reloadSettings();
				this.dark = this.resolveScheme();
				/* scheme presets (玄夜) own the host appearance: re-assert it on boot / hot reload,
				   retrying briefly because the host may load the system scheme asynchronously after mount */
				const enforceBootScheme = () => {
					const bootPreset = this.preset ? AQUA_PRESETS[this.preset] : null;
					if (!bootPreset || (bootPreset.scheme !== "dark" && bootPreset.scheme !== "light")) return;
					if (!this.ctx.theme || typeof this.ctx.theme.setTheme !== "function") return;
					const wantDark = bootPreset.scheme === "dark";
					if (this.dark !== wantDark) {
						try { this.ctx.theme.setTheme(bootPreset.scheme); this.dark = this.resolveScheme(); } catch (e) {}
					}
				};
				enforceBootScheme();
				try { for (const ms of [350, 900, 1800]) setTimeout(enforceBootScheme, ms); } catch (e) {}
				this.sync();
			}
			/** Current enable state (the settings row mirrors this). */
			getEnabled() {
				return this.enabled;
			}
			/** Current knob values (the settings row mirrors these). */
			getSettings() {
				return { ...this.settings };
			}
			/** Whether the resolved palette is dark (the brightness knob darkens). */
			getDark() {
				return this.dark;
			}
			/** Resolved scheme from the theme service (falls back to the body attribute). */
			resolveScheme() {
				try {
					return this.ctx.theme.getTheme().active.colorScheme === "dark";
				} catch {
					return activeScheme() === "dark";
				}
			}
			/** Re-read every knob from localStorage into memory. */
			reloadSettings() {
				migrateLegacySettings();
				migratePresetSettings();
				this.preset = readPresetName();
				this.settings = {
					mode: readMode(),
					blur: readSetting("blur"),
					frost: readSetting("frost"),
					fluidHue: readSetting("fluidHue"),
					fluidDepth: readSetting("fluidDepth"),
					bgBrightness: readSetting("bgBrightness"),
					background: readBackground(),
					wallpaper: readWallpaper(),
					whale: readWhale(),
					critters: readCritters(),
					mesh: readMesh(),
					spotlight: readSpotlight(),
					press: readPress(),
					wallpaperBlur: readSetting("wallpaperBlur"),
					wallpaperFrost: readSetting("wallpaperFrost"),
					videoBlur: readSetting("videoBlur"),
					videoBrightness: readSetting("videoBrightness"),
					menuOpacity: readSetting("menuOpacity"),
					menuBlur: readSetting("menuBlur"),
					pointerStrength: readSetting("pointerStrength"),
					fluidQuality: readFluidQuality()
				};
			}
			/** Flip the layer: persist, then apply or retract every owned effect. */
			setEnabled(value) {
				if (value === this.enabled) return;
				this.enabled = value;
				writeEnabled(value);
				this.sync();
			}
			/** Set the rendering mode ('mica' or 'compat'). */
			setMode(value) {
				const next = value === "compat" ? "compat" : "mica";
				if (next === this.settings.mode) return;
				this.settings.mode = next;
				writeMode(next);
				if (this.enabled) {
					this.applySettings();
					this.applyTokens();
				}
			}
			/** Set the glass blur radius (px). */
			setBlur(value) {
				const next = clampSetting("blur", value);
				if (next === this.settings.blur) return;
				this.settings.blur = next;
				writeSetting("blur", next);
				this.markCustom();
				if (this.enabled) this.applySettings();
			}
			/** Set the glass frost amount (0-100). */
			setFrost(value) {
				const next = clampSetting("frost", value);
				if (next === this.settings.frost) return;
				this.settings.frost = next;
				writeSetting("frost", next);
				this.markCustom();
				if (this.enabled) this.applySettings();
			}
			/** Set the fluid hue (degrees, continuous). */
			setFluidHue(value) {
				const next = clampSetting("fluidHue", value);
				if (next === this.settings.fluidHue) return;
				this.settings.fluidHue = next;
				writeSetting("fluidHue", next);
				this.markCustom();
				if (this.enabled) {
					this.applySettings();
					this.applyFluidPalettes();
				}
			}
			/** Set the fluid depth (0-100, continuous: deep ↔ pale). */
			setFluidDepth(value) {
				const next = clampSetting("fluidDepth", value);
				if (next === this.settings.fluidDepth) return;
				this.settings.fluidDepth = next;
				writeSetting("fluidDepth", next);
				this.markCustom();
				if (this.enabled) this.applyFluidPalettes();
			}
			/** Set the background brightness (0-100: 0 = pure black, 50 = transparent, 100 = pure white). */
			setBgBrightness(value) {
				const next = clampSetting("bgBrightness", value);
				if (next === this.settings.bgBrightness) return;
				this.settings.bgBrightness = next;
				writeSetting("bgBrightness", next);
				this.markCustom();
				if (this.enabled) this.applySettings();
			}
			/** Set the backdrop source (fluid board or custom wallpaper). */
			setBackground(value) {
				const next = value === "wallpaper" ? "wallpaper" : "fluid";
				if (next === this.settings.background) return;
				this.settings.background = next;
				writeBackground(next);
				if (this.enabled) this.applySettings();
			}
			/** Set the wallpaper image (a data URL; empty clears it) or a large video
			*  (`idb:<id>` marker whose blob lives in IndexedDB). */
			setWallpaper(value) {
				const previous = this.settings.wallpaper;
				this.settings.wallpaper = value;
				writeWallpaper(value);
				if (previous.startsWith("idb:") && value !== previous) deleteVideoBlob(previous.slice(4));
				if (!value.startsWith("idb:") && this.videoObjectUrl !== void 0) {
					URL.revokeObjectURL(this.videoObjectUrl);
					this.videoObjectUrl = void 0;
					this.videoBlobId = void 0;
				}
				if (this.enabled) this.applySettings();
			}
			/** Set the particle-whale flag (chat-area center decoration). */
			setWhale(value) {
				if (value === this.settings.whale) return;
				this.settings.whale = value;
				writeWhale(value);
				if (this.enabled) this.syncWhale();
			}
			/** Set the ambient marine-life flag (fish / bubbles / plankton). */
			setCritters(value) {
				if (value === this.settings.critters) return;
				this.settings.critters = value;
				writeCritters(value);
				if (this.enabled) this.applySettings();
			}
			/** Set the interactive-mesh flag (dot-grid decoration). */
			setMesh(value) {
				if (value === this.settings.mesh) return;
				this.settings.mesh = value;
				writeMesh(value);
				if (this.enabled) this.syncMesh();
			}
			/** Set the cursor-spotlight flag (pointer-tracking glass glow). */
			setSpotlight(value) {
				if (value === this.settings.spotlight) return;
				this.settings.spotlight = value;
				writeSpotlight(value);
				if (this.enabled) this.applySettings();
			}
			/** Set the hover-press flag (pane sinks a touch under the cursor). */
			setPress(value) {
				if (value === this.settings.press) return;
				this.settings.press = value;
				writePress(value);
				if (this.enabled) this.applySettings();
			}
			/** Set the wallpaper blur radius (px). */
			setWallpaperBlur(value) {
				const next = clampSetting("wallpaperBlur", value);
				if (next === this.settings.wallpaperBlur) return;
				this.settings.wallpaperBlur = next;
				writeSetting("wallpaperBlur", next);
				if (this.enabled) this.applySettings();
			}
			/** Set the wallpaper frost veil (0-100). */
			setWallpaperFrost(value) {
				const next = clampSetting("wallpaperFrost", value);
				if (next === this.settings.wallpaperFrost) return;
				this.settings.wallpaperFrost = next;
				writeSetting("wallpaperFrost", next);
				if (this.enabled) this.applySettings();
			}
			/** Set the video wallpaper blur radius (px). */
			setVideoBlur(value) {
				const next = clampSetting("videoBlur", value);
				if (next === this.settings.videoBlur) return;
				this.settings.videoBlur = next;
				writeSetting("videoBlur", next);
				if (this.enabled) this.applySettings();
			}
			/** Set the video wallpaper brightness (0-100, 100 = fully lit). */
			setVideoBrightness(value) {
				const next = clampSetting("videoBrightness", value);
				if (next === this.settings.videoBrightness) return;
				this.settings.videoBrightness = next;
				writeSetting("videoBrightness", next);
				if (this.enabled) this.applySettings();
			}
			/** Set overlay/menu opacity (30-100%). */
			setMenuOpacity(value) {
				const next = clampSetting("menuOpacity", value);
				if (next === this.settings.menuOpacity) return;
				this.settings.menuOpacity = next;
				writeSetting("menuOpacity", next);
				this.markCustom();
				if (this.enabled) this.applySettings();
			}
			/** Set overlay/menu blur radius (0-40px). */
			setMenuBlur(value) {
				const next = clampSetting("menuBlur", value);
				if (next === this.settings.menuBlur) return;
				this.settings.menuBlur = next;
				writeSetting("menuBlur", next);
				this.markCustom();
				if (this.enabled) this.applySettings();
			}
			/** Set pointer-feedback strength (0-200%, 100 = shipped feel). */
			setPointerStrength(value) {
				const next = clampSetting("pointerStrength", value);
				if (next === this.settings.pointerStrength) return;
				this.settings.pointerStrength = next;
				writeSetting("pointerStrength", next);
				window.dispatchEvent(new CustomEvent("aqua-pointerfx-change"));
			}
			/** Set fluid quality tier: auto / saver / high. */
			setFluidQuality(value) {
				const next = value === "saver" || value === "high" ? value : "auto";
				if (next === this.settings.fluidQuality) return;
				this.settings.fluidQuality = next;
				writeFluidQuality(next);
				if (this.enabled) this.mountFluid();
			}
			/** Leave the active preset (manual knob edit / radius change / import). */
			markCustom() {
				if (!this.preset) return;
				this.preset = "";
				try { localStorage.removeItem(PRESET_KEY); } catch {}
				document.documentElement.removeAttribute("data-aqua-preset");
				if (this.enabled) this.applyTokens();
			}
			/** Apply one built-in theme preset (knobs + accent palette + glass tint). */
			applyPreset(name) {
				const preset = AQUA_PRESETS[name];
				if (!preset) return false;
				const values = presetValues(preset);
				for (const key of Object.keys(values)) {
					const value = clampSetting(key, values[key]);
					this.settings[key] = value;
					writeSetting(key, value);
				}
				this.preset = name;
				try { localStorage.setItem(PRESET_KEY, name); } catch {}
				if (preset.scheme === "dark" || preset.scheme === "light") {
					try {
						this.ctx.theme.setTheme(preset.scheme);
						this.dark = this.resolveScheme();
					} catch (e) {}
				}
				if (this.enabled) {
					this.applySettings();
					this.applyTokens();
					this.applyFluidPalettes();
				}
				return true;
			}
			/** Reset one setting to its default and remove its persisted override. */
			resetSetting(key) {
				if (Object.prototype.hasOwnProperty.call(NUMERIC_KEYS, key)) {
					const value = SETTINGS_DEFAULTS[key];
					this.settings[key] = value;
					try { localStorage.removeItem(NUMERIC_KEYS[key]); } catch {}
					if (PRESET_KNOBS.indexOf(key) !== -1) this.markCustom();
					if (key === "pointerStrength") window.dispatchEvent(new CustomEvent("aqua-pointerfx-change"));
					if (this.enabled) {
						this.applySettings();
						this.applyFluidPalettes();
					}
					return;
				}
				if (key === "fluidQuality") {
					this.settings.fluidQuality = SETTINGS_DEFAULTS.fluidQuality;
					try { localStorage.removeItem(FLUID_QUALITY_KEY); } catch {}
					if (this.enabled) this.mountFluid();
					return;
				}
				if (key === "mode") {
					this.settings.mode = SETTINGS_DEFAULTS.mode;
					try { localStorage.removeItem(MODE_KEY); } catch {}
					if (this.enabled) { this.applySettings(); this.applyTokens(); }
					return;
				}
				if (key === "background") {
					this.settings.background = SETTINGS_DEFAULTS.background;
					try { localStorage.removeItem(BACKGROUND_KEY); } catch {}
					if (this.enabled) this.applySettings();
					return;
				}
				if (key === "wallpaper") { this.setWallpaper(SETTINGS_DEFAULTS.wallpaper); return; }
				if (key === "whale" || key === "critters" || key === "mesh" || key === "spotlight" || key === "press") {
					this[key](SETTINGS_DEFAULTS[key]);
				}
			}
			/** After the user re-grants file access (选择视频 click on an fsa: video),
			*  drop the mount guard and re-apply so the file is re-read and played. */
			authorizeVideo() {
				if (this.videoObjectUrl !== void 0) {
					URL.revokeObjectURL(this.videoObjectUrl);
					this.videoObjectUrl = void 0;
				}
				this.videoBlobId = void 0;
				if (this.enabled) this.applySettings();
			}
			sync() {
				if (this.enabled) this.mount();
				else this.unmount();
			}
			/** Write the knob-driven CSS variables and mode attributes onto <html>. */
			applySettings() {
				const style = document.documentElement.style;
				style.setProperty("--dsh-aqua-blur", `${this.settings.blur}px`);
				style.setProperty("--dsh-aqua-frost", String(Math.min(this.settings.frost / 50, 1.4)));
				style.setProperty("--dsh-aqua-surface-frost", String(Math.min((this.settings.frost + 20) / 50, 1.4)));
				const glowHue = ((this.settings.fluidHue + 217) % 360 + 360) % 360;
				style.setProperty("--dsh-aqua-spot-color", this.dark ? `hsla(${glowHue}, 90%, 62%, 0.13)` : `hsla(${glowHue}, 90%, 45%, 0.14)`);
				style.setProperty("--dsh-aqua-wallpaper-blur", `${this.settings.wallpaperBlur}px`);
				style.setProperty("--dsh-aqua-wallpaper-frost", String(this.settings.wallpaperFrost / 100));
				style.setProperty("--dsh-aqua-video-blur", `${this.settings.videoBlur}px`);
				style.setProperty("--dsh-aqua-video-dim", String((100 - this.settings.videoBrightness) / 100 * .65));
				style.setProperty("--dsh-aqua-menu-opacity", String(this.settings.menuOpacity / 100));
				style.setProperty("--dsh-aqua-menu-blur", `${this.settings.menuBlur}px`);
				const dark = this.dark;
				style.setProperty("--dsh-aqua-brightness-black", String(dark ? Math.max(0, (50 - this.settings.bgBrightness) / 50) : 0));
				style.setProperty("--dsh-aqua-brightness-white", String(dark ? 0 : Math.max(0, (this.settings.bgBrightness - 50) / 50)));
				const compat = this.settings.mode === "compat";
				document.documentElement.toggleAttribute("data-dsh-float", !compat);
				document.documentElement.toggleAttribute("data-dsh-compat", compat);
				if (this.preset) document.documentElement.setAttribute("data-aqua-preset", this.preset); else document.documentElement.removeAttribute("data-aqua-preset");
				document.documentElement.toggleAttribute(SPOTLIGHT_ATTRIBUTE, this.settings.spotlight);
				document.documentElement.toggleAttribute(PRESS_ATTRIBUTE, !compat && this.settings.press);
				const ambient = document.querySelector("[data-dsh-aqua-ambient]");
				if (ambient !== null) ambient.dataset.background = this.settings.background;
				if (ambient !== null) ambient.dataset.critters = this.settings.critters ? "on" : "off";
				const wallpaper = this.settings.wallpaper;
				const isVideo = wallpaper.startsWith("data:video/") || wallpaper.startsWith("idb:") || wallpaper.startsWith("fsa:");
				const wallpaperLayer = document.querySelector("[data-dsh-aqua-wallpaper-layer]");
				if (wallpaperLayer !== null) {
					wallpaperLayer.dataset.background = this.settings.background;
					wallpaperLayer.dataset.media = isVideo ? "video" : "image";
				}
				const wallpaperOn = this.settings.background === "wallpaper" && wallpaper !== "";
				document.documentElement.toggleAttribute("data-dsh-aqua-wallpaper", wallpaperOn);
				if (wallpaperOn) document.documentElement.setAttribute("data-dsh-aqua-media", isVideo ? "video" : "image");
				else document.documentElement.removeAttribute("data-dsh-aqua-media");
				const img = document.querySelector("[data-dsh-aqua-wallpaper-img]");
				if (img !== null) if (this.settings.background === "wallpaper" && wallpaper !== "" && !isVideo) img.src = wallpaper;
				else img.removeAttribute("src");
				const video = document.querySelector("[data-dsh-aqua-wallpaper-video]");
				if (video !== null) if (this.settings.background === "wallpaper" && isVideo) {
					if (wallpaper.startsWith("idb:")) {
						const id = wallpaper.slice(4);
						if (this.videoBlobId === id && this.videoObjectUrl !== void 0) {} else loadVideoBlob(id).then((blob) => {
							if (blob === null) return;
							if (this.settings.wallpaper !== wallpaper) return;
							const url = URL.createObjectURL(blob);
							if (this.videoObjectUrl !== void 0) URL.revokeObjectURL(this.videoObjectUrl);
							this.videoObjectUrl = url;
							this.videoBlobId = id;
							video.setAttribute("src", url);
							this.configureWallpaperVideo(video);
						});
					} else if (wallpaper.startsWith("fsa:")) if (this.videoBlobId === wallpaper && this.videoObjectUrl !== void 0) {} else loadVideoHandle().then(async (handle) => {
						if (handle === null) return;
						if (this.settings.wallpaper !== wallpaper) return;
						try {
							if (await handle.queryPermission({ mode: "read" }) !== "granted") return;
							const file = await handle.getFile();
							const url = URL.createObjectURL(file);
							if (this.videoObjectUrl !== void 0) URL.revokeObjectURL(this.videoObjectUrl);
							this.videoObjectUrl = url;
							this.videoBlobId = wallpaper;
							video.setAttribute("src", url);
							this.configureWallpaperVideo(video);
						} catch {}
					});
					else if (video.getAttribute("src") !== wallpaper) {
						video.setAttribute("src", wallpaper);
						this.configureWallpaperVideo(video);
					}
				} else {
					video.pause();
					video.removeAttribute("src");
					video.load();
				}
			}
			/** The wallpaper plays as a plain <video> element (the browser's own
			*  decoder, no player chrome at all): looping on, cover fill via CSS, and
			*  autoplay with a muted fallback where policy requires it. A direct
			*  element (not an iframe) keeps backdrop-filter working over it, so the
			*  glass panels stay frosted above the video. */
			configureWallpaperVideo(video) {
				video.loop = true;
				if (!video.paused) return;
				video.play().catch(() => {
					video.muted = true;
					video.play().catch(() => {});
				});
			}
			/** Apply the mode's token layer (floating palette, or translucent compat). */
			applyTokens() {
				this.tokenDisposer?.();
				const base = this.settings.mode === "compat" ? COMPAT_TOKEN_OVERRIDES : AQUA_TOKEN_OVERRIDES;
				const preset = this.preset ? AQUA_PRESETS[this.preset] : void 0;
				this.tokenDisposer = this.ctx.theme.overrideTokens(OVERRIDE_SOURCE, preset ? Object.assign({}, base, presetAccentTokens(preset.accent)) : base);
			}
			mount() {
				document.documentElement.setAttribute(AQUA_ATTRIBUTE, "");
				ensureAmbientScene();
				ensurePageFades();
				this.applySettings();
				this.applyTokens();
				this.mountFluid();
				this.startSeamStamper();
				this.startSpotlightFeed();
				this.syncWhale();
				this.syncMesh();
			}
			/** Mount or drop the particle whale to match enabled + the whale flag. */
			syncWhale() {
				if (this.enabled && this.settings.whale) {
					if (this.whaleHandle !== void 0) return;
					const ambient = document.querySelector("[data-dsh-aqua-ambient]");
					if (ambient === null) return;
					this.whaleHandle = mountWhale(ambient, this.dark);
				} else {
					this.whaleHandle?.dispose();
					this.whaleHandle = void 0;
				}
			}
			/** Mount or drop the interactive mesh to match enabled + the mesh flag. */
			syncMesh() {
				if (this.enabled && this.settings.mesh) {
					if (this.meshHandle !== void 0) return;
					const ambient = document.querySelector("[data-dsh-aqua-ambient]");
					if (ambient === null) return;
					this.meshHandle = mountMesh(ambient);
				} else {
					this.meshHandle?.dispose();
					this.meshHandle = void 0;
				}
			}
			unmount() {
				document.documentElement.removeAttribute(AQUA_ATTRIBUTE);
				document.documentElement.removeAttribute("data-dsh-float");
				document.documentElement.removeAttribute("data-dsh-compat");
				document.documentElement.removeAttribute("data-dsh-aqua-wallpaper");
				document.documentElement.removeAttribute("data-dsh-aqua-media");
				document.documentElement.removeAttribute(SPOTLIGHT_ATTRIBUTE);
				document.documentElement.removeAttribute(PRESS_ATTRIBUTE);
				this.spotlightDisposer?.();
				this.spotlightDisposer = void 0;
				this.whaleHandle?.dispose();
				this.whaleHandle = void 0;
				this.meshHandle?.dispose();
				this.meshHandle = void 0;
				this.tokenDisposer?.();
				this.tokenDisposer = void 0;
				if (this.videoObjectUrl !== void 0) {
					URL.revokeObjectURL(this.videoObjectUrl);
					this.videoObjectUrl = void 0;
					this.videoBlobId = void 0;
				}
				this.teardownFluid();
				removeAmbientScene();
				removePageFades();
				this.seamDisposer?.();
				this.seamDisposer = void 0;
			}
			/** Clear a pending GPU retry. */
			clearFluidRetry() {
				if (this.fluidRetryTimer !== void 0) {
					window.clearTimeout(this.fluidRetryTimer);
					this.fluidRetryTimer = void 0;
				}
			}
			/** Remove the context-loss listener from the canvas that owns it. */
			detachFluidRecovery() {
				const recovery = this.fluidRecovery;
				if (recovery !== void 0) {
					recovery.canvas.removeEventListener("webglcontextlost", recovery.onLost);
					this.fluidRecovery = void 0;
				}
			}
			/** Swap in a fresh canvas so a new WebGL context can be created cleanly. */
			replaceFluidCanvas() {
				const old = document.querySelector("[data-dsh-aqua-fluid-canvas]");
				if (old === null || old.parentNode === null) return null;
				const fresh = old.cloneNode(false);
				old.parentNode.replaceChild(fresh, old);
				return fresh;
			}
			/** Retry with exponential backoff (GPU cold start / after context loss). */
			scheduleFluidRetry(immediate) {
				if (!this.enabled || this.fluidRetryTimer !== void 0) return;
				const delays = [150, 300, 700, 1500, 3000, 6000, 10000];
				const delay = immediate === true ? 0 : delays[Math.min(this.fluidRetryAttempt, delays.length - 1)];
				this.fluidRetryAttempt += 1;
				this.fluidRetryTimer = window.setTimeout(() => {
					this.fluidRetryTimer = void 0;
					if (!this.enabled) return;
					this.mountFluid();
				}, delay);
			}
			/** Recover from webglcontextlost: stop the old loop, replace the canvas and remount. */
			handleFluidContextLost() {
				if (!this.enabled) return;
				const old = document.querySelector("[data-dsh-aqua-fluid-canvas]");
				this.teardownFluid();
				try {
					if (old !== null && old.parentNode !== null) {
						const fresh = old.cloneNode(false);
						old.parentNode.replaceChild(fresh, old);
					}
				} catch {}
				this.fluidRetryAttempt = Math.max(1, Math.min(this.fluidRetryAttempt + 1, 7));
				this.scheduleFluidRetry(false);
			}
			/** Effective fluid quality tier (pixel budget / fps / dpr cap). */
			fluidQualityConfig() {
				const tiers = {
					saver: { pixelBudget: 10e5, fps: 20, dprCap: 1.1 },
					auto: { pixelBudget: 16e5, fps: 24, dprCap: 1.25 },
					high: { pixelBudget: 40e5, fps: 60, dprCap: 2 }
				};
				return tiers[this.settings.fluidQuality] || tiers.auto;
			}
			/** Attach the fluid shader and the interaction feeds; retries on GPU cold start or context loss. */
			mountFluid() {
				this.clearFluidRetry();
				this.detachFluidRecovery();
				this.interactionDisposer?.();
				this.interactionDisposer = void 0;
				const mainCanvas = document.querySelector("[data-dsh-aqua-fluid-canvas]");
				try {
					this.mainFluid?.dispose();
					this.mainFluid = void 0;
					if (mainCanvas !== null) {
						this.mainFluid = attachFluidShader(mainCanvas, this.fluidParams(), this.fluidQualityConfig());
						this.applyFluidPalettes();
						if (this.mainFluid.ready !== false) {
							this.interactionDisposer = attachFluidInteractions({
								main: this.mainFluid,
								mainCanvas
							});
							const onLost = (event) => {
								event.preventDefault();
								this.handleFluidContextLost();
							};
							mainCanvas.addEventListener("webglcontextlost", onLost, false);
							this.fluidRecovery = { canvas: mainCanvas, onLost };
							this.fluidRetryAttempt = 0;
							return;
						}
						this.mainFluid?.dispose?.();
						this.mainFluid = void 0;
						this.replaceFluidCanvas();
					}
					this.scheduleFluidRetry(false);
				} catch {
					this.mainFluid?.dispose?.();
					this.mainFluid = void 0;
					if (mainCanvas !== null) this.replaceFluidCanvas();
					this.scheduleFluidRetry(false);
				}
			}
			teardownFluid() {
				this.clearFluidRetry();
				this.detachFluidRecovery();
				this.interactionDisposer?.();
				this.interactionDisposer = void 0;
				this.mainFluid?.dispose();
				this.mainFluid = void 0;
			}
			fluidParams() {
				return {
					...SITE_FLUID_PARAMS,
					...fluidToneColors(this.dark, this.settings.fluidHue, this.settings.fluidDepth)
				};
			}
			applyFluidPalettes() {
				this.mainFluid?.setParams(this.fluidParams());
			}
			/** Stamp the data-* seams the stylesheet keys off (self-contained mode). */
			startSeamStamper() {
				if (this.seamDisposer !== void 0) return;
				this.seamDisposer = startSeamStamper();
			}
			/** Attach the cursor-spotlight pointer feeds (idempotent per mount). */
			startSpotlightFeed() {
				if (this.spotlightDisposer !== void 0) return;
				this.spotlightDisposer = startSpotlight();
			}
		};
		//#endregion
		//#region \0dsh-css:D:\Hermes Work\deepseek-harness\packages\client\ui-aqua\src\client\aqua.module.css.mjs
		const css$1 = "[data-dsh-aqua] body{background:var(--dsw-alias-bg-base)}[data-dsh-aqua]{--dsh-aqua-glass-card-light:color-mix(in srgb, #fff calc(42% * var(--dsh-aqua-frost,1)), transparent);--dsh-aqua-glass-card-dark:color-mix(in srgb, #22262f calc(50% * var(--dsh-aqua-frost,1)), transparent)}[data-dsh-aqua] [data-dsh-frame],[data-dsh-aqua] [data-phase],[data-dsh-aqua] [data-dsh-details]{background:0 0}[data-dsh-float] [data-phase=active] header{z-index:8;position:relative}[data-dsh-float] [class*=banner]{position:static}[data-dsh-float] [data-phase=active] [data-conversation-scroll]{margin-top:-95px;padding-top:107px}[data-dsh-aqua] [data-phase] [class*=composerSeat][class*=composerSeat]{background:0 0}[data-dsh-aqua] [data-dsh-aqua-ambient]{z-index:-1;pointer-events:none;background:radial-gradient(760px 420px at 50% -8%,#a0c8ff42,#0000 70%),linear-gradient(#9cc1e738 0%,#9cc1e700 38%),radial-gradient(900px 420px at 50% 108%,#9cc1e724,#0000 70%);position:fixed;inset:0;overflow:hidden}[data-dsh-aqua] body[data-ds-dark-theme] [data-dsh-aqua-ambient]{background:radial-gradient(760px 420px at 50% -8%,#6ea5ff21,#0000 70%),linear-gradient(#5e8fe021 0%,#5e8fe000 46%),radial-gradient(900px 420px at 50% 108%,#5e8fe017,#0000 70%)}[data-dsh-aqua] [data-dsh-aqua-ambient]:after{content:\"\";background-image:linear-gradient(rgba(255, 255, 255, var(--dsh-aqua-brightness-white,0)), rgba(255, 255, 255, var(--dsh-aqua-brightness-white,0))), linear-gradient(rgba(0, 0, 0, var(--dsh-aqua-brightness-black,0)), rgba(0, 0, 0, var(--dsh-aqua-brightness-black,0)));position:absolute;inset:0}@media (prefers-reduced-motion:no-preference){[data-dsh-aqua] [data-dsh-aqua-ambient]{animation:qRUgUq_dsh-aqua-breathe 9s var(--ds-ease-in-out) infinite alternate}}@keyframes qRUgUq_dsh-aqua-breathe{0%{opacity:.86}to{opacity:1}}[data-dsh-aqua] [data-dsh-aqua-fluid-canvas]{width:100%;height:100%;position:absolute;inset:0}[data-dsh-aqua] [data-dsh-aqua-wallpaper]{z-index:-1;position:fixed;inset:0;overflow:hidden}[data-dsh-aqua] [data-dsh-aqua-wallpaper-img]{object-fit:cover;width:100%;height:100%}[data-dsh-aqua] [data-dsh-aqua-wallpaper-video]{object-fit:cover;pointer-events:none;width:100%;height:100%;filter:blur(var(--dsh-aqua-video-blur,0px));border:0;position:absolute;inset:0}[data-dsh-aqua] [data-dsh-aqua-wallpaper-img]{filter:blur(var(--dsh-aqua-wallpaper-blur,0px))}[data-dsh-aqua] [data-dsh-aqua-wallpaper]:after{content:\"\";background:rgb(255 255 255/var(--dsh-aqua-wallpaper-frost,0));pointer-events:none;position:absolute;inset:0}[data-dsh-aqua] body[data-ds-dark-theme] [data-dsh-aqua-wallpaper]:after{background:rgb(12 18 27/var(--dsh-aqua-wallpaper-frost,0))}[data-dsh-aqua] [data-dsh-aqua-wallpaper][data-media=video]:after{background:rgb(255 255 255/calc(var(--dsh-aqua-video-dim,.36) * 1.3));display:block}[data-dsh-aqua] body[data-ds-dark-theme] [data-dsh-aqua-wallpaper][data-media=video]:after{background:rgb(8 12 20/var(--dsh-aqua-video-dim,.36))}[data-dsh-aqua] [data-dsh-aqua-whale]{pointer-events:none;mix-blend-mode:screen;opacity:.92;position:absolute;transform:translate(-50%,-50%)}[data-dsh-aqua] [data-dsh-aqua-whale][data-scheme=light]{mix-blend-mode:multiply}[data-dsh-aqua] [data-dsh-aqua-whale] canvas{width:100%;height:100%;display:block}[data-dsh-aqua] [data-dsh-aqua-ambient][data-background=wallpaper] [data-dsh-aqua-fluid-canvas],[data-dsh-aqua] [data-dsh-aqua-wallpaper][data-background=fluid]{display:none}[data-dsh-aqua] [data-dsh-aqua-mesh]{pointer-events:none;width:100%;height:100%;position:absolute;inset:0}[data-dsh-aqua] [data-dsh-aqua-ambient][data-critters=off] [data-aqua-critter]{display:none}[data-dsh-aqua] [data-aqua-critter]{color:#7ea4df;opacity:.22;position:absolute}[data-dsh-aqua] [data-aqua-critter=fish]{animation:qRUgUq_dsh-aqua-fish-swim 12s var(--ds-ease-in-out) infinite}[data-dsh-aqua] [data-aqua-critter=fish-left]{animation:qRUgUq_dsh-aqua-fish-swim-left 16s var(--ds-ease-in-out) infinite}[data-dsh-aqua] [data-aqua-critter=bubble]{color:#a9c6ef;opacity:0;animation:9s ease-in infinite qRUgUq_dsh-aqua-bubble-rise}[data-dsh-aqua] [data-aqua-critter=plankton]{color:#7ea4df;animation:5s ease-in-out infinite qRUgUq_dsh-aqua-plankton}@keyframes qRUgUq_dsh-aqua-fish-swim{0%{transform:translate(0,0)rotate(-5deg)}30%{transform:translate(40px,-15px)rotate(4deg)}70%{transform:translate(52px,-18px)rotate(3deg)}to{transform:translate(0,0)rotate(-5deg)}}@keyframes qRUgUq_dsh-aqua-fish-swim-left{0%{transform:translate(0,0)scaleX(-1)rotate(-5deg)}30%{transform:translate(-34px,-12px)scaleX(-1)rotate(4deg)}70%{transform:translate(-44px,-15px)scaleX(-1)rotate(3deg)}to{transform:translate(0,0)scaleX(-1)rotate(-5deg)}}@keyframes qRUgUq_dsh-aqua-bubble-rise{0%{opacity:0;transform:translate(0,0)}10%{opacity:.5}to{opacity:0;transform:translate(8px,-150px)}}@keyframes qRUgUq_dsh-aqua-plankton{0%,to{opacity:.1}50%{opacity:.38}}[data-dsh-float] [role=menu],[data-dsh-float] [role=dialog],[data-dsh-float] [role=alert],[data-dsh-float] [data-dsh-surface]{border-radius:14px}[data-dsh-float] [data-dsh-surface]{background:color-mix(in srgb, #fff calc(62% * var(--dsh-aqua-surface-frost,1)), transparent);backdrop-filter:blur(var(--dsh-aqua-blur,14px));border:1px solid #132d5329;box-shadow:inset 0 1px #ffffff73}[data-dsh-float] [data-dsh-surface]:hover:not(:disabled){background:color-mix(in srgb, #fff calc(74% * var(--dsh-aqua-surface-frost,1)), transparent)}[data-dsh-float] body[data-ds-dark-theme] [data-dsh-surface]{background:color-mix(in srgb, #2a2e38 calc(62% * var(--dsh-aqua-surface-frost,1)), transparent);border-color:#94b4dc33;box-shadow:inset 0 1px #ffffff14}[data-dsh-float] body[data-ds-dark-theme] [data-dsh-surface]:hover:not(:disabled){background:color-mix(in srgb, #363a46 calc(70% * var(--dsh-aqua-surface-frost,1)), transparent)}[data-dsh-float] [role=menuitem],[data-dsh-float] [role=tooltip],[data-dsh-float] [class*=pill]{border-radius:8px}[data-dsh-float] button[class*=button]{border-radius:10px}[data-dsh-float] [class*=iconButton],[data-dsh-float] [class*=searchButton]{border-radius:8px}[data-dsh-float] [data-dsh-add]{background:color-mix(in srgb, #fff calc(40% * var(--dsh-aqua-frost,1)), transparent);backdrop-filter:blur(var(--dsh-aqua-blur,14px));border:1px solid #132d532e;box-shadow:inset 0 1px #ffffff80}[data-dsh-float] [data-dsh-add]:hover:not(:disabled){background:color-mix(in srgb, #fff calc(58% * var(--dsh-aqua-frost,1)), transparent)}[data-dsh-float] body[data-ds-dark-theme] [data-dsh-add]{background:color-mix(in srgb, #2a2e38 calc(40% * var(--dsh-aqua-frost,1)), transparent);border-color:#94b4dc40;box-shadow:inset 0 1px #ffffff14}[data-dsh-float] body[data-ds-dark-theme] [data-dsh-add]:hover:not(:disabled){background:color-mix(in srgb, #363a46 calc(52% * var(--dsh-aqua-frost,1)), transparent)}[data-dsh-float] [class*=bubble]{background:color-mix(in srgb, #fff calc(42% * var(--dsh-aqua-frost,1)), transparent);backdrop-filter:blur(var(--dsh-aqua-blur,14px));border:1px solid #132d5324;border-radius:14px}[data-dsh-float] body[data-ds-dark-theme] [class*=bubble]{background:color-mix(in srgb, #000 calc(40% * var(--dsh-aqua-frost,1)), transparent);border-color:#94b4dc24}html[data-dsh-float][data-dsh-aqua-wallpaper][data-dsh-aqua-media=video] [class*=bubble]{background:#ffffffb3;border-color:#132d5333}html[data-dsh-float][data-dsh-aqua-wallpaper][data-dsh-aqua-media=video] body[data-ds-dark-theme] [class*=bubble]{background:#00000080;border-color:#94b4dc38}[data-dsh-float] [class*=card]{border-radius:14px}[data-dsh-float] [data-composer-card],[data-dsh-float] [data-composer-card]:after{border-radius:24px}[data-dsh-float] [data-composer-card]{z-index:8;background:var(--dsh-aqua-glass-card-light);backdrop-filter:blur(var(--dsh-aqua-blur,14px));border:1px solid #132d5342;position:relative;box-shadow:inset 0 1px #ffffff80,0 10px 36px #132d5329}[data-dsh-float] body[data-ds-dark-theme] [data-composer-card]{background:var(--dsh-aqua-glass-card-dark);border:1px solid #94b4dc52;box-shadow:inset 0 1px #ffffff12,0 10px 36px #02060e80}[data-dsh-aqua][data-dsh-float] [data-dsh-inputbar]:has([data-dsh-stats]){width:calc(var(--dsh-chat-content-width) + 32px);background:var(--dsh-aqua-glass-card-light);max-width:none;backdrop-filter:blur(var(--dsh-aqua-blur,14px));border:1px solid #132d5342;border-radius:24px;margin:0 auto 12px;padding:0;box-shadow:inset 0 1px #ffffff80,0 10px 36px #132d5329}[data-dsh-float] body[data-ds-dark-theme] [data-dsh-inputbar]:has([data-dsh-stats]){background:var(--dsh-aqua-glass-card-dark);border-color:#94b4dc52;box-shadow:inset 0 1px #ffffff12,0 10px 36px #02060e80}[data-dsh-float] [data-dsh-inputbar]:has([data-dsh-stats]) [data-composer-card]{box-shadow:none;backdrop-filter:none;background:0 0;border:none;border-radius:0}[data-dsh-float] [data-dsh-inputbar]:has([data-dsh-stats]) [data-composer-card]:after{display:none}[data-dsh-float] [data-dsh-inputbar]:has([data-dsh-stats]) [data-dsh-stats]{box-sizing:border-box;width:100%;max-width:none;min-height:24px;box-shadow:none;backdrop-filter:none;background:0 0;border:none;border-top:1px solid #132d532e;border-radius:0;margin:auto 0 0;padding:2px 16px;display:block}[data-dsh-float] body[data-ds-dark-theme] [data-dsh-inputbar]:has([data-dsh-stats]) [data-dsh-stats]{border-top-color:#94b4dc3d}[data-dsh-float] [data-composer-card]:after{-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='none' rx='24' ry='24' stroke='black' stroke-width='2' stroke-dasharray='4 4'/%3E%3C/svg%3E\");mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='none' rx='24' ry='24' stroke='black' stroke-width='2' stroke-dasharray='4 4'/%3E%3C/svg%3E\")}[data-dsh-float] [class*=block]{--dsl-code-block-border-radius:14px;--dsl-diff-radius:14px;--dsl-read-radius:14px;--dsl-terminal-radius:14px;--dsl-web-radius:14px;--dsl-search-radius:14px;border-radius:14px}[data-dsh-float] header{background:var(--dsh-aqua-glass-card-light);backdrop-filter:blur(var(--dsh-aqua-blur,14px));border:1px solid #132d5342;border-bottom-color:#0000;border-radius:20px;margin:12px 16px 0;padding:10px 16px 8px;box-shadow:inset 0 1px #ffffff80,0 10px 34px #132d5329}[data-dsh-float] header:after{display:none}[data-dsh-float] body[data-ds-dark-theme] header{background:var(--dsh-aqua-glass-card-dark);border-color:#94b4dc52 #94b4dc52 #0000;box-shadow:inset 0 1px #ffffff12,0 8px 30px #02060e52}[data-dsh-float] [data-dsh-frame][data-sidebar-collapsed] header{margin-left:28px}[data-dsh-float] [data-dsh-sidebar-col]{z-index:9;background:var(--dsh-aqua-glass-card-light);backdrop-filter:blur(var(--dsh-aqua-blur,14px));border:1px solid #132d5342;border-right-color:#96bef5a6;border-radius:20px;margin:12px;padding:10px 12px 14px;position:relative;overflow:hidden;box-shadow:inset 0 1px #ffffff80,0 10px 34px #132d5329}[data-dsh-float] body[data-ds-dark-theme] [data-dsh-sidebar-col]{background:var(--dsh-aqua-glass-card-dark);border-color:#94b4dc52 #94b4dc33 #94b4dc52 #94b4dc52;border-right-style:solid;border-right-width:1px;box-shadow:inset 0 1px #ffffff12,0 8px 30px #02060e52}[data-dsh-float] [data-dsh-frame][data-sidebar-collapsed] [data-dsh-sidebar-col]{transition:margin .15s var(--ds-ease-in-out), border-radius .15s var(--ds-ease-in-out), transform .1s ease-out;border-radius:16px;margin:12px -12px 12px 12px;padding:0}[data-dsh-float] [data-dsh-frame]:not([data-sidebar-collapsed]) [data-dsh-sidebar-root]{width:100%!important}[data-dsh-float] [data-dsh-trajectory]{background:var(--dsh-aqua-glass-card-light);width:calc(100% - 32px);height:calc(100% - 20px);backdrop-filter:blur(var(--dsh-aqua-blur,14px));border:1px solid #132d5342;border-radius:20px;margin:8px 16px 12px;overflow:hidden;box-shadow:inset 0 1px #ffffff80,0 10px 34px #132d5329}[data-dsh-float] body[data-ds-dark-theme] [data-dsh-trajectory]{background:var(--dsh-aqua-glass-card-dark);border-color:#94b4dc52;box-shadow:inset 0 1px #ffffff12,0 8px 30px #02060e52}[data-dsh-float] [data-dsh-trajectory] [role=toolbar],[data-dsh-float] [data-dsh-trajectory] section[aria-label=Trajectory\\ timeline]{background:0 0}[data-dsh-float] [data-dsh-inputbar]:not([class*=hero]){padding-bottom:12px}[data-dsh-float] [data-dsh-stats]{z-index:8;width:calc(var(--dsh-chat-content-width) + 32px);background:var(--dsh-aqua-glass-card-light);max-width:none;backdrop-filter:blur(var(--dsh-aqua-blur,14px));color:#262e3ee6;border:1px solid #132d5342;border-top-color:#132d532e;border-radius:0 0 24px 24px;margin:0 auto;padding:2px 16px;position:relative;box-shadow:0 10px 36px #132d5329}[data-dsh-float] body[data-ds-dark-theme] [data-dsh-stats]{background:var(--dsh-aqua-glass-card-dark);color:#e4ecf8eb;border-color:#94b4dc3d #94b4dc52 #94b4dc52;box-shadow:0 10px 36px #02060e80}[data-dsh-float] [data-composer-card] textarea::placeholder{color:#37405480}[data-dsh-float] body[data-ds-dark-theme] [data-composer-card] textarea::placeholder{color:#cdd8ea85}[data-dsh-aqua][data-dsh-aqua-spotlight] [data-dsh-aqua-spot]{isolation:isolate;position:relative}[data-dsh-aqua] [data-dsh-aqua-glow]{display:none}[data-dsh-aqua][data-dsh-aqua-spotlight] [data-dsh-aqua-glow]{border-radius:inherit;pointer-events:none;opacity:0;z-index:-1;transition:opacity .3s;display:block;position:absolute;inset:0}[data-dsh-aqua][data-dsh-aqua-spotlight] [data-dsh-aqua-spot][data-spot-on] [data-dsh-aqua-glow]{opacity:1}[data-dsh-aqua][data-dsh-aqua-spotlight] [data-dsh-inputbar][data-dsh-aqua-spot] [data-dsh-aqua-glow]{border-radius:24px}[data-dsh-aqua][data-dsh-float] [data-dsh-sidebar-col]:has([role=dialog]){backdrop-filter:none}[data-dsh-float][data-dsh-aqua-press] [data-dsh-aqua-spot]{transition:transform .1s ease-out}[data-dsh-aqua] body [role=dialog]{backdrop-filter:blur(50px);background:#ffffff73}[data-dsh-aqua] body[data-ds-dark-theme] [role=dialog]{background:#111a278c}[data-dsh-float] [role=treeitem][aria-selected=true]{box-shadow:inset 2px 0 0 var(--dsw-specific-sidebar-nav-item-active-accent), 0 0 16px #6e9be824}[data-dsh-float] button[class*=button]:hover:not(:disabled),[data-dsh-float] [role=menuitem]:hover:not(:disabled){box-shadow:0 0 12px #6e9be829,inset 0 0 0 1px #94b4dc38}[data-dsh-float] [role=menu]{background:color-mix(in srgb, #fff calc(62% * var(--dsh-aqua-frost,1)), transparent);backdrop-filter:blur(var(--dsh-aqua-blur,14px))}[data-dsh-float] body[data-ds-dark-theme] [role=menu]{background:color-mix(in srgb, #1c202a calc(68% * var(--dsh-aqua-frost,1)), transparent)}[data-dsh-aqua] [data-dsh-aqua-fade]{z-index:7;pointer-events:none;backdrop-filter:blur(5px);background:#fff3;height:13px;position:fixed;left:0;right:0}[data-dsh-aqua] body[data-ds-dark-theme] [data-dsh-aqua-fade]{background:#00000026}[data-dsh-aqua] [data-dsh-aqua-fade=top]{top:0;-webkit-mask-image:linear-gradient(#000 0%,#0000 100%);mask-image:linear-gradient(#000 0%,#0000 100%)}[data-dsh-aqua] [data-dsh-aqua-fade=bottom]{bottom:0;-webkit-mask-image:linear-gradient(#0000 0%,#000 100%);mask-image:linear-gradient(#0000 0%,#000 100%)}[data-dsh-aqua] :focus-visible{outline-offset:1px;outline:2px solid #6e9be8d9}[data-dsh-aqua] ::selection{background:#6e9be859}[data-dsh-aqua] [data-conversation-scroll]{text-shadow:0 0 1px #0006}[data-dsh-aqua] body:not([data-ds-dark-theme]) [data-conversation-scroll]{text-shadow:0 0 1px #ffffff8c,0 1px 2px #132d5314}[data-dsh-float] [role=dialog] h2{letter-spacing:.02em;font-family:Space Grotesk Variable,Noto Serif SC,Songti SC,STSong,SimSun,serif;font-weight:600}[data-dsh-float] [role=treeitem]{font-family:Space Grotesk Variable,Noto Serif SC,Songti SC,STSong,SimSun,serif;font-weight:500}[data-dsh-float] [data-phase=hero]{animation:qRUgUq_dsh-aqua-hero-in .32s var(--ds-ease-in-out)}[data-dsh-float] [data-phase=active]{animation:qRUgUq_dsh-aqua-active-in .3s var(--ds-ease-in-out)}[data-dsh-float] [data-testid^=view-]{animation:qRUgUq_dsh-aqua-view-in .26s var(--ds-ease-in-out)}[data-dsh-float] [class*=userRow]{animation:qRUgUq_dsh-aqua-rise .28s var(--ds-ease-in-out) both}[data-dsh-float] [data-tool]{animation:qRUgUq_dsh-aqua-rise .3s var(--ds-ease-in-out) both}[data-dsh-float] [role=dialog]{animation:qRUgUq_dsh-aqua-dialog-in .24s var(--ds-ease-in-out)}@keyframes qRUgUq_dsh-aqua-hero-in{0%{opacity:0}}@keyframes qRUgUq_dsh-aqua-active-in{0%{opacity:0}}@keyframes qRUgUq_dsh-aqua-view-in{0%{opacity:0}}@keyframes qRUgUq_dsh-aqua-rise{0%{opacity:0;transform:translateY(6px)}}@keyframes qRUgUq_dsh-aqua-dialog-in{0%{opacity:0;transform:translateY(8px)scale(.985)}}[data-dsh-compat] [role=menu],[data-dsh-compat] [role=tooltip],[data-dsh-compat] [class*=card],[data-dsh-compat] [class*=bubble],[data-dsh-compat] [class*=panel],[data-dsh-compat] [class*=popover],[data-dsh-compat] [class*=dropdown]{backdrop-filter:blur(12px)}@media (prefers-reduced-motion:reduce){[data-dsh-float] [data-phase=hero],[data-dsh-float] [data-phase=active],[data-dsh-float] [data-testid^=view-],[data-dsh-float] [class*=userRow],[data-dsh-float] [data-tool],[data-dsh-float] [role=dialog],[data-dsh-aqua] [data-dsh-aqua-ambient],[data-dsh-aqua] [data-aqua-critter]{animation:none}[data-dsh-aqua] [data-aqua-critter=bubble]{opacity:0}}";
		const tagId$1 = "dsh-glass-dream/aqua.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$1) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-glass-dream";
			tag.dataset.pluginCss = tagId$1;
			tag.textContent = css$1;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region \0dsh-css:D:\Hermes Work\deepseek-harness\packages\client\ui-aqua\src\client\fonts.module.css.mjs
		const css = "@font-face{font-family:Space Grotesk Variable;font-style:normal;font-display:swap;font-weight:300 700;src:url(data:font/woff2;base64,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)format(\"woff2-variations\");unicode-range:U+102-103,U+110-111,U+128-129,U+168-169,U+1A0-1A1,U+1AF-1B0,U+300-301,U+303-304,U+308-309,U+323,U+329,U+1EA0-1EF9,U+20AB}@font-face{font-family:Space Grotesk Variable;font-style:normal;font-display:swap;font-weight:300 700;src:url(data:font/woff2;base64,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)format(\"woff2-variations\");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}@font-face{font-family:Space Grotesk Variable;font-style:normal;font-display:swap;font-weight:300 700;src:url(data:font/woff2;base64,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)format(\"woff2-variations\");unicode-range:U+??,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}";
		const tagId = "dsh-glass-dream/fonts.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-glass-dream";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region src/client/index.ts
		/** Required services: theme override stack plus the settings-card surfaces. */
		const inject = [
			"theme",
			"slots",
			"locale"
		];
		/**
		* Client plugin body.
		* @param ctx - client cordis context.
		*/
		function startAquaBugfixes() {
			const STYLE_ID = "dsh-aqua-fixes";
			let style = document.getElementById(STYLE_ID);
			if (!style) {
				style = document.createElement("style");
				style.id = STYLE_ID;
				document.head.appendChild(style);
			}
			style.textContent = "[data-windows-titlebar][data-dsh-aqua] [data-dsh-frame] [data-dsh-sidebar-col]{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;transform:none!important;perspective:none!important;filter:none!important;contain:none!important;will-change:auto!important}[data-windows-titlebar][data-dsh-aqua] [data-dsh-frame] [data-dsh-sidebar-col]::before{content:\"\";position:absolute;inset:0;border-radius:inherit;backdrop-filter:blur(var(--dsh-aqua-blur, 14px));-webkit-backdrop-filter:blur(var(--dsh-aqua-blur, 14px));pointer-events:none;z-index:-1}[data-windows-titlebar][data-dsh-aqua] [data-dsh-frame][data-sidebar-collapsed] [data-dsh-sidebar-col]{z-index:2147483000!important;pointer-events:none!important;background:transparent!important;border:0!important;box-shadow:none!important;overflow:visible!important;margin:0!important;padding:0!important;border-radius:0!important}[data-windows-titlebar][data-dsh-aqua] [data-dsh-frame][data-sidebar-collapsed] [data-dsh-sidebar-col]::before{display:none!important}[data-windows-titlebar][data-dsh-aqua] [data-dsh-frame] [data-dsh-sidebar-col] [data-sidebar-toggle]{position:fixed!important;left:12px!important;top:calc((var(--dsh-windows-titlebar-height, 40px) - 28px) / 2)!important;z-index:2147483000!important;pointer-events:auto!important;visibility:visible!important;opacity:1!important}[data-dsh-compat][data-dsh-aqua] [role=\"menu\"],[data-dsh-compat][data-dsh-aqua] [role=\"tooltip\"],[data-dsh-compat][data-dsh-aqua] [role=\"listbox\"],[data-dsh-compat][data-dsh-aqua] [class*=\"card\"],[data-dsh-compat][data-dsh-aqua] [class*=\"bubble\"],[data-dsh-compat][data-dsh-aqua] [class*=\"panel\"],[data-dsh-compat][data-dsh-aqua] [class*=\"popover\"],[data-dsh-compat][data-dsh-aqua] [class*=\"dropdown\"]{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}[data-dsh-aqua] body [role=\"dialog\"]{backdrop-filter:blur(32px) saturate(1.16)!important;-webkit-backdrop-filter:blur(32px) saturate(1.16)!important;background:rgba(15,26,44,0.9)!important;box-shadow:0 24px 80px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.12)!important}[data-dsh-aqua] body:not([data-ds-dark-theme]) [role=\"dialog\"]{background:rgba(244,248,253,0.94)!important;box-shadow:0 24px 80px rgba(19,45,83,.22),inset 0 1px 0 rgba(255,255,255,.6)!important}\n\nhtml[data-dsh-aqua]{\n  --gd-ios-blur-dark: blur(clamp(2px, calc(var(--dsh-aqua-blur, 20px) * 0.3), 10px)) saturate(225%) contrast(1.05) brightness(1.08);\n  --gd-ios-blur-light: blur(clamp(2px, calc(var(--dsh-aqua-blur, 20px) * 0.3), 10px)) saturate(215%) contrast(1.03) brightness(1.04);\n  --gd-ios-bg-dark:\n    radial-gradient(130% 80% at 14% 0%, rgba(255,255,255,.30) 0%, rgba(235,248,255,.12) 20%, rgba(255,255,255,0) 48%),\n    radial-gradient(100% 80% at 88% 105%, rgba(90,180,255,.26) 0%, rgba(90,180,255,0) 58%),\n    linear-gradient(180deg, rgba(140,200,255,.08) 0%, rgba(140,200,255,0) 55%),\n    color-mix(in srgb, #bfe0ff calc(15% * var(--dsh-aqua-frost, 1)), color-mix(in srgb, #0c1a30 calc(46% * var(--dsh-aqua-frost, 1)), transparent));\n  --gd-ios-bg-light:\n    radial-gradient(130% 80% at 14% 0%, rgba(255,255,255,.92) 0%, rgba(255,255,255,.42) 22%, rgba(255,255,255,0) 50%),\n    radial-gradient(100% 80% at 88% 105%, rgba(150,205,255,.30) 0%, rgba(150,205,255,0) 58%),\n    linear-gradient(180deg, rgba(255,255,255,.20) 0%, rgba(255,255,255,0) 55%),\n    color-mix(in srgb, #ffffff calc(38% * var(--dsh-aqua-frost, 1)), rgba(226,240,255,.24));\n  --gd-ios-shadow-dark:\n    inset 0 1.5px 0 rgba(255,255,255,.46),\n    inset 0 -1.5px 0 rgba(150,205,255,.20),\n    inset 0 18px 30px -22px rgba(255,255,255,.32),\n    inset 0 -26px 36px -24px rgba(90,180,255,.34),\n    inset 1px 0 0 rgba(140,225,255,.14),\n    inset -1px 0 0 rgba(175,150,255,.14),\n    0 1px 0 rgba(255,255,255,.08),\n    0 18px 48px rgba(0,4,14,.44),\n    0 4px 12px rgba(0,0,0,.22);\n  --gd-ios-shadow-light:\n    inset 0 1.5px 0 rgba(255,255,255,.95),\n    inset 0 -1.5px 0 rgba(255,255,255,.38),\n    inset 0 18px 30px -22px rgba(255,255,255,.55),\n    inset 0 -26px 36px -24px rgba(120,180,255,.24),\n    inset 1px 0 0 rgba(255,255,255,.45),\n    inset -1px 0 0 rgba(200,210,255,.28),\n    0 18px 48px rgba(19,45,83,.22),\n    0 4px 12px rgba(19,45,83,.12);\n}\nhtml[data-dsh-aqua][data-dsh-float] header,\nhtml[data-dsh-aqua][data-dsh-float] [data-dsh-sidebar-col],\nhtml[data-dsh-aqua][data-dsh-float] [data-dsh-inputbar]:has([data-dsh-stats]),\nhtml[data-dsh-aqua][data-dsh-float] [data-composer-card]{\n  background: var(--gd-ios-bg-light) !important;\n  border-color: rgba(255,255,255,.58) !important;\n  border-radius: 24px !important;\n  box-shadow: var(--gd-ios-shadow-light) !important;\n  transition: background .32s ease, box-shadow .32s ease, border-color .32s ease;\n  isolation: isolate;\n}\nhtml[data-dsh-aqua][data-dsh-float] header,\nhtml[data-dsh-aqua][data-dsh-float] [data-dsh-inputbar]:has([data-dsh-stats]),\nhtml[data-dsh-aqua][data-dsh-float] [data-composer-card]{\n  backdrop-filter: var(--gd-ios-blur-light) !important;\n  -webkit-backdrop-filter: var(--gd-ios-blur-light) !important;\n}\nhtml:not([data-windows-titlebar])[data-dsh-aqua][data-dsh-float] [data-dsh-sidebar-col]{\n  backdrop-filter: var(--gd-ios-blur-light) !important;\n  -webkit-backdrop-filter: var(--gd-ios-blur-light) !important;\n}\nhtml[data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] header,\nhtml[data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] [data-dsh-sidebar-col],\nhtml[data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] [data-dsh-inputbar]:has([data-dsh-stats]),\nhtml[data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] [data-composer-card]{\n  background: var(--gd-ios-bg-dark) !important;\n  border-color: rgba(195,225,255,.24) !important;\n  box-shadow: var(--gd-ios-shadow-dark) !important;\n}\nhtml[data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] header,\nhtml[data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] [data-dsh-inputbar]:has([data-dsh-stats]),\nhtml[data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] [data-composer-card]{\n  backdrop-filter: var(--gd-ios-blur-dark) !important;\n  -webkit-backdrop-filter: var(--gd-ios-blur-dark) !important;\n}\n\nhtml[data-dsh-aqua][data-dsh-float] [data-dsh-inputbar]:has([data-dsh-stats]) [data-composer-card]{\n  background: transparent !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  border: none !important;\n  box-shadow: none !important;\n}\n\n[data-windows-titlebar][data-dsh-aqua][data-dsh-float] [data-dsh-frame] [data-dsh-sidebar-col]::before{\n  backdrop-filter: var(--gd-ios-blur-dark) !important;\n  -webkit-backdrop-filter: var(--gd-ios-blur-dark) !important;\n}\n\nhtml[data-dsh-aqua][data-dsh-float] header::after,\nhtml[data-dsh-aqua][data-dsh-float] [data-dsh-sidebar-col]::after,\nhtml[data-dsh-aqua][data-dsh-float] [data-dsh-inputbar]:has([data-dsh-stats])::after{\n  content: \"\";\n  display: block;\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  pointer-events: none;\n  padding: 1.6px;\n  background: conic-gradient(from 205deg, rgba(255,90,120,0) 0deg, rgba(255,120,140,.42) 38deg, rgba(255,205,110,.42) 82deg, rgba(110,255,190,.36) 130deg, rgba(90,190,255,.50) 190deg, rgba(170,120,255,.42) 250deg, rgba(255,120,200,.38) 310deg, rgba(255,90,120,0) 360deg);\n  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\n  -webkit-mask-composite: xor;\n  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\n  mask-composite: exclude;\n  filter: blur(.45px);\n  mix-blend-mode: screen;\n  opacity: .55;\n  z-index: 3;\n}\n\nhtml[data-dsh-aqua][data-dsh-float] [class*=\"bubble\"]{\n  background:\n    radial-gradient(120% 90% at 18% 0%, rgba(255,255,255,.32) 0%, rgba(255,255,255,.06) 34%, rgba(255,255,255,0) 62%),\n    linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.02)),\n    rgba(255,255,255,.05) !important;\n  backdrop-filter: blur(clamp(2px, calc(var(--dsh-aqua-blur, 20px) * 0.2), 8px)) saturate(210%) brightness(1.06) !important;\n  -webkit-backdrop-filter: blur(clamp(2px, calc(var(--dsh-aqua-blur, 20px) * 0.2), 8px)) saturate(210%) brightness(1.06) !important;\n  border: 1px solid rgba(255,255,255,.28) !important;\n  border-radius: 20px !important;\n  box-shadow: inset 0 1px 0 rgba(255,255,255,.55), inset 0 -10px 18px -14px rgba(120,190,255,.38), 0 10px 28px rgba(0,6,18,.20) !important;\n  transition: background .3s ease, box-shadow .3s ease, border-color .3s ease;\n}\nhtml[data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] [class*=\"bubble\"]{\n  background:\n    radial-gradient(120% 90% at 18% 0%, rgba(255,255,255,.20) 0%, rgba(255,255,255,.04) 34%, rgba(255,255,255,0) 62%),\n    linear-gradient(160deg, rgba(120,180,255,.08), rgba(120,180,255,0)),\n    rgba(14,26,46,.34) !important;\n  border-color: rgba(185,225,255,.20) !important;\n  box-shadow: inset 0 1px 0 rgba(255,255,255,.34), inset 0 -12px 20px -14px rgba(110,190,255,.34), 0 10px 28px rgba(0,4,14,.26) !important;\n}\n\nhtml[data-dsh-aqua] body [role=\"dialog\"]{\n  backdrop-filter: blur(36px) saturate(220%) contrast(1.04) brightness(1.06) !important;\n  -webkit-backdrop-filter: blur(36px) saturate(220%) contrast(1.04) brightness(1.06) !important;\n  background:\n    radial-gradient(120% 70% at 12% 0%, rgba(255,255,255,.20) 0%, rgba(255,255,255,.05) 26%, rgba(255,255,255,0) 52%),\n    radial-gradient(100% 80% at 88% 105%, rgba(90,180,255,.18) 0%, rgba(90,180,255,0) 58%),\n    rgba(15,28,48,.76) !important;\n  border: 1px solid rgba(195,225,255,.24) !important;\n  border-radius: 28px !important;\n  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.42), inset 0 -1.5px 0 rgba(140,200,255,.16), inset 1px 0 0 rgba(140,225,255,.10), inset -1px 0 0 rgba(175,150,255,.10), 0 30px 84px rgba(0,4,14,.56), 0 6px 20px rgba(0,0,0,.26) !important;\n}\nhtml[data-dsh-aqua] body:not([data-ds-dark-theme]) [role=\"dialog\"]{\n  background:\n    radial-gradient(120% 70% at 12% 0%, rgba(255,255,255,.92) 0%, rgba(255,255,255,.36) 26%, rgba(255,255,255,0) 54%),\n    radial-gradient(100% 80% at 88% 105%, rgba(150,205,255,.26) 0%, rgba(150,205,255,0) 58%),\n    rgba(246,250,255,.82) !important;\n  border-color: rgba(255,255,255,.78) !important;\n  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.98), inset 0 -1.5px 0 rgba(255,255,255,.40), 0 30px 84px rgba(19,45,83,.26), 0 6px 20px rgba(19,45,83,.12) !important;\n}\n\nhtml[data-dsh-aqua][data-dsh-float] [role=\"menu\"],\nhtml[data-dsh-aqua][data-dsh-float] [role=\"listbox\"],\nhtml[data-dsh-aqua][data-dsh-float] [class*=\"popover\"],\nhtml[data-dsh-aqua][data-dsh-float] [class*=\"dropdown\"]{\n  backdrop-filter: blur(20px) saturate(210%) brightness(1.05) !important;\n  -webkit-backdrop-filter: blur(20px) saturate(210%) brightness(1.05) !important;\n  border: 1px solid rgba(195,225,255,.22) !important;\n  border-radius: 20px !important;\n  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.32), inset 0 -10px 18px -14px rgba(110,190,255,.24), 0 18px 48px rgba(0,4,14,.42) !important;\n}\nhtml[data-dsh-aqua][data-dsh-float] body:not([data-ds-dark-theme]) [role=\"menu\"],\nhtml[data-dsh-aqua][data-dsh-float] body:not([data-ds-dark-theme]) [role=\"listbox\"],\nhtml[data-dsh-aqua][data-dsh-float] body:not([data-ds-dark-theme]) [class*=\"popover\"],\nhtml[data-dsh-aqua][data-dsh-float] body:not([data-ds-dark-theme]) [class*=\"dropdown\"]{\n  border-color: rgba(255,255,255,.70) !important;\n  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.95), 0 18px 48px rgba(19,45,83,.22) !important;\n}\n\nhtml[data-dsh-aqua][data-dsh-float] [data-dsh-inputbar]:has([data-dsh-stats]):focus-within{\n  border-color: rgba(205,232,255,.46) !important;\n  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.60), inset 0 0 0 1px rgba(160,210,255,.22), inset 0 -24px 34px -24px rgba(100,185,255,.42), 0 0 0 4px rgba(110,170,255,.12), 0 20px 54px rgba(0,4,14,.46) !important;\n}\n\nhtml[data-dsh-aqua][data-dsh-compat] [data-dsh-sidebar-col]{\n  position: relative;\n  isolation: isolate;\n  background: var(--gd-ios-bg-dark) !important;\n  border-color: rgba(195,225,255,.22) !important;\n  box-shadow: inset 0 1px 0 rgba(255,255,255,.38), inset -1px 0 0 rgba(150,205,255,.14), inset 0 -26px 36px -24px rgba(90,180,255,.28), 0 8px 30px rgba(0,4,14,.32) !important;\n  transition: background .32s ease, box-shadow .32s ease, border-color .32s ease;\n}\nhtml[data-dsh-aqua][data-dsh-compat] body:not([data-ds-dark-theme]) [data-dsh-sidebar-col]{\n  background: var(--gd-ios-bg-light) !important;\n  border-color: rgba(255,255,255,.62) !important;\n  box-shadow: var(--gd-ios-shadow-light) !important;\n}\n[data-windows-titlebar][data-dsh-aqua][data-dsh-compat] [data-dsh-frame] [data-dsh-sidebar-col]::before{\n  backdrop-filter: var(--gd-ios-blur-dark) !important;\n  -webkit-backdrop-filter: var(--gd-ios-blur-dark) !important;\n}\nhtml:not([data-windows-titlebar])[data-dsh-aqua][data-dsh-compat] [data-dsh-sidebar-col]{\n  backdrop-filter: var(--gd-ios-blur-dark) !important;\n  -webkit-backdrop-filter: var(--gd-ios-blur-dark) !important;\n}\nhtml[data-dsh-aqua][data-dsh-compat] header{\n  position: relative;\n  isolation: isolate;\n  background: var(--gd-ios-bg-dark) !important;\n  backdrop-filter: var(--gd-ios-blur-dark) !important;\n  -webkit-backdrop-filter: var(--gd-ios-blur-dark) !important;\n  border-color: rgba(195,225,255,.22) !important;\n  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.38), inset 0 -1px 0 rgba(150,205,255,.18), 0 10px 30px rgba(0,4,14,.30) !important;\n  transition: background .32s ease, box-shadow .32s ease, border-color .32s ease;\n}\nhtml[data-dsh-aqua][data-dsh-compat] body:not([data-ds-dark-theme]) header{\n  background: var(--gd-ios-bg-light) !important;\n  border-color: rgba(255,255,255,.65) !important;\n  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -1px 0 rgba(255,255,255,.35), 0 10px 30px rgba(19,45,83,.14) !important;\n  backdrop-filter: var(--gd-ios-blur-light) !important;\n  -webkit-backdrop-filter: var(--gd-ios-blur-light) !important;\n}\nhtml[data-dsh-aqua][data-dsh-compat] [data-dsh-inputbar]:has([data-dsh-stats]),\nhtml[data-dsh-aqua][data-dsh-compat] [data-composer-card]{\n  isolation: isolate;\n  background: var(--gd-ios-bg-dark) !important;\n  backdrop-filter: var(--gd-ios-blur-dark) !important;\n  -webkit-backdrop-filter: var(--gd-ios-blur-dark) !important;\n  border-color: rgba(195,225,255,.24) !important;\n  border-radius: 24px !important;\n  box-shadow: var(--gd-ios-shadow-dark) !important;\n  transition: background .32s ease, box-shadow .32s ease, border-color .32s ease;\n}\nhtml[data-dsh-aqua][data-dsh-compat] body:not([data-ds-dark-theme]) [data-dsh-inputbar]:has([data-dsh-stats]),\nhtml[data-dsh-aqua][data-dsh-compat] body:not([data-ds-dark-theme]) [data-composer-card]{\n  background: var(--gd-ios-bg-light) !important;\n  backdrop-filter: var(--gd-ios-blur-light) !important;\n  -webkit-backdrop-filter: var(--gd-ios-blur-light) !important;\n  border-color: rgba(255,255,255,.62) !important;\n  box-shadow: var(--gd-ios-shadow-light) !important;\n}\nhtml[data-dsh-aqua][data-dsh-compat] [data-dsh-inputbar]:has([data-dsh-stats]) [data-composer-card]{\n  background: transparent !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  border: none !important;\n  box-shadow: none !important;\n}\nhtml[data-dsh-aqua][data-dsh-compat] header::after,\nhtml[data-dsh-aqua][data-dsh-compat] [data-dsh-sidebar-col]::after,\nhtml[data-dsh-aqua][data-dsh-compat] [data-dsh-inputbar]:has([data-dsh-stats])::after{\n  content: \"\";\n  display: block;\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  pointer-events: none;\n  padding: 1.6px;\n  background: conic-gradient(from 205deg, rgba(255,90,120,0) 0deg, rgba(255,120,140,.42) 38deg, rgba(255,205,110,.42) 82deg, rgba(110,255,190,.36) 130deg, rgba(90,190,255,.50) 190deg, rgba(170,120,255,.42) 250deg, rgba(255,120,200,.38) 310deg, rgba(255,90,120,0) 360deg);\n  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\n  -webkit-mask-composite: xor;\n  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\n  mask-composite: exclude;\n  filter: blur(.45px);\n  mix-blend-mode: screen;\n  opacity: .50;\n  z-index: 3;\n}\nhtml[data-dsh-aqua][data-dsh-compat] body [data-dsh-inputbar]:has([data-dsh-stats]) [class*=\"bubble\"],\nhtml[data-dsh-aqua][data-dsh-compat] body [class*=\"bubble\"]{\n  background:\n    radial-gradient(120% 90% at 18% 0%, rgba(255,255,255,.32) 0%, rgba(255,255,255,.06) 34%, rgba(255,255,255,0) 62%),\n    linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.02)),\n    rgba(255,255,255,.05) !important;\n  backdrop-filter: blur(clamp(2px, calc(var(--dsh-aqua-blur, 20px) * 0.2), 8px)) saturate(210%) brightness(1.06) !important;\n  -webkit-backdrop-filter: blur(clamp(2px, calc(var(--dsh-aqua-blur, 20px) * 0.2), 8px)) saturate(210%) brightness(1.06) !important;\n  border: 1px solid rgba(255,255,255,.28) !important;\n  border-radius: 20px !important;\n  box-shadow: inset 0 1px 0 rgba(255,255,255,.55), inset 0 -10px 18px -14px rgba(120,190,255,.38), 0 10px 28px rgba(0,6,18,.20) !important;\n}\nhtml[data-dsh-aqua][data-dsh-compat] body[data-ds-dark-theme] [class*=\"bubble\"]{\n  background:\n    radial-gradient(120% 90% at 18% 0%, rgba(255,255,255,.20) 0%, rgba(255,255,255,.04) 34%, rgba(255,255,255,0) 62%),\n    linear-gradient(160deg, rgba(120,180,255,.08), rgba(120,180,255,0)),\n    rgba(14,26,46,.34) !important;\n  border-color: rgba(185,225,255,.20) !important;\n  box-shadow: inset 0 1px 0 rgba(255,255,255,.34), inset 0 -12px 20px -14px rgba(110,190,255,.34), 0 10px 28px rgba(0,4,14,.26) !important;\n}\nhtml[data-dsh-aqua][data-dsh-compat] [data-dsh-inputbar]:has([data-dsh-stats]):focus-within{\n  border-color: rgba(205,232,255,.46) !important;\n  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.60), inset 0 0 0 1px rgba(160,210,255,.22), inset 0 -24px 34px -24px rgba(100,185,255,.42), 0 0 0 4px rgba(110,170,255,.12), 0 20px 54px rgba(0,4,14,.46) !important;\n}\n\nhtml[data-dsh-aqua] body[data-ds-dark-theme]{\n  --gd-ios-blur-dark: blur(clamp(2px, calc(var(--dsh-aqua-blur, 20px) * 0.28), 9px)) saturate(185%) contrast(1.06) brightness(0.97);\n  --gd-ios-bg-dark:\n    radial-gradient(120% 72% at 15% 0%, rgba(218,234,255,.15) 0%, rgba(205,225,255,.045) 22%, rgba(255,255,255,0) 48%),\n    radial-gradient(95% 75% at 86% 104%, rgba(65,145,255,.16) 0%, rgba(65,145,255,0) 56%),\n    linear-gradient(180deg, rgba(125,180,255,.05) 0%, rgba(125,180,255,0) 52%),\n    color-mix(in srgb, #7fb0ea calc(7% * var(--dsh-aqua-frost, 1)), color-mix(in srgb, #07111f calc(64% * var(--dsh-aqua-frost, 1)), transparent));\n  --gd-ios-shadow-dark:\n    inset 0 1px 0 rgba(228,240,255,.30),\n    inset 0 -1px 0 rgba(130,185,255,.14),\n    inset 0 16px 26px -20px rgba(220,235,255,.16),\n    inset 0 -22px 32px -22px rgba(65,145,255,.22),\n    inset 1px 0 0 rgba(120,210,255,.10),\n    inset -1px 0 0 rgba(150,130,255,.10),\n    0 16px 40px rgba(0,3,12,.50),\n    0 3px 10px rgba(0,0,0,.28);\n}\n\nhtml[data-dsh-aqua] body[data-ds-dark-theme] header::after,\nhtml[data-dsh-aqua] body[data-ds-dark-theme] [data-dsh-sidebar-col]::after,\nhtml[data-dsh-aqua] body[data-ds-dark-theme] [data-dsh-inputbar]:has([data-dsh-stats])::after{\n  opacity: .32;\n  filter: blur(.5px) saturate(85%);\n}\nhtml[data-dsh-aqua] body[data-ds-dark-theme] header,\nhtml[data-dsh-aqua] body[data-ds-dark-theme] [data-dsh-sidebar-col],\nhtml[data-dsh-aqua] body[data-ds-dark-theme] [data-dsh-inputbar]:has([data-dsh-stats]),\nhtml[data-dsh-aqua] body[data-ds-dark-theme] [data-composer-card]{\n  border-color: rgba(185,215,255,.18) !important;\n}\n\nhtml[data-dsh-aqua] body[data-ds-dark-theme] [role=\"dialog\"]{\n  backdrop-filter: blur(34px) saturate(190%) contrast(1.05) brightness(0.96) !important;\n  -webkit-backdrop-filter: blur(34px) saturate(190%) contrast(1.05) brightness(0.96) !important;\n  background:\n    radial-gradient(120% 70% at 12% 0%, rgba(218,235,255,.12) 0%, rgba(210,230,255,.03) 26%, rgba(255,255,255,0) 52%),\n    radial-gradient(100% 80% at 88% 105%, rgba(65,145,255,.14) 0%, rgba(65,145,255,0) 58%),\n    rgba(8,17,32,.83) !important;\n  border-color: rgba(175,208,255,.18) !important;\n  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.22), inset 0 -1.5px 0 rgba(130,185,255,.10), 0 30px 84px rgba(0,3,12,.62), 0 6px 20px rgba(0,0,0,.30) !important;\n}\n\nhtml[data-dsh-aqua] body[data-ds-dark-theme] [class*=\"bubble\"]{\n  background:\n    radial-gradient(120% 90% at 18% 0%, rgba(220,235,255,.12) 0%, rgba(210,230,255,.025) 34%, rgba(255,255,255,0) 62%),\n    linear-gradient(160deg, rgba(90,150,230,.05), rgba(90,150,230,0)),\n    rgba(10,20,38,.46) !important;\n  border-color: rgba(175,210,255,.14) !important;\n  box-shadow: inset 0 1px 0 rgba(255,255,255,.22), inset 0 -10px 18px -14px rgba(80,160,240,.22), 0 10px 26px rgba(0,3,12,.30) !important;\n}\n\nhtml[data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] [role=\"menu\"],\nhtml[data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] [role=\"listbox\"],\nhtml[data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] [class*=\"popover\"],\nhtml[data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] [class*=\"dropdown\"]{\n  border-color: rgba(175,208,255,.16) !important;\n  box-shadow: inset 0 1px 0 rgba(255,255,255,.22), inset 0 -10px 18px -14px rgba(70,150,240,.18), 0 18px 46px rgba(0,3,12,.52) !important;\n}\n\nhtml[data-dsh-aqua] body:not([data-ds-dark-theme]){\n  --dsw-alias-hovercard-bg: rgba(244,249,255,.88);\n  --dsw-alias-hovercard-label-primary: #172b46;\n  --dsw-alias-hovercard-label-secondary: #465c79;\n  --dsw-alias-hovercard-label-tertiary: #6c82a0;\n  --dsw-alias-hovercard-state-done: #2f6fd0;\n  --dsw-alias-hovercard-state-error: #c0392b;\n}\nhtml[data-dsh-aqua] body:not([data-ds-dark-theme]) [data-dsh-hovercard]{\n  background:\n    radial-gradient(130% 80% at 14% 0%, rgba(255,255,255,.92) 0%, rgba(255,255,255,.42) 24%, rgba(255,255,255,0) 52%),\n    linear-gradient(180deg, rgba(255,255,255,.22), rgba(255,255,255,0) 58%),\n    rgba(244,249,255,.86) !important;\n  color: var(--dsw-alias-hovercard-label-primary) !important;\n  border: 1px solid rgba(255,255,255,.78) !important;\n  border-radius: 16px !important;\n  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.96), inset 0 -1.5px 0 rgba(255,255,255,.42), 0 18px 44px rgba(19,45,83,.20), 0 4px 12px rgba(19,45,83,.10) !important;\n  backdrop-filter: blur(24px) saturate(190%) brightness(1.04) !important;\n  -webkit-backdrop-filter: blur(24px) saturate(190%) brightness(1.04) !important;\n}\n\nhtml[data-dsh-aqua] body:not([data-ds-dark-theme]) [data-dsh-hovercard]{\n  background:\n    radial-gradient(130% 80% at 14% 0%, rgba(255,255,255,.96) 0%, rgba(255,255,255,.52) 24%, rgba(255,255,255,0) 52%),\n    linear-gradient(180deg, rgba(255,255,255,.26), rgba(255,255,255,0) 58%),\n    rgba(246,250,255,.93) !important;\n  color: #172b46 !important;\n}\nhtml[data-dsh-aqua] body:not([data-ds-dark-theme]) [data-dsh-hovercard] [data-dsh-hovercard-title]{color:#172b46 !important;}\nhtml[data-dsh-aqua] body:not([data-ds-dark-theme]) [data-dsh-hovercard] [data-dsh-hovercard-path],\nhtml[data-dsh-aqua] body:not([data-ds-dark-theme]) [data-dsh-hovercard] [data-dsh-hovercard-time]{color:#3f5572 !important;}\nhtml[data-dsh-aqua] body:not([data-ds-dark-theme]) [data-dsh-hovercard] [data-dsh-hovercard-status]{color:#5f7795 !important;}\nhtml[data-dsh-aqua] body:not([data-ds-dark-theme]) [data-dsh-hovercard] [data-dsh-hovercard-copied]{color:#172b46 !important;}";
			return function () {
				const el = document.getElementById(STYLE_ID);
				if (el) el.remove();
			};
		}
		function startAquaRoundness() {
			const STYLE_ID = "dsh-aqua-roundness";
			const KEY = "dsh.ui-aqua.radius";
			let style = document.getElementById(STYLE_ID);
			if (!style) {
				style = document.createElement("style");
				style.id = STYLE_ID;
				style.textContent = '[data-dsh-aqua]{--aqfx-radius-unit:16px;--dsw-radius-xs:calc(var(--aqfx-radius-unit) * .5);--dsw-radius-sm:calc(var(--aqfx-radius-unit) * .75);--dsw-radius-md:var(--aqfx-radius-unit);--dsw-radius-lg:calc(var(--aqfx-radius-unit) * 1.375);--dsw-radius-xl:calc(var(--aqfx-radius-unit) * 1.75);--dsw-radius-panel:calc(var(--aqfx-radius-unit) * 2)}[data-dsh-aqua] [role="menu"],[data-dsh-aqua] [role="listbox"],[data-dsh-aqua] [role="tooltip"]{border-radius:calc(var(--aqfx-radius-unit) * 1.1)}[data-dsh-aqua] :not(pre) > code{border-radius:calc(var(--aqfx-radius-unit) * .5)}[data-dsh-aqua] pre{border-radius:calc(var(--aqfx-radius-unit) * 1)}';
				document.head.appendChild(style);
			}
			const stored = Number(localStorage.getItem(KEY));
			const unit = Number.isFinite(stored) && stored >= 8 && stored <= 28 ? stored : 16;
			document.documentElement.style.setProperty("--aqfx-radius-unit", unit + "px");
			return function () {
				const el = document.getElementById(STYLE_ID);
				if (el) el.remove();
				document.documentElement.style.removeProperty("--aqfx-radius-unit");
			};
		}
﻿		/** Pointer feedback calibration: slider 100% equals the old 150% feel. */
		const POINTER_GAIN = 1.5;
		const POINTER_BASELINE_KEY = "dsh.ui-aqua.pointerStrengthBaseline";
		function migratePointerStrengthBaseline() {
			try {
				if (localStorage.getItem(POINTER_BASELINE_KEY) === "150-base") return;
				const raw = localStorage.getItem("dsh.ui-aqua.pointerStrength");
				if (raw !== null && raw !== "") {
					const n = Number(raw);
					if (Number.isFinite(n)) {
						const mapped = Math.round(Math.max(0, Math.min(200, n / POINTER_GAIN)));
						localStorage.setItem("dsh.ui-aqua.pointerStrength", String(mapped));
					}
				}
				localStorage.setItem(POINTER_BASELINE_KEY, "150-base");
			} catch {}
		}
		function startAquaPointerFx() {
			const KEY = "dsh.ui-aqua.pointerFx";
			const STRENGTH_KEY = "dsh.ui-aqua.pointerStrength";
			const STYLE_ID = "dsh-aqua-pointer-fx";
			let style = document.getElementById(STYLE_ID);
			if (!style) {
				style = document.createElement("style");
				style.id = STYLE_ID;
				document.head.appendChild(style);
			}
			const SELECTOR = 'button, [role="button"], [role="tab"], [role="treeitem"], [role="menuitem"], [role="option"], [role="switch"], [role="checkbox"]';
			const states = new Map();
			const reduceMQL = window.matchMedia("(prefers-reduced-motion: reduce)");
			let current = null;
			let pressed = null;
			let raf = 0;
			let last = 0;
			let pointerRaf = 0;
			let pending = null;
			let dockGroup = null;
			let pointerOn = true;
			let reduceOn = reduceMQL.matches;
			let power = 1;
			try { pointerOn = localStorage.getItem(KEY) !== "0"; } catch {}
			function readPower() {
				try {
					const raw = localStorage.getItem(STRENGTH_KEY);
					if (raw === null || raw === "") return POINTER_GAIN;
					const n = Number(raw);
					return Number.isFinite(n) ? Math.min(200, Math.max(0, n)) / 100 * POINTER_GAIN : POINTER_GAIN;
				} catch { return POINTER_GAIN; }
			}
			function updateStyle() {
				const pb = (1 + .22 * power).toFixed(3);
				const ps = (1 + .20 * power).toFixed(3);
				const r1 = Math.min(1, .85 * power).toFixed(3);
				const r2 = Math.min(1, .45 * power).toFixed(3);
				style.textContent = "[data-aqfx]{will-change:scale}[data-aqfx=\"press\"] > [data-aqfx-sheen]{filter:blur(.15px) brightness(" + pb + ") saturate(" + ps + ")!important}@keyframes aqfx-ripple{0%{transform:scale(.16);opacity:" + r1 + "}45%{opacity:" + r2 + "}100%{transform:scale(1);opacity:0}}";
			}
			function isOn() {
				return pointerOn && !reduceOn && power > 0 && document.documentElement.hasAttribute("data-dsh-aqua");
			}
			function sheenFilter(p) {
				return p === 1 ? "blur(.35px)" : "blur(.35px) brightness(" + (0.8 + 0.2 * p).toFixed(3) + ") saturate(" + (0.85 + 0.15 * p).toFixed(3) + ")";
			}
			function hoverScale(st) {
				return 1 + (st.big ? 0.003 : 0.007) * power;
			}
			function pressScale(st) {
				return 1 - (st.big ? 0.014 : 0.040) * power;
			}
			function eligible(el) {
				if (!el || !(el instanceof HTMLElement)) return false;
				// 轮次导航小横保持宿主最原始朴素外观：不施加悬停放大/柔光/涟漪。
				if (el.closest('nav[aria-label="轮次导航"]')) return false;
				if (el.disabled || el.getAttribute("aria-disabled") === "true") return false;
				const cs = getComputedStyle(el);
				if (cs.display === "inline" || cs.display === "contents" || cs.visibility === "hidden") return false;
				const r = el.getBoundingClientRect();
				if (r.width < 8 || r.height < 8 || r.width > 1100 || r.height > 560) return false;
				return true;
			}
			function makeSheen(el) {
				const span = document.createElement("span");
				span.setAttribute("data-aqfx-sheen", "");
				span.style.cssText = "position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;overflow:hidden;background:radial-gradient(42px circle at var(--aqfx-x,50%) var(--aqfx-y,50%),rgba(255,255,255,.20) 0%,rgba(220,238,255,.09) 32%,rgba(195,225,255,.03) 58%,rgba(195,225,255,0) 80%),radial-gradient(120px circle at var(--aqfx-x,50%) var(--aqfx-y,50%),rgba(120,175,255,.07) 0%,rgba(120,175,255,0) 74%);mix-blend-mode:screen;filter:blur(.35px);transition:opacity .34s cubic-bezier(.22,.61,.36,1),filter .16s ease;z-index:2;";
				el.appendChild(span);
				return span;
			}
			function rectOf(el) {
				const r = el.getBoundingClientRect();
				return { left: r.left, top: r.top, width: Math.max(1, r.width), height: Math.max(1, r.height) };
			}
			function ensureState(el) {
				let st = states.get(el);
				if (st) return st;
				const inlinePos = el.style.position;
				const csPos = getComputedStyle(el).position;
				if (csPos === "static") el.style.position = "relative";
				el.style.removeProperty("translate");
				const rect = rectOf(el);
				st = { s: 1, v: 0, ts: 1, press: false, idle: true, big: rect.width > 380 || rect.height > 76, inlinePos: inlinePos, changedPos: csPos === "static", rect: rect, sheen: makeSheen(el) };
				st.sheen.style.filter = sheenFilter(power);
				states.set(el, st);
				return st;
			}
			function measure(st, el) {
				if (!st.rect) st.rect = rectOf(el);
				return st.rect;
			}
			function invalidateRects() {
				states.forEach(function (st) { st.rect = null; });
				pending = null;
			}
			function spring(st, dt) {
				const omega = st.press ? 26 : 19;
				const zeta = st.press ? 0.72 : 0.30;
				const steps = Math.max(1, Math.ceil(dt / 0.004));
				const h = dt / steps;
				const k = omega * omega;
				const c = 2 * zeta * omega;
				for (let i = 0; i < steps; i += 1) {
					const a = -k * (st.s - st.ts) - c * st.v;
					st.v += a * h;
					st.s += st.v * h;
				}
			}
			function setSheenCoords(x, y, el) {
				const st = states.get(el);
				if (!st || !st.sheen) return;
				const r = measure(st, el);
				st.sheen.style.setProperty("--aqfx-x", (((x - r.left) / r.width) * 100).toFixed(1) + "%");
				st.sheen.style.setProperty("--aqfx-y", (((y - r.top) / r.height) * 100).toFixed(1) + "%");
			}
			function dockGroupOf(el) {
				if (!el) return null;
				if (el.matches && el.matches('header [role="tab"]')) return 'headerTabs';
				if (el.closest && el.closest('[data-composer-card]') && el.matches('button,[role="button"]')) return 'composer';
				return null;
			}
			function applyDockWave(x, y, group) {
				if (!group || power <= 0) return;
				const sel = group === 'headerTabs' ? 'header [role="tab"]' : '[data-composer-card] button,[data-composer-card] [role="button"]';
				const nodes = document.querySelectorAll(sel);
				for (let i = 0; i < nodes.length; i += 1) {
					const el = nodes[i];
					if (!el.isConnected || el === pressed || el.disabled || el.getAttribute('aria-disabled') === 'true') continue;
					const st = ensureState(el);
					const r = measure(st, el);
					if (r.width < 8 || r.height < 8) continue;
					// LucDock algorithm: cosine-eased 120px proximity wave, spring-driven
					const dist = Math.abs(x - (r.left + r.width / 2));
					const factor = Math.max(0, 1 - dist / 120);
					const eased = 0.5 - 0.5 * Math.cos(factor * Math.PI);
					st.idle = false;
					st.ts = 1 + 0.075 * eased * power;
				}
				kick();
			}
			function resetDockWave(group) {
				if (!group) return;
				const sel = group === 'headerTabs' ? 'header [role="tab"]' : '[data-composer-card] button,[data-composer-card] [role="button"]';
				const nodes = document.querySelectorAll(sel);
				for (let i = 0; i < nodes.length; i += 1) {
					const st = states.get(nodes[i]);
					if (st && !st.press) st.ts = hoverScale(st);
				}
				kick();
			}
			function flushPointer() {
				pointerRaf = 0;
				const p = pending;
				pending = null;
				if (!p || !isOn()) return;
				if (pressed === p.el || current === p.el) setSheenCoords(p.x, p.y, p.el);
				const g = dockGroupOf(p.el);
				if (g) applyDockWave(p.x, p.y, g);
			}
			function queueSheen(x, y, el) {
				if (!el || power <= 0) return;
				pending = { x: x, y: y, el: el };
				if (!pointerRaf) pointerRaf = requestAnimationFrame(flushPointer);
			}
			function setSheenVisible(el, on) {
				const st = states.get(el);
				if (st && st.sheen) st.sheen.style.opacity = on ? String(Math.min(1, power)) : "0";
			}
			function spawnRipple(x, y, el, st) {
				if (!isOn() || !st || !st.sheen) return;
				const r = measure(st, el);
				const base = Math.max(84, Math.min(240, Math.max(r.width, r.height) * 0.85));
				const size = Math.min(320, base * (0.78 + 0.22 * power));
				const dur = (0.56 + 0.06 * Math.min(2, power)).toFixed(2);
				const dot = document.createElement("span");
				dot.setAttribute("data-aqfx-ripple", "");
				dot.style.cssText = "position:absolute;left:" + (x - r.left).toFixed(1) + "px;top:" + (y - r.top).toFixed(1) + "px;width:" + size.toFixed(0) + "px;height:" + size.toFixed(0) + "px;margin:" + (-size / 2).toFixed(0) + "px 0 0 " + (-size / 2).toFixed(0) + "px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,255,255,.55) 0%,rgba(214,236,255,.28) 34%,rgba(170,215,255,.10) 58%,rgba(170,215,255,0) 74%);mix-blend-mode:screen;will-change:transform,opacity;filter:brightness(" + (0.82 + 0.18 * power).toFixed(3) + ");animation:aqfx-ripple " + dur + "s cubic-bezier(.16,.84,.32,1) forwards;";
				st.sheen.appendChild(dot);
				setTimeout(function () { if (dot.parentNode) dot.parentNode.removeChild(dot); }, 760);
			}
			function cleanupElement(el) {
				const st = states.get(el);
				if (!st) return;
				if (pending && pending.el === el) pending = null;
				if (st.fadeTimer) clearTimeout(st.fadeTimer);
				if (st.sheen && st.sheen.parentNode) st.sheen.parentNode.removeChild(st.sheen);
				el.removeAttribute("data-aqfx");
				el.style.removeProperty("scale");
				el.style.removeProperty("translate");
				if (st.changedPos) el.style.position = st.inlinePos;
				states.delete(el);
			}
			function scheduleFade(el, st) {
				if (st.fadeTimer) return;
				st.fadeTimer = setTimeout(function () {
					st.fadeTimer = 0;
					if (states.get(el) === st && st.idle && Math.abs(st.s - 1) < 0.002 && Math.abs(st.v) < 0.02) cleanupElement(el);
				}, 380);
			}
			function releaseElement(el, instant) {
				const st = states.get(el);
				if (!st) return;
				st.press = false;
				st.idle = true;
				st.ts = 1;
				el.setAttribute("data-aqfx", "idle");
				setSheenVisible(el, false);
				if (pending && pending.el === el) pending = null;
				if (current === el) current = null;
				if (instant) { cleanupElement(el); return; }
				if (Math.abs(st.s - 1) < 0.002 && Math.abs(st.v) < 0.02) { st.s = 1; st.v = 0; scheduleFade(el, st); return; }
				kick();
			}
			function tick(now) {
				raf = 0;
				const dt = Math.min(0.034, Math.max(0.001, (now - (last || now - 16)) / 1000));
				last = now;
				let active = false;
				states.forEach(function (st, el) {
					if (!el.isConnected) { cleanupElement(el); return; }
					if (st.press || Math.abs(st.s - st.ts) > 0.0002 || Math.abs(st.v) > 0.002) {
						spring(st, dt);
						const next = st.s.toFixed(4);
						if (el.style.scale !== next) el.style.scale = next;
					}
					const settled = Math.abs(st.s - st.ts) < 0.0012 && Math.abs(st.v) < 0.01;
					if (!settled) active = true;
					else {
						st.s = st.ts;
						st.v = 0;
						if (st.idle) scheduleFade(el, st);
						else if (Math.abs(st.s - 1) < 0.0005) el.style.removeProperty("scale");
					}
				});
				if (active) raf = requestAnimationFrame(tick);
				else last = 0;
			}
			function kick() {
				if (!raf) {
					last = performance.now();
					raf = requestAnimationFrame(tick);
				}
			}
			function hoverElement(x, y, el) {
				const st = ensureState(el);
				st.idle = false;
				st.press = false;
				st.ts = hoverScale(st);
				el.setAttribute("data-aqfx", "hover");
				st.sheen.style.filter = sheenFilter(power);
				setSheenVisible(el, true);
				queueSheen(x, y, el);
				if (Math.abs(st.s - st.ts) > 0.0002 || Math.abs(st.v) > 0.002) kick();
			}
			function onOver(e) {
				if (!isOn()) return;
				const el = e.target && e.target.closest ? e.target.closest(SELECTOR) : null;
				if (!el || el === current) return;
				if (!eligible(el)) return;
				if (current) releaseElement(current, false);
				current = el;
				dockGroup = dockGroupOf(el);
				hoverElement(e.clientX, e.clientY, el);
			}
			function onOut(e) {
				if (!isOn()) return;
				const el = e.target && e.target.closest ? e.target.closest(SELECTOR) : null;
				if (!el || el === pressed) return;
				if (e.relatedTarget && el.contains(e.relatedTarget)) return;
				if (current === el) current = null;
				if (dockGroup && !e.relatedTarget) { resetDockWave(dockGroup); dockGroup = null; }
				releaseElement(el, false);
			}
			function onMove(e) {
				if (!isOn()) return;
				let target = null;
				if (pressed) target = pressed;
				else if (current && e.target && current.contains(e.target)) target = current;
				if (target) queueSheen(e.clientX, e.clientY, target);
			}
			function onDown(e) {
				if (!isOn() || (e.button !== undefined && e.button !== 0)) return;
				const el = e.target && e.target.closest ? e.target.closest(SELECTOR) : null;
				if (!eligible(el)) return;
				pressed = el;
				current = el;
				const st = ensureState(el);
				st.rect = null;
				const r = measure(st, el);
				st.idle = false;
				st.press = true;
				st.big = r.width > 380 || r.height > 76;
				st.ts = pressScale(st);
				el.setAttribute("data-aqfx", "press");
				st.sheen.style.filter = sheenFilter(power);
				setSheenVisible(el, true);
				queueSheen(e.clientX, e.clientY, el);
				spawnRipple(e.clientX, e.clientY, el, st);
				kick();
			}
			function onUp(e) {
				if (!pressed) return;
				const el = pressed;
				const x = e.clientX, y = e.clientY;
				pressed = null;
				const inside = typeof x === "number" && typeof y === "number" ? el.contains(document.elementFromPoint(x, y)) : false;
				const st = states.get(el);
				if (!st) return;
				st.press = false;
				st.ts = 1;
				if (inside) {
					st.idle = false;
					st.ts = hoverScale(st);
					el.setAttribute("data-aqfx", "hover");
					st.sheen.style.filter = sheenFilter(power);
					setSheenVisible(el, true);
					queueSheen(x, y, el);
				} else {
					current = null;
					releaseElement(el, false);
				}
				kick();
			}
			function resetAll() {
				if (pointerRaf) { cancelAnimationFrame(pointerRaf); pointerRaf = 0; }
				pending = null;
				Array.from(states.keys()).forEach(function (el) { releaseElement(el, true); });
				if (raf) { cancelAnimationFrame(raf); raf = 0; }
				last = 0;
				current = null;
				pressed = null;
				dockGroup = null;
			}
			function onCfg() {
				try { pointerOn = localStorage.getItem(KEY) !== "0"; } catch {}
				power = readPower();
				reduceOn = reduceMQL.matches;
				updateStyle();
				if (!isOn()) { resetAll(); return; }
				states.forEach(function (st, el) {
					if (!el.isConnected) { cleanupElement(el); return; }
					if (st.sheen) st.sheen.style.filter = sheenFilter(power);
					if (st.press) {
						st.ts = pressScale(st);
						setSheenVisible(el, true);
						kick();
					} else if (!st.idle) {
						st.ts = hoverScale(st);
						el.setAttribute("data-aqfx", "hover");
						setSheenVisible(el, true);
						kick();
					}
				});
			}
			function onReduceChange() { reduceOn = reduceMQL.matches; onCfg(); }
			power = readPower();
			updateStyle();
			const opts = { capture: true, passive: true };
			document.addEventListener("pointerover", onOver, opts);
			document.addEventListener("pointerout", onOut, opts);
			document.addEventListener("pointerdown", onDown, opts);
			document.addEventListener("pointermove", onMove, opts);
			document.addEventListener("pointerup", onUp, opts);
			document.addEventListener("pointercancel", onUp, opts);
			window.addEventListener("aqua-pointerfx-change", onCfg);
			window.addEventListener("scroll", invalidateRects, true);
			window.addEventListener("resize", invalidateRects, { passive: true });
			if (reduceMQL.addEventListener) reduceMQL.addEventListener("change", onReduceChange);
			else if (reduceMQL.addListener) reduceMQL.addListener(onReduceChange);
			return function () {
				document.removeEventListener("pointerover", onOver, opts);
				document.removeEventListener("pointerout", onOut, opts);
				document.removeEventListener("pointerdown", onDown, opts);
				document.removeEventListener("pointermove", onMove, opts);
				document.removeEventListener("pointerup", onUp, opts);
				document.removeEventListener("pointercancel", onUp, opts);
				window.removeEventListener("aqua-pointerfx-change", onCfg);
				window.removeEventListener("scroll", invalidateRects, true);
				window.removeEventListener("resize", invalidateRects);
				if (reduceMQL.removeEventListener) reduceMQL.removeEventListener("change", onReduceChange);
				else if (reduceMQL.removeListener) reduceMQL.removeListener(onReduceChange);
				resetAll();
				const el = document.getElementById(STYLE_ID);
				if (el) el.remove();
			};
		}
		const AQUA_CHANGELOG = [["1.42.0","根治 1.40.0 引入的发消息/切换瞬间消息框纯黑矩形：1.40 四方会诊重写 startAquaTaskIsland 的 CSS 时漏拷 5 条 [data-gd-flow] 规则，而灵动岛 JS 的 sweep() 仍会在发送/切换时向 [data-composer-card] 注入带 4 个 <rect> 的 <svg data-gd-flow>（尺寸等于 composer 卡片），缺少 fill:none / stroke / position:absolute 后 rect 按 SVG 默认黑色填充绘制，持续 690~1020ms 后 sweepAnim.onfinish 移除，即用户看到的闪一下纯黑框。补回 5 条描边流光规则（fill:none、宿主蓝色描边、绝对定位不挡交互、stroke-dasharray 分段动画），保留 1.40 设置面板设计系统、1.41 任务哨兵灵动岛与全部 composer 玻璃/指针特效。二分证据：1.39+1.41 岛全量→复现；仅把岛 CSS 换回 1.39→504 帧与实测均无黑框。"],["1.39.0","双智能体评审落地（Claude Code 静态评审 + 本机帧时探针；Codex 子智能体环境启动失败未能产出）。正确性：① startAquaLens 清理函数引用未声明的 scrollIdle，热重载/停用即抛错并泄漏 SVG host、observer、轮询与 pointer 监听，已移除；② 1.32 的 contain:layout style 因误写 n 前缀从未生效，现已修正，每条消息行恢复样式隔离；③ 配置导出→导入丢 radius/pointerFx/taskIsland/preset，且 taskIsland 会调用不存在的 layer 方法抛 TypeError，现合并顶层字段并恢复预设 accent；④ 侧栏按钮被全局 button 字体规则误伤，现排除侧栏子树；⑤ 每次 refresh 全分辨率烘焙 specular 图却被丢弃，已停掉白算。性能：气泡 backdrop-filter 以同特异性后置规则真正关闭（8 层动态模糊消失）；灵动岛 paint 不再每次 position() 读 header 控件布局；文本与属性写入去重。视觉：界面圆角滑块接通主面板/卡片/菜单（calc 比例，默认 16 像素不变）；浅色 dialog 底色 alpha 约 .69→.78；预设玻璃 tint 下限提高；新增 dsh-aqua-polish 层恢复非玄夜预设棱镜边光（opacity .22 浅/.32 深）、双侧 rim+内散射+双层影、设置按钮 hover 反馈。体验：灵动岛 role=button+tabindex+Enter/Space+aria-expanded、展开卡 role=dialog+焦点回归、独立 aria-live 仅阶段切换播报、最近步骤缓存、长文本省略号、小字对比度、窄窗宽度夹取、reduced-motion 守卫；设置面板分组标题、range aria-label/aria-valuetext、去重复数值读数、aria-pressed、全部恢复默认两段确认、note aria-live。 另按 Codex 复审补：导入预设时不再覆盖导入的旋钮值（只恢复预设 accent/tint）；灵动岛 paint 的 rAF 在停用时取消并加停止守卫；applyPointerLight 仅在光照值变化时写 CSS 变量；灵动岛观察器加节流与预过滤（虚拟列表滚动时子节点抖动合并为约 4 次/秒，新增节点不含 busy/审批标记且当前空闲时直接跳过），并在每次 paint 与 1 秒定时器里比对 pane/header/composer 是否被宿主重建、变了就重绑 observer 与 ResizeObserver（顺带修掉初始化顺序导致的 TDZ 崩溃）；轮次导航小横最终按用户「朴素就好 最原始 不要任何效果」处理：撤销全部针对 .SNx2jG_mark 的 CSS 覆写，恢复宿主原样（::before rgba(19,45,83,.32) / active rgb(19,36,62)），并在 startAquaPointerFx 的 eligible() 里排除 nav[aria-label=\"轮次导航\"] 子树，杜绝悬停放大/柔光/涟漪。"],["1.38.0","无损 CSS 级联重构：把 startAquaExtras 的 16 段与 startAquaBrutalCss 的 9 段累积样式重写为单段紧凑 CSS，按同 media 同选择器同属性删除被后序 >= 同级 !important 覆盖的死声明（40 条）、合并相邻同选择器规则（6 条）、剥离注释与冗余空白，并清掉 #dsh-aqua-fixes 注释。总 CSS 70.3KB→51.7KB + 24.2KB→23.3KB，规则 148→142。浏览器 CSSOM 逐声明对照：oldDecls 1167 / newDecls 1167 / diffCount 0，画质与效果逐属性无损。"],["1.37.0","撤销 1.33~1.36 的 lite CSS  swapping（实测 #dsh-aqua-brutal-css 与宿主混合样式共同承载 Windows titlebar 布局规则，清空或剥离都会让界面空白/标题栏错位，风险不可接受）；保留 1.29~1.32 全部安全 GPU/observer 优化（缓存 rect、岛去背景模糊、SVG 单次位移、17→9 backdrop 裁剪、流体降采样、startAquaLens body observer 移除、contain、镜片目标收窄）。A/B 实测残留滚动开销来自 113KB 累积 CSS 的样式重算，安全根治需完整重写样式表，留待专门一次重构，不在深夜热改。"],["1.36.0","流畅模式精准换 CSS 只清空 #dsh-aqua-brutal-css（22 段纯插件覆写约 85KB），#dsh-aqua-extras 宿主混合布局规则原封不动，兼顾布局安全与滚动样式重算大幅下降。"],["1.35.0","安全版暴力流畅模式：1.33/1.34 清空或剥离 style 标签会破坏同标签里的宿主 Windows titlebar 布局规则（出现重复标题栏）。改为绝不触碰任何既有 style 标签，卡顿自动降级时仅 html[data-gd-lite] 追加一张独立 1.5KB LITE_CSS + 临时关掉 lens 内联 backdrop-filter，退出直接删该 style 并还原内联值；保留 1.29~1.32 全部结构优化。"],["1.34.0","修 1.33 lite 模式清空整段 style 导致宿主布局消失的严重 bug：改为 stripAquaRules() 逐条只删选择器含 [data-dsh-aqua]/data-dsh-aqua 的规则，保留同 style 标签里的宿主非 aqua 规则；所有托管标签打 data-gd-lite-managed 标记，退出时按标记逐字节还原。"],["1.33.0","暴力流畅模式（卡顿自动降级）：A/B/A/B 交错滚动实测插件 CSS 开 40.75ms vs 关 27.32ms，113KB/24 段累积样式在虚拟列表滚动时 style recalc 是最大开销，且逐段删除探针显示每段都有生效样式、无法安全裁剪。新增 startAquaTurbo()：监测到 2 秒内 ≥3 帧 >42ms 时自动进入 lite——保存并清空全部 24 段累积 CSS，仅写入 1.5KB 精简样式（保留边框/圆角/轻投影/极淡底色/背景满血/灵动岛），同时临时关掉 lens 内联 backdrop-filter；退出时逐字节还原。设置面板新增「暴力流畅模式（卡顿自动降级）」开关（dsh.ui-aqua.turbo，可关闭保持全画质）。"],["1.32.0","CSS 重算范围隔离：A/B/A/B 交错滚动实测 [data-dsh-aqua] 开 40.75ms vs 关 27.32ms，确认 113KB 累积样式在虚拟列表滚动时 style recalc 开销最大。① 给 [data-chat-flow] > * 每条消息行加 contain:layout style，主面板加 contain:style，把每条滚动行的样式/布局失效隔离在行内；② SVG 镜片目标从 5 类收窄到 header/composer/dialog 3 类，侧栏与 inputbar 不再跑位移滤镜（仍保留发丝边与底色）。"],["1.31.0","二分定位真凶彻底根治滚动卡顿：宿主基线（插件关）滚动 mean16.67/max17.0ms，1.30 插件开 mean24.6/max199.8ms；关掉全部 backdrop 与流体后仍 22.5ms，证明瓶颈不在模糊层数。真凶是 startAquaLens 的 mo.observe(document.body,{childList:true,subtree:true})：虚拟列表滚动时每条消息行增删都触发 queueSync→syncTargets/refresh→buildLensMap CPU 像素循环；外加 1.30 的 scroll-freeze 在每次 scroll 改 html 属性导致全局样式失效。修法：mo 改只观察 documentElement 的 style/preset/theme 属性，去掉 body childList/subtree，改 1500ms 低频 queueSync 轮询兜底新弹窗；彻底移除 scroll-freeze 监听与 CSS。保留 1.30 的单次位移滤镜与 17→9 backdrop 裁剪。"],["1.30.0","暴力 GPU 优化（用户「还是很卡 暴力优化」）。压力探针实测 20 个活跃 backdrop-filter 层：10 个用户气泡各 blur2.8、顶/底 fade 全宽 blur5、新会话/加号/浮窗 caption 等 6 个装饰 blur，滚动帧时 mean22.52ms/max183.4ms。① SVG 折射滤镜从 12 primitives（3 通道色散+3 screen blend+alpha restore+saturate+brightness）砍到 2 primitives（feImage+单 feDisplacementMap），中心中性不变；② 最终 CSS 一刀切关掉 [data-message-bubble]/[data-dsh-aqua-fade]/[data-dsh-new-session]/[data-dsh-add]/KrldvW_caption/close 的 backdrop-filter，回退到棱镜细边+底色；③ startAquaLens 加 scroll freeze：滚动时 html[data-gd-scrolling] 关掉所有 lens backdrop-filter，停滚 160ms 恢复，滚动期不再每帧重算 SVG 滤镜。"],["1.29.0","卡顿优化（DevTools 帧时反馈环实测 baseline mean19.13ms/max116.6ms/mutationBurst31.9ms）。① 指针波浪 applyDockWave 改用 states 缓存 rect（measure()），不再每次 pointermove 对整组按钮强制 layout；② 灵动岛与展开卡改成 90~93% 不透明底 + backdrop-filter:none，去掉常驻时钟每帧 GPU 模糊重算；③ SVG 滤镜去掉 W_GLOSS=0 的 specular feImage+screen blend 一遍（1px 亮边由 CSS 承担），updateFilter 判空；④ 流体 auto 档 24e5px/30fps/dpr1.5→16e5px/24fps/dpr1.25；⑤ 灵动岛 MutationObserver 由 document.body 全量 childList 收窄到 pane/header/composer 属性 + pane 直属 childList，并用 rAF 合并；render() 空闲不再查全量节点。"],["1.28.0","重新适配全部玻璃模糊（用户「没反应 重新适配」）：根因是 L5767 的 dialog !important clamp 锁死 30px、L5790 侧栏 ::before 锁死 3px、v1.25 菜单 blur 有 12px 下限，且 header/composer 模糊只跟 frost 走、玻璃模糊度往下拉无变化。现全链路统一：玻璃模糊度(--dsh-aqua-blur) 单调驱动 SVG baseBlur=(knob-32)*0.25、header blur=0.16*knob+4*frost、composer blur=0.20*knob+5*frost、侧栏 ::before=0.10*knob；菜单模糊度(--dsh-aqua-menu-blur) 直接驱动 dialog/menu/popover（去掉 clamp 与 12px 下限）；磨砂度继续驱动 tint 与局部 blur。默认 32/0.32 保持当前通透观感，三个滑块全区间单调可见。"],["1.27.0","突破性重做：灵动岛从「任务状态徽章」改为「常驻时间 HUD + 弹簧展开卡片」。① 根治「结束对话还在」：实测 [data-chat-running=true] 是 1×1 的 .BpRApG_visuallyHidden 无障碍播报，旧 visible() 仅判宽高>0 使它永远 busy；改 ≥8px 过滤并从主信号移除，改以 .V4vHZW_running:not([data-holding]) / sending / stop-active / approval 为唯一判据，900ms settle 后转空闲，绝不再显示过期活动文案。② 常驻时钟：空闲时显示当前 HH:MM（等宽 tabular）+ 6px 信号点，工作时显示具体动作词/耗时，底部信号轨；空闲后只回落到时钟，2.2s 后清空上轮耗时。③ 展开重做为 Apple 通知卡：340ms cubic-bezier(.2,.85,.23,1.1) 弹簧展开，顶部 38px 细字重时钟 + 日期周几 + 状态胶囊，三列指标（本轮耗时/当前轮次/执行步骤），最近 4 条去重活动，底部预设与收起提示；点外/Esc 收起。④ 保留视口相交、单调计时、一次性扫光、滑块与设置全部不变。"],["1.26.0","灵动岛高级化重做（用户「灵动岛太劣质 不够高级 内容也鸡肋」）。① 材质：34px 胶囊、88% 97% card 分层 + blur22 saturate1.45 + 1px 内高光/底部柔反光 + 三层柔影，底部 1.5px 渐变信号轨循环扫动，去掉廉价的 5 根粗音柱改 7px 呼吸信号点（完成态 15px SVG 细勾）；② 内容：主标题从 [data-process-activity] 提取具体动作词（正在运行代码/正在编辑文件/等待确认…）替代笼统「运行命令」，meta 显示轮次 #113 与等宽时钟；③ 展开详情重做为 Apple 通知卡：阶段标题 + 时钟胶囊 + 当前活动全文 + 最近 4 条去重步骤列表 + 底部轮次/收起提示，点岛展开、点外/Esc 收起；保留视口相交 busy 判定、单调计时、一次性扫光与淡出。"],["1.25.0","设置面板可读性 + 玻璃滑块恢复响应（用户「设置的背景太透明了 并且设置里面的玻璃调节也没反应」）。① 根因：1.23/1.24 把 SVG baseBlur 写死 0、sat/bri 写死 1、applyAdaptive tint 上限压到 6~10%，菜单/弹窗背景随 --dsh-aqua-menu-opacity=0.3 跌到 30%，导致滑块拖了没视觉变化、设置面板发透。② 恢复滑块驱动：baseBlur 改 (knob-32)*0.35（默认 32 仍为 0，拉高景深模糊可到 18px）；自适应 tint 用 frost³ 曲线，上限 28%(浅)/38%(深)（默认 frost .32 仍约 1.5~3%，拉满明显变浓）；header/composer 内联 blur 改 calc(3/4px + frost*14px) 跟随磨砂滑块。③ 设置/菜单/弹窗可读性下限：最终 CSS 给 [role=dialog]/menu/listbox/tooltip/popover/dropdown 加 max(calc(--dsh-aqua-menu-opacity*100%),72%) 底色下限与 blur(max(12px,--dsh-aqua-menu-blur))，弹窗内联滤镜同样跟随 menuBlur；滑块仍可在 72~100% 间调节。"],["1.24.0","按反馈微调四点：① 更透——输入框局部模糊 10→6px、顶栏 6→3px（saturate 1.02），阅读层与 float 主面板残余白渐变清空，--gd-glass-bg 只留 2~3% 自适应 tint；② 优化边缘反射——折射带收窄到 ≤14px 且用 (1-edge)² 锐化、位移 ×1.15、W_PRIMARY .28→.42 / W_RIM .05→.10 / specular .18→.22 / chromatic .16/.10/.12，中心仍严格 128 零位移不糊；③ 灵动岛点击展开详情面板（[data-gd-island-panel]：阶段、时钟、活动文案、总耗时、轮次，点岛切换、点外或 Esc 收起，沿用 97% card 与同色系边）；④ 修「明明结束了却显示处理中」——实测历史轮次 [data-process-activity] 按钮有 1×1 尺寸但位于视口外（y=-6385），旧 visible() 只判宽高>0 把它们全算 busy；改视口相交 + 主/次信号分离（主：[data-chat-running]/running slot/sending/stop-active，次：process-activity 仅现在时「正在/Running/Editing」），历史完成态不再续命。"],["1.23.0","三路分工诊断后的一次性根治：① 真正透明（用户「可能不是磨砂问题」是对的）——磨砂其实藏在 SVG 滤镜内部：baseBlur 11.6px、saturate1.43~1.60、brightness1.025~1.065、W_GLOSS .18 白色 screen 高光、buildLensMap 中心非零位移。现改 baseBlur=0、stdDeviation=0、sat/bri=1、chromatic .12/.08/.10、specular .18 且 W_GLOSS=0/W_PRIMARY=.28/lineW≤2、buildLensMap 中心严格 128 只在 ≤16px 边带折射、baseScale 去 *2；applyAdaptive 降 tint 到 0~10% 且 scrim=0；v1.23 最终 CSS 覆盖把 --gd-glass-bg / --gd-optics-bg / 阅读层 veil / compat 侧栏 veil / 暗色遮罩与 orbs 全部降到 1~5%，背景满血、颜色不动。② 蓝条 bug 根治：[data-gd-flow] 由 body fixed 常驻 opacity=1 改为 composer 内 absolute + pathLength=1000 + viewBox + WAAPI strokeDashoffset 一次性扫光（1020ms 开始 / 690ms 完成），onfinish 直接移除，绝不再常驻。③ 灵动岛按 DSH 真实任务信号重写：不再把 a11y 播报 [data-chat-running] 当全局开关，改为活跃 pane 内多信号 busy/approval/error/stop/done + 1100ms settle + 终态优先级；activity 由 [data-process-activity] 文案细分 8 态，meta 只放结构化文件数/测试状态（不放深度求索原文，修掉 s* 正则）；时钟改 performance.timeOrigin+performance.now + Enter 意图捕获、终态冻结总耗时；stamp 去重 + 180ms 淡出（修掉 expiry 每 400ms 被续命）+ MutationObserver/ResizeObserver/data-compact/doc.hidden；触感补入场/阶段/淡出/5 音柱/一次性扫光/岛体悬停按压弹簧（只写 scale 不碰 translate）。"],["1.22.0","灵动岛按 codex-prism 原样移植（用户：位置/颜色不对、没有触感反馈、要参考不要自创）。删掉自创常驻胶囊与三根音柱，改为 codex-prism task-feedback.css / task-feedback.js 的精确规则：① 颜色与位置：height32px/radius20px/translate:-50% -50%，背景 linear-gradient(112deg,signal 12%,transparent 70%), card 97%（浅 #fff / 深 #18191e），边框 signal34% 混 card-line，文字 #192237/#f1f2f5，信号色取宿主 --dsw-alias-state-business-primary（浅 #2c6ac6 / 深 #76bdea），phase 覆写 approval/done/error/stopped；位置按 pane 中心 + header 控件空隙避让算法算 x/y/maxWidth，不再固定 54%。② 行为：仅任务活跃时显示（[data-chat-running=true]→working），结束后显示「回复完成」2.2s 自动淡出，空闲不常驻；5 根音柱 + 阶段图标/中文标签（处理中/等待确认/回复完成/任务出错/已停止）+ 用时 m:ss tabular 等宽时钟。③ 触感反馈：Web Animations 弹性入场/阶段切换 scale(.86→1) 与完成淡出，另加 codex-prism 式 [data-gd-flow] SVG 边框流光（4 段 dasharray 沿输入框圆角扫动）在工作期点亮。零磨砂折射与气泡棱镜边保留。"],["1.21.0","大胆尝试：参考 XiGuaOhh/codex-prism（GPL-3.0，仅取思路不拷代码）做零磨砂折射 + 灵动岛。① 磨砂归零：主面板内联 backdrop-filter 改为纯 url(#gd-lens-N)（Blur 0px、不额外 saturate/blur），白/暗 veil 降到 .03/.01，渐变玻璃体降到 12→6%（深 14→8%），dialog blur 10/12，titlebar 侧栏 ::before blur 3px——与 codex-prism 调好的 Spectrum 配方（Blur 0 / Tint 9 / Panels 39 / Refraction 94）同向，流体背景与折射边看得清；不改色。② 灵动岛：新增 startAquaTaskIsland()，在 header 顶部中央悬浮 30px 胶囊，实时读 [data-chat-running=true] 与 .V4vHZW_runningContent 显示「深度求索中…」+ 三根跳动音柱，空闲显示 GlassDream·灵动岛 + 预设/弹层百分比；指针穿透、弹窗打开时隐藏、reduced-motion 停用动画；设置面板新增「灵动岛 / 任务状态」开关（dsh.ui-aqua.taskIsland，导入/重置全接入）。③ 气泡棱镜边：[data-message-bubble] 加细白描边 + 左上亮/右下柔反光棱镜 rim，不糊不遮字。"],["1.20.0","磨砂强度回调 + 收起侧边栏按钮修复（用户：除背景外磨砂过高看不见成果、收起侧边栏按钮又坏了）。① 诊断：Windows titlebar 模式下宿主要求侧栏 backdrop-filter:none、模糊放 ::before 以保证收起按钮锚定；1.19 在 setStyle 给所有 lens 目标写了内联 backdrop-filter !important，覆盖了这条例外，导致收起侧边栏按钮失效。setStyle 对 data-windows-titlebar + [data-dsh-sidebar-col] 改为 removeProperty，模糊只留 ::before（降到 blur(8px) saturate(150%)）。② 磨砂回调：主面板内联滤镜从 url(#lens) blur(12px) saturate(180%) 降为 url(#lens) saturate(150%) brightness(1.01)（深色 155%），保留 SVG 边缘折射但不额外糊；dialog 从 blur32/36 降为 blur20/24 saturate160；v1.17 白/暗 veil 从 .34/.26 与 .28/.22 降到 .10/.05；v1.19 渐变玻璃体从 58→42%（深 56→40%）降到 26→16%（深 28→18%），折射、渐变、Dock 放大与阅读层重新可见，流体背景仍满血、主题色不变。"],["1.19.0","突破性升级：参考 LucDock/MacDock（同项目，v4.0.0 更名）与 Windhawk macOS Style Dock 的真实实现，把系统级 Dock 机制搬进 GlassDream。① 源码提炼：LucDock 用 0.88 渐变玻璃体 + 顶部高光/底部柔反光/深色外发丝线双描边；悬停放大用 120px 余弦波 (0.5-0.5cos(π·factor)) + 26/20 弹簧率 GPU 驱动；Windhawk Liquid Glass 为边缘真实折射而非仅模糊。② Dock 波浪磁吸：把 LucDock 余弦波放大移植进 startAquaPointerFx（同一 rAF + 缓存 rect，不增新循环），作用于 header 标签与输入框动作按钮组；指针组内移动按距离放大最高 +7.5%×力度，离开组复位；侧栏内部控件不动，遵守原貌约束。③ 边缘折射 + Apple 磨砂合体：startAquaLens.setStyle 的内联 backdrop-filter 从纯 blur 改为 url(#gd-lens-N) blur(12px) saturate(180%) brightness(1.02)（深色 14px），同时保留 SVG Snell 折射与 Apple 磨砂，dialog 仍用纯模糊。④ LucDock 渐变玻璃体与双描边：主面板 top→bottom 用 --gd-tint-light/dark 58%→42%（深色 56%→40%）渐变，顶白高光 + 底柔反光 + 外发丝线；背景流体仍满血透出、主题色/预设色/发送键蓝均不改。"],["1.18.0","结构级新突破：Apple 阅读画布（不再只调玻璃参数）。DOM 实测发现流体 canvas 为 [data-dsh-aqua-fluid-canvas]（父 [data-dsh-aqua-ambient]）、主对话区为 [data-conversation-content][data-conversation-variant=main]（1427×930，位于 header 正下方）、消息列 [data-chat-flow] 宽 640px 居中、输入条 [data-composer-card] 672×145。① 背景保持满血：用户反馈去饱和洗白后「背景没了」，故流体 canvas 恢复 filter:none，完整保留预设流体色彩；② 阅读玻璃层：给 [data-conversation-content] 独立半透明玻璃面（浅 rgba(255,255,255,.20→.10)，深 rgba(16,21,32,.24→.16)）+ blur24 saturate180、22px 圆角、发丝边、单层柔影，让内容与背景分层而不遮掉背景；保留柔和 text-shadow 保证对比。③ 输入条升级为独立悬浮 dock（更明确的单层柔影）。④ 对话段间距 20px、markdown 段尾 12px，形成杂志式阅读节奏。仅用中性白/暗 veil 与滤镜，不改任何主题/预设/按钮/图标色，侧栏原貌与触感参数不动。"],["1.17.0","苹果风格暴力优化（用户反馈1.16.0区别不大）：按 Apple DESIGN.md 的 frosted 语法把主面板从薄清玻璃改为明确磨砂——backdrop-filter 统一 blur(24px) saturate(180%) brightness(1.02)（深色 28px/1.04），叠中性羊皮纸白 veil .34/.26（深色中性暗 veil .28/.22），保留底层自适应 tint；非玄夜 ::after 彩环 opacity 归零，去掉彩色边噪；主面板圆角统一 22px、卡片 18px、菜单项 8px、动作 pill 9999px；排版阶梯放大：对话正文 17px/1.47/-0.374px、标题 600/-0.03em/1.1、设置弹窗 h2 28px、顶栏 tab 13px 激活 600、统计 12px tabular-nums、按钮 14px/-0.224px；弹窗单层柔影 + blur32 saturate180；焦点环保持。全部仅调透明度/模糊/圆角/排版/中性遮罩，不改主题色/预设色/按钮色（发送键仍宿主蓝），侧栏内部控件与触感引擎不动。Windows titlebar 侧栏 ::before 磨砂与 fused inputbar 内 composer 透明例外保留。"],["1.16.0","苹果风格打磨（依据 VoltAgent/awesome-design-md 的 design-md/apple/DESIGN.md，MIT）：只借排版、留白、边框与投影的克制语法，不改任何主题/预设/按钮/图标色。① 排版：全局 SF-first 栈（-apple-system / SF Pro Text / SF Pro Display / Segoe UI Variable，绝不打包字体），抗锯齿 + optimizeLegibility；正文 tracking -0.006em，标题 -0.02em 且字重 600（弃 700）；设置弹窗 h2 从衬线/Space Grotesk 改回 SF 系无衬线 600；顶栏激活标签 600 字重；统计数字 tabular-nums。② 高度：主面板（header/sidebar/composer/inputbar）从多层亮白内缘改为单层柔高光 + 中性发丝边 rgba(0,0,0,.08)（深色 rgba(255,255,255,.10)）+ 一条轻投影（浅 0 12px 30px -18px / 深 0 16px 36px -20px）；弹窗投影同步收轻。③ 焦点环 outline-offset 1px→2px，颜色仍 #6e9be8d9。保持清透玻璃底、预设色、发送键蓝、侧栏原貌与触感参数不变。"],["1.15.0","触感力度重新定标：用户实测旧150%最正常，故将新100%定义为旧150%的体感——POINTER_GAIN=1.5，runtime readPower 返回 存储百分比/100×1.5（缺省无存储也回退1.5）；新增一次性迁移 migratePointerStrengthBaseline() 在 apply 读取设置前执行：若 localStorage 旧 pointerStrength 存在则除以1.5四舍五入回写并打标 dsh.ui-aqua.pointerStrengthBaseline=150-base（旧150→新100、旧100→67、旧200→133，不重复迁移；未存值仍UI默认100）；配置导出 version 1→2，导入旧version≠2的pointerStrength时按除以1.5换算，新v2直接使用；滑块范围仍0–200，新100=旧150，新200≈旧300。其余颜色/方向/rAF流畅优化不变。"],["1.14.0","触感反馈流畅度优化 + 力度设置：① 新增“触感力度”滑块（默认100%，范围0–200%，重置/导入导出全部接入；设置面板在指针液态反馈开启时显示），线性缩放悬停微抬(0.7%/大控件0.3%)与按压缩放(4.0%/1.4%)的幅度、sheen透明度/亮度饱和度、按压柔光增益与涟漪尺寸/时长/亮度；100%保持原方向与观感，0%=静止，200%≈2倍幅度与更亮柔光；不改任何颜色/布局/圆角。② startAquaPointerFx 性能重写：pointerover 先判 el===current 再 eligible，避免子元素 pointerover 重复 getComputedStyle/getBoundingClientRect；状态缓存基础 rect，scroll/resize 才失效；pointermove 不再同步 getBoundingClientRect / 写 style，改为 rAF 合并只保留最后一帧坐标，100 次连续 pointermove 实测 0 次同步 layout read，下一帧正确更新 --aqfx-x；localStorage/matchMedia 读取缓存到 pointerOn/reduceOn/power 仅初始化与 aqua-pointerfx-change/reduced-motion 变更时更新；pointer 事件 passive capture，scale 写前比对避免重复赋值；滚动/窗口缩放刷新 rect；reduced-motion 与卸载清理保持。实测按钮100%：hover scale1.0077、press0.9596（原1.007/.960），sheen computed blur(.15px) brightness(1.22) saturate(1.2)、涟漪103px brightness1；50%：hover1.0032/press0.9793、sheen opacity.5、press brightness1.11/saturate1.1、涟漪91px；200%：hover1.0131/press0.9192、hover sheen brightness1.2/saturate1.15、press brightness1.44/saturate1.4、涟漪126px。③ 版本1.14.0；用户既有 pointerStrength 缺省时回退100，其它设置不变。"],["1.13.0","弹层与悬停浮层通透材质 + 低默认值：① 弹层不透明度/模糊默认整体调低：默认 34%/0px；晨雾 38%/2px、深海 32%/0px、极光 34%/0px、暖昼 40%/2px、玄夜 34%/2px（范围仍 30–100% / 0–40px；已有 localStorage 自定义值不覆盖）。② tooltip 从深海军蓝纯色实底改为真正的玻璃：浅色模式 rgba(248,251,255,.96)按 menuOpacity 混合透明 + backdrop blur(menuBlur) saturate165%，文字改深墨 #10233B、键帽淡深底；深色模式 rgba(24,34,52,.92)玻璃 + #F2F7FF 文字；文字/标签/key 同步按主题换色不靠加实底色。③ hovercard 浅/深色也改为菜单同源半透明玻璃底 + menuBlur + 亮暗 rim 与主题对应墨色（浅色深墨 #172b46，深色浅墨），不再近似纯色填充。④ menu/listbox 继承主题对比墨色（浅 #10233B / 深 #F2F7FF）。实测当前自定义 30%/0px：tooltip bg color(srgb .9725 .9843 1/.288)，color rgb(16,35,59)，backdrop blur(0px) saturate1.65，hovercard/menu 同样半透明玻璃。"],["1.12.0","方向4：分区自适应材质 + 恢复左侧工作区原貌——① 新增 applyAdaptive(el)（在 startAquaLens 的 setStyle 中调用，clearStyle 清理）：用当前预设的 orb 变量/玄夜固定 orb 色 + 主题暗化面纱，在面板 3×3 采样点上估算局部环境亮度 L 与色彩活跃度 A（orb 覆盖度），为每个面板写入 --gd-local-tint-pct / --gd-local-scrim / --gd-local-lum / --gd-local-activity；浅色 tint 系数 clamp(1.12-2.6A-0.5*max(0,L-.82), .74,1.10)，深色 clamp(.88+1.45A+.55*(L-.17), .80,1.25) 并叠加最多 .07 的中性黑遮罩仅用于深色亮区保文字对比；不改变任何主题色/hue/按钮色，只调面板已有 tint 的浓淡。css --gd-glass-bg-light/dark/obsidian 改读 --gd-local-tint-pct，顶部加中性 scrim 层。② 用户要求左侧工作区恢复最初效果、不要胶囊：移除 C 方向对 [data-dsh-new-session]、sidebar 收起/搜索/视图/添加图标、选中会话行 [role=treeitem][aria-selected=true] 的全部玻璃/圆角覆写；侧栏恢复宿主原有透明图标、默认新会话按钮(白 .4464 blur32 r14)与默认选中行 bg rgba(63,118,216,.08) r16+左线。只保留 header 激活tab、顶栏图标克制的镜片、费用明细、输入框加号轻微玻璃，以及发送键仅极轻细边且不改宿主蓝色。探针：ocean light 初始 adaptive L≈.784/.772/.785、tint≈10.81~10.87%（activity 细化后公式上线）；sidebarStyle 恢复 bg color(srgb 1 1 1/.4464) r14、activeRow bg rgba(63,118,216,.08) r16、searchBtn透明、send bg rgb(63,118,216)无bgImage。"],["1.11.3","发送键严格遵守不改颜色：撤销 v1.11.2 的预设换色与全部 --gd-send-1/2 变量；同时移除 v1.11.1 对发送键 background/color 的渐变覆写，宿主原始蓝色与配色完全保留。发送键仅保留极轻的 inset 高光/细边和柔和投影作为玻璃描边（白.20/暗.07/外影.18），不改变色相、底色或图标颜色；其余小控件镜片保持 1.11.1 克制材质。"],["1.11.1","方向C收敛版·克制的小控件镜片（1.11.0 初版太突出已存档为 bak-overprominent-small-controls，仅保留其思路）——把控件分成三档：① 安静档（侧栏收起/搜索/视图/添加图标，顶栏会话面板/更多操作/右侧栏/更多视图，费用明细胶囊，输入框加号）：默认只有很轻的浅色/深色玻璃底（白色渐变 .20/.11）、0.8px 级柔白高光、极淡描边和投影，几乎融入面板，仅悬停时升到 .50/.22 的清晰一点玻璃；② 强调档（激活标签、新会话胶囊、选中侧栏会话行）：保留可见的玻璃胶囊但把原先的 .85 白高光/.52 白底降到 .70/.24~.38 区间，改用 tint-light 16% 的烟色透光，选中行不再像亮白胶囊；③ 发送键保留宿主主色身份，仅加 .32 的微弱球面高光与细 rim（原 .62 太像玻璃球）。同时合并/删掉重复高光层，补充 hover transition。实测 ocean light：新会话、选中行、激活 tab、工具圆钮和发送键都只留‘隐约可见的玻璃质感’，不再抢主面板和文字，整体回到 clear-core 清透安静。"],["1.9.0","通透质感优化·clear-core 清透薄玻璃（方向A）：① 新增 --gd-glass-bg-light/dark，面板中间接近零着色——浅色 tint 权重仅 calc(4%+26%×frost)（ocean alpha≈.12），深色 calc(8%+30%×frost) mix rgba(6,12,22,.14)（ocean alpha≈.29、mist≈.26、aurora≈.27、warm≈.25），玄夜深色单独用 calc(20%+20%×frost)+rgba(5,9,16,.12)（alpha≈.36，原1.8约.48/1.7约.60）；② 大幅削减内部白雾：顶部径向白 .16→.10、线性白 .10→.05，移除大范围 inset bloom/底部泛光，只保留1px级亮白顶缘/底缘与轻薄投影（浅色与深色两套 box-shadow/border 覆盖全部预设）；③ 镜片 blur 整体下调：baseBlur 6+knob*.45→5+knob*.33（cap24→18），header minScale .75→.62、dialog .6→.56×1.05、composer .55→.52，全局最坏 cap short*.12；ocean 浅色 header≈9.65px/sidebar≈15.3px/composer≈9.8px；④ 烘焙 specular 的宽幅 gloss 权重 W_GLOSS .4→.18，仅保留边缘细亮 rim；⑤ 非玄夜的喷绘 conic 彩边透明度 .55/.60→.26/.34 并略减饱和，玄夜深色保留 .92 戏剧化棱镜、玄夜浅色 .70→.46；⑥ 各预设 lens 提亮略降（浅色 bri 1.025~1.03，玄夜深 1.065、其余深 1.04）。实测：ocean 浅色截图更清透、背景蓝紫光团直接透出、侧栏/顶栏/输入框如薄玻璃；玄夜深色紫玻璃更透更薄、文字仍可读；测试后恢复 ocean 浅色。备份 client.js.bak-before-clear-core-20261226。未推送。下一步可选：背景增加可折射结构/小控件镜片化。"],["1.8.0","通透质感优化 + 全预设适配：① 降低所有玻璃底板的着色素浓度（浅色 tint 20%+60%×frost→14%+50%×frost，深色 20%+58%×frost→12%+46%×frost 且暗底 .26→.20；玄夜深色覆写从 alpha≈.60 降到 ≈.46，tint-light 调为 #ECEFFF），玻璃更清透、底下色彩透得出来；② 五套预设各自拥有专属环境光球色板与棱镜描边色板（晨雾冰青/淡紫、深海钴蓝/青绿、极光翠绿/紫红、暖昼琥珀/珊瑚、玄夜深空霓虹），非玄夜预设的 ambient ::after 也叠加四角色球；③ 镜片滤镜亮度/饱和度随预设与深浅色自适应（如玄夜深色 sat1.62/bri1.075，浅色各预设 sat1.4~1.48，深色 Aurora/Warm 降低增亮避免过曝），MutationObserver 新增监听 data-aqua-preset 与 body 的 data-ds-dark-theme 立即重生成；④ 深色模式下 Aurora/Warm 加入深色面纱（--gd-dark-veil .42/.36）与更低的深色球强度，压住霓虹背景，白字重新清晰可读；Ocean/Mist 深色保持通透；浅色与深色五预设均截图核对。另对玄夜方案的启动主题重试加了 350/900/1800ms 三次兜底（避免宿主异步恢复系统浅色）。"],["1.7.0","控制中心风格第三步 · 几何镜面高光 + 环境光跟随指针：SVG 镜片滤镜新增按圆角矩形 SDF 烘焙的 specular PNG（上表面柔和高光 + 朝上受光边的细亮 rim，screen 混合进滤镜链），头部/侧栏/输入框/弹窗各自强度；同时给主面板 ::after 增加随指针移动的径向亮斑（rAF 合并 pointermove，220px 距离衰减，CSS 变量 --gd-light-x/y/a/b），亮弧沿指针最近的边框游走，像环境光扫过轮廓。实测滤镜链 15 个原语仍约 60fps；RGB 色散、烟玻璃、彩色环境光球保持。"],["1.6.0","iOS 27 控制中心风格第二步 · RGB 三通道色散：SVG 镜片滤镜改为三通道 — 磨砂后的 backdrop 先按 R/G/B 分离（feColorMatrix 隔离，alpha 置 1 避免 screen 混合改变透明度），再以三个略有差异的 feDisplacementMap scale（红 1−0.35×色散 / 绿 1 / 蓝 1+0.35×色散；header .42、侧栏 .24、输入框 .30、dialog .22）分别折射，screen 混合后 feComposite(in=frosted) 还原原始 alpha，再做 saturate1.4/brightness1.035；实测 3-pass 仍约 60fps。给 obsidian 增加彩色环境光球（青/洋红/橙/翠绿），为暗烟玻璃提供可折射的颜色层次；增强深色下棱镜描边高光；并让 scheme:dark 预设（玄夜）在启动/热重载时重新强制深色主题，避免重载后被系统浅色还原成灰色。"],["1.5.0","iOS 27 控制中心风格第一步：新增「玄夜」深色烟玻璃预设——自动切深色主题，高饱和紫蓝流体背景（hue 258 / depth 68 / brightness 40），烟灰透明面板（近黑 tint + 60% 级 alpha），更大模糊（blur 映射 6~24px，玄夜下头部约16px/侧栏约21px/输入框约13px），更亮白镜面 rim 与更深外阴影，32~34px 大圆角；四套原预设仍可用（深海/极光在深色下同步受益）。"],["1.4.0","iOS 27 玻璃光学升级：新增 Chromium 原生 SVG 折射镜片运行时 startAquaLens——为主面板、侧栏、输入框、弹窗逐个生成圆角凸透镜位移图（Snell 折射 / IOR 1.5 / 0.4× 平滑场），在 backdrop-filter 内先磨砂再弯折、再 vibrant 与提亮，实测 60fps；材质按 iOS 27 调校：更清透的着色（20%+60% frost）、更深的暗色边缘（border .32/.62）、更亮的定向高光与内反射、更克制的 blur（6~12px 基准按尺寸缩放），新增弹窗透背折射与更清透的弹窗底板；不支持 SVG backdrop 时无缝回退 CSS frost。"],["1.3.0","玻璃材质 3.0 · 参考 Glisse（0kzh/glisse，Apple Liquid Glass）：放弃大面积高光渐变与彩虹描边，改为 Glisse 式常规玻璃——均匀着色 + 真实磨砂（blur 随模糊旋钮放大到最多 22px，saturate 1.55 / brightness 1.02）+ 0.5px 细边 + 1.22px 级左上受光、右下反光的定向边缘光；主面板、设置弹窗、菜单、消息气泡统一换用克制的新材质，投影收轻；边缘色散改为低饱和冷色细环；支持 squircle 连续圆角；焦点光晕改为白色高光细环；四套预设的染色同步改成柔和 tint。"],["1.2.2","主题预设 2.0：修正预设色相与渲染偏移不匹配（晨雾=青蓝 202°、深海=钴蓝 219°、极光=翠绿 160°、暖昼=琥珀 32°，此前四套全部偏色）；每套预设新增专属玻璃染色与强调色 token（主按钮 / 选中态 / 侧栏高亮 / 文本选区），预设按钮加色点、悬停说明与选中描边；手动调节旋钮自动切回自定义；启动时一次性修复旧版预设存下的错色数值。"],["1.2.1","修复浅色模式提示气泡（Tooltip）白字看不清：宿主气泡类名命中 [class*=bubble] 的浅色玻璃规则，导致浅色背景上仍用 #F2F7FF 浅色字。新增 role=tooltip 专用高优先级样式，恢复深海军蓝实底气泡与浅色文字，对比度约 14:1；快捷键小键帽同步配色。"],["1.2.0","全功能扩展：设置导入 / 导出 / 全部恢复默认、四套主题预设、弹层独立材质、流体画质三档、IndexedDB 自定义字体导入；reduced-motion 全链路；剩余宿主结构类名迁移至 seam 表；新增 GitHub 预览、冒烟脚本与 CI。"],["1.1.0","工程健壮性升级：宿主哈希类名统一收进 seam 表并用 data-* 属性驱动样式；设置面板新增数字输入双向同步、范围钳制、单项恢复默认与旧键迁移；流体画布加入 WebGL 上下文丢失恢复与 GPU 冷启动退避重试。"],["1.0.0","整理为可发布的完整项目：品牌与文档统一、.gitignore 与 files 白名单、dsh 清单完善；设置界面精简，更新过程只在插件详情页展示。"],["0.9.0","接入官方 plugins.detail.section 扩展槽，在插件详情页「来源信息」下方展示更新过程。"],["0.8.0","选中底衬导航扩展到顶部标签、菜单选中项与列表选项；按侧栏 / 标签栏 / 菜单容器分组，避免跨区域乱跳。"],["0.7.0","底衬加入 SVG 位移折射（feImage + feDisplacementMap，scale 32），只在动画期间启用，底衬置于文字下方不遮挡。"],["0.6.0","底衬导航重写为 liveRect 每帧追目标 + activeCleanup 单例中断，底衬放进目标行内部 z-index:-1。"],["0.5.0","触感引擎升级：软圆形柔光替代方框描边、悬停微抬、按压回弹、按压柔光涟漪；弹簧改用半隐式子步积分。"],["0.4.0","流体画布性能治理：约 240 万像素预算、页面隐藏 / 画布离屏暂停、恢复补帧、WebGL 资源与上下文释放。"],["0.3.0","主题玻璃质感成型：iOS 果冻玻璃（低模糊高饱和透射、高光带、细色散环、内发光、弹性回弹）；浅色奶玻璃与深色烟蓝玻璃双主题。"],["0.2.0","完善设置面板：玻璃模糊、磨砂、流体色相 / 深度、背景亮度、界面圆角、渲染模式与指针液态反馈。"],["0.1.0","项目初始骨架：浏览器端主题注入、流体背景、本地设置存储与基础开关。"]];
const FONT_DB_NAME = "dsh-glass-dream-fonts";
  const FONT_STORE_NAME = "fonts";
  const FONT_MAX_BYTES = 24 * 1024 * 1024;
  const ACTIVE_FONT_KEY = "dsh.ui-aqua.fontId";
  const aquaFontFaces = new Map();
  function openFontDb() {
   return new Promise(function (resolve, reject) {
    if (typeof indexedDB === "undefined") { reject(new Error("IndexedDB unavailable")); return; }
    let req;
    try { req = indexedDB.open(FONT_DB_NAME, 1); } catch (e) { reject(e); return; }
    req.onupgradeneeded = function () {
     const db = req.result;
     if (!db.objectStoreNames.contains(FONT_STORE_NAME)) db.createObjectStore(FONT_STORE_NAME, { keyPath: "id" });
    };
    req.onsuccess = function () { resolve(req.result); };
    req.onerror = function () { reject(req.error); };
   });
  }
  function fontDbRequest(mode, action) {
   return openFontDb().then(function (db) {
    return new Promise(function (resolve, reject) {
     let tx;
     try { tx = db.transaction(FONT_STORE_NAME, mode); } catch (e) { db.close(); reject(e); return; }
     const store = tx.objectStore(FONT_STORE_NAME);
     let req;
     try { req = action(store); } catch (e) { reject(e); return; }
     req.onsuccess = function () { resolve(req.result); };
     req.onerror = function () { reject(req.error); };
     tx.oncomplete = function () { db.close(); };
     tx.onerror = function () { try { db.close(); } catch (e) {} reject(tx.error); };
     tx.onabort = function () { try { db.close(); } catch (e) {} reject(tx.error); };
    });
   });
  }
  async function fontDbList() {
   try {
    const all = await fontDbRequest("readonly", function (store) { return store.getAll(); });
    return (all || []).map(function (r) { return { id: r.id, name: r.name, size: r.size, createdAt: r.createdAt }; });
   } catch (e) { return []; }
  }
  async function fontDbGet(id) {
   try { return await fontDbRequest("readonly", function (store) { return store.get(id); }); } catch (e) { return null; }
  }
  async function fontDbPut(record) {
   await fontDbRequest("readwrite", function (store) { return store.put(record); });
  }
  async function fontDbDelete(id) {
   await fontDbRequest("readwrite", function (store) { return store.delete(id); });
  }
  function fontAlias(id) { return "GlassDreamFont_" + String(id).replace(/[^a-zA-Z0-9_]/g, "_"); }
  async function aquaDeactivateFont() {
   for (const entry of aquaFontFaces.values()) {
    try { document.fonts.delete(entry); } catch (e) {}
   }
   aquaFontFaces.clear();
   document.documentElement.removeAttribute("data-aqua-user-font");
   document.documentElement.style.removeProperty("--dsh-aqua-user-font-family");
  }
  async function aquaActivateFont(id) {
   await aquaDeactivateFont();
   if (!id) { try { localStorage.removeItem(ACTIVE_FONT_KEY); } catch (e) {} return true; }
   const rec = await fontDbGet(id);
   if (!rec || !rec.data) { try { localStorage.removeItem(ACTIVE_FONT_KEY); } catch (e) {} return false; }
   const alias = fontAlias(id);
   const face = new FontFace(alias, rec.data);
   await face.load();
   document.fonts.add(face);
   aquaFontFaces.set(id, face);
   document.documentElement.style.setProperty("--dsh-aqua-user-font-family", '"' + alias + '"');
   document.documentElement.setAttribute("data-aqua-user-font", "");
   try { localStorage.setItem(ACTIVE_FONT_KEY, id); } catch (e) {}
   return true;
  }
  function AquaNumberRow(props) {
   const h = react.createElement;
   const [draft, setDraft] = react.useState(String(props.value));
   react.useEffect(function () { setDraft(String(props.value)); }, [props.value]);
   const commit = function (raw) {
    const n = Number(raw);
    if (raw.trim() === '' || !Number.isFinite(n)) { setDraft(String(props.value)); return; }
    const clamped = Math.min(props.max, Math.max(props.min, Math.round(n)));
    setDraft(String(clamped));
    props.onChange(clamped);
   };
   return h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0' } },
    h('span', { style: { width: 110, flex: '0 0 auto' } }, props.label),
    h('input', { type: 'range', min: props.min, max: props.max, step: 1, value: props.value, style: { flex: 1 }, 'aria-label': props.label, 'aria-valuetext': String(props.value) + (props.suffix || ''), 'data-aqua-setting': props.field, onChange: function (e) { props.onChange(Number(e.target.value)); } }),
    h('input', { type: 'number', min: props.min, max: props.max, step: 1, value: draft, 'data-aqua-setting': props.field + '-num', 'aria-label': props.label + ' 数值', style: { width: 62, padding: '2px 5px', borderRadius: 6, border: '1px solid var(--dsw-alias-border-l2, rgba(128,128,128,.3))', background: 'transparent', color: 'inherit', textAlign: 'right', fontSize: 12 }, onChange: function (e) { setDraft(e.target.value); }, onBlur: function (e) { commit(e.target.value); }, onKeyDown: function (e) { if (e.key === 'Enter') { commit(e.currentTarget.value); e.currentTarget.blur(); } else if (e.key === 'Escape') { setDraft(String(props.value)); e.currentTarget.blur(); } } }),
    h('span', { style: { width: 26, textAlign: 'right', opacity: .62, fontSize: 11 } }, props.suffix || ''),
    h('button', { type: 'button', title: '恢复默认', 'aria-label': props.label + ' 恢复默认', 'data-aqua-setting': 'reset-' + props.field, onClick: function () { props.onReset(); }, style: { width: 24, height: 24, lineHeight: '20px', padding: 0, borderRadius: 8, cursor: 'pointer', border: '1px solid var(--dsw-alias-border-l2, rgba(128,128,128,.28))', background: 'transparent', color: 'inherit', opacity: .7 } }, '↺')
   );
  }
  function AquaSettingsSection(props) {
			const c = props.controller;
			const useState = react.useState;
			const h = react.createElement;
			const [s, setS] = useState(function () { return c.getState(); });
			const [note, setNote] = useState('');
			const [confirmReset, setConfirmReset] = useState(false);
			const [fontState, setFontState] = useState({ fonts: [], active: '' });
			const importRef = react.useRef(null);
			const fontRef = react.useRef(null);
			if (!c) return null;
			const refresh = function () { setS(c.getState()); };
			const call = function (method, value) { c[method](value); refresh(); };
			const presetBtn = function (key, label) {
				const P = AQUA_PRESETS[key];
				const active = s.preset === key;
				const dot = (s.dark && P.accent && P.accent.base && P.accent.base.dark) ? P.accent.base.dark : P.accent.base.light;
				return h('button', { type: 'button', title: P.hint || label, 'aria-pressed': active ? 'true' : 'false', 'data-aqua-setting': 'preset-' + key, onClick: function () { call('applyPreset', key); setNote('已应用预设：' + label + (P.hint ? ' · ' + P.hint : '')); }, style: { display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 999, cursor: 'pointer', border: active ? '1px solid var(--dsw-alias-state-business-primary)' : '1px solid var(--dsw-alias-border-l2, rgba(128,128,128,.3))', background: active ? 'var(--dsw-alias-state-business-tertiary)' : 'transparent', color: 'inherit', fontSize: 12, fontWeight: active ? 600 : 400 } },
					h('span', { 'aria-hidden': 'true', style: { width: 9, height: 9, borderRadius: '50%', background: dot, boxShadow: '0 0 0 2px color-mix(in srgb, ' + dot + ' 22%, transparent)', flex: '0 0 auto' } }),
					label
				);
			};
			const exportConfig = function () {
				try {
					const blob = new Blob([JSON.stringify(c.exportSettings(), null, 2)], { type: 'application/json' });
					const url = URL.createObjectURL(blob);
					const a = document.createElement('a');
					a.href = url; a.download = 'glassdream-settings.json';
					document.body.appendChild(a); a.click(); a.remove();
					setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
					setNote('已导出配置');
				} catch (e) { setNote('导出失败'); }
			};
			const importConfig = function (e) {
				const file = e.target.files && e.target.files[0];
				if (!file) return;
				const reader = new FileReader();
				reader.onload = function () {
					const result = c.importSettings(String(reader.result || ''));
					refresh();
					setNote(result && result.error ? result.error : '已导入 ' + result.applied + ' 项' + (result.ignored ? '，忽略 ' + result.ignored + ' 项' : ''));
				};
				reader.onerror = function () { setNote('读取配置失败'); };
				reader.readAsText(file);
				e.target.value = '';
			};
			const qualityBtn = function (label, value) {
				return h('button', { type: 'button', 'aria-pressed': s.fluidQuality === value ? 'true' : 'false', 'data-aqua-setting': 'fluidQuality-' + value, onClick: function () { call('setFluidQuality', value); }, style: { padding: '3px 12px', borderRadius: 8, cursor: 'pointer', border: '1px solid var(--dsw-alias-border-l2, rgba(128,128,128,.3))', background: s.fluidQuality === value ? 'var(--dsw-alias-state-business-tertiary)' : 'transparent', color: 'inherit', fontSize: 12 } }, label);
			};
			const refreshFonts = function () {
				if (typeof c.listFonts !== 'function') return;
				c.listFonts().then(function (res) { setFontState(res || { fonts: [], active: '' }); }, function () {});
			};
			react.useEffect(function () { refreshFonts(); }, []);
			const importFontFile = function (e) {
				const file = e.target.files && e.target.files[0];
				if (!file) return;
				setNote('正在导入字体…');
				c.importFont(file).then(function (res) {
					if (e.target) e.target.value = '';
					refreshFonts();
					setNote(res && res.error ? res.error : '已导入字体：' + (res && res.name ? res.name : ''));
				}, function () { setNote('字体导入失败'); });
			};
			const useFont = function (id, name) {
				c.useFont(id).then(function (res) {
					refreshFonts();
					setNote(res && res.error ? res.error : (id ? '已应用字体：' + name : '已切回默认字体'));
				}, function () { setNote('字体切换失败'); });
			};
			const removeFont = function (id) {
				c.removeFont(id).then(function () { refreshFonts(); setNote('已删除字体'); }, function () { setNote('删除字体失败'); });
			};
			const group = function (title) {
				return h('div', { style: { margin: '10px 0 0', paddingTop: 8, borderTop: '1px solid var(--dsw-alias-border-l1, rgba(128,128,128,.25))', fontSize: 12, fontWeight: 600, letterSpacing: '.02em', opacity: .72 } }, title);
			};
			const row = function (label, field, method, min, max, suffix) {
				return h(AquaNumberRow, { key: field, label: label, field: field, min: min, max: max, suffix: suffix || '', value: s[field], onChange: function (v) { call(method, v); }, onReset: function () { call('resetSetting', field); } });
			};
			const toggle = function (label, field, method) {
				return h('label', { key: field, style: { display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0', cursor: 'pointer' } },
					h('input', { type: 'checkbox', checked: !!s[field], 'data-aqua-setting': field, onChange: function (e) { call(method, e.target.checked); } }),
					h('span', null, label)
				);
			};
			const modeBtn = function (label, mode) {
				return h('button', { type: 'button', 'aria-pressed': s.mode === mode ? 'true' : 'false', 'data-aqua-setting': 'mode-' + mode, onClick: function () { call('setMode', mode); }, style: { padding: '4px 14px', borderRadius: 8, cursor: 'pointer', border: '1px solid var(--dsw-alias-border-l2)', background: s.mode === mode ? 'var(--dsw-alias-state-business-tertiary)' : 'transparent', color: 'inherit' } }, label);
			};
			return h('div', { 'data-aqua-settings': '', style: { display: 'flex', flexDirection: 'column', gap: 6, padding: '6px 0', maxWidth: 720 } },
				h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 } },
					h('strong', { style: { fontSize: 16 } }, 'GlassDream 璃梦'),
					h('button', { type: 'button', 'data-aqua-setting': 'enabled', onClick: function () { call('setEnabled', !s.enabled); }, style: { padding: '4px 16px', borderRadius: 999, cursor: 'pointer', border: '1px solid var(--dsw-alias-border-l2)', background: s.enabled ? 'var(--dsw-alias-state-business-tertiary)' : 'transparent', color: 'inherit' } }, s.enabled ? '已开启' : '已关闭')
				),
				h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, padding: '2px 0', flexWrap: 'wrap' } },
					h('span', { style: { width: 110 } }, '主题预设'),
					...Object.keys(AQUA_PRESETS).map(function (key) { return presetBtn(key, AQUA_PRESETS[key].label); })
				),
				group('玻璃材质'),
				row('玻璃模糊', 'blur', 'setBlur', 0, 40, 'px'),
				row('玻璃磨砂', 'frost', 'setFrost', 0, 100, ''),
				group('流体与背景'),
				row('流体色相', 'fluidHue', 'setFluidHue', 0, 360, '°'),
				row('流体深度', 'fluidDepth', 'setFluidDepth', 0, 100, ''),
				row('背景亮度', 'bgBrightness', 'setBgBrightness', 0, 100, ''),
				group('界面与交互'),
				row('界面圆角', 'radius', 'setRadius', 8, 28, 'px'),
				h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0' } },
					h('span', { style: { width: 110 } }, '渲染模式'),
					modeBtn('悬浮卡片', 'mica'),
					modeBtn('兼容模式', 'compat')
				),
				h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '4px 18px', paddingTop: 4 } },
					toggle('指针液态反馈（悬停/按压/回弹）', 'pointerFx', 'setPointerFx'),
					toggle('灵动岛 / 任务状态', 'taskIsland', 'setTaskIsland'),
				),
				s.pointerFx ? row('触感力度', 'pointerStrength', 'setPointerStrength', 0, 200, '%') : null,
				h('details', { key: 'advanced', style: { marginTop: 4, paddingTop: 4, borderTop: '1px solid var(--dsw-alias-border-l1, rgba(128,128,128,.25))' } },
					h('summary', { style: { cursor: 'pointer', fontSize: 12, opacity: .8, padding: '4px 0' } }, '弹层材质 / 流体画质'),
					row('弹层不透明度', 'menuOpacity', 'setMenuOpacity', 30, 100, '%'),
					row('弹层模糊', 'menuBlur', 'setMenuBlur', 0, 40, 'px'),
					h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0' } },
						h('span', { style: { width: 110 } }, '流体画质'),
						qualityBtn('自动', 'auto'),
						qualityBtn('省电', 'saver'),
						qualityBtn('高画质', 'high')
					)
				),
				h('details', { key: 'fonts', style: { marginTop: 4, paddingTop: 4, borderTop: '1px solid var(--dsw-alias-border-l1, rgba(128,128,128,.25))' } },
					h('summary', { style: { cursor: 'pointer', fontSize: 12, opacity: .8, padding: '4px 0' } }, '自定义字体'),
					h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0', flexWrap: 'wrap' } },
						h('span', { style: { width: 110 } }, '界面字体'),
						h('button', { type: 'button', 'data-aqua-setting': 'font-import', onClick: function () { if (fontRef.current) fontRef.current.click(); }, style: { padding: '4px 12px', borderRadius: 8, cursor: 'pointer', border: '1px solid var(--dsw-alias-border-l2, rgba(128,128,128,.3))', background: 'transparent', color: 'inherit', fontSize: 12 } }, '导入字体文件'),
						h('input', { ref: fontRef, type: 'file', accept: '.ttf,.otf,.woff,.woff2', style: { display: 'none' }, onChange: importFontFile }),
						h('button', { type: 'button', 'data-aqua-setting': 'font-default', onClick: function () { useFont('', ''); }, style: { padding: '4px 12px', borderRadius: 8, cursor: 'pointer', border: '1px solid var(--dsw-alias-border-l2, rgba(128,128,128,.3))', background: 'transparent', color: 'inherit', fontSize: 12 } }, '使用默认字体')
					),
					fontState.fonts.length === 0
						? h('div', { style: { paddingLeft: 118, fontSize: 12, opacity: .55 } }, '尚未导入字体（支持 ttf / otf / woff / woff2，单个不超过 24MB）')
						: h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, paddingLeft: 118, fontSize: 12 } },
							...fontState.fonts.map(function (font) {
								const active = fontState.active === font.id;
								return h('div', { key: font.id, style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
									h('button', { type: 'button', 'data-aqua-setting': 'font-use-' + font.id, onClick: function () { useFont(font.id, font.name); }, style: { padding: '2px 10px', borderRadius: 999, cursor: 'pointer', border: '1px solid var(--dsw-alias-border-l2, rgba(128,128,128,.3))', background: active ? 'var(--dsw-alias-state-business-tertiary)' : 'transparent', color: 'inherit', fontSize: 12 } }, (active ? '✓ ' : '') + font.name),
									h('span', { style: { opacity: .5 } }, Math.max(1, Math.round(font.size / 1024)) + ' KB'),
									h('button', { type: 'button', 'data-aqua-setting': 'font-remove-' + font.id, title: '删除字体', onClick: function () { removeFont(font.id); }, style: { padding: '2px 8px', borderRadius: 8, cursor: 'pointer', border: '1px solid var(--dsw-alias-border-l2, rgba(128,128,128,.3))', background: 'transparent', color: 'inherit', fontSize: 11, opacity: .7 } }, '删除')
								);
							})
						)
				),
				h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', paddingTop: 8, borderTop: '1px solid var(--dsw-alias-border-l1, rgba(128,128,128,.25))' } },
					h('button', { type: 'button', 'data-aqua-setting': 'export', onClick: exportConfig, style: { padding: '4px 12px', borderRadius: 8, cursor: 'pointer', border: '1px solid var(--dsw-alias-border-l2, rgba(128,128,128,.3))', background: 'transparent', color: 'inherit', fontSize: 12 } }, '导出配置'),
					h('button', { type: 'button', 'data-aqua-setting': 'import', onClick: function () { if (importRef.current) importRef.current.click(); }, style: { padding: '4px 12px', borderRadius: 8, cursor: 'pointer', border: '1px solid var(--dsw-alias-border-l2, rgba(128,128,128,.3))', background: 'transparent', color: 'inherit', fontSize: 12 } }, '导入配置'),
					h('input', { ref: importRef, type: 'file', accept: '.json,application/json', style: { display: 'none' }, onChange: importConfig }),
					h('button', { type: 'button', 'data-aqua-setting': 'reset-all', onClick: function () { if (!confirmReset) { setConfirmReset(true); setNote('再点一次「全部恢复默认」确认（3 秒内有效）'); setTimeout(function () { setConfirmReset(false); }, 3000); return; } setConfirmReset(false); c.resetAll(); refresh(); setNote('已全部恢复默认'); }, style: { padding: '4px 12px', borderRadius: 8, cursor: 'pointer', border: '1px solid var(--dsw-alias-border-l2, rgba(128,128,128,.3))', background: confirmReset ? 'var(--dsw-alias-state-business-tertiary)' : 'transparent', color: 'inherit', fontSize: 12 } }, confirmReset ? '再点一次确认' : '全部恢复默认'),
					note ? h('span', { role: 'status', 'aria-live': 'polite', style: { fontSize: 12, opacity: .75 } }, note) : null
				)
			);
		}
function startAquaNavUnderlay() {
   const STYLE_ID = "dsh-aqua-nav-underlay";
   const FILTER_ID = "gd-nav-lens-warp";
   const ACTIVE = "[data-dsh-sidebar-col] [aria-current='page'], [data-dsh-sidebar-col] [role='treeitem'][aria-selected='true'], [role='treeitem'][aria-selected='true'], [role='tab'][aria-selected='true'], [role='menuitemradio'][aria-checked='true'], [role='menuitemcheckbox'][aria-checked='true'], [role='option'][aria-selected='true']";
   const SLIDE = { omega: 18, zeta: 0.84 };
   let style = document.getElementById(STYLE_ID);
   if (!style) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    document.head.appendChild(style);
   }
   style.textContent = "html[data-dsh-aqua] [data-gd-nav-target]{position:relative!important;isolation:isolate!important;z-index:0!important;overflow:visible!important;background:transparent!important;box-shadow:none!important;border-color:transparent!important}html[data-dsh-aqua] .gd-nav-underlay{position:absolute;z-index:-1;pointer-events:none;box-sizing:border-box;border-radius:999px;opacity:1;backdrop-filter:blur(calc(var(--dsh-aqua-blur,20px) * .5)) saturate(160%);-webkit-backdrop-filter:blur(calc(var(--dsh-aqua-blur,20px) * .5)) saturate(160%)}html[data-dsh-aqua] .gd-nav-underlay[data-fallback]{background:linear-gradient(135deg,rgba(255,255,255,.55),rgba(225,240,255,.28));border:1px solid rgba(255,255,255,.65);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 -1px 0 rgba(255,255,255,.32),0 6px 16px rgba(19,45,83,.14)}html[data-dsh-aqua] body[data-ds-dark-theme] .gd-nav-underlay[data-fallback]{background:linear-gradient(135deg,rgba(130,180,240,.24),rgba(70,110,170,.14));border-color:rgba(180,220,255,.20);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 -1px 0 rgba(140,190,255,.10),0 8px 18px rgba(0,3,12,.35)}html[data-dsh-aqua] .gd-nav-underlay[data-warp='1']{backdrop-filter:url(#gd-nav-lens-warp) blur(.2px) saturate(190%) brightness(1.05) contrast(1.03)!important;-webkit-backdrop-filter:url(#gd-nav-lens-warp) blur(.2px) saturate(190%) brightness(1.05) contrast(1.03)!important}"
   const clamp = function (n, lo, hi) { return Math.min(hi, Math.max(lo, n)); };
   const stepSpring = function (st, target, spring, dt) {
    const steps = Math.max(1, Math.ceil(dt / 0.004));
    const h = dt / steps;
    const k = spring.omega * spring.omega;
    const c = 2 * spring.zeta * spring.omega;
    for (let i = 0; i < steps; i += 1) {
     const a = -k * (st.x - target) - c * st.v;
     st.v += a * h;
     st.x += st.v * h;
    }
   };
   const liveRect = function (el, fallback) {
    if (!el || !el.isConnected) return fallback || null;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return fallback || null;
    return { left: r.left, top: r.top, width: r.width, height: r.height };
   };
   const visible = function (el) { const r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2 && getComputedStyle(el).visibility !== "hidden"; };
   const current = function () { return Array.from(document.querySelectorAll(ACTIVE)).filter(visible); };
   let activeCleanup = null;
   let lastRect = null;
let lensReady = null;
   let lensSvg = null;
   const ensureLensFilter = function () {
    if (lensReady !== null) return lensReady;
    try {
     if (document.getElementById(FILTER_ID) !== null) { lensReady = true; return true; }
     const size = 96;
     const canvas = document.createElement("canvas");
     canvas.width = size;
     canvas.height = size;
     const c = canvas.getContext("2d");
     if (c === null) { lensReady = false; return false; }
     const img = c.createImageData(size, size);
     for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
      const u = (x + 0.5) / size * 2 - 1;
      const v = (y + 0.5) / size * 2 - 1;
      const bend = 0.42 * Math.pow(Math.min(1, Math.hypot(u, v)), 1.7);
      const i = (y * size + x) * 4;
      img.data[i] = Math.round(clamp(0.5 - u * bend * 0.5, 0, 1) * 255);
      img.data[i + 1] = Math.round(clamp(0.5 - v * bend * 0.5, 0, 1) * 255);
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
     }
     c.putImageData(img, 0, 0);
     const href = canvas.toDataURL("image/png");
     const ns = "http://www.w3.org/2000/svg";
     const svg = document.createElementNS(ns, "svg");
     svg.setAttribute("width", "0");
     svg.setAttribute("height", "0");
     svg.setAttribute("aria-hidden", "true");
     svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
     const defs = document.createElementNS(ns, "defs");
     const filter = document.createElementNS(ns, "filter");
     filter.setAttribute("id", FILTER_ID);
     filter.setAttribute("x", "-5%");
     filter.setAttribute("y", "-8%");
     filter.setAttribute("width", "110%");
     filter.setAttribute("height", "116%");
     filter.setAttribute("color-interpolation-filters", "sRGB");
     const feImage = document.createElementNS(ns, "feImage");
     feImage.setAttribute("href", href);
     feImage.setAttribute("x", "0");
     feImage.setAttribute("y", "0");
     feImage.setAttribute("width", "100%");
     feImage.setAttribute("height", "100%");
     feImage.setAttribute("preserveAspectRatio", "none");
     feImage.setAttribute("result", "map");
     const feDisplace = document.createElementNS(ns, "feDisplacementMap");
     feDisplace.setAttribute("in", "SourceGraphic");
     feDisplace.setAttribute("in2", "map");
     feDisplace.setAttribute("scale", "32");
     feDisplace.setAttribute("xChannelSelector", "R");
     feDisplace.setAttribute("yChannelSelector", "G");
     filter.append(feImage, feDisplace);
     defs.append(filter);
     svg.append(defs);
     document.body.appendChild(svg);
     lensSvg = svg;
     lensReady = true;
     return true;
    } catch (e) {
     lensReady = false;
     return false;
    }
   };
   const snapshotPill = function (el, u) {
    let cs;
    try { cs = getComputedStyle(el); } catch (e) { return; }
    const hasBg = (cs.backgroundImage && cs.backgroundImage !== "none") || (cs.backgroundColor && cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent");
    const hasShadow = cs.boxShadow && cs.boxShadow !== "none";
    if (!hasBg && !hasShadow) { u.setAttribute("data-fallback", ""); return; }
    u.style.backgroundImage = cs.backgroundImage;
    u.style.backgroundColor = cs.backgroundColor;
    u.style.borderTopWidth = cs.borderTopWidth;
    u.style.borderRightWidth = cs.borderRightWidth;
    u.style.borderBottomWidth = cs.borderBottomWidth;
    u.style.borderLeftWidth = cs.borderLeftWidth;
    u.style.borderStyle = cs.borderStyle;
    u.style.borderColor = cs.borderColor;
    u.style.boxShadow = cs.boxShadow;
    u.style.borderRadius = cs.borderRadius && cs.borderRadius !== "0px" ? cs.borderRadius : "999px";
    if (cs.backdropFilter && cs.backdropFilter !== "none") u.style.backdropFilter = cs.backdropFilter;
   };
   const play = function (fromRect, toEl) {
    if (!document.documentElement.hasAttribute("data-dsh-aqua")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let toRect = liveRect(toEl);
    if (!fromRect || !toRect) return;
    activeCleanup && activeCleanup();
    const u = document.createElement("span");
    u.className = "gd-nav-underlay";
    u.setAttribute("aria-hidden", "true");
    if (ensureLensFilter()) u.setAttribute("data-warp", "1");
    snapshotPill(toEl, u);
    toEl.setAttribute("data-gd-nav-target", "");
    toEl.appendChild(u);
    const cx = { x: fromRect.left + fromRect.width / 2, v: 0 };
    const cy = { x: fromRect.top + fromRect.height / 2, v: 0 };
    const w = { x: fromRect.width, v: 0 };
    const h = { x: fromRect.height, v: 0 };
    let raf = 0;
    let finished = false;
    let settled = false;
    let startedAt = 0;
    let last = 0;
    let endTimer = 0;
    let hardStop = 0;
    let arrived = false;
    const paint = function () {
     const bx = toRect.left + (toEl.clientLeft || 0);
     const by = toRect.top + (toEl.clientTop || 0);
     u.style.left = (cx.x - w.x / 2 - bx) + "px";
     u.style.top = (cy.x - h.x / 2 - by) + "px";
     u.style.width = Math.max(1, w.x) + "px";
     u.style.height = Math.max(1, h.x) + "px";
    };
    const cleanup = function () {
     if (finished) return;
     finished = true;
     window.cancelAnimationFrame(raf);
     window.clearTimeout(endTimer);
     window.clearTimeout(hardStop);
     u.remove();
     toEl.removeAttribute("data-gd-nav-target");
     if (activeCleanup === cleanup) activeCleanup = null;
    };
    activeCleanup = cleanup;
    const finishTravel = function () {
     if (settled || finished) return;
     settled = true;
     window.cancelAnimationFrame(raf);
     const r = liveRect(toEl, toRect);
     toRect = r;
     if (r) {
      u.style.left = (-(toEl.clientLeft || 0)) + "px";
      u.style.top = (-(toEl.clientTop || 0)) + "px";
      u.style.width = r.width + "px";
      u.style.height = r.height + "px";
     }
     endTimer = window.setTimeout(cleanup, 70);
    };
    const tick = function (now) {
     if (finished || settled) return;
     if (startedAt === 0) { startedAt = now; last = now; }
     const dt = Math.min(0.032, Math.max(0.001, (now - last) / 1000));
     last = now;
     const r = liveRect(toEl, toRect);
     if (r) toRect = r;
     const toCx = toRect.left + toRect.width / 2;
     const toCy = toRect.top + toRect.height / 2;
     const dist = Math.hypot(cx.x - toCx, cy.x - toCy);
     const threshold = Math.max(1.4, Math.min(toRect.width, toRect.height) * 0.05);
     if (!arrived && dist <= threshold) arrived = true;
     stepSpring(cx, toCx, SLIDE, dt);
     stepSpring(cy, toCy, SLIDE, dt);
     stepSpring(w, toRect.width, SLIDE, dt);
     stepSpring(h, toRect.height, SLIDE, dt);
     paint();
     const posCalm = Math.abs(cx.x - toCx) < 0.15 && Math.abs(cy.x - toCy) < 0.15 && Math.abs(w.x - toRect.width) < 0.15 && Math.abs(h.x - toRect.height) < 0.15;
     const velCalm = Math.abs(cx.v) + Math.abs(cy.v) + Math.abs(w.v) + Math.abs(h.v) < 0.6;
     if ((arrived && posCalm && velCalm) || now - startedAt > 1200) { finishTravel(); return; }
     raf = window.requestAnimationFrame(tick);
    };
    paint();
    raf = window.requestAnimationFrame(tick);
    hardStop = window.setTimeout(function () { if (!finished) finishTravel(); }, 1400);
    window.setTimeout(function () { cleanup(); }, 3000);
   };
   const groupOf = function (el) {
    const side = el.closest("[data-dsh-sidebar-col]");
    if (side !== null) return side;
    const tabs = el.closest("[role='tablist']");
    if (tabs !== null) return tabs;
    const menu = el.closest("[role='menu'], [role='listbox']");
    if (menu !== null) return menu;
    return el.parentElement || document.body;
   };
   const groupStates = new Map();
   for (const el of current()) {
    const g = groupOf(el);
    let st = groupStates.get(g);
    if (!st) { st = { active: new Set(), lastRect: null }; groupStates.set(g, st); }
    st.active.add(el);
    if (!st.lastRect) st.lastRect = liveRect(el);
   }
   let frame = 0;
   const check = function () {
    frame = 0;
    if (!document.documentElement.hasAttribute("data-dsh-aqua")) return;
    const now = current();
    const byGroup = new Map();
    for (const el of now) {
     const g = groupOf(el);
     let arr = byGroup.get(g);
     if (!arr) { arr = []; byGroup.set(g, arr); }
     arr.push(el);
    }
    for (const [g, st] of Array.from(groupStates.entries())) {
     if (!byGroup.has(g)) st.active = new Set();
    }
    for (const [g, list] of byGroup) {
     let st = groupStates.get(g);
     if (!st) { st = { active: new Set(), lastRect: null }; groupStates.set(g, st); }
     const nowSet = new Set(list);
     const fresh = list.filter(function (el) { return !st.active.has(el); });
     const removed = Array.from(st.active).filter(function (el) { return !nowSet.has(el); });
     st.active = nowSet;
     if (fresh.length === 0) continue;
     const target = fresh[fresh.length - 1];
     const removedEl = removed.find(function (el) { return el.isConnected; });
     const fromRect = removedEl !== undefined ? liveRect(removedEl) : st.lastRect;
     const toRect = liveRect(target);
     if (fromRect && toRect) { play(fromRect, target); st.lastRect = toRect; }
    }
   };
   const schedule = function () { if (frame === 0) frame = window.requestAnimationFrame(check); };
   const onPointerDown = function (event) {
    const t = event.target;
    if (!(t instanceof Element)) return;
    for (const st of groupStates.values()) {
     for (const el of st.active) {
      if (!el.isConnected) continue;
      const r = liveRect(el);
      if (r) { st.lastRect = r; break; }
     }
    }
   };
   document.addEventListener("pointerdown", onPointerDown, true);
   const observer = new MutationObserver(function (records) {
    for (const record of records) if (record.type === "attributes" && (record.attributeName === "aria-selected" || record.attributeName === "aria-current" || record.attributeName === "aria-checked" || record.attributeName === "data-dsh-sidebar-col")) { schedule(); return; }
   });
   observer.observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ["aria-selected", "aria-current", "aria-checked", "data-dsh-sidebar-col"] });
   return function () {
    observer.disconnect();
    document.removeEventListener("pointerdown", onPointerDown, true);
    if (frame !== 0) window.cancelAnimationFrame(frame);
    activeCleanup && activeCleanup();
    if (lensSvg && lensSvg.parentNode) lensSvg.parentNode.removeChild(lensSvg);
    lensSvg = null;
    lensReady = null;
    const st = document.getElementById(STYLE_ID);
    if (st) st.remove();
   };
  }
  		function AquaPluginDetailChangelog(props) {
   const subject = props && props.subject;
   if (!subject || !subject.pkg || subject.pkg.name !== "dsh-glass-dream") return null;
   if (subject.kind !== "bundle" && subject.kind !== "row") return null;
   const h = react.createElement;
   const version = subject.pkg.version || "1.2.0";
   return h("section", { "data-gd-plugin-changelog": "", style: { display: "flex", flexDirection: "column", gap: 10, paddingTop: 14, borderTop: "1px solid var(--dsw-alias-border-l1, rgba(128,128,128,.25))" } },
    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 } },
     h("h4", { style: { margin: 0, fontSize: 14, fontWeight: 600, color: "inherit" } }, "更新过程"),
     h("span", { style: { flex: "0 0 auto", fontSize: 11, opacity: .62 } }, "当前 " + version)
    ),
    h("div", { "data-gd-plugin-changelog-list": "", style: { display: "flex", flexDirection: "column", gap: 7, maxHeight: 320, overflowY: "auto", paddingRight: 8, fontSize: 12, lineHeight: 1.6 } },
     ...AQUA_CHANGELOG.map(function (item) {
      return h("div", { key: item[0], style: { display: "grid", gridTemplateColumns: "104px minmax(0, 1fr)", gap: 10, alignItems: "start" } },
       h("span", { style: { fontWeight: 600, opacity: .85, whiteSpace: "nowrap" } }, item[0]),
       h("span", { style: { opacity: .78, overflowWrap: "anywhere" } }, item[1])
      );
     })
    )
   );
  }
  /**
  * iOS 27 Liquid Glass lens pass (learned from 0kzh/glisse, ccl125/liquid-glass,
  * Meapri/liquid-glass-web). Chromium-only: an SVG feDisplacementMap inside
  * backdrop-filter bends the real backdrop at the rim (Snell refraction through
  * a convex squircle lens), after a Gaussian frost and before saturation and a
  * gentle light lift. If the platform or accessibility settings say no, the CSS
  * frost from startAquaExtras stays in charge.
  */
  function startAquaLens() {
    const noop = function () {};
    try {
      if (typeof document === "undefined" || !document.body) return noop;
      if (typeof CSS === "undefined" || typeof CSS.supports !== "function") return noop;
      if (!CSS.supports("backdrop-filter", "url(#gd-lens-probe)")) return noop;
      /* Note: do not bail out on prefers-reduced-transparency here — Windows reports it whenever system transparency effects are off, yet the user explicitly enabled this glass theme. */
      const NS = "http://www.w3.org/2000/svg";
      const HOST_ID = "gd-lens-defs";
      const oldHost = document.getElementById(HOST_ID);
      if (oldHost) oldHost.remove();
      const host = document.createElementNS(NS, "svg");
      host.setAttribute("id", HOST_ID);
      host.setAttribute("aria-hidden", "true");
      host.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;";
      const defs = document.createElementNS(NS, "defs");
      host.appendChild(defs);
      document.body.appendChild(host);

      const TARGET_SELECTOR = 'header, [data-composer-card], [role="dialog"]';
      const entries = new Map();
      const mapCache = new Map();
      let nextId = 1;
      let disposed = false;
      let syncQueued = false;
      let regenTimer = 0;
      let ro = null;
      let pointerX = -9999, pointerY = -9999, pointerFrame = 0;

      function readBlurKnob() {
        try {
          const raw = getComputedStyle(document.documentElement).getPropertyValue("--dsh-aqua-blur");
          const n = parseFloat(raw);
          return Number.isFinite(n) ? n : 20;
        } catch (e) { return 20; }
      }

      /** Per-surface optics: bar = quiet lens + robust frost; panel/sidebar = thicker lens; composer = card. */
      function lensProfile(el, w, h) {
        const short = Math.min(w, h);
        const knob = readBlurKnob();
        const baseBlur = Math.max(0, Math.min(18, (knob - 32) * 0.25));
        let thickness = 30, refractory = 24, blur = baseBlur, minScale = 0.55, ref = 200;
        if (el.tagName === "HEADER") {
          thickness = 30; refractory = Math.max(10, Math.min(22, short * 0.2)); minScale = 0.62; ref = 150;
        } else if (el.hasAttribute("data-dsh-sidebar-col")) {
          thickness = 40; refractory = Math.max(12, Math.min(38, short * 0.135)); minScale = 0.6; ref = 260;
        } else if (el.getAttribute("role") === "dialog") {
          thickness = 34; refractory = Math.max(14, Math.min(34, short * 0.16)); minScale = 0.56; ref = 220; blur = baseBlur * 1.05;
        } else {
          thickness = 36; refractory = Math.max(12, Math.min(30, short * 0.26)); minScale = 0.52; ref = 160;
        }
        blur *= Math.max(minScale, Math.min(1, short / ref));
        blur = Math.min(blur, short * 0.12);
        const chromatic = el.tagName === "HEADER" ? 0.16 : el.hasAttribute("data-dsh-sidebar-col") ? 0.10 : el.getAttribute("role") === "dialog" ? 0.10 : 0.12;
        const specular = el.tagName === "HEADER" ? 0.22 : el.hasAttribute("data-dsh-sidebar-col") ? 0.20 : el.getAttribute("role") === "dialog" ? 0.22 : 0.22;
        /* adapt the backdrop finish to the active preset + scheme so every theme keeps a vivid, clear centre */
        let preset = "", dark = false;
        try { preset = document.documentElement.getAttribute("data-aqua-preset") || ""; dark = document.body.hasAttribute("data-ds-dark-theme"); } catch (e) {}
        let sat = 1, bri = 1; void preset; void dark;
        return { thickness: thickness, refraction: Math.round(refractory * 10) / 10, blur: Math.round(blur * 100) / 100, saturate: sat, brightness: bri, chromatic: chromatic, specular: specular };
      }

      /**
      * Rasterise the displacement field: one smooth convex lens over a rounded
      * box (Meapri/liquid-glass-web SurfaceField model, MIT). R encodes x shift,
      * G encodes y shift, neutral 128. Low-res (0.4x) because feImage bilinearly
      * upscales the smooth field; the pad lets the rim sample beyond the box.
      */
      function buildLensMap(w, h, radius, refraction, thickness) {
        const key = [Math.round(w), Math.round(h), Math.round(radius), Math.round(refraction * 10), Math.round(thickness)].join("|");
        const hit = mapCache.get(key);
        if (hit) return hit;
        const S = 0.4;
        const iw = Math.max(2, Math.round(w * S));
        const ih = Math.max(2, Math.round(h * S));
        const r = Math.max(0, Math.min(Math.min(iw, ih) / 2, radius * S));
        const padCss = Math.max(8, Math.ceil(refraction));
        const pad = Math.ceil(padCss * S);
        const tw = iw + pad * 2;
        const th = ih + pad * 2;
        const canvas = document.createElement("canvas");
        canvas.width = tw; canvas.height = th;
        const ctx = canvas.getContext("2d");
        if (!ctx) return "";
        const image = ctx.createImageData(tw, th);
        const data = image.data;
        const cx = pad + iw / 2, cy = pad + ih / 2;
        const halfW = iw / 2, halfH = ih / 2;
        const innerW = Math.max(0, halfW - r), innerH = Math.max(0, halfH - r);
        const depth = Math.min(iw, ih) / 2 * 1.95 * Math.max(0.3, Math.min(1.6, thickness / 30));
        const K = 1.15, CLAMP = 8.5, ETA = 1 / 1.5, GAIN = 1.7;
        const heightAt = function (px, py) {
          let u = (px - cx) / halfW, v = (py - cy) / halfH;
          u = u < -1 ? -1 : u > 1 ? 1 : u;
          v = v < -1 ? -1 : v > 1 ? 1 : v;
          const base = (1 - u * u) * (1 - v * v);
          return depth * (1 - Math.pow(1 - base, K));
        };
        for (let y = 0; y < th; y++) {
          const py = y + 0.5;
          for (let x = 0; x < tw; x++) {
            const px = x + 0.5;
            const i = (y * tw + x) * 4;
            const adx = Math.abs(px - cx), ady = Math.abs(py - cy);
            const dx = halfW - adx, dy = halfH - ady;
            let qx = 0, qy = 0;
            let inside = dx > 0 && dy > 0;
            if (inside) {
              qx = adx - innerW; qy = ady - innerH;
              if (qx > 0 && qy > 0) {
                const d = Math.sqrt(qx * qx + qy * qy);
                if (d > r) inside = false;
              }
            }
            if (!inside) { data[i] = 128; data[i + 1] = 128; data[i + 2] = 128; data[i + 3] = 255; continue; }
            const eps = 0.5;
            let gx = (heightAt(px + eps, py) - heightAt(px - eps, py)) / (2 * eps);
            let gy = (heightAt(px, py + eps) - heightAt(px, py - eps)) / (2 * eps);
            const gl = Math.sqrt(gx * gx + gy * gy);
            if (gl > CLAMP) { const sc = CLAMP / gl; gx *= sc; gy *= sc; }
            const len = Math.sqrt(gx * gx + gy * gy + 1);
            const nx = -gx / len, ny = -gy / len, nz = 1 / len;
            const dot = -nz;
            const kk = 1 - ETA * ETA * (1 - dot * dot);
            let fx = 0, fy = 0;
            if (kk >= 0) {
              const cc = ETA * dot + Math.sqrt(kk);
              // codex-prism / liquid-glass: centre strictly neutral, refraction only within a <=16px bevel band
              const bevel = Math.min(14, r * 0.85, ih * 0.20);
              const cornerD = (qx > 0 && qy > 0) ? Math.max(0, r - Math.sqrt(qx * qx + qy * qy)) : Math.min(dx, dy);
              const edgeDist = Math.min(dx, dy, cornerD);
              const edgeFactor = Math.max(0, Math.min(1, edgeDist / bevel));
              const bend = (1 - edgeFactor) * (1 - edgeFactor);
              fx = -cc * nx * GAIN * 1.15 * bend; fy = -cc * ny * GAIN * 1.15 * bend;
            }
            data[i] = Math.max(1, Math.min(255, Math.round(128 + fx * 127)));
            data[i + 1] = Math.max(1, Math.min(255, Math.round(128 + fy * 127)));
            data[i + 2] = 128; data[i + 3] = 255;
          }
        }
        ctx.putImageData(image, 0, 0);
        let url = "";
        try { url = canvas.toDataURL("image/png"); } catch (e) { url = ""; }
        if (mapCache.size > 24) mapCache.clear();
        mapCache.set(key, url);
        return url;
      }

      /** Bake a geometry specular highlight map: white gloss on the upper surface + a
      *  thin bright rim where the rounded-rect edge faces the top-left key light
      *  (Meapri/liquid-glass-web MapRaster model, MIT). Alpha carries intensity. */
      function buildSpecularMap(w, h, radius, intensity) {
        const key = ["spec", Math.round(w), Math.round(h), Math.round(radius), Math.round(intensity * 100)].join("|");
        const hit = mapCache.get(key);
        if (hit) return hit;
        const W = Math.max(2, Math.round(w)), H = Math.max(2, Math.round(h));
        const r = Math.max(0, Math.min(Math.min(W, H) / 2, radius));
        const canvas = document.createElement("canvas");
        canvas.width = W; canvas.height = H;
        const ctx = canvas.getContext("2d");
        if (!ctx) return "";
        const image = ctx.createImageData(W, H);
        const data = image.data;
        const cx = W / 2, cy = H / 2, halfW = W / 2, halfH = H / 2;
        const innerW = Math.max(0, halfW - r), innerH = Math.max(0, halfH - r);
        const lineW = Math.min(2, Math.max(1, r * 0.4));
        const PRIMARY_EXP = 3, W_PRIMARY = 0.42, W_RIM = 0.10, GAIN = 255, W_GLOSS = 0, GLOSS_CX = 0, GLOSS_CY = -0.9, GLOSS_RADIUS = 0.6, GLOSS_EXP = 1.95;
        const sdf = function (px, py) {
          const adx = Math.abs(px - cx), ady = Math.abs(py - cy);
          const dx = halfW - adx, dy = halfH - ady;
          if (dx <= 0 || dy <= 0) return 0;
          const qx = adx - innerW, qy = ady - innerH;
          if (qx > 0 && qy > 0) { const d = Math.sqrt(qx * qx + qy * qy); return d > r ? 0 : r - d; }
          return Math.min(dx, dy);
        };
        for (let y = 0; y < H; y++) {
          const py = y + 0.5;
          for (let x = 0; x < W; x++) {
            const px = x + 0.5;
            const d = sdf(px, py);
            if (d <= 0) continue;
            const u = (px - cx) / halfW, v = (py - cy) / halfH;
            const gdx = u - GLOSS_CX, gdy = v - GLOSS_CY;
            const gloss = Math.max(0, 1 - Math.sqrt(gdx * gdx + gdy * gdy) / GLOSS_RADIUS);
            let sum = 0;
            if (gloss > 0) sum += Math.pow(gloss, GLOSS_EXP) * W_GLOSS;
            if (d < lineW) {
              const eps = 0.75;
              const gx = (sdf(px + eps, py) - sdf(px - eps, py)) / (2 * eps);
              const gy = (sdf(px, py + eps) - sdf(px, py - eps)) / (2 * eps);
              const gl = Math.sqrt(gx * gx + gy * gy) || 1;
              const facing = (-gy / gl) * -1; /* key light from the top (0,-1) */
              const t = 1 - d / lineW;
              const fade = t * t;
              const primary = facing > 0 ? Math.pow(facing, PRIMARY_EXP) : 0;
              sum += (W_PRIMARY * primary + W_RIM) * fade;
            }
            const a = Math.min(255, sum * intensity * GAIN);
            if (a <= 0) continue;
            const idx = (y * W + x) * 4;
            data[idx] = 255; data[idx + 1] = 255; data[idx + 2] = 255; data[idx + 3] = a;
          }
        }
        ctx.putImageData(image, 0, 0);
        let url = "";
        try { url = canvas.toDataURL("image/png"); } catch (e) { url = ""; }
        if (mapCache.size > 32) mapCache.clear();
        mapCache.set(key, url);
        return url;
      }

      function svgEl(name, attrs) {
        const node = document.createElementNS(NS, name);
        for (const k of Object.keys(attrs || {})) node.setAttribute(k, String(attrs[k]));
        return node;
      }

      function rootIndex(ch) { return ch === "R" ? 0 : ch === "G" ? 1 : 2; }

      function createFilter(id) {
        const filter = svgEl("filter", { id: id, "color-interpolation-filters": "sRGB", filterUnits: "objectBoundingBox", primitiveUnits: "userSpaceOnUse" });
        const blurEl = svgEl("feGaussianBlur", { in: "SourceGraphic", edgeMode: "duplicate", result: "frosted" });
        const imgEl = svgEl("feImage", { preserveAspectRatio: "none", result: "lensMap" });
        const disp = svgEl("feDisplacementMap", { in: "frosted", in2: "lensMap", xChannelSelector: "R", yChannelSelector: "G", result: "bent" });
        filter.appendChild(blurEl); filter.appendChild(imgEl); filter.appendChild(disp);
        defs.appendChild(filter);
        return { filter: filter, blurEl: blurEl, imgEl: imgEl, disps: { G: disp }, satEl: null, funcs: {}, specImg: null };
      }

      function updateFilter(f, profile, w, h, url, pad, specUrl) {
        f.blurEl.setAttribute("stdDeviation", "0");
        f.imgEl.setAttribute("href", url);
        f.imgEl.setAttribute("x", String(-pad));
        f.imgEl.setAttribute("y", String(-pad));
        f.imgEl.setAttribute("width", String(w + pad * 2));
        f.imgEl.setAttribute("height", String(h + pad * 2));
        const baseScale = profile.refraction;
        f.disps.G.setAttribute("scale", String(baseScale));
        void profile.chromatic; void specUrl;
        const padX = pad / w * 100, padY = pad / h * 100;
        f.filter.setAttribute("x", String(-padX) + "%");
        f.filter.setAttribute("y", String(-padY) + "%");
        f.filter.setAttribute("width", String(100 + padX * 2) + "%");
        f.filter.setAttribute("height", String(100 + padY * 2) + "%");
      }

      const GD_ORBS = [
        { x: 0.06, y: 0.22, rx: 430, ry: 380 },
        { x: 0.96, y: 0.24, rx: 520, ry: 420 },
        { x: 0.14, y: 0.86, rx: 460, ry: 380 },
        { x: 0.82, y: 0.84, rx: 560, ry: 440 }
      ];
      function gdParseColor(str) {
        const m = /rgba?\(([^)]+)\)/.exec(str || "");
        if (!m) return null;
        const p = m[1].split(/[,\s\/]+/).filter(Boolean).map(Number);
        if (p.length < 3 || p.some(function (v) { return !isFinite(v); })) return null;
        return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
      }
      /** Estimate the local ambient luminance under a panel from the current
       *  preset's ambient orb palette + theme veil, then tune only the panel's
       *  neutral material density (tint opacity + a tiny neutral readability
       *  scrim). Theme hues, accents, buttons and icons are never touched. */
      function applyAdaptive(el) {
        if (!el || !el.isConnected) return;
        let preset = "", dark = false;
        try { preset = document.documentElement.getAttribute("data-aqua-preset") || ""; dark = document.body.hasAttribute("data-ds-dark-theme"); } catch (e) {}
        const rs = getComputedStyle(document.documentElement);
        const frost = parseFloat(rs.getPropertyValue("--dsh-aqua-frost")) || 0.2;
        let orbs = null;
        if (preset === "obsidian") {
          orbs = [
            { r: 40, g: 190, b: 255, a: 0.30 }, { r: 255, g: 80, b: 190, a: 0.26 },
            { r: 255, g: 150, b: 60, a: 0.24 }, { r: 80, g: 255, b: 190, a: 0.22 }
          ];
        } else {
          orbs = [1, 2, 3, 4].map(function (i) { return gdParseColor(rs.getPropertyValue("--gd-orb-" + i)); });
        }
        let veil = 0;
        if (dark) {
          if (preset === "obsidian") veil = 0.16;
          else { try { veil = parseFloat(getComputedStyle(document.body).getPropertyValue("--gd-dark-veil")) || 0; } catch (e) {} }
        }
        const rect = el.getBoundingClientRect();
        const vw = window.innerWidth || 1, vh = window.innerHeight || 1;
        const base = dark ? 0.17 : 0.80;
        const pts = [[0.12,0.2],[0.5,0.2],[0.88,0.2],[0.12,0.5],[0.5,0.5],[0.88,0.5],[0.12,0.8],[0.5,0.8],[0.88,0.8]];
        let sum = 0, count = 0, aSum = 0;
        for (const pt of pts) {
          let L = base, aCover = 1;
          const sx = rect.left + rect.width * pt[0], sy = rect.top + rect.height * pt[1];
          for (let i = 0; i < 4; i++) {
            const c = orbs[i]; if (!c) continue;
            const o = GD_ORBS[i];
            const dx = (sx - o.x * vw) / o.rx, dy = (sy - o.y * vh) / o.ry;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const f = Math.max(0, 1 - dist / 0.70);
            if (f <= 0) continue;
            const a = c.a * f;
            const ol = (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b) / 255;
            L = L * (1 - a) + ol * a;
            aCover *= (1 - a);
          }
          L *= (1 - veil);
          sum += L; aSum += (1 - aCover); count++;
        }
        const L = count ? sum / count : base;
        const A = count ? aSum / count : 0;
        let tintMul, scrim;
        if (dark) {
          tintMul = Math.max(0.80, Math.min(1.25, 0.88 + 1.45 * A + 0.55 * (L - 0.17)));
          scrim = 0;
        } else {
          tintMul = Math.max(0.74, Math.min(1.10, 1.12 - 2.6 * A - 0.5 * Math.max(0, L - 0.82)));
          scrim = 0;
        }
        const f3 = frost * frost * frost;
        const baseWeight = dark ? (0.032 + 0.35 * f3) : (0.018 + 0.28 * f3);
        const pct = Math.max(0, Math.min(dark ? 38 : 28, baseWeight * tintMul * 100));
        try {
          el.style.setProperty("--gd-local-tint-pct", pct.toFixed(2) + "%");
          el.style.setProperty("--gd-local-scrim", scrim.toFixed(4));
          el.style.setProperty("--gd-local-lum", L.toFixed(3));
          el.style.setProperty("--gd-local-activity", A.toFixed(3));
        } catch (e) {}
      }

      function setStyle(entry) {
        const el = entry.el;
        if (!el || !el.isConnected) return;
        const value = 'url("#' + entry.id + '")';
        el.setAttribute("data-gd-lens", "on");
        try {
          el.style.setProperty("--gd-lens-filter", value);
          el.style.setProperty("--gd-optics-blur-light", value);
          el.style.setProperty("--gd-optics-blur-dark", value);
          const dark = document.body && document.body.hasAttribute("data-ds-dark-theme");
          const isTitlebarSidebar = document.documentElement.hasAttribute("data-windows-titlebar") && el.matches('[data-dsh-sidebar-col]');
          if (isTitlebarSidebar) {
            el.style.removeProperty("backdrop-filter");
            el.style.removeProperty("-webkit-backdrop-filter");
          } else {
            // Controls that sit over scrolling conversation text need local blur; blur scales with the frost slider.
            const frosted = el.matches('[role="dialog"]')
              ? 'url("#' + entry.id + '") blur(var(--dsh-aqua-menu-blur, 22px)) saturate(1.2)'
              : el.matches('[data-composer-card]')
                ? 'url("#' + entry.id + '") blur(calc(var(--dsh-aqua-blur, 32px) * 0.20 + var(--dsh-aqua-frost, 1) * 5px)) saturate(1.02)'
                : el.tagName === 'HEADER'
                  ? 'url("#' + entry.id + '") blur(calc(var(--dsh-aqua-blur, 32px) * 0.16 + var(--dsh-aqua-frost, 1) * 4px)) saturate(1.02)'
                  : 'url("#' + entry.id + '")';
            void dark;
            el.style.setProperty("backdrop-filter", frosted, "important");
            el.style.setProperty("-webkit-backdrop-filter", frosted, "important");
          }
          if (!el.style.getPropertyValue("--gd-light-a")) {
            el.style.setProperty("--gd-light-x", "50%");
            el.style.setProperty("--gd-light-y", "50%");
            el.style.setProperty("--gd-light-a", "0");
            el.style.setProperty("--gd-light-b", "0");
          }
        } catch (e) {}
        applyAdaptive(el);
      }

      function clearStyle(el) {
        if (!el) return;
        el.removeAttribute("data-gd-lens");
        try {
          el.style.removeProperty("--gd-lens-filter");
          el.style.removeProperty("--gd-optics-blur-light");
          el.style.removeProperty("--gd-optics-blur-dark");
          el.style.removeProperty("backdrop-filter");
          el.style.removeProperty("-webkit-backdrop-filter");
          el.style.removeProperty("--gd-light-x");
          el.style.removeProperty("--gd-light-y");
          el.style.removeProperty("--gd-light-a");
          el.style.removeProperty("--gd-light-b");
          el.style.removeProperty("--gd-local-tint-pct");
          el.style.removeProperty("--gd-local-scrim");
          el.style.removeProperty("--gd-local-lum");
          el.style.removeProperty("--gd-local-activity");
        } catch (e) {}
      }

      function refresh(entry) {
        if (disposed || !entry || !entry.el) return;
        const el = entry.el;
        if (!el.isConnected) { detach(entry); return; }
        const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
        if (w < 40 || h < 24) { clearStyle(el); entry.key = ""; return; }
        let radius = 24;
        try { radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 24; } catch (e) {}
        radius = Math.max(0, Math.min(radius, Math.min(w, h) / 2));
        const profile = lensProfile(el, w, h);
        const key = [w, h, Math.round(radius), profile.refraction, profile.blur, profile.thickness, profile.specular].join("|");
        if (key !== entry.key) {
          const url = buildLensMap(w, h, radius, profile.refraction, profile.thickness);
          if (!url) { clearStyle(el); return; }
          updateFilter(entry.filter, profile, w, h, url, Math.max(8, Math.ceil(profile.refraction)), null);
          entry.key = key;
        }
        setStyle(entry);
      }

      function schedule(entry, delay) {
        if (disposed) return;
        if (entry.timer) clearTimeout(entry.timer);
        entry.timer = setTimeout(function () { entry.timer = 0; refresh(entry); }, delay || 90);
      }

      function attach(el) {
        const id = "gd-lens-" + nextId++;
        const filter = createFilter(id);
        const entry = { el: el, id: id, filter: filter, timer: 0, key: "" };
        entries.set(el, entry);
        if (ro) ro.observe(el);
        schedule(entry, 0);
        return entry;
      }

      function detach(entry) {
        if (!entry) return;
        if (entry.timer) { clearTimeout(entry.timer); entry.timer = 0; }
        if (ro) { try { ro.unobserve(entry.el); } catch (e) {} }
        clearStyle(entry.el);
        if (entry.filter && entry.filter.filter) entry.filter.filter.remove();
        if (entries.get(entry.el) === entry) entries.delete(entry.el);
      }

      function eligible(el) {
        if (!el || !el.isConnected || typeof el.matches !== "function") return false;
        if (!el.matches(TARGET_SELECTOR)) return false;
        if (el.matches("[data-composer-card]")) {
          const bar = el.closest("[data-dsh-inputbar]");
          if (bar && bar.querySelector("[data-dsh-stats]")) return false;
        }
        if (el.closest("[data-gd-lens-skip]")) return false;
        return true;
      }

      function syncTargets() {
        if (disposed) return;
        const wanted = new Set();
        let nodes = [];
        try { nodes = document.querySelectorAll(TARGET_SELECTOR); } catch (e) { nodes = []; }
        for (const el of nodes) if (eligible(el)) wanted.add(el);
        for (const el of wanted) if (!entries.has(el)) attach(el);
        for (const entry of Array.from(entries.values())) if (!wanted.has(entry.el)) detach(entry);
      }

      function queueSync() {
        if (disposed || syncQueued) return;
        syncQueued = true;
        const run = function () { syncQueued = false; syncTargets(); };
        if (typeof requestAnimationFrame === "function") requestAnimationFrame(run); else setTimeout(run, 16);
      }

      function queueRegenAll() {
        if (disposed || regenTimer) return;
        regenTimer = setTimeout(function () {
          regenTimer = 0;
          for (const entry of Array.from(entries.values())) refresh(entry);
        }, 120);
      }

      if (typeof ResizeObserver === "function") {
        ro = new ResizeObserver(function (records) {
          for (const rec of records) { const entry = entries.get(rec.target); if (entry) schedule(entry, 100); }
        });
      }

      const mo = new MutationObserver(function (muts) {
        let relevant = false, styleChanged = false;
        for (const m of muts) {
          if (m.type === "attributes") { if (m.target === document.documentElement || m.target === document.body) styleChanged = true; continue; }
          if (m.target === host || (m.target && host.contains && host.contains(m.target))) continue;
          relevant = true;
        }
        if (styleChanged) { queueRegenAll(); queueSync(); }
        else if (relevant) queueSync();
      });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["style", "data-aqua-preset", "data-ds-dark-theme", "data-dsh-aqua"] });
      const syncPoll = setInterval(queueSync, 1500);

      /* environment light follows the pointer: the rim lights up on the side nearest the cursor */
      function applyPointerLight() {
        pointerFrame = 0;
        if (disposed) return;
        for (const entry of entries.values()) {
          const el = entry.el;
          if (!el || !el.isConnected) continue;
          const r = el.getBoundingClientRect();
          if (r.width <= 0 || r.height <= 0) continue;
          const nx = pointerX < r.left ? r.left : pointerX > r.right ? r.right : pointerX;
          const ny = pointerY < r.top ? r.top : pointerY > r.bottom ? r.bottom : pointerY;
          const dx = pointerX - nx, dy = pointerY - ny;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const raw = Math.max(0, 1 - dist / 220);
          const strength = raw * raw;
          const lx = ((nx - r.left) / r.width * 100).toFixed(2) + "%";
          const ly = ((ny - r.top) / r.height * 100).toFixed(2) + "%";
          const la = (strength * 0.95).toFixed(3);
          const lb = (strength * 0.45).toFixed(3);
          const key = lx + "|" + ly + "|" + la + "|" + lb;
          if (entry.lightKey === key) continue;
          entry.lightKey = key;
          try {
            el.style.setProperty("--gd-light-x", lx);
            el.style.setProperty("--gd-light-y", ly);
            el.style.setProperty("--gd-light-a", la);
            el.style.setProperty("--gd-light-b", lb);
          } catch (e) {}
        }
      }
      function schedulePointerLight() {
        if (disposed || pointerFrame) return;
        pointerFrame = typeof requestAnimationFrame === "function" ? requestAnimationFrame(applyPointerLight) : setTimeout(applyPointerLight, 16);
      }
      function onPointerMove(e) { pointerX = e.clientX; pointerY = e.clientY; schedulePointerLight(); }
      function onPointerLeave() { pointerX = -9999; pointerY = -9999; schedulePointerLight(); }
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave, { passive: true });
      window.addEventListener("blur", onPointerLeave);

      syncTargets();

      return function () {
        disposed = true;
        try { window.removeEventListener("pointermove", onPointerMove); document.documentElement.removeEventListener("pointerleave", onPointerLeave); window.removeEventListener("blur", onPointerLeave); } catch (e) {}
        if (pointerFrame) { try { (typeof cancelAnimationFrame === "function" ? cancelAnimationFrame : clearTimeout)(pointerFrame); } catch (e) {} pointerFrame = 0; }
        clearInterval(syncPoll);
      try { mo.disconnect(); } catch (e) {}
        if (ro) { try { ro.disconnect(); } catch (e) {} }
        if (regenTimer) clearTimeout(regenTimer);
        for (const entry of Array.from(entries.values())) detach(entry);
        entries.clear();
        mapCache.clear();
        try { host.remove(); } catch (e) {}
      };
    } catch (e) {
      return noop;
    }
  }

  function startAquaExtras() {
   const STYLE_ID = "dsh-aqua-extras";
   let style = document.getElementById(STYLE_ID);
   if (!style) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    document.head.appendChild(style);
   }
   style.textContent = "html[data-dsh-aqua] [role='menu'],html[data-dsh-aqua] [role='listbox']{background-color:color-mix(in srgb,rgba(248,251,255,.96) calc(var(--dsh-aqua-menu-opacity,.76) * 100%),transparent)!important;backdrop-filter:blur(var(--dsh-aqua-menu-blur,22px)) saturate(165%)!important;-webkit-backdrop-filter:blur(var(--dsh-aqua-menu-blur,22px)) saturate(165%)!important}html[data-dsh-aqua] body[data-ds-dark-theme] [role='menu'],html[data-dsh-aqua] body[data-ds-dark-theme] [role='listbox']{background-color:color-mix(in srgb,rgba(24,34,52,.92) calc(var(--dsh-aqua-menu-opacity,.76) * 100%),transparent)!important}html[data-dsh-aqua][data-aqua-user-font] body,html[data-dsh-aqua][data-aqua-user-font] button,html[data-dsh-aqua][data-aqua-user-font] input,html[data-dsh-aqua][data-aqua-user-font] textarea,html[data-dsh-aqua][data-aqua-user-font] select{font-family:var(--dsh-aqua-user-font-family)!important}@media (prefers-reduced-motion: reduce){html[data-dsh-aqua] *,html[data-dsh-aqua] *::before,html[data-dsh-aqua] *::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}}html[data-dsh-aqua] body span[role=\"tooltip\"][data-side][data-align], html[data-dsh-aqua] body span[role=\"tooltip\"][data-side][data-portal], html[data-dsh-aqua][data-dsh-float] body span[role=\"tooltip\"][data-side], html[data-dsh-aqua][data-dsh-compat] body span[role=\"tooltip\"][data-side][data-align], html[data-dsh-aqua] body span[role=\"tooltip\"][data-side]{background:var(--dsw-alias-tooltip-bg, #13243E)!important;color:var(--dsw-alias-tooltip-label, #F2F7FF)!important;border:1px solid rgba(255,255,255,.20)!important;border-radius:calc(var(--aqfx-radius-unit, 16px) * .75)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.16), 0 10px 28px rgba(6,16,34,.36), 0 2px 8px rgba(6,16,34,.24)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;text-shadow:none!important}html[data-dsh-aqua] body [role=\"tooltip\"] [class*=\"label\"]{color:inherit!important}html[data-dsh-aqua] body [role=\"tooltip\"] [class*=\"key\"]{background:var(--dsw-alias-tooltip-key-bg, rgba(148,180,220,.18))!important;color:var(--dsw-alias-tooltip-label, #F2F7FF)!important}html[data-dsh-aqua][data-aqua-preset=\"mist\"], html[data-dsh-aqua][data-aqua-preset=\"mist\"] body{--dsh-aqua-glass-card-light:color-mix(in srgb, #EAF4FB calc(46% * var(--dsh-aqua-frost, 1)), transparent);--dsh-aqua-glass-card-dark:color-mix(in srgb, #16283C calc(50% * var(--dsh-aqua-frost, 1)), transparent);--gd-ios-bg-light:radial-gradient(130% 80% at 14% 0%, rgba(255,255,255,.94) 0%, rgba(255,255,255,.46) 22%, rgba(255,255,255,0) 50%),\n    radial-gradient(100% 80% at 88% 105%, rgba(170,214,242,.34) 0%, rgba(170,214,242,0) 58%),\n    linear-gradient(180deg, rgba(255,255,255,.24) 0%, rgba(255,255,255,0) 55%),\n    color-mix(in srgb, #ffffff calc(40% * var(--dsh-aqua-frost, 1)), rgba(228,240,250,.26));--gd-ios-bg-dark:radial-gradient(130% 80% at 14% 0%, rgba(255,255,255,.30) 0%, rgba(235,246,255,.12) 20%, rgba(255,255,255,0) 48%),\n    radial-gradient(100% 80% at 88% 105%, rgba(120,190,245,.26) 0%, rgba(120,190,245,0) 58%),\n    linear-gradient(180deg, rgba(160,210,250,.08) 0%, rgba(160,210,250,0) 55%),\n    color-mix(in srgb, #cfe6fb calc(15% * var(--dsh-aqua-frost, 1)), color-mix(in srgb, #0d1b2e calc(46% * var(--dsh-aqua-frost, 1)), transparent))}html[data-dsh-aqua][data-aqua-preset=\"ocean\"], html[data-dsh-aqua][data-aqua-preset=\"ocean\"] body{--dsh-aqua-glass-card-light:color-mix(in srgb, #D7E9FB calc(44% * var(--dsh-aqua-frost, 1)), transparent);--dsh-aqua-glass-card-dark:color-mix(in srgb, #0E2238 calc(52% * var(--dsh-aqua-frost, 1)), transparent);--gd-ios-bg-light:radial-gradient(130% 80% at 14% 0%, rgba(255,255,255,.88) 0%, rgba(230,244,255,.40) 22%, rgba(255,255,255,0) 50%),\n    radial-gradient(100% 80% at 88% 105%, rgba(70,150,230,.34) 0%, rgba(70,150,230,0) 58%),\n    linear-gradient(180deg, rgba(140,200,255,.18) 0%, rgba(140,200,255,0) 55%),\n    color-mix(in srgb, #dfeeff calc(34% * var(--dsh-aqua-frost, 1)), rgba(170,205,240,.30));--gd-ios-bg-dark:radial-gradient(130% 80% at 14% 0%, rgba(210,235,255,.24) 0%, rgba(190,225,255,.08) 20%, rgba(255,255,255,0) 48%),\n    radial-gradient(100% 80% at 88% 105%, rgba(40,120,220,.32) 0%, rgba(40,120,220,0) 58%),\n    linear-gradient(180deg, rgba(60,130,220,.10) 0%, rgba(60,130,220,0) 55%),\n    color-mix(in srgb, #9fc8f0 calc(12% * var(--dsh-aqua-frost, 1)), color-mix(in srgb, #071a33 calc(52% * var(--dsh-aqua-frost, 1)), transparent))}html[data-dsh-aqua][data-aqua-preset=\"aurora\"], html[data-dsh-aqua][data-aqua-preset=\"aurora\"] body{--dsh-aqua-glass-card-light:color-mix(in srgb, #E0FAF3 calc(44% * var(--dsh-aqua-frost, 1)), transparent);--dsh-aqua-glass-card-dark:color-mix(in srgb, #0D2A24 calc(50% * var(--dsh-aqua-frost, 1)), transparent);--gd-ios-bg-light:radial-gradient(130% 80% at 14% 0%, rgba(255,255,255,.90) 0%, rgba(236,255,248,.42) 22%, rgba(255,255,255,0) 50%),\n    radial-gradient(100% 80% at 88% 105%, rgba(70,210,175,.32) 0%, rgba(70,210,175,0) 56%),\n    radial-gradient(70% 60% at 8% 100%, rgba(160,120,255,.18) 0%, rgba(160,120,255,0) 60%),\n    linear-gradient(180deg, rgba(150,255,225,.14) 0%, rgba(150,255,225,0) 55%);--gd-ios-bg-dark:radial-gradient(130% 80% at 14% 0%, rgba(220,255,245,.26) 0%, rgba(200,255,240,.09) 20%, rgba(255,255,255,0) 48%),\n    radial-gradient(100% 80% at 88% 105%, rgba(40,210,165,.30) 0%, rgba(40,210,165,0) 56%),\n    radial-gradient(70% 60% at 10% 100%, rgba(140,100,255,.26) 0%, rgba(140,100,255,0) 60%),\n    linear-gradient(180deg, rgba(110,240,200,.10) 0%, rgba(110,240,200,0) 55%)}html[data-dsh-aqua][data-aqua-preset=\"warm\"], html[data-dsh-aqua][data-aqua-preset=\"warm\"] body{--dsh-aqua-glass-card-light:color-mix(in srgb, #FFF3E0 calc(46% * var(--dsh-aqua-frost, 1)), transparent);--dsh-aqua-glass-card-dark:color-mix(in srgb, #2A1C0E calc(50% * var(--dsh-aqua-frost, 1)), transparent);--gd-ios-bg-light:radial-gradient(130% 80% at 14% 0%, rgba(255,253,245,.94) 0%, rgba(255,244,225,.46) 22%, rgba(255,255,255,0) 50%),\n    radial-gradient(100% 80% at 88% 105%, rgba(255,185,110,.34) 0%, rgba(255,185,110,0) 58%),\n    linear-gradient(180deg, rgba(255,225,180,.22) 0%, rgba(255,225,180,0) 55%),\n    color-mix(in srgb, #fff7e8 calc(38% * var(--dsh-aqua-frost, 1)), rgba(250,226,196,.28));--gd-ios-bg-dark:radial-gradient(130% 80% at 14% 0%, rgba(255,245,225,.28) 0%, rgba(255,235,205,.10) 20%, rgba(255,255,255,0) 48%),\n    radial-gradient(100% 80% at 88% 105%, rgba(245,150,70,.26) 0%, rgba(245,150,70,0) 58%),\n    linear-gradient(180deg, rgba(255,180,110,.08) 0%, rgba(255,180,110,0) 55%),\n    color-mix(in srgb, #f0d2a8 calc(14% * var(--dsh-aqua-frost, 1)), color-mix(in srgb, #241708 calc(50% * var(--dsh-aqua-frost, 1)), transparent))}html[data-dsh-aqua]{--gd-tint-light:#ffffff;--gd-tint-dark:#131c2b;--gd-ios-blur-light:var(--gd-optics-blur-light);--gd-ios-blur-dark:var(--gd-optics-blur-dark)}html[data-dsh-aqua] body[data-ds-dark-theme]{--gd-ios-blur-light:var(--gd-optics-blur-light);--gd-ios-blur-dark:var(--gd-optics-blur-dark)}html[data-dsh-aqua][data-aqua-preset=\"mist\"]{--gd-tint-light:#E8F2FA;--gd-tint-dark:#132438}html[data-dsh-aqua][data-aqua-preset=\"ocean\"]{--gd-tint-light:#D9E9FB;--gd-tint-dark:#0B1F36}html[data-dsh-aqua][data-aqua-preset=\"aurora\"]{--gd-tint-light:#E0FAF1;--gd-tint-dark:#0B2620}html[data-dsh-aqua][data-aqua-preset=\"warm\"]{--gd-tint-light:#FFF1DD;--gd-tint-dark:#2A1A0C}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body:not([data-ds-dark-theme]) :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]){background:var(--gd-optics-bg-light)!important;corner-shape:squircle;transition:background .32s ease, box-shadow .32s ease, border-color .32s ease}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]){background:var(--gd-optics-bg-dark)!important;corner-shape:squircle;transition:background .32s ease, box-shadow .32s ease, border-color .32s ease}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body:not([data-ds-dark-theme]) :is(header,[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]){backdrop-filter:var(--gd-optics-blur-light)!important;-webkit-backdrop-filter:var(--gd-optics-blur-light)!important}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] :is(header,[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]){backdrop-filter:var(--gd-optics-blur-dark)!important;-webkit-backdrop-filter:var(--gd-optics-blur-dark)!important}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body [data-dsh-inputbar]:has([data-dsh-stats]) [data-composer-card]{background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border:none!important;box-shadow:none!important}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body:not([data-ds-dark-theme]) [data-dsh-inputbar]:has([data-dsh-stats]):focus-within{border-color:rgba(255,255,255,.60)!important;box-shadow:inset 1px 1px 0 -0.5px rgba(255,255,255,.85),\n    inset -1px -1px 0 -0.5px rgba(255,255,255,.32),\n    inset 0 14px 24px -20px rgba(255,255,255,.55),\n    0 0 0 3px rgba(255,255,255,.22),\n    0 1px 3px rgba(16,38,72,.08),\n    0 18px 44px -16px rgba(16,38,72,.28)!important}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] [data-dsh-inputbar]:has([data-dsh-stats]):focus-within{border-color:rgba(235,245,255,.22)!important;box-shadow:inset 1px 1px 0 -0.5px rgba(235,245,255,.46),\n    inset -1px -1px 0 -0.5px rgba(190,220,255,.16),\n    inset 0 14px 24px -20px rgba(220,238,255,.18),\n    0 0 0 3px rgba(190,220,255,.12),\n    0 1px 3px rgba(0,3,12,.38),\n    0 22px 48px -18px rgba(0,3,12,.66)!important}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]))::after{content:\"\"!important;display:block!important;position:absolute!important;inset:0!important;border-radius:inherit!important;pointer-events:none!important;padding:1px!important;-webkit-mask:linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)!important;-webkit-mask-composite:xor!important;mask:linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)!important;mask-composite:exclude!important;filter:blur(.35px) saturate(1.15)!important;mix-blend-mode:screen!important;opacity:.55!important;z-index:3!important}html[data-dsh-aqua] body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]))::after{background:conic-gradient(from 200deg at 50% 50%, rgba(255,255,255,0) 0deg, rgba(140,200,255,.30) 24deg, rgba(170,150,255,.22) 48deg, rgba(120,225,255,0) 82deg, rgba(255,255,255,0) 184deg, rgba(120,225,200,.18) 226deg, rgba(255,170,210,.12) 264deg, rgba(255,255,255,0) 308deg, rgba(255,255,255,0) 360deg)!important;opacity:.34!important;filter:blur(.4px) saturate(.95)!important}html[data-dsh-aqua] body:not([data-ds-dark-theme]) [role=\"dialog\"]{backdrop-filter:blur(var(--dsh-aqua-menu-blur, 22px)) saturate(1.25)!important;-webkit-backdrop-filter:blur(var(--dsh-aqua-menu-blur, 22px)) saturate(1.25)!important;corner-shape:squircle}html[data-dsh-aqua] body[data-ds-dark-theme] [role=\"dialog\"]{backdrop-filter:blur(clamp(6px, calc(var(--dsh-aqua-blur, 20px) * 0.8), 26px)) saturate(1.45) brightness(1.04)!important;-webkit-backdrop-filter:blur(clamp(6px, calc(var(--dsh-aqua-blur, 20px) * 0.8), 26px)) saturate(1.45) brightness(1.04)!important;corner-shape:squircle}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body:not([data-ds-dark-theme]) :is([role=\"menu\"],[role=\"listbox\"],[class*=\"popover\"],[class*=\"dropdown\"]){backdrop-filter:blur(var(--dsh-aqua-menu-blur, 22px)) saturate(1.55) brightness(1.02)!important;-webkit-backdrop-filter:blur(var(--dsh-aqua-menu-blur, 22px)) saturate(1.55) brightness(1.02)!important;border-color:rgba(16,38,72,.10)!important;box-shadow:inset 1px 1px 0 -0.5px rgba(255,255,255,.78),\n    inset -1px -1px 0 -0.5px rgba(255,255,255,.25),\n    inset 0 12px 20px -18px rgba(255,255,255,.42),\n    0 1px 3px rgba(16,38,72,.07),\n    0 16px 40px -12px rgba(16,38,72,.24)!important;corner-shape:squircle}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] :is([role=\"menu\"],[role=\"listbox\"],[class*=\"popover\"],[class*=\"dropdown\"]){backdrop-filter:blur(var(--dsh-aqua-menu-blur, 22px)) saturate(1.48) brightness(1.03)!important;-webkit-backdrop-filter:blur(var(--dsh-aqua-menu-blur, 22px)) saturate(1.48) brightness(1.03)!important;border-color:rgba(235,245,255,.10)!important;box-shadow:inset 1px 1px 0 -0.5px rgba(235,245,255,.30),\n    inset -1px -1px 0 -0.5px rgba(190,220,255,.10),\n    inset 0 12px 22px -20px rgba(220,238,255,.14),\n    0 1px 3px rgba(0,3,12,.36),\n    0 20px 48px -14px rgba(0,3,12,.58)!important;corner-shape:squircle}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body:not([data-ds-dark-theme]) [class*=\"bubble\"]:not([role=\"tooltip\"]){background:linear-gradient(180deg, rgba(255,255,255,.34) 0%, rgba(255,255,255,.08) 42%, rgba(255,255,255,0) 100%),\n    color-mix(in srgb, var(--gd-tint-light) 34%, rgba(255,255,255,.10))!important;backdrop-filter:blur(clamp(2px, calc(var(--dsh-aqua-blur, 20px) * 0.28), 10px)) saturate(1.5) brightness(1.02)!important;-webkit-backdrop-filter:blur(clamp(2px, calc(var(--dsh-aqua-blur, 20px) * 0.28), 10px)) saturate(1.5) brightness(1.02)!important;border-color:rgba(255,255,255,.50)!important;box-shadow:inset 1px 1px 0 -0.5px rgba(255,255,255,.62),\n    inset -1px -1px 0 -0.5px rgba(255,255,255,.22),\n    0 1px 3px rgba(16,38,72,.08),\n    0 8px 22px -10px rgba(16,38,72,.22)!important;corner-shape:squircle}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] [class*=\"bubble\"]:not([role=\"tooltip\"]){background:linear-gradient(180deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,.04) 42%, rgba(255,255,255,0) 100%),\n    color-mix(in srgb, var(--gd-tint-dark) 46%, rgba(10,18,32,.36))!important;backdrop-filter:blur(clamp(2px, calc(var(--dsh-aqua-blur, 20px) * 0.28), 10px)) saturate(1.48) brightness(1.03)!important;-webkit-backdrop-filter:blur(clamp(2px, calc(var(--dsh-aqua-blur, 20px) * 0.28), 10px)) saturate(1.48) brightness(1.03)!important;border-color:rgba(235,245,255,.14)!important;box-shadow:inset 1px 1px 0 -0.5px rgba(235,245,255,.32),\n    inset -1px -1px 0 -0.5px rgba(190,220,255,.10),\n    0 1px 3px rgba(0,3,12,.36),\n    0 10px 26px -10px rgba(0,3,12,.5)!important;corner-shape:squircle}[data-windows-titlebar][data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body:not([data-ds-dark-theme]) [data-dsh-frame] [data-dsh-sidebar-col]::before{backdrop-filter:var(--gd-optics-blur-light)!important;-webkit-backdrop-filter:var(--gd-optics-blur-light)!important}[data-windows-titlebar][data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] [data-dsh-frame] [data-dsh-sidebar-col]::before{backdrop-filter:var(--gd-optics-blur-dark)!important;-webkit-backdrop-filter:var(--gd-optics-blur-dark)!important}html[data-dsh-aqua]{--gd-optics-blur-light:blur(clamp(5px, calc(5px + var(--dsh-aqua-blur, 20px) * 0.3), 16px)) saturate(1.5) brightness(1.03);--gd-optics-blur-dark:blur(clamp(4px, calc(4px + var(--dsh-aqua-blur, 20px) * 0.28), 14px)) saturate(1.45) brightness(1.04)}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body:not([data-ds-dark-theme]) :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]){border-color:rgba(8,24,48,.32)!important;box-shadow:inset 1.5px 1.5px 0 -0.5px rgba(255,255,255,1),\n    inset 0 2px 6px -2px rgba(255,255,255,.84),\n    inset -1px -1px 0 -0.5px rgba(255,255,255,.46),\n    inset 0 14px 24px -18px rgba(255,255,255,.58),\n    inset 0 -22px 30px -24px rgba(110,175,255,.24),\n    0 1px 3px rgba(8,24,48,.12),\n    0 18px 42px -16px rgba(8,24,48,.30)!important}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]){border-color:rgba(0,4,12,.62)!important;box-shadow:inset 1.5px 1.5px 0 -0.5px rgba(240,248,255,.62),\n    inset 0 2px 6px -2px rgba(240,248,255,.38),\n    inset -1px -1px 0 -0.5px rgba(190,220,255,.18),\n    inset 0 14px 26px -20px rgba(220,238,255,.22),\n    inset 0 -22px 34px -24px rgba(64,140,255,.22),\n    0 1px 3px rgba(0,2,8,.48),\n    0 22px 50px -16px rgba(0,2,8,.70)!important}html[data-dsh-aqua] body:not([data-ds-dark-theme]) [role=\"dialog\"]{background:linear-gradient(180deg, rgba(255,255,255,.26) 0%, rgba(255,255,255,.04) 28%, rgba(255,255,255,0) 100%),\n    color-mix(in srgb, var(--gd-tint-light) 56%, rgba(255,255,255,.50))!important;border-color:rgba(8,24,48,.30)!important;box-shadow:inset 1.5px 1.5px 0 -0.5px rgba(255,255,255,.95),\n    inset 0 2px 6px -2px rgba(255,255,255,.68),\n    inset -1px -1px 0 -0.5px rgba(255,255,255,.32),\n    inset 0 16px 26px -20px rgba(255,255,255,.52),\n    0 1px 3px rgba(8,24,48,.10),\n    0 26px 64px -18px rgba(8,24,48,.32)!important}html[data-dsh-aqua] body[data-ds-dark-theme] [role=\"dialog\"]{background:linear-gradient(180deg, rgba(255,255,255,.09) 0%, rgba(255,255,255,.02) 28%, rgba(255,255,255,0) 100%),\n    color-mix(in srgb, var(--gd-tint-dark) 54%, rgba(8,14,26,.58))!important;border-color:rgba(0,4,12,.60)!important}html[data-dsh-aqua] body [role=\"dialog\"][data-gd-lens=\"on\"]{backdrop-filter:var(--gd-lens-filter)!important;-webkit-backdrop-filter:var(--gd-lens-filter)!important}html[data-dsh-aqua][data-aqua-preset=\"obsidian\"]:is([data-dsh-float],[data-dsh-compat]) body :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]){border-radius:calc(var(--aqfx-radius-unit, 16px) * 1.23)!important}html[data-dsh-aqua][data-aqua-preset=\"obsidian\"] body[data-ds-dark-theme] [role=\"dialog\"]{border-radius:calc(var(--aqfx-radius-unit, 16px) * 1.31)!important}html[data-dsh-aqua][data-aqua-preset=\"obsidian\"]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]){border-color:rgba(0,0,0,.55)!important;box-shadow:inset 1.5px 1.5px 0 -0.5px rgba(245,250,255,.78),\n    inset 0 2px 7px -2px rgba(240,248,255,.46),\n    inset -1px -1px 0 -0.5px rgba(190,220,255,.24),\n    inset 0 16px 26px -18px rgba(230,240,255,.22),\n    inset 0 -24px 34px -24px rgba(70,130,255,.22),\n    inset 0 0 0 .5px rgba(0,0,0,.45),\n    0 1px 3px rgba(0,0,0,.5),\n    0 24px 54px -16px rgba(0,0,0,.75)!important}html[data-dsh-aqua][data-aqua-preset=\"obsidian\"]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] [role=\"dialog\"]{background:linear-gradient(180deg, rgba(255,255,255,.12) 0%, rgba(255,255,255,.03) 28%, rgba(255,255,255,0) 100%),\n    color-mix(in srgb, #070A10 62%, rgba(8,14,26,.58))!important;border-color:rgba(0,0,0,.55)!important;box-shadow:inset 1.5px 1.5px 0 -0.5px rgba(245,250,255,.70),\n    inset 0 2px 7px -2px rgba(240,248,255,.42),\n    inset -1px -1px 0 -0.5px rgba(190,220,255,.20),\n    inset 0 16px 28px -20px rgba(230,240,255,.18),\n    0 1px 3px rgba(0,0,0,.5),\n    0 28px 68px -20px rgba(0,0,0,.78)!important}html[data-dsh-aqua][data-aqua-preset=\"obsidian\"] [data-dsh-aqua-ambient]::after{content:\"\"!important;position:absolute!important;inset:0!important;pointer-events:none!important;background:radial-gradient(430px 380px at 6% 22%, rgba(40,190,255,.30) 0%, rgba(40,190,255,0) 70%),\n    radial-gradient(520px 420px at 96% 24%, rgba(255,80,190,.26) 0%, rgba(255,80,190,0) 70%),\n    radial-gradient(460px 380px at 14% 86%, rgba(255,150,60,.24) 0%, rgba(255,150,60,0) 70%),\n    radial-gradient(560px 440px at 82% 84%, rgba(80,255,190,.22) 0%, rgba(80,255,190,0) 70%),\n    linear-gradient(rgba(0,0,0,.16), rgba(0,0,0,.16))!important}html[data-dsh-aqua][data-aqua-preset=\"obsidian\"]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]))::after{opacity:.92!important;filter:blur(.45px) saturate(1.35) brightness(1.2)!important}html[data-dsh-aqua][data-aqua-preset=\"obsidian\"]:is([data-dsh-float],[data-dsh-compat]) body:not([data-ds-dark-theme]) :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]))::after{filter:blur(.45px) saturate(1.15)!important}html[data-dsh-aqua][data-aqua-preset=\"obsidian\"]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]))::after{background:radial-gradient(circle 240px at var(--gd-light-x, 50%) var(--gd-light-y, 50%), rgba(255,255,255,var(--gd-light-a, 0)) 0%, rgba(255,255,255,var(--gd-light-b, 0)) 18%, rgba(255,255,255,0) 46%),\n    conic-gradient(from 200deg at 50% 50%,\n      rgba(255,255,255,0) 0deg,\n      rgba(90,200,255,.68) 18deg,\n      rgba(140,125,255,.60) 42deg,\n      rgba(255,105,220,.48) 64deg,\n      rgba(255,255,255,0) 92deg,\n      rgba(255,255,255,0) 172deg,\n      rgba(120,255,210,.46) 214deg,\n      rgba(255,170,95,.42) 244deg,\n      rgba(255,95,190,.38) 270deg,\n      rgba(255,255,255,0) 304deg,\n      rgba(255,255,255,0) 360deg)!important}html[data-dsh-aqua]{--gd-optics-bg-light:radial-gradient(120% 100% at 16% 0%, rgba(255,255,255,.16) 0%, rgba(255,255,255,.045) 30%, rgba(255,255,255,0) 58%),\n    linear-gradient(180deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,0) 50%),\n    color-mix(in srgb, var(--gd-tint-light) calc(14% + 50% * var(--dsh-aqua-frost, 1)), rgba(255,255,255,0));--gd-optics-bg-dark:radial-gradient(120% 100% at 16% 0%, rgba(255,255,255,.10) 0%, rgba(220,235,255,.03) 30%, rgba(255,255,255,0) 58%),\n    linear-gradient(180deg, rgba(210,230,255,.055) 0%, rgba(210,230,255,0) 50%),\n    color-mix(in srgb, var(--gd-tint-dark) calc(12% + 46% * var(--dsh-aqua-frost, 1)), rgba(8,15,26,.20));--gd-orb-1:rgba(80,180,255,.22);--gd-orb-2:rgba(160,130,255,.18);--gd-orb-3:rgba(255,180,110,.16);--gd-orb-4:rgba(90,235,200,.18);--gd-rim-c1:rgba(130,195,255,.30);--gd-rim-c2:rgba(160,145,255,.22);--gd-rim-c3:rgba(120,225,200,.22);--gd-rim-c4:rgba(255,170,210,.16)}html[data-dsh-aqua][data-aqua-preset=\"obsidian\"]{--gd-tint-light:#ECEFFF;--gd-tint-dark:#070A10}html[data-dsh-aqua][data-aqua-preset=\"mist\"]{--gd-orb-1:rgba(110,205,255,.28);--gd-orb-2:rgba(160,190,255,.22);--gd-orb-3:rgba(140,230,235,.18);--gd-orb-4:rgba(255,195,215,.16);--gd-rim-c1:rgba(150,215,255,.36);--gd-rim-c2:rgba(175,195,255,.25);--gd-rim-c3:rgba(150,235,250,.26);--gd-rim-c4:rgba(230,190,255,.20)}html[data-dsh-aqua][data-aqua-preset=\"ocean\"]{--gd-orb-1:rgba(45,155,255,.32);--gd-orb-2:rgba(35,85,230,.28);--gd-orb-3:rgba(0,205,205,.24);--gd-orb-4:rgba(115,95,255,.24);--gd-rim-c1:rgba(80,170,255,.44);--gd-rim-c2:rgba(115,120,255,.32);--gd-rim-c3:rgba(60,225,230,.34);--gd-rim-c4:rgba(160,125,255,.26)}html[data-dsh-aqua][data-aqua-preset=\"aurora\"]{--gd-orb-1:rgba(45,230,170,.30);--gd-orb-2:rgba(55,150,255,.24);--gd-orb-3:rgba(150,85,255,.28);--gd-orb-4:rgba(255,90,195,.24);--gd-rim-c1:rgba(70,230,180,.44);--gd-rim-c2:rgba(90,165,255,.34);--gd-rim-c3:rgba(170,100,255,.36);--gd-rim-c4:rgba(255,110,200,.28)}html[data-dsh-aqua][data-aqua-preset=\"warm\"]{--gd-orb-1:rgba(255,170,80,.32);--gd-orb-2:rgba(255,115,130,.26);--gd-orb-3:rgba(255,210,120,.26);--gd-orb-4:rgba(190,120,255,.16);--gd-rim-c1:rgba(255,185,100,.42);--gd-rim-c2:rgba(255,140,120,.32);--gd-rim-c3:rgba(255,220,150,.32);--gd-rim-c4:rgba(220,145,255,.20)}html[data-dsh-aqua]:not([data-aqua-preset=\"obsidian\"]) [data-dsh-aqua-ambient]::after{content:\"\"!important;position:absolute!important;inset:0!important;pointer-events:none!important;background:linear-gradient(rgba(3,8,16,var(--gd-dark-veil, 0)), rgba(3,8,16,var(--gd-dark-veil, 0))), radial-gradient(430px 380px at 6% 22%, var(--gd-orb-1) 0%, rgba(0,0,0,0) 70%),\n    radial-gradient(520px 420px at 96% 24%, var(--gd-orb-2) 0%, rgba(0,0,0,0) 70%),\n    radial-gradient(460px 380px at 14% 86%, var(--gd-orb-3) 0%, rgba(0,0,0,0) 70%),\n    radial-gradient(560px 440px at 82% 84%, var(--gd-orb-4) 0%, rgba(0,0,0,0) 70%),\n    linear-gradient(rgba(255,255,255,var(--dsh-aqua-brightness-white,0)), rgba(255,255,255,var(--dsh-aqua-brightness-white,0))),\n    linear-gradient(rgba(0,0,0,var(--dsh-aqua-brightness-black,0)), rgba(0,0,0,var(--dsh-aqua-brightness-black,0)))!important}html[data-dsh-aqua][data-aqua-preset=\"obsidian\"]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]){background:radial-gradient(120% 100% at 16% 0%, rgba(255,255,255,.15) 0%, rgba(220,235,255,.045) 28%, rgba(255,255,255,0) 56%),\n    linear-gradient(180deg, rgba(190,215,255,.08) 0%, rgba(190,215,255,0) 48%),\n    color-mix(in srgb, #070A10 calc(26% + 24% * var(--dsh-aqua-frost, 1)), rgba(5,9,16,.20))!important}html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]))::after{background:radial-gradient(circle 220px at var(--gd-light-x, 50%) var(--gd-light-y, 50%), rgba(255,255,255,var(--gd-light-a, 0)) 0%, rgba(255,255,255,var(--gd-light-b, 0)) 18%, rgba(255,255,255,0) 46%),\n    conic-gradient(from 200deg at 50% 50%, rgba(255,255,255,0) 0deg, var(--gd-rim-c1) 24deg, var(--gd-rim-c2) 48deg, rgba(255,255,255,0) 82deg, rgba(255,255,255,0) 184deg, var(--gd-rim-c3) 226deg, var(--gd-rim-c4) 264deg, rgba(255,255,255,0) 308deg, rgba(255,255,255,0) 360deg)!important}html[data-dsh-aqua] body[data-ds-dark-theme]{--gd-dark-veil:.08}html[data-dsh-aqua][data-aqua-preset=\"mist\"] body[data-ds-dark-theme]{--gd-dark-veil:.06}html[data-dsh-aqua][data-aqua-preset=\"ocean\"] body[data-ds-dark-theme]{--gd-dark-veil:.08}html[data-dsh-aqua][data-aqua-preset=\"aurora\"] body[data-ds-dark-theme]{--gd-dark-veil:.42;--gd-orb-1:rgba(45,230,170,.16);--gd-orb-2:rgba(55,150,255,.12);--gd-orb-3:rgba(150,85,255,.15);--gd-orb-4:rgba(255,90,195,.11)}html[data-dsh-aqua][data-aqua-preset=\"warm\"] body[data-ds-dark-theme]{--gd-dark-veil:.36;--gd-orb-1:rgba(255,170,80,.17);--gd-orb-2:rgba(255,115,130,.13);--gd-orb-3:rgba(255,210,120,.12);--gd-orb-4:rgba(190,120,255,.08)}html[data-dsh-aqua][data-aqua-preset]:is([data-dsh-float],[data-dsh-compat]) body:not([data-ds-dark-theme]) :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]){background:var(--gd-glass-bg-light)!important;border-color:rgba(20,45,80,.20)!important;box-shadow:inset 1px 1px 0 -0.2px rgba(255,255,255,.95),\n    inset -1px -1px 0 -0.2px rgba(255,255,255,.40),\n    inset 0 0 0 .5px rgba(255,255,255,.16),\n    0 1px 2px rgba(8,24,48,.07),\n    0 14px 34px -20px rgba(8,24,48,.20)!important}html[data-dsh-aqua][data-aqua-preset]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]){background:var(--gd-glass-bg-dark)!important;border-color:rgba(255,255,255,.08)!important;box-shadow:inset 1px 1px 0 -0.4px rgba(245,250,255,.62),\n    inset -1px -1px 0 -0.4px rgba(190,220,255,.18),\n    inset 0 0 0 .5px rgba(0,0,0,.28),\n    0 1px 2px rgba(0,0,0,.30),\n    0 18px 42px -18px rgba(0,0,0,.55)!important}html[data-dsh-aqua]:not([data-aqua-preset=\"obsidian\"]):is([data-dsh-float],[data-dsh-compat]) body :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]))::after{opacity:.26!important;filter:blur(.35px) saturate(1.08)!important}html[data-dsh-aqua]:not([data-aqua-preset=\"obsidian\"]):is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]))::after{opacity:.34!important;filter:blur(.35px) saturate(1.15)!important}html[data-dsh-aqua][data-aqua-preset=\"obsidian\"]:is([data-dsh-float],[data-dsh-compat]) body:not([data-ds-dark-theme]) :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]))::after{opacity:.46!important}html[data-dsh-aqua] :is( header [data-session-panel-toggle], header [data-context-menu-trigger], header [data-sidebar-right-expand], header button[aria-label=\"更多会话视图\"], header [data-cm-display=\"session-header\"], [data-composer-card] [data-dsh-add] ){border-radius:999px!important;background:linear-gradient(155deg, rgba(255,255,255,.20) 0%, rgba(255,255,255,.045) 46%, rgba(255,255,255,.10) 100%),\n    color-mix(in srgb, var(--gd-tint-light) 10%, transparent)!important;box-shadow:inset 0.8px 1px 0 rgba(255,255,255,.52),\n    inset -0.8px -1px 0 rgba(255,255,255,.18),\n    inset 0 0 0 .5px rgba(30,70,130,.07),\n    0 1px 2px rgba(8,24,48,.04),\n    0 4px 12px -8px rgba(8,24,48,.14)!important;border-color:rgba(255,255,255,.28)!important;transition:background .16s ease, box-shadow .16s ease}html[data-dsh-aqua] body[data-ds-dark-theme] :is( header [data-session-panel-toggle], header [data-context-menu-trigger], header [data-sidebar-right-expand], header [aria-label=\"更多会话视图\"], header [data-cm-display=\"session-header\"], [data-composer-card] [data-dsh-add] ){background:linear-gradient(155deg, rgba(255,255,255,.11) 0%, rgba(255,255,255,.025) 46%, rgba(255,255,255,.06) 100%),\n    color-mix(in srgb, var(--gd-tint-dark) 14%, transparent)!important;box-shadow:inset 0.8px 1px 0 rgba(255,255,255,.30),\n    inset -0.8px -1px 0 rgba(255,255,255,.08),\n    inset 0 0 0 .5px rgba(0,0,0,.26),\n    0 1px 2px rgba(0,0,0,.16),\n    0 4px 12px -8px rgba(0,0,0,.30)!important;border-color:rgba(255,255,255,.08)!important}html[data-dsh-aqua] :is( header [data-session-panel-toggle]:hover, header [data-context-menu-trigger]:hover, header [data-sidebar-right-expand]:hover, header button[aria-label=\"更多会话视图\"]:hover, [data-composer-card] [data-dsh-add]:hover ){background:linear-gradient(155deg, rgba(255,255,255,.50) 0%, rgba(255,255,255,.18) 46%, rgba(255,255,255,.30) 100%),\n    color-mix(in srgb, var(--gd-tint-light) 14%, transparent)!important;box-shadow:inset 0.8px 1px 0 rgba(255,255,255,.85),\n    inset -0.8px -1px 0 rgba(255,255,255,.34),\n    inset 0 0 0 .5px rgba(30,70,130,.09),\n    0 4px 12px -7px rgba(8,24,48,.20)!important}html[data-dsh-aqua] body[data-ds-dark-theme] :is( header [data-session-panel-toggle]:hover, header [data-context-menu-trigger]:hover, header [data-sidebar-right-expand]:hover, header [aria-label=\"更多会话视图\"]:hover, [data-composer-card] [data-dsh-add]:hover ){background:linear-gradient(155deg, rgba(255,255,255,.22) 0%, rgba(255,255,255,.07) 46%, rgba(255,255,255,.12) 100%),\n    color-mix(in srgb, var(--gd-tint-dark) 18%, transparent)!important;box-shadow:inset 0.8px 1px 0 rgba(255,255,255,.44),\n    inset -0.8px -1px 0 rgba(255,255,255,.14),\n    inset 0 0 0 .5px rgba(0,0,0,.28),\n    0 4px 12px -7px rgba(0,0,0,.36)!important}html[data-dsh-aqua] header [role=\"tab\"][aria-selected=\"true\"]{border-radius:999px!important;background:linear-gradient(155deg, rgba(255,255,255,.34) 0%, rgba(255,255,255,.12) 46%, rgba(255,255,255,.22) 100%),\n    color-mix(in srgb, var(--gd-tint-light) 13%, transparent)!important;box-shadow:inset 0.8px 1.2px 0 rgba(255,255,255,.72),\n    inset -0.8px -1px 0 rgba(255,255,255,.28),\n    inset 0 0 0 .5px rgba(30,70,130,.07),\n    0 1px 2px rgba(8,24,48,.05),\n    0 5px 14px -9px rgba(8,24,48,.16)!important;border-color:rgba(255,255,255,.36)!important}html[data-dsh-aqua] body[data-ds-dark-theme] header [role=\"tab\"][aria-selected=\"true\"]{background:linear-gradient(155deg, rgba(255,255,255,.14) 0%, rgba(255,255,255,.04) 46%, rgba(255,255,255,.08) 100%),\n    color-mix(in srgb, var(--gd-tint-dark) 17%, transparent)!important;box-shadow:inset 0.8px 1.2px 0 rgba(255,255,255,.34),\n    inset -0.8px -1px 0 rgba(255,255,255,.09),\n    inset 0 0 0 .5px rgba(0,0,0,.26),\n    0 1px 2px rgba(0,0,0,.16),\n    0 5px 14px -9px rgba(0,0,0,.30)!important;border-color:rgba(255,255,255,.09)!important}html[data-dsh-aqua] [data-composer-card] button[class*=\"_primary\"]{box-shadow:inset 0.8px 1px 0 rgba(255,255,255,.20),\n    inset -0.8px -1px 0 rgba(0,0,0,.07),\n    0 1px 4px -1px rgba(20,50,100,.18),\n    0 0 0 .5px rgba(20,60,120,.10)!important}html[data-dsh-aqua] header [role=\"tab\"]:not([aria-selected=\"true\"]):hover{border-radius:999px!important;background:linear-gradient(155deg, rgba(255,255,255,.24), rgba(255,255,255,.06))!important;box-shadow:inset 0.8px 1px 0 rgba(255,255,255,.40), 0 2px 8px -6px rgba(8,24,48,.12)!important}html[data-dsh-aqua]{--gd-glass-bg-light:linear-gradient(rgba(0,0,0,var(--gd-local-scrim,0)), rgba(0,0,0,var(--gd-local-scrim,0))),\n    radial-gradient(120% 100% at 16% 0%, rgba(255,255,255,.10) 0%, rgba(255,255,255,.025) 26%, rgba(255,255,255,0) 50%),\n    linear-gradient(180deg, rgba(255,255,255,.05) 0%, rgba(255,255,255,0) 42%),\n    color-mix(in srgb, var(--gd-tint-light) var(--gd-local-tint-pct, 18%), rgba(255,255,255,0));--gd-glass-bg-dark:linear-gradient(rgba(0,0,0,var(--gd-local-scrim,0)), rgba(0,0,0,var(--gd-local-scrim,0))),\n    radial-gradient(120% 100% at 16% 0%, rgba(255,255,255,.07) 0%, rgba(220,235,255,.02) 26%, rgba(255,255,255,0) 50%),\n    linear-gradient(180deg, rgba(210,230,255,.035) 0%, rgba(210,230,255,0) 42%),\n    color-mix(in srgb, var(--gd-tint-dark) var(--gd-local-tint-pct, 24%), rgba(6,12,22,.14))}html[data-dsh-aqua][data-aqua-preset=\"obsidian\"]{--gd-glass-bg-dark:linear-gradient(rgba(0,0,0,var(--gd-local-scrim,0)), rgba(0,0,0,var(--gd-local-scrim,0))),\n    radial-gradient(120% 100% at 16% 0%, rgba(255,255,255,.09) 0%, rgba(220,235,255,.025) 28%, rgba(255,255,255,0) 52%),\n    linear-gradient(180deg, rgba(190,215,255,.045) 0%, rgba(190,215,255,0) 45%),\n    color-mix(in srgb, #070A10 var(--gd-local-tint-pct, 30%), rgba(5,9,16,.12))}html[data-dsh-aqua] body span[role=\"tooltip\"][data-side][data-align], html[data-dsh-aqua] body span[role=\"tooltip\"][data-side][data-portal], html[data-dsh-aqua][data-dsh-float] body span[role=\"tooltip\"][data-side], html[data-dsh-aqua][data-dsh-compat] body span[role=\"tooltip\"][data-side][data-align], html[data-dsh-aqua] body span[role=\"tooltip\"][data-side], html[data-dsh-aqua] body [role=\"tooltip\"]{background:color-mix(in srgb, rgba(248,251,255,.96) calc(var(--dsh-aqua-menu-opacity,.76) * 100%), transparent)!important;color:#10233B!important;border:1px solid rgba(255,255,255,.62)!important;border-radius:calc(var(--aqfx-radius-unit, 16px) * .75)!important;box-shadow:inset 1px 1px 0 rgba(255,255,255,.92),\n    inset -1px -1px 0 rgba(255,255,255,.40),\n    0 1px 2px rgba(8,24,48,.08),\n    0 10px 28px -10px rgba(8,24,48,.28)!important;backdrop-filter:blur(var(--dsh-aqua-menu-blur,22px)) saturate(165%)!important;-webkit-backdrop-filter:blur(var(--dsh-aqua-menu-blur,22px)) saturate(165%)!important;text-shadow:none!important;--dsw-alias-tooltip-label:#10233B;--dsw-alias-tooltip-key-bg:rgba(16,35,59,.12)}html[data-dsh-aqua] body[data-ds-dark-theme] span[role=\"tooltip\"][data-side], html[data-dsh-aqua] body[data-ds-dark-theme] [role=\"tooltip\"]{background:color-mix(in srgb, rgba(24,34,52,.92) calc(var(--dsh-aqua-menu-opacity,.76) * 100%), transparent)!important;color:#F2F7FF!important;border:1px solid rgba(255,255,255,.16)!important;box-shadow:inset 1px 1px 0 rgba(255,255,255,.34),\n    inset -1px -1px 0 rgba(255,255,255,.12),\n    0 1px 2px rgba(0,0,0,.18),\n    0 10px 28px -10px rgba(0,0,0,.45)!important;--dsw-alias-tooltip-label:#F2F7FF;--dsw-alias-tooltip-key-bg:rgba(148,180,220,.18)}html[data-dsh-aqua] body:not([data-ds-dark-theme]) [role=\"tooltip\"] :is(span,div,label,kbd,small,strong){color:#10233B!important}html[data-dsh-aqua] body[data-ds-dark-theme] [role=\"tooltip\"] :is(span,div,label,kbd,small,strong){color:#F2F7FF!important}html[data-dsh-aqua] body:not([data-ds-dark-theme]) :is([role=\"menu\"],[role=\"listbox\"]){color:#10233B!important}html[data-dsh-aqua] body[data-ds-dark-theme] :is([role=\"menu\"],[role=\"listbox\"]){color:#F2F7FF!important}html[data-dsh-aqua] body:not([data-ds-dark-theme]) [data-dsh-hovercard]{background:radial-gradient(130% 80% at 14% 0%, rgba(255,255,255,.62) 0%, rgba(255,255,255,.16) 24%, rgba(255,255,255,0) 52%),\n    linear-gradient(180deg, rgba(255,255,255,.12), rgba(255,255,255,0) 58%),\n    color-mix(in srgb, rgba(248,251,255,.96) calc(var(--dsh-aqua-menu-opacity,.76) * 100%), transparent)!important;backdrop-filter:blur(var(--dsh-aqua-menu-blur,22px)) saturate(175%) brightness(1.02)!important;-webkit-backdrop-filter:blur(var(--dsh-aqua-menu-blur,22px)) saturate(175%) brightness(1.02)!important;border:1px solid rgba(255,255,255,.55)!important;color:#172b46!important;box-shadow:inset 1px 1px 0 rgba(255,255,255,.86),\n    inset -1px -1px 0 rgba(255,255,255,.36),\n    0 2px 6px rgba(19,45,83,.08),\n    0 16px 38px -12px rgba(19,45,83,.24)!important}html[data-dsh-aqua] body[data-ds-dark-theme] [data-dsh-hovercard]{background:radial-gradient(130% 80% at 14% 0%, rgba(255,255,255,.18) 0%, rgba(255,255,255,.05) 24%, rgba(255,255,255,0) 52%),\n    linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,0) 58%),\n    color-mix(in srgb, rgba(24,34,52,.92) calc(var(--dsh-aqua-menu-opacity,.76) * 100%), transparent)!important;backdrop-filter:blur(var(--dsh-aqua-menu-blur,22px)) saturate(165%)!important;-webkit-backdrop-filter:blur(var(--dsh-aqua-menu-blur,22px)) saturate(165%)!important;border:1px solid rgba(255,255,255,.16)!important;color:var(--dsw-alias-hovercard-label-primary, #F0F6FF)!important;box-shadow:inset 1px 1px 0 rgba(255,255,255,.34),\n    inset -1px -1px 0 rgba(255,255,255,.12),\n    0 16px 40px -12px rgba(0,0,0,.50)!important}html[data-dsh-aqua]:not([data-aqua-user-font]) body, html[data-dsh-aqua]:not([data-aqua-user-font]) button, html[data-dsh-aqua]:not([data-aqua-user-font]) input, html[data-dsh-aqua]:not([data-aqua-user-font]) textarea, html[data-dsh-aqua]:not([data-aqua-user-font]) select{font-family:-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"SF Pro Display\", \"Segoe UI Variable Text\", \"Segoe UI\", system-ui, sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}html[data-dsh-aqua] body{letter-spacing:-0.006em}html[data-dsh-aqua] :is(h1,h2,h3,h4,[role=\"heading\"]){letter-spacing:-0.02em;font-weight:600}html[data-dsh-aqua] [role=\"dialog\"] h2{font-family:-apple-system,BlinkMacSystemFont,\"SF Pro Display\",\"Segoe UI Variable Display\",\"Segoe UI\",system-ui,sans-serif!important;font-weight:600!important;letter-spacing:-0.022em!important}html[data-dsh-aqua] header [role=\"tab\"]{letter-spacing:-0.016em}html[data-dsh-aqua] header [role=\"tab\"][aria-selected=\"true\"]{font-weight:600}html[data-dsh-aqua] [data-dsh-stats],html[data-dsh-aqua] [data-dsh-stats] *{font-variant-numeric:tabular-nums}html[data-dsh-aqua][data-aqua-preset]:is([data-dsh-float],[data-dsh-compat]) body:not([data-ds-dark-theme]) :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]), html[data-dsh-aqua]:not([data-aqua-preset]):is([data-dsh-float],[data-dsh-compat]) body:not([data-ds-dark-theme]) :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]){border-color:rgba(0,0,0,.08)!important;box-shadow:inset 1px 1px 0 -.25px rgba(255,255,255,.95),inset -1px -1px 0 -.25px rgba(255,255,255,.36),inset 0 14px 24px -20px rgba(255,255,255,.55),inset 0 -22px 30px -24px rgba(110,175,255,.22),0 1px 2px rgba(8,24,48,.07),0 18px 44px -22px rgba(8,24,48,.28)!important}html[data-dsh-aqua][data-aqua-preset]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]), html[data-dsh-aqua]:not([data-aqua-preset]):is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]),[data-composer-card]){border-color:rgba(255,255,255,.10)!important;box-shadow:inset 1px 1px 0 -.25px rgba(240,248,255,.56),inset -1px -1px 0 -.25px rgba(190,220,255,.16),inset 0 14px 26px -20px rgba(220,238,255,.16),inset 0 -22px 32px -24px rgba(64,140,255,.20),0 1px 2px rgba(0,2,8,.42),0 20px 46px -22px rgba(0,2,8,.62)!important}html[data-dsh-aqua] :focus-visible{outline:2px solid #6e9be8d9;outline-offset:2px}html[data-dsh-aqua] [role=\"dialog\"]{box-shadow:0 1px 2px rgba(0,0,0,.05),0 18px 44px -22px rgba(0,0,0,.28)!important}html[data-dsh-aqua] body[data-ds-dark-theme] [role=\"dialog\"]{box-shadow:0 1px 2px rgba(0,0,0,.30),0 20px 48px -22px rgba(0,0,0,.60)!important}";
   
return function () {
    const el = document.getElementById(STYLE_ID);
    if (el) el.remove();
   };
  }
  function startAquaBrutalCss() {
   const STYLE_ID = "dsh-aqua-brutal-css";
   let style = document.getElementById(STYLE_ID);
   if (!style) { style = document.createElement("style"); style.id = STYLE_ID; document.head.appendChild(style); }
   style.textContent = "html:not([data-windows-titlebar])[data-dsh-aqua][data-dsh-float] :is(header,[data-dsh-sidebar-col],[data-composer-card],[data-dsh-inputbar]:has([data-dsh-stats])), html[data-dsh-aqua][data-dsh-compat] :is(header,[data-dsh-sidebar-col],[data-composer-card],[data-dsh-inputbar]:has([data-dsh-stats])){backdrop-filter:blur(calc(var(--dsh-aqua-blur, 32px) * 0.10)) saturate(140%)!important;-webkit-backdrop-filter:blur(calc(var(--dsh-aqua-blur, 32px) * 0.10)) saturate(140%)!important;background:linear-gradient(rgba(255,255,255,.03), rgba(255,255,255,.01)),\n    var(--gd-glass-bg-light, rgba(255,255,255,.18))!important;border:1px solid rgba(0,0,0,.09)!important;border-radius:calc(var(--aqfx-radius-unit, 16px) * 1.375)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.85),\n    0 1px 2px rgba(0,0,0,.05),\n    0 20px 48px -24px rgba(0,0,0,.30)!important}html:not([data-windows-titlebar])[data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-composer-card],[data-dsh-inputbar]:has([data-dsh-stats])), html[data-dsh-aqua][data-dsh-compat] body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-composer-card],[data-dsh-inputbar]:has([data-dsh-stats])){backdrop-filter:blur(calc(var(--dsh-aqua-blur, 32px) * 0.10)) saturate(180%) brightness(1.04)!important;-webkit-backdrop-filter:blur(calc(var(--dsh-aqua-blur, 32px) * 0.10)) saturate(180%) brightness(1.04)!important;background:linear-gradient(rgba(10,14,22,.03), rgba(10,14,22,.01)),\n    var(--gd-glass-bg-dark, rgba(20,28,44,.24))!important;border:1px solid rgba(255,255,255,.12)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.26),\n    0 1px 2px rgba(0,0,0,.30),\n    0 22px 52px -24px rgba(0,0,0,.56)!important}html[data-windows-titlebar][data-dsh-aqua] [data-dsh-frame] [data-dsh-sidebar-col]::before{backdrop-filter:blur(calc(var(--dsh-aqua-blur, 32px) * 0.10)) saturate(140%)!important;-webkit-backdrop-filter:blur(calc(var(--dsh-aqua-blur, 32px) * 0.10)) saturate(140%)!important}html[data-windows-titlebar][data-dsh-aqua] [data-dsh-frame] [data-dsh-sidebar-col]{border-radius:calc(var(--aqfx-radius-unit, 16px) * 1.375)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.85), 0 1px 2px rgba(0,0,0,.05), 0 20px 48px -24px rgba(0,0,0,.30)!important}html[data-windows-titlebar][data-dsh-aqua] body[data-ds-dark-theme] [data-dsh-frame] [data-dsh-sidebar-col]{box-shadow:inset 0 1px 0 rgba(255,255,255,.26), 0 1px 2px rgba(0,0,0,.30), 0 22px 52px -24px rgba(0,0,0,.56)!important}html[data-dsh-aqua][data-dsh-float] [data-dsh-inputbar]:has([data-dsh-stats]) [data-composer-card]{background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border:none!important;box-shadow:none!important}html[data-dsh-aqua]:not([data-aqua-preset=\"obsidian\"]):is([data-dsh-float],[data-dsh-compat]) body :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]))::after{opacity:0!important}html[data-dsh-aqua] body [data-conversation-scroll]{font-size:17px!important;line-height:1.47!important;letter-spacing:-0.374px!important}html[data-dsh-aqua] body :is(h1,h2,h3,h4,[role=\"heading\"]){font-family:-apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"Segoe UI Variable Display\", \"Segoe UI\", system-ui, sans-serif!important;font-weight:600!important;letter-spacing:-0.03em!important;line-height:1.1!important}html[data-dsh-aqua] [role=\"dialog\"] h2{font-size:28px!important;letter-spacing:-0.022em!important}html[data-dsh-aqua] header [role=\"tab\"]{font-size:13px!important;letter-spacing:-0.02em!important;padding:6px 14px!important}html[data-dsh-aqua] header [role=\"tab\"][aria-selected=\"true\"]{font-weight:600!important}html[data-dsh-aqua] [data-dsh-stats],html[data-dsh-aqua] [data-dsh-stats] *{font-size:12px!important;letter-spacing:-0.01em!important;font-variant-numeric:tabular-nums!important}html[data-dsh-aqua] :is(button,[role=\"button\"]):not([data-dsh-sidebar-col] *){font-size:14px!important;letter-spacing:-0.224px!important;font-weight:400!important}html[data-dsh-aqua] [role=\"dialog\"], html[data-dsh-aqua] [data-dsh-hovercard], html[data-dsh-aqua] [class*=\"card\"]:not([data-dsh-sidebar-col] *), html[data-dsh-aqua] [role=\"menu\"], html[data-dsh-aqua] [role=\"listbox\"]{border-radius:calc(var(--aqfx-radius-unit, 16px) * 1.125)!important}html[data-dsh-aqua] [role=\"menu\"] [role=\"menuitem\"], html[data-dsh-aqua] [role=\"listbox\"] [role=\"option\"]{border-radius:calc(var(--aqfx-radius-unit, 16px) * .5)!important;padding:10px 14px!important}html[data-dsh-aqua] :is( [data-composer-card] button[class*=\"_primary\"], header [data-session-panel-toggle], header [data-context-menu-trigger], header [data-sidebar-right-expand], header [aria-label=\"更多会话视图\"], header [data-cm-display=\"session-header\"], [data-composer-card] [data-dsh-add], [data-cm-display=\"session-header\"] ){border-radius:9999px!important}html[data-dsh-aqua] body [role=\"dialog\"]{box-shadow:0 1px 2px rgba(0,0,0,.06), 0 24px 64px -28px rgba(0,0,0,.38)!important;backdrop-filter:blur(32px) saturate(180%)!important;-webkit-backdrop-filter:blur(32px) saturate(180%)!important}html[data-dsh-aqua] body[data-ds-dark-theme] [role=\"dialog\"]{box-shadow:0 1px 2px rgba(0,0,0,.32), 0 26px 68px -28px rgba(0,0,0,.70)!important}html[data-windows-titlebar][data-dsh-aqua][data-dsh-float] body:not([data-ds-dark-theme]) :is(header,[data-composer-card]), html[data-windows-titlebar][data-dsh-aqua][data-dsh-compat] body:not([data-ds-dark-theme]) :is(header,[data-composer-card]){backdrop-filter:blur(calc(var(--dsh-aqua-blur, 32px) * 0.10)) saturate(140%)!important;-webkit-backdrop-filter:blur(calc(var(--dsh-aqua-blur, 32px) * 0.10)) saturate(140%)!important;background:linear-gradient(rgba(255,255,255,.03), rgba(255,255,255,.01)),\n    var(--gd-glass-bg-light, rgba(255,255,255,.18))!important;border:1px solid rgba(0,0,0,.09)!important;border-radius:calc(var(--aqfx-radius-unit, 16px) * 1.375)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.85),\n    0 1px 2px rgba(0,0,0,.05),\n    0 20px 48px -24px rgba(0,0,0,.30)!important}html[data-windows-titlebar][data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] :is(header,[data-composer-card]), html[data-windows-titlebar][data-dsh-aqua][data-dsh-compat] body[data-ds-dark-theme] :is(header,[data-composer-card]){backdrop-filter:blur(calc(var(--dsh-aqua-blur, 32px) * 0.10)) saturate(180%) brightness(1.04)!important;-webkit-backdrop-filter:blur(calc(var(--dsh-aqua-blur, 32px) * 0.10)) saturate(180%) brightness(1.04)!important;background:linear-gradient(rgba(10,14,22,.03), rgba(10,14,22,.01)),\n    var(--gd-glass-bg-dark, rgba(20,28,44,.24))!important;border:1px solid rgba(255,255,255,.12)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.26),\n    0 1px 2px rgba(0,0,0,.30),\n    0 22px 52px -24px rgba(0,0,0,.56)!important}html[data-windows-titlebar][data-dsh-aqua][data-dsh-float] [data-dsh-inputbar]:has([data-dsh-stats]) [data-composer-card]{background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border:none!important;box-shadow:none!important}html[data-dsh-aqua] body [data-conversation-content][data-conversation-variant=\"main\"]{border:1px solid rgba(0,0,0,0.07)!important;border-radius:calc(var(--aqfx-radius-unit, 16px) * 1.375)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,0.95), 0 1px 2px rgba(0,0,0,0.04), 0 20px 52px -28px rgba(0,0,0,0.24)!important}html[data-dsh-aqua] body[data-ds-dark-theme] [data-conversation-content][data-conversation-variant=\"main\"]{border:1px solid rgba(255,255,255,0.09)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,0.16), 0 1px 2px rgba(0,0,0,0.30), 0 24px 56px -28px rgba(0,0,0,0.62)!important}html[data-dsh-aqua] [data-composer-card]{box-shadow:inset 0 1px 0 rgba(255,255,255,0.85), 0 2px 4px rgba(0,0,0,0.05), 0 22px 48px -24px rgba(0,0,0,0.30)!important}html[data-dsh-aqua] body[data-ds-dark-theme] [data-composer-card]{box-shadow:inset 0 1px 0 rgba(255,255,255,0.26), 0 2px 4px rgba(0,0,0,0.30), 0 24px 52px -24px rgba(0,0,0,0.62)!important}html[data-dsh-aqua] [data-conversation-content] [data-chat-flow] > * + *{margin-top:20px!important}html[data-dsh-aqua] [data-conversation-content] [class*=\"markdown\"] p{margin:0 0 12px!important}html[data-windows-titlebar][data-dsh-aqua][data-dsh-float] body:not([data-ds-dark-theme]) :is(header,[data-dsh-sidebar-col],[data-composer-card]){border:1px solid rgba(0,0,0,0.08)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,0.92),\n    inset 0 -1px 0 rgba(255,255,255,0.34),\n    0 0 0 .5px rgba(8,24,48,0.06),\n    0 2px 4px rgba(0,0,0,0.05),\n    0 20px 48px -24px rgba(0,0,0,0.26)!important}html[data-windows-titlebar][data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-composer-card]){border:1px solid rgba(255,255,255,0.11)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,0.28),\n    inset 0 -1px 0 rgba(255,255,255,0.10),\n    0 0 0 .5px rgba(0,0,0,0.28),\n    0 2px 4px rgba(0,0,0,0.30),\n    0 22px 52px -24px rgba(0,0,0,0.56)!important}html[data-dsh-aqua] [data-message-bubble]{border:1px solid rgba(255,255,255,.42)!important;box-shadow:inset 1px 1px 0 rgba(255,255,255,.70),\n    inset -1px -1px 0 rgba(255,255,255,.20),\n    0 1px 2px rgba(8,24,48,.05),\n    0 8px 20px -12px rgba(8,24,48,.22)!important}html[data-dsh-aqua] body[data-ds-dark-theme] [data-message-bubble]{border:1px solid rgba(255,255,255,.16)!important;box-shadow:inset 1px 1px 0 rgba(255,255,255,.22),\n    inset -1px -1px 0 rgba(255,255,255,.08),\n    0 1px 2px rgba(0,0,0,.25),\n    0 8px 20px -12px rgba(0,0,0,.50)!important}html[data-dsh-aqua]{--gd-glass-bg-light:color-mix(in srgb, var(--gd-tint-light) var(--gd-local-tint-pct, 2%), transparent)!important;--gd-glass-bg-dark:color-mix(in srgb, var(--gd-tint-dark) var(--gd-local-tint-pct, 3%), transparent)!important;--gd-optics-bg-light:radial-gradient(120% 100% at 16% 0%, rgba(255,255,255,.02), rgba(255,255,255,0) 30%), color-mix(in srgb, var(--gd-tint-light) calc(1% + 4% * var(--dsh-aqua-frost,1)), transparent)!important;--gd-optics-bg-dark:radial-gradient(120% 100% at 16% 0%, rgba(255,255,255,.02), rgba(255,255,255,0) 30%), color-mix(in srgb, var(--gd-tint-dark) calc(1% + 4% * var(--dsh-aqua-frost,1)), rgba(8,15,26,.02))!important;--gd-dark-veil:0!important;--gd-orb-1:rgba(80,180,255,.04)!important;--gd-orb-2:rgba(160,130,255,.04)!important;--gd-orb-3:rgba(255,180,110,.04)!important;--gd-orb-4:rgba(90,235,200,.04)!important}html[data-dsh-aqua] body [data-conversation-content][data-conversation-variant=\"main\"]{background:transparent!important}html[data-dsh-aqua] body[data-ds-dark-theme] [data-conversation-content][data-conversation-variant=\"main\"]{background:transparent!important}html[data-dsh-aqua] body [data-conversation-scroll]{text-shadow:none!important}html[data-windows-titlebar][data-dsh-aqua][data-dsh-float] body:not([data-ds-dark-theme]) :is(header,[data-dsh-sidebar-col],[data-composer-card]){background:var(--gd-glass-bg-light, transparent)!important}html[data-windows-titlebar][data-dsh-aqua][data-dsh-float] body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-composer-card]){background:var(--gd-glass-bg-dark, transparent)!important}html[data-windows-titlebar][data-dsh-aqua] [data-dsh-frame] [data-dsh-sidebar-col]{background:linear-gradient(rgba(255,255,255,.03), rgba(255,255,255,0)), var(--gd-glass-bg-light, transparent)!important}html[data-windows-titlebar][data-dsh-aqua] body[data-ds-dark-theme] [data-dsh-frame] [data-dsh-sidebar-col]{background:linear-gradient(rgba(10,14,22,.03), rgba(10,14,22,0)), var(--gd-glass-bg-dark, transparent)!important}html[data-dsh-aqua] :is([role=\"dialog\"],[role=\"menu\"],[role=\"listbox\"],[role=\"tooltip\"],[class*=\"popover\"],[class*=\"dropdown\"]){background:color-mix(in srgb, rgba(248,251,255,.98) max(calc(var(--dsh-aqua-menu-opacity,.76) * 100%), 72%), transparent)!important;backdrop-filter:blur(var(--dsh-aqua-menu-blur, 22px)) saturate(1.25)!important;-webkit-backdrop-filter:blur(var(--dsh-aqua-menu-blur, 22px)) saturate(1.25)!important}html[data-dsh-aqua] body[data-ds-dark-theme] :is([role=\"dialog\"],[role=\"menu\"],[role=\"listbox\"],[role=\"tooltip\"],[class*=\"popover\"],[class*=\"dropdown\"]){background:color-mix(in srgb, rgba(20,28,44,.97) max(calc(var(--dsh-aqua-menu-opacity,.76) * 100%), 72%), transparent)!important}html[data-dsh-aqua] :is([data-message-bubble],[data-dsh-aqua-fade],[data-dsh-new-session],[data-dsh-add],[class*=\"KrldvW_caption\"],[class*=\"KrldvW_close\"]){backdrop-filter:none!important;-webkit-backdrop-filter:none!important}html[data-dsh-aqua] [data-chat-flow] > *{contain:layout style}html[data-dsh-aqua] :is(header,[data-dsh-sidebar-col],[data-composer-card],[data-dsh-inputbar]){contain:style}";
   return function () { const el = document.getElementById(STYLE_ID); if (el) el.remove(); };
  }
  /* GlassDream 1.39 polish layer. Appended after the accumulated sheets so equal-specificity
     rules win by source order; never mutates the existing style tags. */
  function startAquaPolishCss() {
    const STYLE_ID = "dsh-aqua-polish";
    let style = document.getElementById(STYLE_ID);
    if (!style) { style = document.createElement("style"); style.id = STYLE_ID; document.head.appendChild(style); }
    style.textContent = "html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body:not([data-ds-dark-theme]) [data-message-bubble]:not([role=\"tooltip\"]),html[data-dsh-aqua]:is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] [data-message-bubble]:not([role=\"tooltip\"]){backdrop-filter:none!important;-webkit-backdrop-filter:none!important}\nhtml[data-dsh-aqua]:not([data-aqua-preset=\"obsidian\"]):is([data-dsh-float],[data-dsh-compat]) body :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]))::after{opacity:.22!important}\nhtml[data-dsh-aqua]:not([data-aqua-preset=\"obsidian\"]):is([data-dsh-float],[data-dsh-compat]) body[data-ds-dark-theme] :is(header,[data-dsh-sidebar-col],[data-dsh-inputbar]:has([data-dsh-stats]))::after{opacity:.32!important}\nhtml[data-dsh-aqua] body:not([data-ds-dark-theme]) [role=\"dialog\"]{box-shadow:inset 1px 1px 0 -.25px rgba(255,255,255,.95),inset -1px -1px 0 -.25px rgba(255,255,255,.34),0 2px 6px rgba(8,24,48,.08),0 34px 80px -28px rgba(8,24,48,.36)!important}\nhtml[data-dsh-aqua] body[data-ds-dark-theme] [role=\"dialog\"]{box-shadow:inset 1px 1px 0 -.25px rgba(240,248,255,.30),inset -1px -1px 0 -.25px rgba(190,220,255,.10),0 2px 6px rgba(0,0,0,.36),0 34px 80px -28px rgba(0,0,0,.66)!important}\n[data-aqua-settings] button{transition:background .16s ease,box-shadow .16s ease,border-color .16s ease}\n[data-aqua-settings] button:hover{box-shadow:0 0 0 1px color-mix(in srgb,var(--dsw-alias-state-business-primary,#2c6ac6) 24%,transparent)}\n\n";
    return function () { const el = document.getElementById(STYLE_ID); if (el) el.remove(); };
  }
  function startAquaTaskIsland() {
    const KEY = "dsh.ui.aqua.taskIsland";
    const STYLE_ID = "dsh-aqua-island-css";
    const HOST_ID = "dsh-gd-island";
    const PANEL_ID = "dsh-gd-island-panel";
    const reduceMQL = window.matchMedia("(prefers-reduced-motion: reduce)");
    let style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement("style");
      style.id = STYLE_ID;
      document.head.appendChild(style);
    }
    /* 1.41.0 任务哨兵：闲时隐去，忙时亮起，该你出手时才提醒。
       胶囊 = 当前动作 + 耗时；展开卡 = 状态 / 会话 / 正在做什么 / 执行过程时间线 / 本轮增量数据 / 一个当下该做的动作。 */
    style.textContent = `
[data-gd-island]{
  --gd-signal:var(--dsw-alias-state-business-primary,#2c6ac6);
  --gd-card:#fff; --gd-ink:#192237; --gd-line:rgb(23 48 82 / 10%);
  --gd-ink-2:color-mix(in srgb,var(--gd-ink) 78%,transparent);--gd-ink-3:color-mix(in srgb,var(--gd-ink) 60%,transparent);
  position:fixed;translate:-50% -50%;z-index:9000;display:none;align-items:center;justify-content:center;gap:8px;
  height:32px;padding:0 12px 0 10px;border-radius:999px;max-width:340px;overflow:hidden;
  background:linear-gradient(112deg,color-mix(in srgb,var(--gd-signal) 9%,transparent),transparent 68%),color-mix(in srgb,#fff 94%,transparent);
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  color:var(--gd-ink);border:1px solid color-mix(in srgb,var(--gd-signal) 22%,var(--gd-line));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.92),inset 0 -1px 0 rgba(255,255,255,.4),0 2px 6px rgba(8,24,48,.05),0 16px 38px -16px rgba(8,24,48,.30);
  font:600 12.5px/1.2 -apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI Variable Text",system-ui,sans-serif;letter-spacing:-.01em;
  pointer-events:auto!important;user-select:none;white-space:nowrap;cursor:pointer;
  transition:box-shadow .16s ease,background .3s ease;-webkit-app-region:no-drag;
}
[data-gd-island]:hover{box-shadow:inset 0 1px 0 rgba(255,255,255,.96),0 4px 10px rgba(8,24,48,.07),0 20px 44px -16px rgba(8,24,48,.34)}
body[data-ds-dark-theme] [data-gd-island]{
  --gd-card:#1b1d24;--gd-ink:#f1f2f5;--gd-line:rgb(225 233 255 / 11%);--gd-signal:var(--dsw-alias-state-business-primary,#76bdea);
  background:linear-gradient(112deg,color-mix(in srgb,var(--gd-signal) 14%,transparent),transparent 68%),color-mix(in srgb,#1b1d24 94%,transparent);
  border-color:color-mix(in srgb,var(--gd-signal) 28%,var(--gd-line));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 2px 6px rgba(0,0,0,.28),0 16px 38px -16px rgba(0,0,0,.58);
}
body[data-ds-dark-theme] [data-gd-island]:hover{box-shadow:inset 0 1px 0 rgba(255,255,255,.24),0 4px 10px rgba(0,0,0,.3),0 20px 44px -16px rgba(0,0,0,.66)}
[data-gd-island] .gd-dot{width:7px;height:7px;border-radius:50%;background:var(--gd-signal);flex:none;opacity:.92}
[data-gd-island][data-running="1"] .gd-dot{animation:gd-island-pulse 1.7s ease-in-out infinite;box-shadow:0 0 0 3px color-mix(in srgb,var(--gd-signal) 18%,transparent)}
[data-gd-island][data-phase="approval"] .gd-dot{animation:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--gd-signal) 24%,transparent)}
[data-gd-island] .gd-label{overflow:hidden;text-overflow:ellipsis;max-width:196px;font-weight:600}
[data-gd-island] .gd-time{flex:none;font-weight:500;font-variant-numeric:tabular-nums;color:var(--gd-ink-2);letter-spacing:-.005em}
[data-gd-island] .gd-live{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
[data-gd-island]::after{content:"";position:absolute;left:14px;right:14px;bottom:0;height:1.5px;border-radius:2px;background:linear-gradient(90deg,transparent,var(--gd-signal),transparent);opacity:0;transform:scaleX(.2)}
[data-gd-island][data-running="1"]::after{opacity:.65;animation:gd-island-sweep 2.2s ease-in-out infinite}
[data-gd-island]:focus-visible{outline:2px solid #6e9be8d9;outline-offset:3px}
html:has([role="dialog"][aria-modal="true"]:not([hidden])) [data-gd-island]{visibility:hidden}
[data-gd-island-panel]{
  --gd-signal:var(--dsw-alias-state-business-primary,#2c6ac6);
  --gd-ink:#192237;--gd-line:rgb(23 48 82 / 10%);
  --gd-ink-2:color-mix(in srgb,var(--gd-ink) 78%,transparent);--gd-ink-3:color-mix(in srgb,var(--gd-ink) 58%,transparent);
  position:fixed;translate:-50% 0;z-index:9000;display:none;width:340px;max-width:calc(100vw - 24px);
  padding:16px 16px 12px;border-radius:18px;color:var(--gd-ink);
  background:linear-gradient(140deg,color-mix(in srgb,var(--gd-signal) 7%,transparent),transparent 54%),color-mix(in srgb,#fff 94%,transparent);
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  border:1px solid color-mix(in srgb,var(--gd-signal) 16%,var(--gd-line));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(8,24,48,.04),0 4px 14px rgba(8,24,48,.06),0 28px 64px -20px rgba(8,24,48,.34);
  pointer-events:auto!important;user-select:text;transform-origin:50% 0;
  transition:box-shadow .2s ease,border-color .2s ease;-webkit-app-region:no-drag;
}
body[data-ds-dark-theme] [data-gd-island-panel]{
  --gd-ink:#f1f2f5;--gd-line:rgb(225 233 255 / 11%);--gd-signal:var(--dsw-alias-state-business-primary,#76bdea);
  background:linear-gradient(140deg,color-mix(in srgb,var(--gd-signal) 9%,transparent),transparent 54%),color-mix(in srgb,#1b1d24 94%,transparent);
  border-color:color-mix(in srgb,var(--gd-signal) 22%,var(--gd-line));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 4px 14px rgba(0,0,0,.3),0 28px 64px -20px rgba(0,0,0,.62);
}
[data-gd-island-panel]:hover{box-shadow:inset 0 1px 0 rgba(255,255,255,.97),inset 0 -1px 0 rgba(8,24,48,.04),0 6px 18px rgba(8,24,48,.08),0 32px 72px -22px rgba(8,24,48,.38)}
body[data-ds-dark-theme] [data-gd-island-panel]:hover{box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 6px 18px rgba(0,0,0,.34),0 32px 72px -22px rgba(0,0,0,.66)}
/* 状态语义色：等待=琥珀、结束=绿、停止=灰；运行中沿用宿主 signal 蓝 */
[data-gd-island][data-phase="approval"],[data-gd-island-panel][data-phase="approval"]{--gd-signal:#b45309}
[data-gd-island][data-phase="done"],[data-gd-island-panel][data-phase="done"]{--gd-signal:#15803d}
[data-gd-island][data-phase="stopped"],[data-gd-island-panel][data-phase="stopped"]{--gd-signal:#64748b}
body[data-ds-dark-theme] [data-gd-island][data-phase="approval"],body[data-ds-dark-theme] [data-gd-island-panel][data-phase="approval"]{--gd-signal:#fbbf24}
body[data-ds-dark-theme] [data-gd-island][data-phase="done"],body[data-ds-dark-theme] [data-gd-island-panel][data-phase="done"]{--gd-signal:#4ade80}
body[data-ds-dark-theme] [data-gd-island][data-phase="stopped"],body[data-ds-dark-theme] [data-gd-island-panel][data-phase="stopped"]{--gd-signal:#94a3b8}
[data-gd-island-panel] .gd-panel-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
[data-gd-island-panel] .gd-status{display:inline-flex;align-items:center;gap:8px;font-size:20px;font-weight:650;letter-spacing:-.01em;line-height:1.2;color:var(--gd-ink)}
[data-gd-island-panel] .gd-status i{width:8px;height:8px;border-radius:50%;background:var(--gd-signal);flex:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--gd-signal) 18%,transparent)}
[data-gd-island-panel] .gd-panel-elapsed{font-size:13px;font-weight:500;color:var(--gd-ink-2);font-variant-numeric:tabular-nums;letter-spacing:-.005em}
[data-gd-island-panel] .gd-panel-title{margin-top:6px;font-size:12.5px;font-weight:500;color:var(--gd-ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
[data-gd-island-panel] .gd-panel-activity{margin-top:10px;font-size:12.5px;line-height:1.5;color:var(--gd-ink);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:19px;word-break:break-word}
[data-gd-island-panel] .gd-section{margin:14px 0 4px;font-size:11px;font-weight:600;letter-spacing:.05em;color:var(--gd-ink-3)}
[data-gd-island-panel] .gd-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;min-height:24px}
[data-gd-island-panel] .gd-steps li{position:relative;display:flex;align-items:center;gap:8px;min-height:28px;padding-left:15px;font-size:12px;line-height:1.4;color:var(--gd-ink-2);overflow:hidden}
[data-gd-island-panel] .gd-steps li::before{content:"";position:absolute;left:3px;top:0;bottom:0;width:1px;background:var(--gd-line)}
[data-gd-island-panel] .gd-steps li::after{content:"";position:absolute;left:0;top:50%;width:7px;height:7px;margin-top:-3.5px;border-radius:50%;background:var(--gd-ink-3);opacity:.5}
[data-gd-island-panel] .gd-steps li.gd-step-now{color:var(--gd-ink);font-weight:600}
[data-gd-island-panel] .gd-steps li.gd-step-now::after{background:var(--gd-signal);opacity:1;box-shadow:0 0 0 3px color-mix(in srgb,var(--gd-signal) 18%,transparent)}
[data-gd-island-panel] .gd-steps li.gd-step-empty{padding-left:0;color:var(--gd-ink-3);font-size:12px}
[data-gd-island-panel] .gd-steps li.gd-step-empty::before,[data-gd-island-panel] .gd-steps li.gd-step-empty::after{display:none}
[data-gd-island-panel] .gd-step-time{flex:none;width:32px;font-size:11px;color:var(--gd-ink-3);font-variant-numeric:tabular-nums}
[data-gd-island-panel] .gd-step-text{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[data-gd-island-panel] .gd-data{margin-top:12px;display:flex;flex-wrap:wrap;align-items:center;gap:5px 14px;font-size:11.5px;color:var(--gd-ink-2);font-variant-numeric:tabular-nums}
[data-gd-island-panel] .gd-data:empty{display:none}
[data-gd-island-panel] .gd-data-item{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
[data-gd-island-panel] .gd-data-item b{font-weight:600;color:var(--gd-ink)}
[data-gd-island-panel] .gd-meter{display:inline-block;width:44px;height:3px;border-radius:2px;background:color-mix(in srgb,var(--gd-ink) 14%,transparent);overflow:hidden}
[data-gd-island-panel] .gd-meter i{display:block;height:100%;background:var(--gd-signal);border-radius:2px}
[data-gd-island-panel] .gd-actions{margin-top:12px;display:flex;gap:8px}
[data-gd-island-panel] .gd-actions:empty{display:none}
[data-gd-island-panel] .gd-act{height:32px;padding:0 14px;border-radius:9px;border:1px solid color-mix(in srgb,var(--gd-ink) 16%,transparent);background:transparent;color:var(--gd-ink);font:500 12.5px/1 inherit;letter-spacing:0;cursor:pointer;transition:background .12s ease-out,border-color .12s ease-out,color .12s ease-out,transform .1s ease}
[data-gd-island-panel] .gd-act:hover{background:color-mix(in srgb,var(--gd-ink) 6%,transparent)}
[data-gd-island-panel] .gd-act:active{transform:scale(.97)}
[data-gd-island-panel] .gd-act:focus-visible{outline:2px solid var(--gd-signal);outline-offset:2px}
[data-gd-island-panel] .gd-act--stop{color:#b91c1c;border-color:color-mix(in srgb,#b91c1c 30%,transparent)}
body[data-ds-dark-theme] [data-gd-island-panel] .gd-act--stop{color:#fca5a5;border-color:color-mix(in srgb,#fca5a5 30%,transparent)}
[data-gd-island-panel] .gd-act--stop:hover{background:color-mix(in srgb,#b91c1c 8%,transparent)}
[data-gd-island-panel] .gd-act--stop.is-armed{color:#fff;background:#b91c1c;border-color:#b91c1c;font-weight:600}
body[data-ds-dark-theme] [data-gd-island-panel] .gd-act--stop.is-armed{color:#1b1d24;background:#fca5a5;border-color:#fca5a5}
[data-gd-island-panel] .gd-act--go{color:var(--gd-signal);border-color:color-mix(in srgb,var(--gd-signal) 45%,transparent);background:color-mix(in srgb,var(--gd-signal) 8%,transparent);font-weight:600}
[data-gd-island-panel] .gd-act--go:hover{background:color-mix(in srgb,var(--gd-signal) 14%,transparent)}
[data-gd-island-panel] .gd-card-foot{margin-top:12px;padding-top:10px;border-top:1px solid var(--gd-line);display:flex;justify-content:space-between;gap:12px;font-size:11px;color:var(--gd-ink-3);font-variant-numeric:tabular-nums}
@keyframes gd-island-pulse{0%,100%{opacity:.7;transform:scale(.9)}50%{opacity:1;transform:scale(1.22)}}
@keyframes gd-island-sweep{0%{transform:scaleX(.16);opacity:.2}50%{transform:scaleX(1);opacity:.8}100%{transform:scaleX(.16);opacity:.2}}
@media(prefers-reduced-motion:reduce){[data-gd-island],[data-gd-island] *,[data-gd-island-panel],[data-gd-island-panel] *{animation:none!important;transition:none!important}}

[data-gd-flow]{position:absolute!important;top:0;left:0;width:100%!important;height:100%!important;z-index:16;pointer-events:none!important;fill:none;stroke:var(--dsw-alias-state-business-primary,#2c6ac6);stroke-linecap:round;stroke-width:1.9;opacity:0;overflow:visible;user-select:none}
[data-gd-flow] rect:first-child{stroke-dasharray:115 885;stroke-width:3.5;opacity:.5;filter:blur(2px)}
[data-gd-flow] rect:nth-child(2){stroke-dasharray:0 12 85 903;opacity:.48}
[data-gd-flow] rect:nth-child(3){stroke-dasharray:0 51 49 900}
[data-gd-flow] rect:last-child{stroke-dasharray:0 88 13 899;stroke-width:2.3;stroke:color-mix(in srgb,var(--dsw-alias-state-business-primary,#2c6ac6) 30%,white)}
`;
    let island = document.getElementById(HOST_ID);
    if (!island) {
      island = document.createElement("div");
      island.id = HOST_ID;
      island.setAttribute("data-gd-island", "");
      island.setAttribute("role", "button");
      island.setAttribute("tabindex", "0");
      island.setAttribute("aria-haspopup", "dialog");
      island.setAttribute("aria-expanded", "false");
      island.setAttribute("aria-controls", PANEL_ID);
      island.setAttribute("aria-label", "GlassDream 任务哨兵，查看任务详情");
      island.innerHTML = '<span class="gd-dot" aria-hidden="true"></span><span class="gd-label"></span><span class="gd-time"></span><span class="gd-live" aria-live="polite"></span>';
      document.body.appendChild(island);
    }
    let panel = document.getElementById(PANEL_ID);
    if (!panel) {
      panel = document.createElement("div");
      panel.id = PANEL_ID;
      panel.setAttribute("data-gd-island-panel", "");
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-label", "任务详情");
      panel.tabIndex = -1;
      panel.innerHTML =
        '<div class="gd-panel-head"><span class="gd-status"><i aria-hidden="true"></i><span class="gd-status-text"></span></span><span class="gd-panel-elapsed"></span></div>'
        + '<div class="gd-panel-title"></div>'
        + '<div class="gd-panel-activity"></div>'
        + '<div class="gd-section">执行过程</div><ul class="gd-steps"></ul>'
        + '<div class="gd-data"></div>'
        + '<div class="gd-actions"></div>'
        + '<div class="gd-card-foot"><span>仅监看当前会话</span><span>点外部或 Esc 收起</span></div>';
      document.body.appendChild(panel);
    }
    const timeEl = island.querySelector(".gd-time"), labelEl = island.querySelector(".gd-label"), liveEl = island.querySelector(".gd-live");
    const elTitle = panel.querySelector(".gd-panel-title"), elActivity = panel.querySelector(".gd-panel-activity"), elSteps = panel.querySelector(".gd-steps"), elData = panel.querySelector(".gd-data"), elActions = panel.querySelector(".gd-actions");
    const taskNow = () => performance.timeOrigin + performance.now();
    const paneOf = () => document.querySelector("[data-conversation-content][data-conversation-variant='main']") || document.querySelector("[data-conversation-scroll]");
    const visible = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width >= 8 && r.height >= 8 && r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth; };
    const PRIMARY_BUSY = '.V4vHZW_running:not([data-holding]),[data-sending],[data-stop-active="true"],[data-cordis-status="running"]';
    const APPROVAL = '[data-approval-key],[data-plan-review-key],[data-cordis-approval-badge][data-active],[data-install-approval],[data-cordis-status="awaiting-approval"],[data-cordis-status="client-pending"]';
    let enabled = true, active = false, approval = false, stoppedByUs = false;
    let started = 0, intent = 0, frozen = 0, shown = false, expanded = false;
    let timeline = [], lastActText = "", lastActType = "", lastPhase = "", baseAct = 0;
    let stepNow = -1, baseSteps = -1, costNow = -1, baseCost = -1, contextPct = -1;
    let timer = 0, settle = 0, expiry = 0, stopArmTimer = 0, stopArmedUntil = 0;
    let sweepAnim = null, flow = null;
    let observer = null, childObs = null, resizeObs = null, springRaf = 0, paintRaf = 0, paintTimer = 0, paintPending = false, lastPaint = 0, hoverScale = 1, curScale = 1, pressing = false, islandStopped = false;
    function readEnabled() { try { return localStorage.getItem(KEY) !== "0"; } catch { return true; } }
    function fmtDur(ms) { const s = Math.max(0, Math.floor(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
    function phaseNow() {
      if (!enabled || document.hidden || !document.documentElement.hasAttribute("data-dsh-aqua")) return "hidden";
      if (approval) return "approval";
      if (active) return "busy";
      if (frozen > 0) return stoppedByUs ? "stopped" : "done";
      return "idle";
    }
    function elapsedMs() { return active ? Math.max(0, taskNow() - started) : frozen; }
    function activityNodes() { const pane = paneOf(); if (!pane) return []; return [...pane.querySelectorAll("[data-process-activity]")].filter(visible); }
    function textOf(el) { return ((el.textContent || "").trim().replace(/\s+/g, " ")).slice(0, 120); }
    function stamp() { return active && started ? Math.max(0, Math.floor((taskNow() - started) / 1000)) : 0; }
    function pushStep(text) { if (!text || timeline.some(x => x.text === text)) return; timeline.push({ text: text.slice(0, 110), at: stamp() }); if (timeline.length > 12) timeline = timeline.slice(-12); }
    function sampleActivity() {
      const nodes = activityNodes();
      if (nodes.length < baseAct) baseAct = 0;
      const fresh = nodes.slice(Math.min(baseAct, nodes.length));
      let cur = "", curType = "";
      for (const n of fresh) {
        const t = textOf(n); if (!t) continue;
        pushStep(t);
        cur = t; curType = n.getAttribute("data-process-activity") || "";
      }
      const pending = fresh.slice().reverse().find(n => textOf(n).startsWith("正在"));
      if (pending) { cur = textOf(pending); curType = pending.getAttribute("data-process-activity") || ""; }
      if (!pending) {
        const lastNode = nodes[nodes.length - 1];
        const lt = lastNode ? textOf(lastNode) : "";
        if (lt.startsWith("正在")) { cur = lt; curType = lastNode.getAttribute("data-process-activity") || ""; pushStep(lt); }
      }
      lastActText = cur; lastActType = curType;
    }
    function sampleStats() {
      try {
        const act = document.querySelector('[data-composer-stat="activity"] [aria-label]') || document.querySelector('[data-composer-stat="activity"]');
        const label = act ? (act.getAttribute("aria-label") || act.textContent || "") : "";
        let m = label.match(/(\d[\d,]*)\s*步/); if (m) stepNow = Number(m[1].replace(/,/g, ""));
        const ib = document.querySelector("[data-dsh-inputbar]");
        const dock = ib ? (ib.textContent || "") : "";
        m = dock.match(/本会话\s*¥\s*([\d.]+)/); if (m) costNow = parseFloat(m[1]);
        m = dock.match(/上下文已用\s*(\d+)%/); if (m) contextPct = Number(m[1]);
      } catch (e) {}
    }
    function pillLabel(phase) {
      if (phase === "approval") return "等待确认";
      if (phase === "done") return "本轮结束";
      if (phase === "stopped") return "已停止";
      if (phase === "busy") {
        let t = lastActText;
        if (!t) t = lastActType === "tools" ? "正在调用工具" : lastActType === "commands" ? "正在运行命令" : "正在思考";
        return t.length > 18 ? t.slice(0, 17) + "…" : t;
      }
      return "";
    }
    function statusText(phase) { return phase === "approval" ? "等待确认" : phase === "done" ? "本轮结束" : phase === "stopped" ? "已停止" : "运行中"; }
    function activityLine(phase) {
      if (phase === "approval") return "有操作等待你确认";
      if (phase === "done") return "本轮已结束";
      if (phase === "stopped") return "已手动停止";
      if (lastActText) return lastActText;
      return lastActType === "tools" ? "正在调用工具…" : lastActType === "commands" ? "正在运行命令…" : "等待模型响应…";
    }
    function position() {
      const pane = paneOf(), header = document.querySelector("header");
      if (!pane || !header) { island.style.left = "50%"; island.style.top = "24px"; return; }
      const r = pane.getBoundingClientRect(), top = header.getBoundingClientRect();
      let x = r.left + r.width / 2, y = r.top + 22, space = r.width - 26;
      if (top.width && top.height >= 31) {
        let left = Math.max(top.left, r.left) + 10, right = Math.min(top.right, r.right) - 10;
        const controls = header.querySelectorAll('button,a,input,h1,[role="button"]');
        for (let i = 0; i < controls.length; i++) {
          const cr = controls[i].getBoundingClientRect();
          if (!cr.width || cr.bottom <= top.top || cr.top >= top.bottom) continue;
          if (cr.left + cr.width / 2 < x) left = Math.max(left, cr.right + 8);
          else right = Math.min(right, cr.left - 8);
        }
        if (right - left >= 154) {
          space = right - left;
          const margin = Math.min(170, space / 2);
          x = Math.max(left + margin, Math.min(right - margin, x));
          y = top.top + top.height / 2;
        } else y = top.bottom + 20;
      }
      island.style.left = Math.round(x) + "px";
      island.style.top = Math.round(y) + "px";
      island.style.maxWidth = Math.max(80, Math.min(340, space)) + "px";
      if (expanded) {
        const ir = island.getBoundingClientRect();
        const half = Math.min(170, window.innerWidth / 2 - 12);
        panel.style.left = Math.round(Math.min(window.innerWidth - half, Math.max(half, ir.left + ir.width / 2))) + "px";
        const ph = panel.offsetHeight || 240;
        panel.style.top = Math.round(Math.max(8, Math.min(ir.bottom + 10, window.innerHeight - ph - 12))) + "px";
      }
    }
    function stopFlow() {
      if (sweepAnim) { try { sweepAnim.cancel(); } catch (e) {} sweepAnim = null; }
      if (flow) { const f = flow; flow = null; f.remove(); }
    }
    function sweep(end) {
      stopFlow();
      if (!enabled || reduceMQL.matches || document.hidden) return;
      const comp = document.querySelector("[data-composer-card]");
      if (!comp || !comp.isConnected) return;
      const w = Math.max(2, comp.clientWidth), h = Math.max(2, comp.clientHeight);
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("data-gd-flow", "");
      svg.setAttribute("viewBox", "0 0 " + w + " " + h);
      svg.setAttribute("preserveAspectRatio", "none");
      svg.setAttribute("aria-hidden", "true");
      const rx = Math.max(1, parseFloat(getComputedStyle(comp).borderTopLeftRadius || "22") - 1);
      for (let i = 0; i < 4; i++) {
        const rc = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rc.setAttribute("x", "1"); rc.setAttribute("y", "1");
        rc.setAttribute("width", String(Math.max(2, w - 2))); rc.setAttribute("height", String(Math.max(2, h - 2)));
        rc.setAttribute("rx", String(rx)); rc.setAttribute("pathLength", "1000");
        svg.appendChild(rc);
      }
      comp.appendChild(svg); flow = svg;
      const from = end ? -965 : -472, to = end ? -1400 : -1380;
      sweepAnim = svg.animate([
        { strokeDashoffset: String(from), opacity: 0 },
        { opacity: 1, offset: .12 },
        { opacity: 1, offset: .8 },
        { strokeDashoffset: String(to), opacity: 0 }
      ], { duration: end ? 690 : 1020, easing: "cubic-bezier(.3,.12,.2,1)" });
      sweepAnim.onfinish = stopFlow;
    }
    function readTitle() {
      const el = document.querySelector('header [class*="crumbCurrent"]') || document.querySelector("header h1");
      const t = el ? (el.textContent || "").trim().replace(/\s+/g, " ") : "";
      return t.slice(0, 40);
    }
    function findStopButton() { const b = document.querySelector('button[aria-label="停止生成"]'); return b && visible(b) ? b : null; }
    function approvalElement() { const scope = paneOf() || document.body; return [...scope.querySelectorAll(APPROVAL)].find(visible) || null; }
    function syncPanel() {
      if (!expanded) { panel.style.display = "none"; return; }
      const phase = phaseNow();
      if (phase === "idle" || phase === "hidden") { closePanel(); return; }
      panel.setAttribute("data-phase", phase);
      const st = panel.querySelector(".gd-status-text"); if (st.textContent !== statusText(phase)) st.textContent = statusText(phase);
      panel.querySelector(".gd-panel-elapsed").textContent = fmtDur(elapsedMs());
      const title = readTitle() || "当前会话";
      if (elTitle.textContent !== title) elTitle.textContent = title;
      const act = activityLine(phase);
      if (elActivity.textContent !== act) elActivity.textContent = act;
      const recent = timeline.slice(-5);
      const busyPhase = phase === "busy" || phase === "approval";
      const stepKey = phase + "|" + (busyPhase ? "1" : "0") + "|" + recent.map(x => x.at + ":" + x.text).join("\u0001");
      if (panel._stepsKey !== stepKey) {
        panel._stepsKey = stepKey;
        elSteps.replaceChildren();
        if (!recent.length) {
          const li = document.createElement("li"); li.className = "gd-step-empty"; li.textContent = "暂无步骤记录"; elSteps.appendChild(li);
        } else {
          recent.forEach(function (rec, i) {
            const li = document.createElement("li");
            if (i === recent.length - 1) li.className = "gd-step-now";
            const tm = document.createElement("span"); tm.className = "gd-step-time"; tm.textContent = fmtDur(rec.at * 1000);
            const tx = document.createElement("span"); tx.className = "gd-step-text"; tx.textContent = rec.text; tx.title = rec.text;
            li.appendChild(tm); li.appendChild(tx); elSteps.appendChild(li);
          });
        }
      }
      const items = [];
      if (stepNow >= 0 && baseSteps >= 0 && stepNow > baseSteps) items.push('<span class="gd-data-item">本轮 <b>+' + (stepNow - baseSteps) + " 步</b></span>");
      if (costNow >= 0 && baseCost >= 0 && costNow - baseCost > 0.0001) items.push('<span class="gd-data-item">费用 <b>+¥' + (costNow - baseCost).toFixed(2) + "</b></span>");
      if (contextPct >= 70) items.push('<span class="gd-data-item">上下文 <b>' + contextPct + '%</b><span class="gd-meter"><i style="width:' + Math.max(0, Math.min(100, contextPct)) + '%"></i></span></span>');
      const dataKey = items.join("|");
      if (panel._dataKey !== dataKey) { panel._dataKey = dataKey; elData.innerHTML = items.join(""); }
      const armed = phase === "busy" && Date.now() < stopArmedUntil;
      const actKey = phase + "|" + (armed ? "1" : "0");
      if (panel._actKey !== actKey) {
        panel._actKey = actKey;
        elActions.replaceChildren();
        const addBtn = function (label, act, cls) {
          const b = document.createElement("button");
          b.type = "button"; b.className = "gd-act " + cls; b.setAttribute("data-gd-act", act); b.textContent = label;
          elActions.appendChild(b);
        };
        if (phase === "approval") addBtn("去确认", "confirm", "gd-act--go");
        else if (phase === "busy") { if (findStopButton()) addBtn(armed ? "再按一次停止" : "停止生成", "stop", "gd-act--stop" + (armed ? " is-armed" : "")); }
        else if (phase === "done" || phase === "stopped") addBtn("查看结果", "result", "gd-act--ghost");
      }
      panel.style.display = "block";
      position();
    }
    function togglePanel(e) {
      if (e) e.stopPropagation();
      if (!expanded) {
        const ph = phaseNow();
        if (ph === "idle" || ph === "hidden") return;
      }
      expanded = !expanded;
      island.setAttribute("data-expanded", expanded ? "1" : "0");
      island.setAttribute("aria-expanded", expanded ? "true" : "false");
      if (expanded) {
        syncPanel();
        try { panel.focus({ preventScroll: true }); } catch (e) {}
        if (!reduceMQL.matches && panel.animate) panel.animate(
          [{ opacity: 0, transform: "translateY(-6px) scale(.96)" }, { opacity: 1, transform: "translateY(0) scale(1)" }],
          { duration: 220, easing: "cubic-bezier(.2,.85,.23,1.05)" });
      } else {
        panel.style.display = "none";
        if (panel.contains(document.activeElement)) island.focus({ preventScroll: true });
      }
    }
    const closePanel = () => {
      if (!expanded) return;
      expanded = false;
      island.setAttribute("data-expanded", "0"); island.setAttribute("aria-expanded", "false");
      panel.style.display = "none";
      if (panel.contains(document.activeElement) && island.style.display !== "none") island.focus({ preventScroll: true });
    };
    const onDocDown = (e) => { if (expanded && !island.contains(e.target) && !panel.contains(e.target)) closePanel(); };
    const onEsc = (e) => { if (expanded && e.key === "Escape") { closePanel(); } };
    const onIslandKey = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); togglePanel(e); } };
    function locateApproval() {
      const el = approvalElement();
      if (el) {
        try { el.scrollIntoView({ block: "center", behavior: reduceMQL.matches ? "auto" : "smooth" }); } catch (e) {}
        try { if (el.focus) el.focus({ preventScroll: true }); } catch (e) {}
        if (!reduceMQL.matches && el.animate) {
          try { el.animate([{ outline: "2px solid rgba(217,119,6,.9)", outlineOffset: "2px" }, { outline: "2px solid rgba(217,119,6,0)", outlineOffset: "8px" }], { duration: 1000, easing: "ease-out" }); } catch (e) {}
        }
      }
      closePanel();
    }
    function revealResult() {
      closePanel();
      const sc = document.querySelector("[data-conversation-scroll]");
      if (sc) { try { sc.scrollTo({ top: sc.scrollHeight, behavior: reduceMQL.matches ? "auto" : "smooth" }); } catch (e) { try { sc.scrollTop = sc.scrollHeight; } catch (e2) {} } }
      else { const pane = paneOf(); if (pane && pane.lastElementChild) { try { pane.lastElementChild.scrollIntoView({ block: "end", behavior: reduceMQL.matches ? "auto" : "smooth" }); } catch (e) {} } }
    }
    function onPanelClick(e) {
      const btn = e.target && e.target.closest ? e.target.closest("[data-gd-act]") : null;
      if (!btn) return;
      const act = btn.getAttribute("data-gd-act");
      if (act === "stop") {
        if (Date.now() < stopArmedUntil) {
          stopArmedUntil = 0; if (stopArmTimer) { clearTimeout(stopArmTimer); stopArmTimer = 0; }
          const sb = findStopButton();
          stoppedByUs = true;
          if (sb) { try { sb.click(); } catch (e) {} }
          if (expanded) syncPanel();
        } else {
          stopArmedUntil = Date.now() + 3000;
          if (stopArmTimer) clearTimeout(stopArmTimer);
          stopArmTimer = setTimeout(function () { stopArmTimer = 0; stopArmedUntil = 0; if (expanded) syncPanel(); }, 3000);
          if (expanded) syncPanel();
        }
      } else if (act === "confirm") locateApproval();
      else if (act === "result") revealResult();
    }
    function render() {
      const phase = phaseNow();
      if (phase === "idle" || phase === "hidden") { lastPhase = phase; return; }
      if (phase === "busy" || phase === "approval") { sampleActivity(); sampleStats(); }
      const label = pillLabel(phase);
      if (labelEl.textContent !== label) labelEl.textContent = label;
      const tm = (phase === "busy" || phase === "approval") ? fmtDur(started ? taskNow() - started : 0) : (frozen > 0 ? fmtDur(frozen) : "");
      if (timeEl.textContent !== tm) timeEl.textContent = tm;
      const run = (phase === "busy" || phase === "approval") ? "1" : "0";
      if (island.getAttribute("data-running") !== run) island.setAttribute("data-running", run);
      if (island.getAttribute("data-phase") !== phase) island.setAttribute("data-phase", phase);
      if (phase !== lastPhase) {
        if (phase === "approval") { liveEl.textContent = "有操作等待确认，请查看并处理"; island.setAttribute("aria-label", "GlassDream 任务哨兵，等待确认，查看详情"); }
        else if (phase === "busy") { liveEl.textContent = "任务进行中"; island.setAttribute("aria-label", "GlassDream 任务哨兵，运行中，查看详情"); }
        else if (phase === "done") { island.setAttribute("aria-label", "GlassDream 任务哨兵，本轮结束，查看详情"); }
        else if (phase === "stopped") { island.setAttribute("aria-label", "GlassDream 任务哨兵，已停止，查看详情"); }
        lastPhase = phase;
      }
      if (expanded) syncPanel();
    }
    function paint(trigger) {
      enabled = readEnabled();
      bindTargets();
      const modal = document.querySelector('[role="dialog"][aria-modal="true"]:not([hidden])');
      if (!enabled || document.hidden || !document.documentElement.hasAttribute("data-dsh-aqua")) {
        if (expanded) closePanel();
        if (settle) { clearTimeout(settle); settle = 0; }
        if (expiry) { clearTimeout(expiry); expiry = 0; }
        active = false; approval = false; stoppedByUs = false; frozen = 0; timeline = []; lastActText = ""; lastActType = ""; lastPhase = "hidden";
        island.style.display = "none"; shown = false; stopFlow(); return;
      }
      const pane = paneOf(), comp = document.querySelector("[data-composer-card]");
      const scope = pane || document.body;
      const approving = [...scope.querySelectorAll(APPROVAL)].some(visible);
      const running = approving || [...scope.querySelectorAll(PRIMARY_BUSY)].some(visible) || !!(comp && visible(comp.querySelector("[data-sending]")));
      if (running) {
        if (settle) { clearTimeout(settle); settle = 0; }
        if (!active) {
          active = true; approval = approving; stoppedByUs = false; frozen = 0;
          if (expiry) { clearTimeout(expiry); expiry = 0; }
          const plausible = intent > 0 && taskNow() - intent < 5000;
          started = plausible ? intent : taskNow();
          intent = 0;
          timeline = []; lastActText = ""; lastActType = "";
          baseAct = Math.min(baseAct, activityNodes().length);
          sampleStats(); baseSteps = stepNow; baseCost = costNow;
          sampleActivity();
          if (trigger) sweep(false);
        } else {
          approval = approving;
        }
        clearTimeout(expiry); expiry = 0;
        sampleActivity(); sampleStats();
      } else if (active) {
        if (!settle) settle = setTimeout(function () {
          settle = 0; active = false; approval = false;
          frozen = started ? Math.max(0, taskNow() - started) : 0;
          sampleActivity(); sampleStats();
          const ph = stoppedByUs ? "stopped" : "done";
          island.setAttribute("data-phase", ph);
          liveEl.textContent = ph === "stopped" ? "任务已停止，耗时 " + fmtDur(frozen) : "本轮已结束，耗时 " + fmtDur(frozen);
          sweep(true);
          baseAct = activityNodes().length;
          if (expiry) clearTimeout(expiry);
          expiry = setTimeout(function () { expiry = 0; frozen = 0; timeline = []; lastActText = ""; lastActType = ""; stoppedByUs = false; paint(false); }, stoppedByUs ? 4000 : 6000);
          render();
        }, 900);
      } else {
        baseAct = activityNodes().length;
      }
      const phase = phaseNow();
      if (phase === "idle" || phase === "hidden") {
        if (expanded) closePanel();
        if (island.style.display !== "none") island.style.display = "none";
        shown = false; stopFlow();
        return;
      }
      render();
      if (island.style.display !== "inline-flex") island.style.display = "inline-flex";
      if (!shown) { shown = true; position(); }
      if (phase === "approval" || phase === "busy") {
        const vis = modal ? "hidden" : "visible";
        if (island.style.visibility !== vis) island.style.visibility = vis;
        if (modal && expanded) closePanel();
      } else {
        if (island.style.visibility !== "visible") island.style.visibility = "visible";
        if (modal && expanded) closePanel();
      }
    }
    function springTick() {
      curScale += (hoverScale - curScale) * (pressing ? 0.34 : 0.22);
      island.style.scale = Math.abs(curScale - 1) < 0.001 ? "" : curScale.toFixed(4);
      if (Math.abs(hoverScale - curScale) > 0.001 || pressing) springRaf = requestAnimationFrame(springTick);
      else springRaf = 0;
    }
    function kickSpring() { if (!springRaf) springRaf = requestAnimationFrame(springTick); }
    const onEnter = () => { if (!reduceMQL.matches) { hoverScale = 1.045; kickSpring(); } };
    const onLeave = () => { if (reduceMQL.matches) return; hoverScale = 1; pressing = false; kickSpring(); };
    const onDown = () => { if (reduceMQL.matches) return; pressing = true; hoverScale = 0.975; kickSpring(); };
    const onUp = () => { if (reduceMQL.matches) return; pressing = false; hoverScale = 1.045; kickSpring(); };
    island.addEventListener("click", togglePanel);
    island.addEventListener("keydown", onIslandKey);
    island.addEventListener("pointerenter", onEnter);
    island.addEventListener("pointerleave", onLeave);
    island.addEventListener("pointerdown", onDown);
    island.addEventListener("pointerup", onUp);
    panel.addEventListener("click", onPanelClick);
    document.addEventListener("pointerdown", onDocDown, true);
    document.addEventListener("keydown", onEsc);
    const onIntent = (e) => {
      if (e.type === "keydown" && e.key !== "Enter") return;
      const comp = document.querySelector("[data-composer-card]");
      if (comp && (comp.contains(e.target) || e.target === document.body)) intent = taskNow();
    };
    document.addEventListener("keydown", onIntent, true);
    document.addEventListener("pointerdown", onIntent, true);
    let pane = null, header = null, watchedComp = null;
    paint(false);
    const BUSY_ANY = PRIMARY_BUSY + "," + APPROVAL;
    const runPaint = function () {
      paintPending = false; paintRaf = 0; lastPaint = performance.now();
      if (!islandStopped) paint(false);
    };
    const schedulePaint = function (delay) {
      if (islandStopped) return;
      if (delay > 0) {
        if (paintPending || paintTimer) return;
        paintTimer = setTimeout(function () { paintTimer = 0; if (islandStopped || paintPending) return; paintPending = true; paintRaf = requestAnimationFrame(runPaint); }, delay);
        return;
      }
      if (paintPending) return;
      if (paintTimer) { clearTimeout(paintTimer); paintTimer = 0; }
      paintPending = true;
      paintRaf = requestAnimationFrame(runPaint);
    };
    const onIslandMut = function (records) {
      let relevant = false, attrHit = false;
      for (let i = 0; i < records.length; i++) {
        const r = records[i], t = r.target;
        if (t && t.nodeType === 1 && (t === island || island.contains(t) || t === panel || panel.contains(t))) continue;
        if (r.type === "attributes") { attrHit = true; relevant = true; break; }
        if (active) { relevant = true; continue; }
        const added = r.addedNodes;
        for (let j = 0; j < added.length; j++) {
          const n = added[j];
          if (n.nodeType !== 1) continue;
          if (n.matches(BUSY_ANY) || n.querySelector(BUSY_ANY)) { relevant = true; break; }
        }
        if (relevant) break;
      }
      if (!relevant) return;
      if (attrHit) { schedulePaint(0); return; }
      const since = performance.now() - lastPaint;
      schedulePaint(since >= 240 ? 0 : 240 - since);
    };
    observer = new MutationObserver(onIslandMut);
    childObs = new MutationObserver(onIslandMut);
    const ATTRS = ["data-holding", "data-sending", "data-stop-active", "data-approval-key", "data-plan-review-key", "data-cordis-status", "data-process-activity", "data-chat-turn", "data-active"];
    function bindTargets() {
      if (islandStopped || !observer || !resizeObs) return;
      const p = paneOf(), h = document.querySelector("header"), c = document.querySelector("[data-composer-card]");
      if (p === pane && h === header && c === watchedComp) return;
      try { observer.disconnect(); } catch (e) {}
      try { childObs.disconnect(); } catch (e) {}
      try { resizeObs.disconnect(); } catch (e) {}
      pane = p; header = h; watchedComp = c;
      for (const t of [pane, header, watchedComp].filter(Boolean)) observer.observe(t, { attributes: true, attributeFilter: ATTRS, childList: false, subtree: true });
      if (pane) childObs.observe(pane, { childList: true, subtree: false });
      for (const t of [pane, header].filter(Boolean)) resizeObs.observe(t);
      lastPaint = 0;
      schedulePaint(0);
    }
    resizeObs = new ResizeObserver(position);
    bindTargets();
    timer = setInterval(function () { bindTargets(); render(); }, 1000);
    window.addEventListener("aqua-island-change", paint);
    window.addEventListener("resize", position, { passive: true });
    document.addEventListener("visibilitychange", paint);
    return function () {
      islandStopped = true;
      if (paintRaf) { try { cancelAnimationFrame(paintRaf); } catch (e) {} paintRaf = 0; }
      if (paintTimer) { clearTimeout(paintTimer); paintTimer = 0; }
      clearInterval(timer); clearTimeout(settle); clearTimeout(expiry); clearTimeout(stopArmTimer);
      stopFlow(); try { observer?.disconnect(); childObs?.disconnect(); resizeObs?.disconnect(); } catch (e) {}
      if (springRaf) cancelAnimationFrame(springRaf);
      island.removeEventListener("click", togglePanel);
      island.removeEventListener("keydown", onIslandKey);
      island.removeEventListener("pointerenter", onEnter);
      island.removeEventListener("pointerleave", onLeave);
      island.removeEventListener("pointerdown", onDown);
      island.removeEventListener("pointerup", onUp);
      panel.removeEventListener("click", onPanelClick);
      document.removeEventListener("pointerdown", onDocDown, true);
      document.removeEventListener("keydown", onEsc);
      document.removeEventListener("keydown", onIntent, true);
      document.removeEventListener("pointerdown", onIntent, true);
      window.removeEventListener("aqua-island-change", paint);
      window.removeEventListener("resize", position);
      document.removeEventListener("visibilitychange", paint);
      island.remove(); panel.remove();
      const st = document.getElementById(STYLE_ID); if (st) st.remove();
    };
  }
  function apply(ctx) {
			migratePointerStrengthBaseline();
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "ui-aqua: settings dictionaries");
			const layer = new AquaLayer(ctx);
			const stopBugfixes = startAquaBugfixes();
			ctx.effect(() => stopBugfixes, "ui-aqua: bugfixes");
			ctx.effect(() => startAquaExtras(), "ui-aqua: extras css");
			const stopLens = startAquaLens();
			ctx.effect(() => stopLens, "ui-aqua: ios27 refraction lens");
			const stopRoundness = startAquaRoundness();
			ctx.effect(() => stopRoundness, "ui-aqua: roundness");
			const stopPointerFx = startAquaPointerFx();
			ctx.effect(() => stopPointerFx, "ui-aqua: pointer fx");
			const stopNavUnderlay = startAquaNavUnderlay();
			ctx.effect(() => stopNavUnderlay, "ui-aqua: nav underlay");
			ctx.effect(() => startAquaBrutalCss(), "ui-aqua: apple brutal css");
			ctx.effect(() => startAquaPolishCss(), "ui-aqua: polish layer");
			ctx.effect(() => startAquaTaskIsland(), "ui-aqua: task island");
			const pluginStore = createAquaRowStore();
			const appearanceStore = createAquaRowStore();
			let pluginBound;
			let appearanceBound;
			let revision = 0;
			const payload = () => {
				const s = layer.getSettings();
				return {
					enabled: layer.getEnabled(),
					mode: s.mode,
					blur: s.blur,
					frost: s.frost,
					fluidHue: s.fluidHue,
					fluidDepth: s.fluidDepth,
					bgBrightness: s.bgBrightness,
					dark: layer.getDark(),
					background: s.background,
					wallpaper: s.wallpaper,
					whale: s.whale,
					critters: s.critters,
					mesh: s.mesh,
					spotlight: s.spotlight,
					press: s.press,
					wallpaperBlur: s.wallpaperBlur,
					wallpaperFrost: s.wallpaperFrost,
					videoBlur: s.videoBlur,
					videoBrightness: s.videoBrightness
				};
			};
			const sync = () => {
				const next = payload();
				pluginBound?.sync(next, revision);
				appearanceBound?.sync(next, revision);
				revision += 1;
			};
			ctx.effect(() => ctx.on("theme/change", () => {
				sync();
			}), "ui-aqua: appearance scheme sync");
			const pluginInjected = (actions) => {
				pluginBound = actions;
				sync();
				return { setEnabled: (enabled) => {
					layer.setEnabled(enabled);
					sync();
				} };
			};
			const appearanceInjected = (actions) => {
				appearanceBound = actions;
				sync();
				return {
					setMode: (mode) => {
						layer.setMode(mode);
						sync();
					},
					setBlur: (blur) => {
						layer.setBlur(blur);
						sync();
					},
					setFrost: (frost) => {
						layer.setFrost(frost);
						sync();
					},
					setFluidHue: (fluidHue) => {
						layer.setFluidHue(fluidHue);
						sync();
					},
					setFluidDepth: (fluidDepth) => {
						layer.setFluidDepth(fluidDepth);
						sync();
					},
					setBgBrightness: (bgBrightness) => {
						layer.setBgBrightness(bgBrightness);
						sync();
					},
					setBackground: (background) => {
						layer.setBackground(background);
						sync();
					},
					setWallpaper: (wallpaper) => {
						layer.setWallpaper(wallpaper);
						sync();
					},
					setWhale: (whale) => {
						layer.setWhale(whale);
						sync();
					},
					setCritters: (critters) => {
						layer.setCritters(critters);
						sync();
					},
					setMesh: (mesh) => {
						layer.setMesh(mesh);
						sync();
					},
					setSpotlight: (spotlight) => {
						layer.setSpotlight(spotlight);
						sync();
					},
					setPress: (press) => {
						layer.setPress(press);
						sync();
					},
					setWallpaperBlur: (wallpaperBlur) => {
						layer.setWallpaperBlur(wallpaperBlur);
						sync();
					},
					setWallpaperFrost: (wallpaperFrost) => {
						layer.setWallpaperFrost(wallpaperFrost);
						sync();
					},
					setVideoBlur: (videoBlur) => {
						layer.setVideoBlur(videoBlur);
						sync();
					},
					setVideoBrightness: (videoBrightness) => {
						layer.setVideoBrightness(videoBrightness);
						sync();
					},
					authorizeVideo: () => {
						layer.authorizeVideo();
					}
				};
			};
			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: "aqua",
				order: 28,
				label: () => "GlassDream 璃梦",
				inject: () => ({
					controller: {
						getState: () => Object.assign({}, layer.getSettings(), { enabled: layer.getEnabled(), dark: layer.getDark(), pointerFx: localStorage.getItem("dsh.ui-aqua.pointerFx") !== "0", taskIsland: localStorage.getItem("dsh.ui-aqua.taskIsland") !== "0", radius: Math.min(28, Math.max(8, Number(localStorage.getItem("dsh.ui-aqua.radius")) || 16)), preset: localStorage.getItem("dsh.ui-aqua.preset") || "" }),
						setEnabled: (v) => layer.setEnabled(v),
						setMode: (v) => layer.setMode(v),
						setBlur: (v) => layer.setBlur(v),
						setFrost: (v) => layer.setFrost(v),
						setFluidHue: (v) => layer.setFluidHue(v),
						setFluidDepth: (v) => layer.setFluidDepth(v),
						setBgBrightness: (v) => layer.setBgBrightness(v),
						setPointerFx: (v) => { localStorage.setItem("dsh.ui-aqua.pointerFx", v ? "1" : "0"); window.dispatchEvent(new CustomEvent("aqua-pointerfx-change")); },
						setPointerStrength: (v) => layer.setPointerStrength(v),
						setTaskIsland: (v) => { localStorage.setItem("dsh.ui-aqua.taskIsland", v ? "1" : "0"); window.dispatchEvent(new CustomEvent("aqua-island-change")); },
						setRadius: (v) => {
							const n = Number(v);
							const next = Number.isFinite(n) ? Math.min(28, Math.max(8, Math.round(n))) : 16;
							localStorage.setItem("dsh.ui-aqua.radius", String(next));
							document.documentElement.style.setProperty("--aqfx-radius-unit", next + "px");
							layer.markCustom();
						},
						setMenuOpacity: (v) => layer.setMenuOpacity(v),
						setMenuBlur: (v) => layer.setMenuBlur(v),
						setFluidQuality: (v) => layer.setFluidQuality(v),
						applyPreset: (name) => {
							const preset = AQUA_PRESETS[name];
							if (!preset) return;
							layer.applyPreset(name);
							const radius = Math.min(28, Math.max(8, Math.round(Number(preset.radius) || 16)));
							localStorage.setItem("dsh.ui-aqua.radius", String(radius));
							document.documentElement.style.setProperty("--aqfx-radius-unit", radius + "px");
							sync();
						},
						exportSettings: () => {
							let preset = "";
							try { preset = localStorage.getItem("dsh.ui-aqua.preset") || ""; } catch {}
							return {
								format: "dsh-glass-dream-settings",
								version: 2,
								settings: layer.getSettings(),
								radius: Math.min(28, Math.max(8, Number(localStorage.getItem("dsh.ui-aqua.radius")) || 16)),
								pointerFx: localStorage.getItem("dsh.ui-aqua.pointerFx") !== "0", taskIsland: localStorage.getItem("dsh.ui-aqua.taskIsland") !== "0",
								preset
							};
						},
						importSettings: (raw) => {
							let obj;
							try { obj = typeof raw === "string" ? JSON.parse(raw) : raw; } catch { return { error: "配置不是有效 JSON" }; }
							if (!obj || typeof obj !== "object" || Array.isArray(obj)) return { error: "配置格式无效" };
							const src = Object.assign({}, obj.settings && typeof obj.settings === "object" && !Array.isArray(obj.settings) ? obj.settings : obj);
							if (obj && typeof obj === "object") { for (const k of ["radius", "pointerFx", "taskIsland", "preset"]) if (k in obj) src[k] = obj[k]; }
							const legacyStrength = obj.version !== 2;
							const numericMap = { blur: "setBlur", frost: "setFrost", fluidHue: "setFluidHue", fluidDepth: "setFluidDepth", bgBrightness: "setBgBrightness", wallpaperBlur: "setWallpaperBlur", wallpaperFrost: "setWallpaperFrost", videoBlur: "setVideoBlur", videoBrightness: "setVideoBrightness", menuOpacity: "setMenuOpacity", menuBlur: "setMenuBlur", pointerStrength: "setPointerStrength" };
							const known = ["mode", "background", "wallpaper", "whale", "critters", "mesh", "spotlight", "press", "fluidQuality"];
							let applied = 0;
							let ignored = 0;
							for (const key of Object.keys(src)) {
								const value = src[key];
								if (Object.prototype.hasOwnProperty.call(numericMap, key)) {
									const n = Number(value);
									if (!Number.isFinite(n)) { ignored += 1; continue; }
									const converted = key === "pointerStrength" && legacyStrength ? Math.round(n / POINTER_GAIN) : n;
									layer[numericMap[key]](converted);
									applied += 1;
								} else if (known.includes(key)) {
									if (key === "whale" || key === "critters" || key === "mesh" || key === "spotlight" || key === "press") {
										const bool = value === true || value === "true" || value === 1 || value === "1" ? true : value === false || value === "false" || value === 0 || value === "0" ? false : null;
										if (bool === null) { ignored += 1; continue; }
										layer["set" + key[0].toUpperCase() + key.slice(1)](bool);
									} else {
										layer["set" + key[0].toUpperCase() + key.slice(1)](value);
									}
									applied += 1;
								} else if (key === "radius") {
									const n = Number(value);
									if (!Number.isFinite(n)) { ignored += 1; continue; }
									const radius = Math.min(28, Math.max(8, Math.round(n)));
									localStorage.setItem("dsh.ui-aqua.radius", String(radius));
									document.documentElement.style.setProperty("--aqfx-radius-unit", radius + "px");
									applied += 1;
								} else if (key === "pointerFx" && typeof value === "boolean") {
									localStorage.setItem("dsh.ui-aqua.pointerFx", value ? "1" : "0");
									window.dispatchEvent(new CustomEvent("aqua-pointerfx-change"));
									applied += 1;
								} else if (key === "taskIsland" && typeof value === "boolean") {
									localStorage.setItem("dsh.ui-aqua.taskIsland", value ? "1" : "0");
									window.dispatchEvent(new CustomEvent("aqua-island-change"));
									applied += 1;
								} else {
									ignored += 1;
								}
							}
							try {
								const pname = typeof src.preset === "string" && AQUA_PRESETS[src.preset] ? src.preset : "";
								if (pname) {
									// Keep the imported knob values: only restore the preset's accent palette + tint identity.
									layer.preset = pname;
									localStorage.setItem(PRESET_KEY, pname);
									document.documentElement.setAttribute("data-aqua-preset", pname);
									layer.applyTokens();
								} else { localStorage.removeItem(PRESET_KEY); layer.markCustom(); }
							} catch {}
							sync();
							return { applied, ignored };
						},
						resetAll: () => {
							for (const key of Object.keys(NUMERIC_KEYS)) layer.resetSetting(key);
							for (const key of ["fluidQuality", "mode", "background", "wallpaper", "whale", "critters", "mesh", "spotlight", "press"]) layer.resetSetting(key);
							try { localStorage.removeItem("dsh.ui-aqua.radius"); } catch {}
							document.documentElement.style.setProperty("--aqfx-radius-unit", "16px");
							try { localStorage.setItem("dsh.ui-aqua.pointerFx", "1"); localStorage.setItem("dsh.ui-aqua.taskIsland", "1"); } catch {}
							window.dispatchEvent(new CustomEvent("aqua-pointerfx-change"));
							window.dispatchEvent(new CustomEvent("aqua-island-change"));
							try { localStorage.removeItem(PRESET_KEY); } catch {}
							layer.markCustom();
							sync();
						},
						resetSetting: (key) => {
							if (key === "radius") {
								try { localStorage.removeItem("dsh.ui-aqua.radius"); } catch {}
								document.documentElement.style.setProperty("--aqfx-radius-unit", "16px");
								layer.markCustom();
							} else {
								layer.resetSetting(key);
							}
							sync();
						},
						listFonts: async () => {
							let active = "";
							try { active = localStorage.getItem(ACTIVE_FONT_KEY) || ""; } catch (e) {}
							return { fonts: await fontDbList(), active };
						},
						importFont: async (file) => {
							if (!file) return { error: "未选择字体文件" };
							const name = String(file.name || "font");
							if (/\.ttc$/i.test(name)) return { error: "不支持 .ttc 字体集合，请使用 .ttf / .otf / .woff / .woff2" };
							if (!/\.(ttf|otf|woff|woff2)$/i.test(name)) return { error: "仅支持 .ttf / .otf / .woff / .woff2" };
							if (!file.size || file.size <= 0) return { error: "字体文件为空" };
							if (file.size > FONT_MAX_BYTES) return { error: "字体超过 24MB 限制" };
							let buffer;
							try { buffer = await file.arrayBuffer(); } catch (e) { return { error: "读取字体失败" }; }
							const id = "f" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
							const displayName = name.replace(/\.[^.]+$/, "");
							const alias = fontAlias(id);
							try {
								const probe = new FontFace(alias, buffer);
								await probe.load();
							} catch (e) { return { error: "字体加载失败，可能格式不受支持" }; }
							try {
								await fontDbPut({ id, name: displayName, size: file.size, data: buffer, createdAt: Date.now() });
							} catch (e) { return { error: "保存字体失败（IndexedDB 不可用）" }; }
							try { await aquaActivateFont(id); } catch (e) { return { error: "字体已保存但激活失败" }; }
							return { ok: true, id, name: displayName };
						},
						useFont: async (id) => {
							try {
								const ok = await aquaActivateFont(id || "");
								return ok ? { ok: true } : { error: "字体不存在" };
							} catch (e) { return { error: "字体加载失败" }; }
						},
						removeFont: async (id) => {
							let active = "";
							try { active = localStorage.getItem(ACTIVE_FONT_KEY) || ""; } catch (e) {}
							if (active === id) await aquaDeactivateFont();
							try { await fontDbDelete(id); } catch (e) {}
							return { ok: true };
						},
					},
				}),
			}, AquaSettingsSection));
			try {
				const activeFont = localStorage.getItem("dsh.ui-aqua.fontId");
				if (activeFont) aquaActivateFont(activeFont).catch(function () {});
			} catch (e) {}
			ctx.effect(() => () => { aquaDeactivateFont().catch(function () {}); }, "ui-aqua: user font cleanup");
			ctx.slots.inject("plugins.detail.section", () => ctx.slots.register({
				name: "plugins.detail.section",
				id: "gd-changelog",
				order: 100,
				label: () => "更新过程"
			}, AquaPluginDetailChangelog));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map
