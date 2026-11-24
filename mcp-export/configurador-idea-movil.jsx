const imgIndicador = "https://www.figma.com/api/mcp/asset/e6d56bc6-691c-403b-a31f-c37a70324ff5.svg";
const imgIndicador1 = "https://www.figma.com/api/mcp/asset/1bf2ab46-d1d8-4b66-8639-6395263205e7.svg";

function LogoModoClaro({ className }: { className?: string }) {
  return (
    <div className={className || "h-[37px] relative w-[115px]"} data-node-id="11:120" data-name="Logo_Modo_Claro">
      <p className="[word-break:break-word] absolute font-['Playfair_Display:SemiBold'] font-semibold inset-0 leading-[0] text-[28px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="11:106">
        <span className="leading-[normal]">Invit</span>
        <span className="font-['Playfair_Display:Italic'] font-normal italic leading-[normal] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)]">alier</span>
      </p>
    </div>
  );
}

export default function CfgIdeaMovil() {
  return (
    <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] content-stretch flex flex-col items-start relative size-full" data-node-id="28:1246" data-name="Cfg – Idea Móvil">
      <div className="content-stretch flex gap-[8px] items-center overflow-clip px-[16px] py-[14px] relative shrink-0 w-full" data-node-id="28:1247" data-name="Barra superior">
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] whitespace-nowrap" data-node-id="28:1248">
          ←
        </p>
        <LogoModoClaro className="h-[37px] relative shrink-0 w-[115px]" />
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:1250" data-name="Separador" />
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[18px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="28:1251">
          119 €
        </p>
      </div>
      <div className="bg-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] h-[3px] overflow-clip relative shrink-0 w-full" data-node-id="28:1252" data-name="Progreso">
        <div className="absolute bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-[3px] left-0 top-0 w-[146.25px]" data-node-id="28:1253" data-name="Espaciador" />
      </div>
      <div className="bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] content-stretch flex items-center overflow-clip px-[16px] py-[12px] relative shrink-0 w-full" data-node-id="28:1254" data-name="Grupo">
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] tracking-[1.76px] uppercase whitespace-nowrap" data-node-id="28:1255">
          Paso 3 de 8 · Idea
        </p>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px overflow-clip px-[16px] py-[32px] relative w-full" data-node-id="28:1256" data-name="Contenido">
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.25] relative shrink-0 text-[24px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] w-full" data-node-id="28:1257">
          ¿Tenéis algo en mente?
        </p>
        <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border-2 border-[var(--acento-dorado-\/-oro-base,#c5a880)] border-solid content-stretch flex gap-[12px] items-center overflow-clip px-[16px] py-[20px] relative rounded-[16px] shrink-0 w-full" data-node-id="28:1258" data-name="Grupo">
          <div className="relative shrink-0 size-[20px]" data-node-id="28:1259" data-name="Indicador">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIndicador} />
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="28:1260">
            Empezar desde cero
          </p>
        </div>
        <div className="bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.2)] border-solid content-stretch flex gap-[12px] items-center overflow-clip px-[16px] py-[20px] relative rounded-[16px] shrink-0 w-full" data-node-id="28:1261" data-name="Grupo">
          <div className="relative shrink-0 size-[20px]" data-node-id="28:1262" data-name="Indicador">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIndicador1} />
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="28:1263">
            Tengo una idea
          </p>
        </div>
      </div>
      <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] border-solid border-t content-stretch flex gap-[12px] items-start overflow-clip p-[16px] relative shrink-0 w-full" data-node-id="28:1264" data-name="Contenido paso">
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] whitespace-nowrap" data-node-id="28:1265">
          ← Atrás
        </p>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:1266" data-name="Separador" />
        <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch flex items-center overflow-clip px-[24px] py-[12px] relative rounded-[999px] shrink-0" data-node-id="28:1267" data-name="Grupo">
          <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] tracking-[0.35px] whitespace-nowrap" data-node-id="28:1268">
            Continuar
          </p>
        </div>
      </div>
    </div>
  );
}