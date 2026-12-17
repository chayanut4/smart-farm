const cow = () => `<svg class="cow" viewBox="0 0 230 160"><g stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round">
<g class="tail"><path d="M38 70Q12 80 20 112" fill="none" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="114" r="7" fill="#2b2b2b"/></g>
<ellipse cx="90" cy="126" rx="14" ry="8" fill="#ffb6c1"/>
<g fill="#fff"><rect x="52" y="104" width="17" height="42" rx="7"/><rect x="74" y="108" width="17" height="38" rx="7"/><rect x="118" y="108" width="17" height="38" rx="7"/><rect x="140" y="104" width="17" height="42" rx="7"/>
<ellipse cx="100" cy="88" rx="68" ry="40"/></g>
<g fill="#2b2b2b" stroke="none"><rect x="52" y="140" width="17" height="8" rx="3"/><rect x="74" y="140" width="17" height="8" rx="3"/><rect x="118" y="140" width="17" height="8" rx="3"/><rect x="140" y="140" width="17" height="8" rx="3"/>
<ellipse cx="68" cy="74" rx="17" ry="12"/><ellipse cx="122" cy="102" rx="15" ry="10"/><ellipse cx="128" cy="66" rx="10" ry="8"/></g>
<g class="head"><path d="M158 48Q150 28 142 34" fill="#fff3c4"/><path d="M198 48Q206 28 214 34" fill="#fff3c4"/>
<ellipse cx="146" cy="62" rx="15" ry="8" transform="rotate(-25 146 62)" fill="#fff"/><ellipse cx="210" cy="62" rx="15" ry="8" transform="rotate(25 210 62)" fill="#fff"/>
<ellipse cx="178" cy="72" rx="34" ry="30" fill="#fff"/><ellipse cx="160" cy="52" rx="11" ry="8" fill="#2b2b2b" stroke="none"/>
<g class="eye" stroke="none"><circle cx="166" cy="68" r="5.5" fill="#2b2b2b"/><circle cx="190" cy="68" r="5.5" fill="#2b2b2b"/><circle cx="168" cy="66" r="1.8" fill="#fff"/><circle cx="192" cy="66" r="1.8" fill="#fff"/></g>
<ellipse cx="178" cy="90" rx="22" ry="14" fill="#ffb6c1"/><ellipse cx="170" cy="89" rx="3" ry="4" fill="#c2185b" stroke="none"/><ellipse cx="186" cy="89" rx="3" ry="4" fill="#c2185b" stroke="none"/>
<path d="M170 98Q178 104 186 98" fill="none" stroke-width="2.5" stroke-linecap="round"/></g></g></svg>`;

const barn = `<svg class="barn" viewBox="0 0 160 140"><polygon points="10,60 80,10 150,60" fill="#8d2f23"/><rect x="18" y="58" width="124" height="78" fill="#c0392b"/>
<rect x="58" y="84" width="44" height="52" fill="#a93226" stroke="#fff" stroke-width="3"/><path d="M58 84L102 136M102 84L58 136" stroke="#fff" stroke-width="3"/>
<rect id="win1" class="win" x="28" y="70" width="22" height="22" rx="3"/><rect id="win2" class="win" x="110" y="70" width="22" height="22" rx="3"/><circle cx="80" cy="42" r="8" fill="#fff3c4"/></svg>`;

function buildScene(withBarn) {
  document.getElementById("scene").innerHTML =
    `<div class="sun"></div>` +
    [8, 22, 36].map((t, i) => `<i class="cloud" style="top:${t}%;scale:${1 - i * .2};animation-duration:${70 + i * 25}s;animation-delay:-${i * 30}s"></i>`).join("") +
    `<svg class="hills" viewBox="0 0 1440 400" preserveAspectRatio="none"><path d="M0 160Q300 40 620 120T1240 90T1440 120V400H0Z" fill="#9bd68d"/><path d="M0 260Q400 170 800 250T1440 220V400H0Z" fill="#62b95c"/><rect y="320" width="1440" height="80" fill="#4aa14e"/></svg>` +
    (withBarn ? barn : "") +
    `<div class="walk" style="bottom:7%;width:160px;animation-duration:46s">${cow()}</div>` +
    `<div class="walk" style="bottom:3%;width:115px;animation-duration:64s;animation-delay:-28s">${cow()}</div>`;
}
