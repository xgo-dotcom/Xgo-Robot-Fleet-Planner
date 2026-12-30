// Xgo Robot Fleet Planner v1000.0 — jsdom tests (Xgo new specifications v1000.0)
// Run: node test.js  (needs jsdom: npm install jsdom, or NODE_PATH to a jsdom install)
"use strict";
const fs = require("fs");
const path = require("path");
let JSDOM, VirtualConsole;
try { ({ JSDOM, VirtualConsole } = require("jsdom")); }
catch (e) { ({ JSDOM, VirtualConsole } = require(path.join(process.env.HOME, "workspace/test-v130/node_modules/jsdom"))); }
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(__dirname, "README.md"), "utf8");
const license = fs.readFileSync(path.join(__dirname, "LICENSE"), "utf8");
const contributing = fs.readFileSync(path.join(__dirname, "CONTRIBUTING.md"), "utf8");
let pass = 0, fail = 0;
function check(name, cond) { if (cond) { pass++; console.log("PASS", name); } else { fail++; console.log("FAIL", name); } }
const errors = [];
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => { const m = String((e && e.message) || e); if (/scrollTo|scrollIntoView|getContext|canvas|Not implemented|print/i.test(m)) return; errors.push(m); });
const dom = new JSDOM(html, { runScripts: "dangerously", url: "http://localhost/", pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window, d = w.document;
const $ = (id) => d.getElementById(id);
const X = w.XgoRobotFleet;

// --- spec v1000.0 ---
check("spec v1000.0 in title and visible on page", d.title.includes("Xgo Robot Fleet Planner") && d.title.includes("v1000.0") && d.body.textContent.includes("v1000.0"));
check("spec viewport meta (phone-first)", !!d.querySelector("meta[name=viewport]"));
check("spec left icon rail 8 labelled buttons", d.querySelectorAll(".rail button").length === 8 && [...d.querySelectorAll(".rail button")].every((b) => b.getAttribute("aria-label") && b.getAttribute("data-xgo-target")));
check("spec rail is left + scrolling", html.includes(".rail{position:fixed;left:0") && html.includes("overflow-y:auto"));
check("spec rail buttons click without throwing", (() => { try { d.querySelectorAll(".rail button").forEach((b) => b.click()); return true; } catch (e) { return false; } })());
check("spec rail marks active button aria-current", !!d.querySelector(".rail button[aria-current]"));
check("spec rail targets all exist", [...d.querySelectorAll(".rail button")].every((b) => !!$(b.getAttribute("data-xgo-target"))));
const help = $("xgo-help");
check("spec help: steps, honest limits, privacy, licence", !!help && help.textContent.includes("How to use") && help.textContent.includes("Honest limits") && help.textContent.includes("privacy") && help.textContent.includes("All Rights Reserved"));
check("spec phone css: rail padding + no overflow-x", html.includes("padding-left:64px") && html.includes("overflow-x:hidden"));
check("spec focus visible + reduced motion + print", html.includes(":focus-visible") && html.includes("prefers-reduced-motion") && html.includes("@media print"));
check("spec local/offline-first privacy note", html.includes("Local/offline-first privacy") && html.includes("data stays on this device"));
check("spec A$20/month suggested price shown", html.includes("A$20/month") && readme.includes("A$20/month"));
check("spec copyright line", html.includes("© 2026 Joel Garland / Xgo") && html.includes("All Rights Reserved"));
check("dark terminal styling", html.includes("ui-monospace") && html.includes("background:#050a08"));

// --- honest limits, no network ---
check("honest: planning/simulation only", /planning \/ simulation only/i.test(html));
check("honest: no real robot control", /no real robot control/i.test(html) && /does not.*control real robots|not.*control real robots/i.test(html.replace(/\s+/g, " ")));
check("honest: no connection to robots / no commands", /no connection to robots/i.test(html) && /no commands/i.test(html));
check("honest: no GPS tracking / live telemetry", /no GPS tracking/i.test(html) && /no live telemetry/i.test(html));
check("honest: battery simulated estimates only", /simulated estimates only/i.test(html));
check("honest: zones are labels, not geofences", /zones are labels/i.test(html));
check("honest: auto-assign does not dispatch", /does not dispatch real robots/i.test(html));
check("no fetch/XHR/WebSocket", !/fetch\(|XMLHttpRequest|WebSocket/.test(html));
check("no external scripts/links/images", !/<script[^>]+src=|<link[^>]+href="(?!data:)|<img[^>]+src="http/i.test(html));
check("no external URLs except Stripe/PayPal subscription links", !/https?:\/\//.test(html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""')));
check("data in localStorage only", html.includes("localStorage") && html.includes("xgo-robot-fleet-planner-v1000"));
check("readme honest limits", /No real robot control/.test(readme) && /simulated estimates only/.test(readme));
check("readme local preview before live", /Local preview before live/.test(readme));
check("license All Rights Reserved Joel Garland/Xgo", /All Rights Reserved/.test(license) && license.includes("Joel Garland") && license.includes("Xgo"));
check("contributing ask-first/PR-only/moelzy merges", /ask first/i.test(contributing) && /pull request/i.test(contributing) && /moelzy\) merges/.test(contributing));

// --- sections & controls exist ---
["overview", "robots", "tasks", "zones", "battery", "schedule", "export", "xgo-help"].forEach((id) =>
  check("section #" + id + " exists", !!$(id)));
check("robot form fields", !!($("robotName") && $("robotType") && $("robotZone") && $("robotBattery") && $("robotDrain") && $("robotStatus") && $("addRobotBtn")));
["delivery", "cleaning", "warehouse", "inspection", "garden", "other"].forEach((v) =>
  check("robot type " + v, !!d.querySelector('#robotType option[value="' + v + '"]')));
["idle", "working", "charging", "offline"].forEach((v) =>
  check("robot status " + v, !!d.querySelector('#robotStatus option[value="' + v + '"]')));
check("task form fields", !!($("taskTitle") && $("taskZone") && $("taskStart") && $("taskDuration") && $("taskPriority") && $("taskRobot") && $("addTaskBtn") && $("autoAssignBtn")));
["low", "medium", "high", "critical"].forEach((v) =>
  check("priority " + v, !!d.querySelector('#taskPriority option[value="' + v + '"]')));
check("zone form fields", !!($("zoneName") && $("zoneNote") && $("addZoneBtn")));
check("battery sim controls", !!($("simHourBtn") && $("simChargeBtn") && $("batteryList")));
check("schedule list", !!$("scheduleList"));
check("export/import/reset/copy/print controls", !!($("exportBtn") && $("importBtn") && $("resetBtn") && $("copyBtn") && $("printBtn") && $("jsonText") && $("summaryText")));
check("overview stats + example/clear", !!($("statRobots") && $("statTasks") && $("statZones") && $("statUnassigned") && $("statBattery") && $("statLow") && $("statMinutes") && $("statClashes") && $("exampleBtn") && $("clearBtn")));

// --- pure logic ---
check("logic exposed", !!X && typeof X.drainForTask === "function" && typeof X.estimateFleet === "function");
check("clampBattery caps 100", X.clampBattery(140) === 100);
check("clampBattery floors 0", X.clampBattery(-5) === 0);
check("clampBattery rounds", X.clampBattery(55.6) === 56);
check("clampBattery NaN -> 0", X.clampBattery("x") === 0);
check("timeToMin 09:30 = 570", X.timeToMin("09:30") === 570);
check("timeToMin invalid null", X.timeToMin("25:00") === null && X.timeToMin("nope") === null);
check("minToTime 570 = 09:30", X.minToTime(570) === "09:30");
check("minToTime wraps past midnight", X.minToTime(1500) === "01:00");
const rover = { id: "r1", name: "Rover-1", type: "delivery", zone: "Warehouse A", battery: 90, drainPerHour: 20, status: "idle" };
check("drain 60min at 20%/h = 20", X.drainForTask(rover, { durationMin: 60 }) === 20);
check("drain 30min at 20%/h = 10", X.drainForTask(rover, { durationMin: 30 }) === 10);
check("drain 45min at 20%/h = 15", X.drainForTask(rover, { durationMin: 45 }) === 15);
check("drain null-safe", X.drainForTask(null, null) === 0);
check("batteryAfter two tasks", X.batteryAfter(rover, [{ durationMin: 60 }, { durationMin: 30 }]) === 60);
check("batteryAfter never below 0", X.batteryAfter({ battery: 10, drainPerHour: 50 }, [{ durationMin: 120 }]) === 0);
check("batteryAfter no tasks = battery", X.batteryAfter(rover, []) === 90);
check("runtimeHours 90% at 20%/h = 4.5", X.runtimeHours(rover) === 4.5);
check("runtimeHours zero drain safe", X.runtimeHours({ battery: 50, drainPerHour: 0 }) === 0);
check("batteryState critical <20", X.batteryState(19) === "critical");
check("batteryState low <40", X.batteryState(39) === "low");
check("batteryState ok >=40", X.batteryState(40) === "ok");
check("validateRobot ok", X.validateRobot(rover).length === 0);
check("validateRobot needs name", X.validateRobot({ name: " ", type: "delivery", status: "idle", drainPerHour: 10 }).length > 0);
check("validateRobot bad type/status/drain", X.validateRobot({ name: "X", type: "tank", status: "flying", drainPerHour: 0 }).length === 3);
check("validateTask ok", X.validateTask({ title: "T", start: "09:00", durationMin: 30, priority: "high" }).length === 0);
check("validateTask bad time/duration/priority/title", X.validateTask({ title: "", start: "99:99", durationMin: 0, priority: "urgent" }).length === 4);
check("validateZone needs name", X.validateZone({ name: "" }).length === 1 && X.validateZone({ name: "Yard" }).length === 0);
const tA = { id: "a", title: "A", start: "10:00", durationMin: 60, robotId: "r1", zone: "Warehouse A", priority: "medium" };
const tB = { id: "b", title: "B", start: "09:00", durationMin: 30, robotId: "r1", zone: "Warehouse A", priority: "low" };
const tC = { id: "c", title: "C", start: "10:30", durationMin: 30, robotId: "r1", zone: "Yard", priority: "high" };
const tD = { id: "d", title: "D", start: "10:30", durationMin: 30, robotId: "r2", zone: "Yard", priority: "high" };
check("scheduleSort by start", X.scheduleSort([tA, tB]).map((t) => t.id).join("") === "ba");
check("findConflicts overlapping same robot", X.findConflicts([tA, tC]).length === 1);
check("findConflicts different robots no clash", X.findConflicts([tA, tD]).length === 0);
check("findConflicts back-to-back no clash", X.findConflicts([tB, { id: "e", title: "E", start: "09:30", durationMin: 30, robotId: "r1" }]).length === 0);
check("findConflicts unassigned no clash", X.findConflicts([{ id: "f", title: "F", start: "09:00", durationMin: 60, robotId: "" }, { id: "g", title: "G", start: "09:30", durationMin: 60, robotId: "" }]).length === 0);
const fleet = { zones: [{ id: "z1", name: "Warehouse A" }, { id: "z2", name: "Yard" }],
  robots: [rover, { id: "r2", name: "Scrub-1", type: "cleaning", zone: "Yard", battery: 30, drainPerHour: 10, status: "working" }],
  tasks: [tA, tB, { id: "u", title: "U", start: "12:00", durationMin: 15, robotId: "", zone: "Yard", priority: "low" }] };
const est = X.estimateFleet(fleet);
check("estimate counts", est.robots === 2 && est.tasks === 3 && est.zones === 2);
check("estimate unassigned", est.unassigned === 1);
check("estimate avg battery", est.avgBattery === 60);
check("estimate low battery", est.lowBattery === 1 && est.criticalBattery === 0);
check("estimate task minutes", est.taskMinutes === 105);
check("estimate clashes 0", est.clashes === 0);
check("pickRobot prefers same zone + battery", X.pickRobotForTask(fleet, { title: "N", zone: "Warehouse A", durationMin: 30 }).id === "r1");
check("pickRobot skips offline/charging", X.pickRobotForTask({ robots: [{ id: "x", name: "X", battery: 100, drainPerHour: 5, status: "offline", zone: "Yard" }], tasks: [] }, { zone: "Yard", durationMin: 30 }) === null);
check("pickRobot refuses battery too low after", X.pickRobotForTask({ robots: [{ id: "x", name: "X", battery: 20, drainPerHour: 20, status: "idle", zone: "Yard" }], tasks: [] }, { zone: "Yard", durationMin: 60 }) === null);
const sim = X.simulateHour({ zones: [], tasks: [tA], robots: [
  { id: "r1", name: "Rover-1", battery: 90, drainPerHour: 20, status: "idle" },
  { id: "r9", name: "Idle-1", battery: 80, drainPerHour: 20, status: "idle" },
  { id: "r8", name: "Charge-1", battery: 90, drainPerHour: 20, status: "charging" }] });
check("simulateHour drains assigned robot", sim.robots[0].battery === 70);
check("simulateHour leaves unassigned idle robot", sim.robots[1].battery === 80);
check("simulateHour charges capped at 100", sim.robots[2].battery === 100);
check("simulateHour does not mutate original", fleet.robots[0].battery === 90);
const sum = X.summaryText(fleet);
check("summary has header + simulation only", sum.includes("Xgo Robot Fleet Planner v1000.0") && /simulation only/i.test(sum));
check("summary lists robot + schedule + zones", sum.includes("Rover-1") && sum.includes("09:00") && sum.includes("Warehouse A"));
check("summary honest limits line", /simulated estimates/.test(sum));
const exp = X.exportData(fleet);
check("export shape", exp.app === "Xgo Robot Fleet Planner" && exp.version === "v1000.0" && exp.simulationOnly === true && exp.robots.length === 2);
const imp = X.importData(JSON.parse(JSON.stringify(exp)));
check("import round-trip", imp.robots.length === 2 && imp.tasks.length === 3 && imp.zones.length === 2);
check("import sanitises bad values", (() => { const s = X.importData({ robots: [{ name: "Bad", type: "tank", battery: 999, drainPerHour: 0, status: "flying" }], tasks: [{ title: "T", start: "bad", durationMin: -5, priority: "x" }], zones: [] });
  return s.robots[0].type === "other" && s.robots[0].battery === 100 && s.robots[0].status === "idle" && s.tasks[0].start === "09:00" && s.tasks[0].priority === "medium"; })());
check("import rejects non-object", (() => { try { X.importData(null); return false; } catch (e) { return true; } })());

// --- UI flow ---
check("default zones present", $("zoneList").textContent.includes("Warehouse A") && $("robotZone").options.length >= 3);
$("exampleBtn").click();
check("example fleet loads robots/tasks", $("statRobots").textContent === "3" && $("statTasks").textContent === "3");
check("example robot list shows battery sim", $("robotList").textContent.includes("Rover-1") && $("robotList").textContent.includes("% (sim)"));
check("example unassigned counted", $("statUnassigned").textContent === "1");
check("battery table renders verdicts", $("batteryList").textContent.includes("After tasks") && /OK on paper|Tight|Charge/.test($("batteryList").textContent));
check("schedule renders sorted", $("scheduleList").textContent.indexOf("09:00") < $("scheduleList").textContent.indexOf("11:30"));
check("summary auto-filled", $("summaryText").value.includes("Rover-1"));
$("autoAssignBtn").click();
check("auto-assign assigns unassigned in plan", $("statUnassigned").textContent === "0" && /simulated/.test($("taskMsg").textContent));
const battBefore = $("statBattery").textContent;
$("simHourBtn").click();
check("simulate +1h changes avg battery + message", $("statBattery").textContent !== battBefore && /Simulated \+1 hour/.test($("simMsg").textContent));
$("simChargeBtn").click();
check("simulate full charge avg 100%", $("statBattery").textContent === "100%");

// add robot via form
$("robotName").value = "TestBot-9"; $("robotType").value = "garden"; $("robotBattery").value = "77"; $("robotDrain").value = "12"; $("robotStatus").value = "idle";
$("addRobotBtn").click();
check("add robot via form", $("robotList").textContent.includes("TestBot-9") && $("statRobots").textContent === "4");
$("robotName").value = "TestBot-9"; $("addRobotBtn").click();
check("duplicate robot name rejected", /already in the plan/.test($("robotMsg").textContent) && $("statRobots").textContent === "4");
$("robotName").value = "  "; $("addRobotBtn").click();
check("empty robot name rejected", /required/.test($("robotMsg").textContent));

// add task via form (clash with Rover-1 09:00 task if assigned there)
$("taskTitle").value = "Water the garden beds"; $("taskStart").value = "13:00"; $("taskDuration").value = "30"; $("taskPriority").value = "low"; $("taskRobot").value = "";
$("addTaskBtn").click();
check("add task via form unassigned", $("taskList").textContent.includes("Water the garden beds") && $("statUnassigned").textContent === "1");
$("taskTitle").value = ""; $("addTaskBtn").click();
check("empty task title rejected", /required/.test($("taskMsg").textContent));

// assign via task select
const assignSel = [...d.querySelectorAll("[data-assign]")].find((s) => s.closest(".item").textContent.includes("Water the garden beds"));
check("assign select exists for new task", !!assignSel);
assignSel.value = [...assignSel.options].find((o) => o.textContent.includes("TestBot-9")).value;
assignSel.dispatchEvent(new w.Event("change", { bubbles: true }));
check("assign via select works", $("statUnassigned").textContent === "0");

// add zone via form
$("zoneName").value = "Greenhouse"; $("zoneNote").value = "dock by door"; $("addZoneBtn").click();
check("add zone via form + counts", $("zoneList").textContent.includes("Greenhouse") && $("zoneList").textContent.includes("dock by door"));
$("zoneName").value = "Greenhouse"; $("addZoneBtn").click();
check("duplicate zone rejected", /already exists/.test($("zoneMsg").textContent));

// clash detection in UI: two overlapping tasks same robot via import
$("jsonText").value = JSON.stringify({ zones: [{ id: "z1", name: "Warehouse A" }],
  robots: [{ id: "r1", name: "ClashBot", type: "delivery", zone: "Warehouse A", battery: 90, drainPerHour: 10, status: "idle" }],
  tasks: [{ id: "a", title: "First job", zone: "Warehouse A", start: "09:00", durationMin: 60, priority: "high", robotId: "r1" },
          { id: "b", title: "Overlapping job", zone: "Warehouse A", start: "09:30", durationMin: 60, priority: "high", robotId: "r1" }] });
$("importBtn").click();
check("import JSON works", $("robotList").textContent.includes("ClashBot") && /Imported/.test($("exportMsg").textContent));
check("clash flagged in stats + schedule", $("statClashes").textContent === "1" && /clash/.test($("clashMsg").textContent));
$("exportBtn").click();
check("export JSON in textarea", (() => { try { const o = JSON.parse($("jsonText").value); return o.simulationOnly === true && o.robots[0].name === "ClashBot"; } catch (e) { return false; } })());
$("jsonText").value = "not json"; $("importBtn").click();
check("bad import rejected gracefully", /Import failed/.test($("exportMsg").textContent) && $("robotList").textContent.includes("ClashBot"));

// delete flows
const delTask = [...d.querySelectorAll("[data-del-task]")].find((b) => b.closest(".item").textContent.includes("Overlapping job"));
delTask.click();
check("delete task clears clash", $("statClashes").textContent === "0" && !$("taskList").textContent.includes("Overlapping job"));
const chargeBtn = d.querySelector("[data-charge]");
chargeBtn.click();
check("mark charging works", $("robotList").textContent.includes("charging"));
const delRobot = d.querySelector("[data-del-robot]");
delRobot.click();
check("delete robot unassigns its tasks", $("statRobots").textContent === "0" && $("statUnassigned").textContent === "1");
const delZone = d.querySelector("[data-del-zone]");
if (delZone) delZone.click();
check("delete zone works", $("statZones").textContent === "0");
$("resetBtn").click();
check("reset restores default zones, clears plan", $("statRobots").textContent === "0" && $("statTasks").textContent === "0" && $("zoneList").textContent.includes("Warehouse A"));
$("clearBtn").click();
check("clear plan works", $("statRobots").textContent === "0");
$("copyBtn").click();
check("copy button responds", /Summary/.test($("exportMsg").textContent));
check("localStorage saved plan", (() => { try { const s = JSON.parse(w.localStorage.getItem("xgo-robot-fleet-planner-v1000")); return s && s.app === "Xgo Robot Fleet Planner"; } catch (e) { return false; } })());
check("no jsdom errors", errors.length === 0);
if (errors.length) console.log("ERRORS:", errors);


// --- Xgo 3D spec v1000.0 ---
check("3D rail perspective", html.includes(".rail{perspective:700px}"));
check("3D rail preserve-3d + gradient face", html.includes("transform-style:preserve-3d") && html.includes("linear-gradient(145deg,#14532d"));
check("3D rail layered shadows + glow", html.includes("0 6px 0 rgba(0,0,0,.65)") && html.includes("inset 0 1px 0"));
check("3D rail staggered pop-in", html.includes("@keyframes xgoPop") && html.includes("animation-delay:") && html.includes("cubic-bezier(.2,1.6,.4,1)"));
check("3D rail label translateZ", html.includes(".rail button span{transform:translateZ(16px)"));
check("3D rail hover/focus lift+tilt fine pointers", html.includes("@media(hover:hover) and (pointer:fine)") && html.includes(".rail button:hover") && html.includes("rotateX(-9deg) rotateY(11deg)"));
check("3D rail selected stays raised", html.includes('.rail button[aria-current="true"]{transform:translateY(-3px) translateZ(12px)'));
check("3D rail press compress", html.includes(".rail button:active{transform:translateY(3px)") && html.includes("scale(.95)"));
check("3D rail tap target >=48px", html.includes("min-width:48px;min-height:52px"));
check("hero canvas in DOM + figure", !!$("heroCanvas") && !!d.querySelector("figure.hero3d"));
check("hero labelled stylised simulation, no control/tracking", html.includes("Stylised 3D simulation") && html.includes("no real robot control, no GPS tracking"));
check("hero robot fleet + floor grid depth drawing", html.includes("robots far-to-near") && html.includes("perspective floor grid") && html.includes("charging docks"));
check("hero reduced-motion CSS kills transforms", html.includes("@media(prefers-reduced-motion:reduce){.rail button,.hero3d canvas"));
check("hero reduced-motion JS static frame", html.includes('matchMedia("(prefers-reduced-motion: reduce)")') && html.includes("if(reduced){draw(2.4);return;}"));
check("hero pause when hidden", html.includes("visibilitychange") && html.includes("document.hidden"));
check("hero DPR cap + ~30fps cap", html.includes("Math.min(window.devicePixelRatio||1,2)") && html.includes("ts-last<33"));
check("hero canvas phone height (zoomable)", html.includes(".hero3d canvas{display:block;width:100%;height:212px}"));
check("no external assets (3D) except Stripe/PayPal subscription links", !/<script[^>]+src=|<link[^>]+href="(?!data:)|<img[^>]+src="(?!data:)/i.test(html) && !/https?:\/\//.test(html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""')));


// --- Zoom: pinch / wheel / buttons / drag pan / reset / smooth ---
check("zoom hero buttons +/−/reset + label in DOM", !!d.querySelector('[data-hero-zoom="in"]') && !!d.querySelector('[data-hero-zoom="out"]') && !!d.querySelector('[data-hero-zoom="reset"]') && !!d.querySelector("[data-hero-zoom-label]"));
check("zoom controls aria labels", html.includes('aria-label="Zoom hero in"') && html.includes('aria-label="Reset hero zoom"'));
check("zoom buttons click without throwing", (() => { try { d.querySelectorAll("[data-hero-zoom]").forEach((b) => b.click()); return true; } catch (e) { return false; } })());
check("zoom wheel handler anchored at pointer", html.includes('addEventListener("wheel"') && html.includes("Math.exp(-e.deltaY*0.0015)"));
check("zoom pinch two-pointer", html.includes("pointers=new Map()") && html.includes("pinchDist") && html.includes("dist/pinchDist"));
check("zoom drag pan one-pointer", html.includes("target.tx+=e.clientX-prev.x") && html.includes("setPointerCapture"));
check("zoom reset + double-click", html.includes("function resetZoom()") && html.includes('addEventListener("dblclick",resetZoom)'));
check("zoom smooth lerp toward target", html.includes("function smoothZoom()") && html.includes("(target.s-view.s)*0.18") && html.includes("smoothZoom();draw"));
check("zoom clamped 1x-3.5x + pan clamped", html.includes("Math.min(3.5,target.s") && html.includes("clampView"));
check("zoom transform applied in draw", html.includes("ctx.scale(view.s,view.s)") && html.includes("zoom/pan transform"));
check("zoom keyboard +/-/0/arrows, canvas focusable", html.includes('id="heroCanvas" tabindex="0"') && html.includes('k==="0"') && html.includes("ArrowLeft"));
check("zoom touch-action none + grab cursor", html.includes(".hero3d canvas{pointer-events:auto;touch-action:none;cursor:grab}"));
check("zoom buttons >=48px tap targets", html.includes(".zoomctl button{min-width:48px;min-height:48px"));
check("zoom reduced-motion instant (no smooth)", html.includes("reduced-motion: instant") && html.includes("view={s:target.s,tx:target.tx,ty:target.ty};draw(2.4)"));
check("zoom hint in caption, honest limits kept", html.includes("Pinch, scroll, drag") && html.includes("no real robot control, no GPS tracking"));
check("zoom no external assets except Stripe/PayPal subscription links", !/<script[^>]+src=|<link[^>]+href="(?!data:)|<img[^>]+src="(?!data:)/i.test(html) && !/https?:\/\//.test(html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""')));


/* Xgo style + picture guide */
check("style: watermark", html.includes("xgo-watermark"));
check("style: embedded icon data URI", html.includes("data:image/webp;base64,"));
check("style: favicon embedded", html.includes('rel="icon"'));
check("style: AI-generated illustration label", html.includes("AI-generated illustration"));
check("style: diagram", html.includes("xgo-diagram"));
check("style: picture guide", html.includes("How it works — picture guide"));
check("style: diagram steps", html.includes("Add robots") && html.includes("Watch battery"));
check("style: smaller clearer font 15.5px", html.includes("font-size:15.5px"));
check("style: icon.webp in package", require("fs").existsSync(__dirname + "/icon.webp"));

console.log("\n" + pass + " passed, " + fail + " failed, " + (pass + fail) + " total");
process.exit(fail ? 1 : 0);
