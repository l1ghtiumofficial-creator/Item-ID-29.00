const DATA = [
  ["⚡ Молнии Зевса (Мифик)", "WID_Athena_SunRose_Zeus_Lightning", "mythic", "#eab308"],
  ["🪽 Крылья Икара", "WID_Athena_SunRose_Wings", "mythic", "#a855f7"],
  ["⛓️ Цепи Аида", "WID_ChainWhip", "mythic", "#a855f7"],
  ["🐺 Дробовик Цербера", "WID_Shotgun_Break_Cerberus_Athena_UR", "mythic", "#eab308"],
  ["⚔️ Автомат Ареса", "WID_Assault_SunRose_HS_Athena_UR", "mythic", "#eab308"],
  ["💀 ПП Аида", "WID_SMG_SunRose_DPS_HS_Athena_UR_Boss", "mythic", "#eab308"],
  ["🏹 Винтовка Зевса", "WID_SunRose_ModularDMR_HS_Athena_UR", "mythic", "#eab308"],
  ["🔫 Привратник (Легенд.)", "WID_Shotgun_Break_Cerberus_Athena_SR", "shotgun", "#f59e0b"],
  ["🔫 Привратник (Эпик)", "WID_Shotgun_Break_Cerberus_Athena_VR", "shotgun", "#a855f7"],
  ["💥 Помпа Молот (Легенд.)", "WID_Shotgun_Pump_Paprika_Athena_SR", "shotgun", "#f59e0b"],
  ["💥 Помпа Молот (Эпик)", "WID_Shotgun_Pump_Paprika_Athena_VR", "shotgun", "#a855f7"],
  ["🔥 Автодробовик Ярость (Легенд.)", "WID_Shotgun_Auto_Paprika_Athena_SR", "shotgun", "#f59e0b"],
  ["🎯 Боевой автомат (Легенд.)", "WID_Assault_SunRose_Athena_SR", "ar", "#f59e0b"],
  ["🎯 Автомат Возмездие (Легенд.)", "WID_Assault_Paprika_Heavy_Athena_HS_SR", "ar", "#f59e0b"],
  ["🎯 Тактический автомат (Легенд.)", "WID_Assault_PistolCaliber_AR_Athena_SR_Ore_T03", "ar", "#f59e0b"],
  ["🔭 DMR Охотница (Легенд.)", "WID_SunRose_ModularDMR_Athena_SR", "ar", "#f59e0b"],
  ["⚡ ПП Предвестник (Легенд.)", "WID_SMG_SunRose_DPS_Athena_SR", "smg", "#f59e0b"],
  ["⚡ ПП Громовой залп (Легенд.)", "WID_SMG_Paprika_Burst_Athena_SR", "smg", "#f59e0b"],
  ["🔫 Дигл / Hand Cannon (Легенд.)", "WID_Pistol_HandCannon_Athena_SR_Ore_T03", "smg", "#f59e0b"],
  ["🎯 Снайперка Жнец (Легенд.)", "WID_Sniper_Paprika_Athena_SR", "sniper", "#f59e0b"],
  ["🎯 Снайперка Жнец (Эпик)", "WID_Sniper_Paprika_Athena_VR", "sniper", "#a855f7"]
];
let cat = "all";
const grid = document.getElementById("grid"), q = document.getElementById("q"), toast = document.getElementById("toast");
function cp(id) {
  navigator.clipboard.writeText("giveitem " + id);
  toast.textContent = "Скопировано: giveitem " + id;
  toast.style.display = "block";
  setTimeout(() => toast.style.display = "none", 1800);
}
function draw() {
  const s = q.value.toLowerCase();
  grid.innerHTML = DATA.filter(x => (cat === "all" || x[2] === cat) && (x[0].toLowerCase().includes(s) || x[1].toLowerCase().includes(s)))
    .map(x => `<div class="card" style="--c:${x[3]}"><b>${x[0]}</b><div class="idbox" onclick="cp('${x[1]}')"><span>${x[1]}</span><span>📋</span></div></div>`).join("");
}
document.querySelectorAll(".btn").forEach(b => b.onclick = () => { document.querySelectorAll(".btn").forEach(i => i.classList.remove("active")); b.classList.add("active"); cat = b.dataset.c; draw(); });
q.oninput = draw;
draw();
