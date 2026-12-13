const white='#fffef5',dark='#192d28'
const icons={
 sport:`<path d="M18 27h78l14 58H5z" fill="#83c3a9"/>
 <path d="M35 28 25 84M79 28l9 56M11 54h92M57 28v57" stroke="${white}"/>
 <path d="M11 60V43l91-1v17Z" fill="#345d52"/><path d="M10 43h94" stroke="${white}"/>
 <g transform="rotate(37 77 39)"><path d="M72 40v39l11-1-1-38" fill="${dark}"/><rect x="69" y="57" width="16" height="32" rx="5" fill="#f99775"/><rect x="54" y="6" width="46" height="52" rx="17" fill="#ffd260"/><path d="m57 26 40-2M55 37l42-2" stroke="#fff" stroke-width="5"/></g>
 <circle cx="26" cy="30" r="14" fill="#e6fb61"/><g fill="${dark}" stroke="none"><circle cx="21" cy="29" r="2"/><circle cx="26" cy="22" r="2"/><circle cx="33" cy="32" r="2"/><circle cx="25" cy="37" r="2"/></g>`,
 bake:`<path d="M13 52Q5 27 31 26Q31 11 51 12Q68 12 68 29Q92 31 87 55Z" fill="#fff8e0"/><path d="M17 49H88L79 87H30Z" fill="#f58467"/><path d="M32 52 38 84M50 50l1 36M68 51l-3 33" stroke="${white}" stroke-width="4"/>
 <circle cx="49" cy="13" r="9" fill="#fb6240"/>
 <g transform="rotate(-15 78 52)"><circle cx="78" cy="49" r="29" fill="#cf8052"/><circle cx="75" cy="45" r="29" fill="#fac77b"/><g fill="#73452e" stroke-width="1.4"><circle cx="59" cy="34" r="4"/><circle cx="79" cy="35" r="4"/><path d="m60 55 8-5 3 10-8 3Z"/><path d="m86 43 9 4-6 8-5-7Z"/><circle cx="85" cy="64" r="3"/></g></g>`,
 art:`<g transform="rotate(-10 55 46)"><path d="M20 11h64v77H20z" fill="#f4bb75"/><path d="M26 17h52v65H26Z" fill="${white}"/></g>
 <g transform="rotate(8 67 54)"><path d="M35 17h65v73H35Z" fill="#fffce4"/><path d="M41 23h53v61H41Z" fill="#aca7f6"/><circle cx="74" cy="42" r="12" fill="#ffc05f"/><path d="M41 65Q65 36 94 65v19H41Z" fill="#dd816f"/><path d="M41 70Q67 77 94 54v30H41Z" fill="#467761"/></g>
 <path d="M5 72h19M15 61v21M91 10h18M100 1v18" stroke-width="4"/>`,
 market:`<path d="M18 34v48h80V34" fill="${white}"/><path d="M27 49h33v26H27z" fill="#8bd3ac"/><path d="M66 48h23v34H66Z" fill="#f7bc6f"/>
 <path d="M10 34 24 14h69l14 20Z" fill="#f68f6a"/>
 <path d="M29 34 38 14h14l-4 20Zm39 0-3-20h14l9 20Z" stroke="none" fill="${white}"/>
 <path d="M10 34h97v5q-9 15-19 0-10 15-20 0-10 15-20 0-10 15-19 0-9 15-19 0Z" fill="#f68f6a"/>
 <path d="M29 35v4q9 13 19 0v-4Zm39 0v4q10 13 20 0v-4Z" fill="${white}" stroke="none"/>
 <path d="M9 83h98" stroke-width="5"/><circle cx="38" cy="70" r="18" fill="#ffdc49"/><path d="M44 62q-12-5-12 3c0 6 13 3 13 10q0 7-14 2m7-19v23" stroke-width="3.3"/>`
}
export function illus(kind){return `<svg class="illus" aria-hidden="true" viewBox="0 0 116 100" fill="none" stroke="${dark}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">${icons[kind]}</svg>`}
export const mark=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="10" fill="#14392e"/><path d="M7 9h14v5H7zm0 12h22v5H7z" fill="#d3f789"/><circle fill="#d3f789" cx="26.5" cy="11.5" r="3.1"/></svg>`
export const arrow='<svg class="arrow" width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>'
