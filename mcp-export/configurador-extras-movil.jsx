const imgGrupo = "https://www.figma.com/api/mcp/asset/772281e1-7ad7-4107-a699-325684ed7bc6.svg";
const imgGrupo1 = "https://www.figma.com/api/mcp/asset/80583de0-65a7-49f3-b233-4d9d70b409a7.svg";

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

export default function CfgExtrasMovil() {
  return (
    <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] content-stretch flex flex-col items-start relative size-full" data-node-id="28:1346" data-name="Cfg – Extras Móvil">
      <div className="content-stretch flex gap-[8px] items-center overflow-clip px-[16px] py-[14px] relative shrink-0 w-full" data-node-id="28:1347" data-name="Barra superior">
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] whitespace-nowrap" data-node-id="28:1348">
          ←
        </p>
        <LogoModoClaro className="h-[37px] relative shrink-0 w-[115px]" />
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:1350" data-name="Separador" />
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[18px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="28:1351">
          119 €
        </p>
      </div>
      <div className="bg-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] h-[3px] overflow-clip relative shrink-0 w-full" data-node-id="28:1352" data-name="Progreso">
        <div className="absolute bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-[3px] left-0 top-0 w-[292.5px]" data-node-id="28:1353" data-name="Espaciador" />
      </div>
      <div className="bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] content-stretch flex items-center overflow-clip px-[16px] py-[12px] relative shrink-0 w-full" data-node-id="28:1354" data-name="Grupo">
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] tracking-[1.76px] uppercase whitespace-nowrap" data-node-id="28:1355">
          Paso 6 de 8 · Extras
        </p>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px overflow-clip px-[16px] py-[32px] relative w-full" data-node-id="28:1356" data-name="Contenido">
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.25] relative shrink-0 text-[24px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] w-full" data-node-id="28:1357">
          ¿Algo más?
        </p>
        <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border-2 border-[var(--acento-dorado-\/-oro-base,#c5a880)] border-solid content-stretch flex gap-[10px] items-center overflow-clip p-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="28:1358" data-name="Grupo">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Medium'] font-medium leading-[1.43] min-w-px relative text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="28:1359">
            Música de fondo
          </p>
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="28:1360">
            +19 €
          </p>
          <div className="h-[20px] relative shrink-0 w-[36px]" data-node-id="28:1361" data-name="Grupo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGrupo} />
          </div>
        </div>
        <div className="bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.2)] border-solid content-stretch flex gap-[10px] items-center overflow-clip p-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="28:1363" data-name="Grupo">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Medium'] font-medium leading-[1.43] min-w-px relative text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="28:1364">
            Sobre virtual
          </p>
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="28:1365">
            +19 €
          </p>
          <div className="h-[20px] relative shrink-0 w-[36px]" data-node-id="28:1366" data-name="Grupo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGrupo1} />
          </div>
        </div>
        <div className="bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.2)] border-solid content-stretch flex gap-[10px] items-center overflow-clip p-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="28:1368" data-name="Grupo">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Medium'] font-medium leading-[1.43] min-w-px relative text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="28:1369">
            Libro de firmas
          </p>
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="28:1370">
            +19 €
          </p>
          <div className="h-[20px] relative shrink-0 w-[36px]" data-node-id="28:1371" data-name="Grupo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGrupo1} />
          </div>
        </div>
        <div className="bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.2)] border-solid content-stretch flex gap-[10px] items-center overflow-clip p-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="28:1373" data-name="Grupo">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Medium'] font-medium leading-[1.43] min-w-px relative text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="28:1374">
            Quiz de la pareja
          </p>
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="28:1375">
            +19 €
          </p>
          <div className="h-[20px] relative shrink-0 w-[36px]" data-node-id="28:1376" data-name="Grupo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGrupo1} />
          </div>
        </div>
      </div>
      <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] border-solid border-t content-stretch flex gap-[12px] items-start overflow-clip p-[16px] relative shrink-0 w-full" data-node-id="28:1378" data-name="Contenido paso">
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] whitespace-nowrap" data-node-id="28:1379">
          ← Atrás
        </p>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:1380" data-name="Separador" />
        <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch flex items-center overflow-clip px-[24px] py-[12px] relative rounded-[999px] shrink-0" data-node-id="28:1381" data-name="Grupo">
          <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] tracking-[0.35px] whitespace-nowrap" data-node-id="28:1382">
            Continuar
          </p>
        </div>
      </div>
    </div>
  );
}