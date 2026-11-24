const imgCheckbox = "https://www.figma.com/api/mcp/asset/717a90ea-e0b2-4d0c-afa3-55311b507d9f.svg";
const imgPunto = "https://www.figma.com/api/mcp/asset/5d80c6d5-6f49-43a6-930d-8e70aa1926d5.svg";

function LogoModoClaro({ className }) {
  return (
    <div className={className || "h-[37px] relative w-[115px]"} data-node-id="11:120" data-name="Logo_Modo_Claro">
      <p className="[word-break:break-word] absolute font-['Playfair_Display:SemiBold'] font-semibold inset-0 leading-[0] text-[28px] text-[color:var(--texto-principal-/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="11:106">
        <span className="leading-[normal]">Invit</span>
        <span className="font-['Playfair_Display:Italic'] font-normal italic leading-[normal] text-[color:var(--dorado-oscuro-/-logo-y-acentos,#86693d)]">alier</span>
      </p>
    </div>
  );
}

export default function ConfiguradorIdiomasDesktop() {
  return (
    <div className="bg-[var(--fondo-principal-/-crema-claro,#fdfaf6)] content-stretch flex items-start relative size-full" data-node-id="28:608" data-name="Configurador – Idiomas Desktop">
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="28:609" data-name="Contenido">
        <div className="content-stretch flex gap-[16px] items-center overflow-clip px-[32px] py-[16px] relative shrink-0 w-full" data-node-id="28:610" data-name="TopBar">
          <LogoModoClaro className="h-[37px] relative shrink-0 w-[115px]" />
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:612" data-name="Separador" />
          <a className="[word-break:break-word] block cursor-pointer font-['Montserrat:Medium'] font-medium leading-[0] relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-/-carbón-medio,#5a5a5a)] whitespace-nowrap" data-node-id="28:613">
            <p className="leading-[1.43]">← Volver</p>
          </a>
        </div>
        <div className="bg-[var(--fondo-secciones-/-crema-medio,#f8f4ee)] border-[var(--fondo-tarjetas-/-crema-oscuro,#f0e8d8)] border-b border-solid content-stretch flex items-center overflow-clip px-[32px] py-[16px] relative shrink-0 w-full" data-node-id="28:614" data-name="Pasos">
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:615" data-name="Paso">
            <div className="bg-[var(--verde-salvia-/-base,#4a5d4e)] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:616" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--blanco-puro,white)] text-center whitespace-nowrap" data-node-id="28:617">1</p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-principal-/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="28:618">Pack</p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:619">›</p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:620" data-name="Paso">
            <div className="bg-[var(--verde-salvia-/-base,#4a5d4e)] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:621" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--blanco-puro,white)] text-center whitespace-nowrap" data-node-id="28:622">2</p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-principal-/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="28:623">Estética</p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:624">›</p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:625" data-name="Paso">
            <div className="bg-[var(--verde-salvia-/-base,#4a5d4e)] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:626" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--blanco-puro,white)] text-center whitespace-nowrap" data-node-id="28:627">3</p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-principal-/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="28:628">Idea</p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:629">›</p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:630" data-name="Paso">
            <div className="bg-[var(--verde-salvia-/-base,#4a5d4e)] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:631" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--blanco-puro,white)] text-center whitespace-nowrap" data-node-id="28:632">4</p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-principal-/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="28:633">Secciones</p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:634">›</p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:635" data-name="Paso">
            <div className="bg-[var(--acento-dorado-/-oro-base,#c5a880)] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:636" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--blanco-puro,white)] text-center whitespace-nowrap" data-node-id="28:637">5</p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-principal-/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="28:638">Idiomas</p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:639">›</p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:640" data-name="Paso">
            <div className="border border-[var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:641" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] text-center whitespace-nowrap" data-node-id="28:642">6</p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-secundario-/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="28:643">Extras</p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:644">›</p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:645" data-name="Paso">
            <div className="border border-[var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:646" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] text-center whitespace-nowrap" data-node-id="28:647">7</p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-secundario-/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="28:648">Vosotros</p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:649">›</p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:650" data-name="Paso">
            <div className="border border-[var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:651" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] text-center whitespace-nowrap" data-node-id="28:652">8</p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-secundario-/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="28:653">Resumen</p>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px overflow-clip p-[48px] relative w-full" data-node-id="28:654" data-name="Paso Idiomas">
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.2] relative shrink-0 text-[36px] text-[color:var(--texto-principal-/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="28:655">¿En qué idiomas la queréis?</p>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[16px] text-[color:var(--texto-cuerpo-/-carbón-medio,#5a5a5a)] w-[min-content]" data-node-id="28:656">Tenéis 2 idiomas incluidos con vuestro pack. Los adicionales cuestan 19 € cada uno.</p>
          <div className="content-start flex flex-wrap gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:657" data-name="Bloque contenido">
            <div className="bg-[var(--fondo-principal-/-crema-claro,#fdfaf6)] border-2 border-[var(--acento-dorado-/-oro-base,#c5a880)] border-solid content-stretch flex gap-[10px] items-center overflow-clip px-[16px] py-[12px] relative rounded-[16px] shrink-0" data-node-id="28:658" data-name="Grupo">
              <div className="bg-[var(--acento-dorado-/-oro-base,#c5a880)] content-stretch flex items-center justify-center overflow-clip relative rounded-[4px] shrink-0 size-[18px]" data-node-id="28:659" data-name="Checkbox">
                <div className="relative shrink-0 size-[10px]" data-node-id="28:660" data-name="Checkbox">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="28:662" data-name="Grupo">
                <p className="font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--texto-principal-/-negro-carbón,#2d2d2d)]" data-node-id="28:663">Español</p>
                <p className="font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[12px] text-[color:var(--texto-secundario-/-gris-oscuro,#6e6e6e)]" data-node-id="28:664">Bienvenidos</p>
              </div>
            </div>
            <div className="bg-[var(--fondo-principal-/-crema-claro,#fdfaf6)] border-2 border-[var(--acento-dorado-/-oro-base,#c5a880)] border-solid content-stretch flex gap-[10px] items-center overflow-clip px-[16px] py-[12px] relative rounded-[16px] shrink-0" data-node-id="28:665" data-name="Grupo">
              <div className="bg-[var(--acento-dorado-/-oro-base,#c5a880)] content-stretch flex items-center justify-center overflow-clip relative rounded-[4px] shrink-0 size-[18px]" data-node-id="28:666" data-name="Checkbox">
                <div className="relative shrink-0 size-[10px]" data-node-id="28:667" data-name="Checkbox">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="28:669" data-name="Grupo">
                <p className="font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--texto-principal-/-negro-carbón,#2d2d2d)]" data-node-id="28:670">Català</p>
                <p className="font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[12px] text-[color:var(--texto-secundario-/-gris-oscuro,#6e6e6e)]" data-node-id="28:671">Benvinguts</p>
              </div>
            </div>
            <div className="bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.2)] border-solid content-stretch flex gap-[10px] items-center overflow-clip px-[16px] py-[12px] relative rounded-[16px] shrink-0" data-node-id="28:672" data-name="Grupo">
              <div className="border-[1.5px] border-[var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] border-solid relative rounded-[4px] shrink-0 size-[18px]" data-node-id="28:673" data-name="Checkbox" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="28:674" data-name="Grupo">
                <p className="font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--texto-principal-/-negro-carbón,#2d2d2d)]" data-node-id="28:675">English</p>
                <p className="font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[12px] text-[color:var(--texto-secundario-/-gris-oscuro,#6e6e6e)]" data-node-id="28:676">Welcome</p>
              </div>
            </div>
            <div className="bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.2)] border-solid content-stretch flex gap-[10px] items-center overflow-clip px-[16px] py-[12px] relative rounded-[16px] shrink-0" data-node-id="28:677" data-name="Grupo">
              <div className="border-[1.5px] border-[var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] border-solid relative rounded-[4px] shrink-0 size-[18px]" data-node-id="28:678" data-name="Checkbox" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="28:679" data-name="Grupo">
                <p className="font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--texto-principal-/-negro-carbón,#2d2d2d)]" data-node-id="28:680">Français</p>
                <p className="font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[12px] text-[color:var(--texto-secundario-/-gris-oscuro,#6e6e6e)]" data-node-id="28:681">Bienvenue</p>
              </div>
            </div>
            <div className="bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.2)] border-solid content-stretch flex gap-[10px] items-center overflow-clip px-[16px] py-[12px] relative rounded-[16px] shrink-0" data-node-id="28:682" data-name="Grupo">
              <div className="border-[1.5px] border-[var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] border-solid relative rounded-[4px] shrink-0 size-[18px]" data-node-id="28:683" data-name="Checkbox" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="28:684" data-name="Grupo">
                <p className="font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--texto-principal-/-negro-carbón,#2d2d2d)]" data-node-id="28:685">Italiano</p>
                <p className="font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[12px] text-[color:var(--texto-secundario-/-gris-oscuro,#6e6e6e)]" data-node-id="28:686">Benvenuti</p>
              </div>
            </div>
            <div className="bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.2)] border-solid content-stretch flex gap-[10px] items-center overflow-clip px-[16px] py-[12px] relative rounded-[16px] shrink-0" data-node-id="28:687" data-name="Grupo">
              <div className="border-[1.5px] border-[var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] border-solid relative rounded-[4px] shrink-0 size-[18px]" data-node-id="28:688" data-name="Checkbox" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="28:689" data-name="Grupo">
                <p className="font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--texto-principal-/-negro-carbón,#2d2d2d)]" data-node-id="28:690">Deutsch</p>
                <p className="font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[12px] text-[color:var(--texto-secundario-/-gris-oscuro,#6e6e6e)]" data-node-id="28:691">Willkommen</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:692" data-name="Grupo">
            <button className="[word-break:break-word] block cursor-pointer font-['Montserrat:Medium'] font-medium leading-[0] relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-/-carbón-medio,#5a5a5a)] text-left whitespace-nowrap" data-node-id="28:693">
              <p className="leading-[1.43]">← Atrás</p>
            </button>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:694" data-name="Separador" />
            <a className="bg-[var(--texto-principal-/-negro-carbón,#2d2d2d)] content-stretch cursor-pointer flex items-center overflow-clip px-[28px] py-[14px] relative rounded-[999px] shrink-0" data-node-id="28:695" data-name="Grupo">
              <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-/-crema-medio,#f8f4ee)] text-left tracking-[0.35px] whitespace-nowrap" data-node-id="28:696">Continuar</p>
            </a>
          </div>
        </div>
      </div>
      <div className="bg-[var(--texto-principal-/-negro-carbón,#2d2d2d)] content-stretch flex flex-col gap-[24px] h-full items-start overflow-clip p-[32px] relative shrink-0 w-[380px]" data-node-id="28:697" data-name="Pedido">
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] text-[color:var(--acento-dorado-/-oro-base,#c5a880)] tracking-[2.4px] uppercase whitespace-nowrap" data-node-id="28:698">VUESTRO PEDIDO</p>
        <div className="border-[var(--texto-títulos-/-carbón-oscuro,#3d3d3d)] border-b border-solid content-stretch flex gap-[8px] items-start overflow-clip pb-[12px] pt-[4px] relative shrink-0 w-full" data-node-id="28:699" data-name="Pack">
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:700">Pack</p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:701" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:702">Promesa</p>
        </div>
        <div className="border-[var(--texto-títulos-/-carbón-oscuro,#3d3d3d)] border-b border-solid content-stretch flex gap-[8px] items-start overflow-clip pb-[12px] pt-[4px] relative shrink-0 w-full" data-node-id="28:703" data-name="Estética">
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:704">Estética</p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:705" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:706">—</p>
        </div>
        <div className="border-[var(--texto-títulos-/-carbón-oscuro,#3d3d3d)] border-b border-solid content-stretch flex gap-[8px] items-start overflow-clip pb-[12px] pt-[4px] relative shrink-0 w-full" data-node-id="28:707" data-name="Idea">
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:708">Idea</p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:709" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:710">—</p>
        </div>
        <div className="border-[var(--texto-títulos-/-carbón-oscuro,#3d3d3d)] border-b border-solid content-stretch flex gap-[8px] items-start overflow-clip pb-[12px] pt-[4px] relative shrink-0 w-full" data-node-id="28:711" data-name="Secciones">
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:712">Secciones</p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:713" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:714">—</p>
        </div>
        <div className="border-[var(--texto-títulos-/-carbón-oscuro,#3d3d3d)] border-b border-solid content-stretch flex gap-[8px] items-start overflow-clip pb-[12px] pt-[4px] relative shrink-0 w-full" data-node-id="28:715" data-name="Idiomas">
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:716">Idiomas</p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:717" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:718">—</p>
        </div>
        <div className="border-[var(--texto-títulos-/-carbón-oscuro,#3d3d3d)] border-b border-solid content-stretch flex gap-[8px] items-start overflow-clip pb-[12px] pt-[4px] relative shrink-0 w-full" data-node-id="28:719" data-name="Extras">
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:720">Extras</p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:721" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:722">—</p>
        </div>
        <div className="content-stretch flex gap-[8px] items-start overflow-clip pt-[8px] relative shrink-0 w-full" data-node-id="28:723" data-name="Total">
          <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:724">Total</p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:725" data-name="Separador" />
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[28px] text-[color:var(--acento-dorado-/-oro-base,#c5a880)] whitespace-nowrap" data-node-id="28:726">119 €</p>
        </div>
        <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:727">IVA incluido · Pago único</p>
        <div className="border-[var(--texto-títulos-/-carbón-oscuro,#3d3d3d)] border-solid border-t content-stretch flex flex-col gap-[12px] items-start overflow-clip pt-[20px] relative shrink-0 w-full" data-node-id="28:728" data-name="Confianza">
          <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" data-node-id="28:729" data-name="Grupo">
            <div className="relative shrink-0 size-[6px]" data-node-id="28:730" data-name="Punto">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPunto} />
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] opacity-70 relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:731">Pago seguro con Stripe</p>
          </div>
          <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" data-node-id="28:732" data-name="Grupo">
            <div className="relative shrink-0 size-[6px]" data-node-id="28:733" data-name="Punto">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPunto} />
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] opacity-70 relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:734">Garantía de propuesta</p>
          </div>
          <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" data-node-id="28:735" data-name="Grupo">
            <div className="relative shrink-0 size-[6px]" data-node-id="28:736" data-name="Punto">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPunto} />
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] opacity-70 relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:737">Soporte por WhatsApp</p>
          </div>
        </div>
      </div>
    </div>
  );
}
