const imgCheckbox = "https://www.figma.com/api/mcp/asset/6a06ef54-5a0e-42ed-b44f-e6da353d0e9e.svg";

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

export default function CfgSeccionesMovil() {
  return (
    <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] content-stretch flex flex-col items-start relative size-full" data-node-id="28:1269" data-name="Cfg – Secciones Móvil">
      <div className="content-stretch flex gap-[8px] items-center overflow-clip px-[16px] py-[14px] relative shrink-0 w-full" data-node-id="28:1270" data-name="Barra superior">
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] whitespace-nowrap" data-node-id="28:1271">
          ←
        </p>
        <LogoModoClaro className="h-[37px] relative shrink-0 w-[115px]" />
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:1273" data-name="Separador" />
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[18px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="28:1274">
          119 €
        </p>
      </div>
      <div className="bg-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] h-[3px] overflow-clip relative shrink-0 w-full" data-node-id="28:1275" data-name="Progreso">
        <div className="absolute bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-[3px] left-0 top-0 w-[195px]" data-node-id="28:1276" data-name="Espaciador" />
      </div>
      <div className="bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] content-stretch flex items-center overflow-clip px-[16px] py-[12px] relative shrink-0 w-full" data-node-id="28:1277" data-name="Grupo">
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] tracking-[1.76px] uppercase whitespace-nowrap" data-node-id="28:1278">
          Paso 4 de 8 · Secciones
        </p>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px overflow-clip px-[16px] py-[32px] relative w-full" data-node-id="28:1279" data-name="Contenido">
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.25] relative shrink-0 text-[24px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] w-full" data-node-id="28:1280">
          ¿Qué secciones queréis?
        </p>
        <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border-2 border-[var(--acento-dorado-\/-oro-base,#c5a880)] border-solid content-stretch flex gap-[10px] items-center overflow-clip p-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="28:1281" data-name="Grupo">
          <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] content-stretch flex items-center justify-center overflow-clip relative rounded-[5px] shrink-0 size-[18px]" data-node-id="28:1282" data-name="Checkbox">
            <div className="relative shrink-0 size-[10px]" data-node-id="28:1283" data-name="Checkbox">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Medium'] font-medium leading-[1.43] min-w-px relative text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="28:1285">
            Programa
          </p>
        </div>
        <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border-2 border-[var(--acento-dorado-\/-oro-base,#c5a880)] border-solid content-stretch flex gap-[10px] items-center overflow-clip p-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="28:1286" data-name="Grupo">
          <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] content-stretch flex items-center justify-center overflow-clip relative rounded-[5px] shrink-0 size-[18px]" data-node-id="28:1287" data-name="Checkbox">
            <div className="relative shrink-0 size-[10px]" data-node-id="28:1288" data-name="Checkbox">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Medium'] font-medium leading-[1.43] min-w-px relative text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="28:1290">
            Ceremonia
          </p>
        </div>
        <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border-2 border-[var(--acento-dorado-\/-oro-base,#c5a880)] border-solid content-stretch flex gap-[10px] items-center overflow-clip p-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="28:1291" data-name="Grupo">
          <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] content-stretch flex items-center justify-center overflow-clip relative rounded-[5px] shrink-0 size-[18px]" data-node-id="28:1292" data-name="Checkbox">
            <div className="relative shrink-0 size-[10px]" data-node-id="28:1293" data-name="Checkbox">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Medium'] font-medium leading-[1.43] min-w-px relative text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="28:1295">
            Dress code
          </p>
        </div>
        <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border-2 border-[var(--acento-dorado-\/-oro-base,#c5a880)] border-solid content-stretch flex gap-[10px] items-center overflow-clip p-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="28:1296" data-name="Grupo">
          <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] content-stretch flex items-center justify-center overflow-clip relative rounded-[5px] shrink-0 size-[18px]" data-node-id="28:1297" data-name="Checkbox">
            <div className="relative shrink-0 size-[10px]" data-node-id="28:1298" data-name="Checkbox">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Medium'] font-medium leading-[1.43] min-w-px relative text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="28:1300">
            Alojamiento
          </p>
        </div>
        <div className="bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.2)] border-solid content-stretch flex gap-[10px] items-center overflow-clip p-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="28:1301" data-name="Grupo">
          <div className="border-[1.5px] border-[var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] border-solid relative rounded-[5px] shrink-0 size-[18px]" data-node-id="28:1302" data-name="Checkbox" />
          <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Medium'] font-medium leading-[1.43] min-w-px relative text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="28:1303">
            Mesa de regalos
          </p>
        </div>
        <div className="bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.2)] border-solid content-stretch flex gap-[10px] items-center overflow-clip p-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="28:1304" data-name="Grupo">
          <div className="border-[1.5px] border-[var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] border-solid relative rounded-[5px] shrink-0 size-[18px]" data-node-id="28:1305" data-name="Checkbox" />
          <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Medium'] font-medium leading-[1.43] min-w-px relative text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="28:1306">
            Canciones
          </p>
        </div>
      </div>
      <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] border-solid border-t content-stretch flex gap-[12px] items-start overflow-clip p-[16px] relative shrink-0 w-full" data-node-id="28:1307" data-name="Contenido paso">
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] whitespace-nowrap" data-node-id="28:1308">
          ← Atrás
        </p>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:1309" data-name="Separador" />
        <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch flex items-center overflow-clip px-[24px] py-[12px] relative rounded-[999px] shrink-0" data-node-id="28:1310" data-name="Grupo">
          <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] tracking-[0.35px] whitespace-nowrap" data-node-id="28:1311">
            Continuar
          </p>
        </div>
      </div>
    </div>
  );
}