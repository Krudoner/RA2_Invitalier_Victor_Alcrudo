const imgFlecha = "https://www.figma.com/api/mcp/asset/6956b902-4ef0-4299-842d-9838541ad920.svg";
const imgFlecha1 = "https://www.figma.com/api/mcp/asset/37259639-c29a-4080-a823-97584df98654.svg";
const img = "https://www.figma.com/api/mcp/asset/d8ba1d59-4235-46ec-a54e-1a33cba5d809.svg";
const imgStar = "https://www.figma.com/api/mcp/asset/06d0949e-e9d0-40bc-84c8-4458273dd54b.svg";
const imgPantalla = "https://www.figma.com/api/mcp/asset/a9ed93e9-9d16-469f-bf91-785ec77e10b5.png";
const imgPantalla1 = "https://www.figma.com/api/mcp/asset/629019ea-a873-4270-adcb-de23263b9622.png";
const imgPantalla2 = "https://www.figma.com/api/mcp/asset/6689f0a0-5fa2-4436-921d-7d136a297acc.png";
const imgCheckbox = "https://www.figma.com/api/mcp/asset/99eb515c-b729-4592-9035-f54f36f7f918.svg";
const imgCheckbox1 = "https://www.figma.com/api/mcp/asset/c0bbef86-8e99-42e3-b594-f09f759ced4f.svg";
const imgFondoIconoWhatssap = "https://www.figma.com/api/mcp/asset/f8ec784b-b4e3-4e53-ad86-409ceca98c3a.svg";
const imgGroup = "https://www.figma.com/api/mcp/asset/bf5de579-80c9-496a-9f7f-9d5c8747b49d.svg";
const imgGroup1 = "https://www.figma.com/api/mcp/asset/e383a405-a855-4e8c-864c-d7b06f0238ed.svg";

function LogoModoOscuro({ className }) {
  return (
    <div className={className || "h-[37px] relative w-[115px]"} data-node-id="11:123" data-name="Logo_Modo_Oscuro">
      <p className="[word-break:break-word] absolute font-['Playfair_Display:SemiBold'] font-semibold inset-0 leading-[0] text-[0px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="11:121">
        <span className="leading-[normal] text-[28px] text-[color:var(--fondo-principal-\/-crema-claro,#fdfaf6)]">Invit</span>
        <span className="font-['Playfair_Display:Italic'] font-normal italic leading-[normal] text-[28px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)]">alier</span>
      </p>
    </div>
  );
}

function Boton({ className, icono = true, texto = "Botón", tipo = "Primario" }) {
  const isDoradoAndIcono = tipo === "Dorado" && icono;
  const isDoradoAndNotIcono = tipo === "Dorado" && !icono;
  const isSecundarioAndNotIcono = tipo === "Secundario" && !icono;
  return (
    <div className={className || `content-stretch flex items-center px-[28px] py-[14px] relative rounded-[999px] ${isDoradoAndIcono ? String.raw`bg-[var(--acento-dorado-\/-oro-base,#c5a880)] gap-[8px]` : isDoradoAndNotIcono ? String.raw`bg-[var(--acento-dorado-\/-oro-base,#c5a880)]` : isSecundarioAndNotIcono ? String.raw`border border-[var(--placeholders-\/-gris-claro,#c4c4c4)] border-solid` : String.raw`bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] gap-[8px]`}`} id={isDoradoAndIcono ? "node-5_16" : isDoradoAndNotIcono ? "node-5_14" : isSecundarioAndNotIcono ? "node-5_8" : "node-5_4"}>
      {(isSecundarioAndNotIcono || tipo === "Dorado") && (
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] tracking-[0.35px] whitespace-nowrap" data-node-id="5:9">
          {texto}
        </p>
      )}
      {tipo === "Primario" && icono && (
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] tracking-[0.35px] whitespace-nowrap" data-node-id="5:5">
          {texto}
        </p>
      )}
      {icono && ["Primario", "Dorado"].includes(tipo) && (
        <div className="relative shrink-0 size-[16px]" id={isDoradoAndIcono ? "node-5_18" : "node-5_6"} data-name="Flecha">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={isDoradoAndIcono ? imgFlecha1 : imgFlecha} />
        </div>
      )}
    </div>
  );
}

function FaqItem({ className, pregunta = "Pregunta frecuente" }) {
  return (
    <div className={className || "bg-[var(--blanco-puro,white)] content-stretch drop-shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex gap-[16px] items-center px-[28px] py-[20px] relative rounded-[16px] w-[700px]"} data-node-id="5:50" data-name="FAQ Item">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.37] min-w-px relative text-[20px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="5:51">
        {pregunta}
      </p>
      <div className="bg-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[24px]" data-node-id="5:52" data-name="Icono">
        <div className="relative shrink-0 size-[12px]" data-node-id="5:53" data-name="+">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
      </div>
    </div>
  );
}

function Testimonio({ className, autor = "— Nombre, Boda 2026", cita = "Texto del testimonio." }) {
  return (
    <div className={className || "bg-[var(--fondo-principal-\\/-crema-claro,#fdfaf6)] border border-[var(--fondo-tarjetas-\\/-crema-oscuro,#f0e8d8)] border-solid content-stretch drop-shadow-[0px_8px_20px_rgba(0,0,0,0.08)] flex flex-col gap-[20px] items-start px-[40px] py-[32px] relative rounded-[24px] w-[500px]"} data-node-id="5:36" data-name="Testimonio">
      <div className="content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0" data-node-id="5:37" data-name="Estrellas">
        <div className="relative shrink-0 size-[14px]" data-node-id="5:38" data-name="star">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStar} />
        </div>
        <div className="relative shrink-0 size-[14px]" data-node-id="5:40" data-name="star">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStar} />
        </div>
        <div className="relative shrink-0 size-[14px]" data-node-id="5:42" data-name="star">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStar} />
        </div>
        <div className="relative shrink-0 size-[14px]" data-node-id="5:44" data-name="star">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStar} />
        </div>
        <div className="relative shrink-0 size-[14px]" data-node-id="5:46" data-name="star">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStar} />
        </div>
      </div>
      <p className="[word-break:break-word] font-['Playfair_Display:Italic'] font-normal italic leading-[1.62] min-w-full relative shrink-0 text-[20px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] w-[min-content]" data-node-id="5:48">
        {cita}
      </p>
      <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="5:49">
        {autor}
      </p>
    </div>
  );
}

function Eyebrow({ className, alineacion = "Izquierda", texto = "ETIQUETA", tono = "Dorado" }) {
  return (
    <div className={className || "content-stretch flex gap-[8px] items-center relative"} data-node-id="5:21">
      <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px relative shrink-0 w-[32px]" data-node-id="5:22" data-name="Línea" />
      <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.33] relative shrink-0 text-[12px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] tracking-[2.4px] uppercase whitespace-nowrap" data-node-id="5:23">
        {texto}
      </p>
    </div>
  );
}

function LogoModoClaro({ className }) {
  return (
    <div className={className || "h-[37px] relative w-[115px]"} data-node-id="11:120" data-name="Logo_Modo_Claro">
      <p className="[word-break:break-word] absolute font-['Playfair_Display:SemiBold'] font-semibold inset-0 leading-[0] text-[28px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="11:106">
        <span className="leading-[normal]">Invit</span>
        <span className="font-['Playfair_Display:Italic'] font-normal italic leading-[normal] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)]">alier</span>
      </p>
    </div>
  );
}

export default function HomeMovil() {
  return (
    <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] content-stretch flex flex-col items-start relative size-full" data-node-id="17:80" data-name="Home – Movil">
      <div className="content-stretch flex items-center overflow-clip px-[20px] py-[14px] relative shrink-0 w-full" data-node-id="17:81" data-name="Header">
        <LogoModoClaro className="h-[37px] relative shrink-0 w-[115px]" />
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="17:83" data-name="Separador" />
        <div className="content-stretch flex flex-col gap-[5px] items-start overflow-clip py-[4px] relative shrink-0" data-node-id="17:84" data-name="Menu">
          <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] h-[2px] relative rounded-[1px] shrink-0 w-[20px]" data-node-id="17:85" data-name="Línea" />
          <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] h-[2px] relative rounded-[1px] shrink-0 w-[20px]" data-node-id="17:86" data-name="Línea" />
          <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] h-[2px] relative rounded-[1px] shrink-0 w-[20px]" data-node-id="17:87" data-name="Línea" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="57:1791" data-name="Mobiles">
        <div className="bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] content-stretch flex flex-col gap-[28px] items-center overflow-clip px-[20px] py-[48px] relative shrink-0 w-full" data-node-id="17:88" data-name="Hero">
          <Eyebrow className="content-stretch flex gap-[8px] items-center relative shrink-0" texto="INVITACIONES 2027" />
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[0] relative shrink-0 text-[32px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] text-center w-[350px]" data-node-id="17:92">
            <span className="leading-[1.1]">{`Invitaciones de boda digitales `}</span>
            <span className="font-['Playfair_Display:SemiBold_Italic'] italic leading-[1.1] text-[color:var(--acento-dorado-\/-oro-base,#c5a880)]">que se viven</span>
          </p>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] text-center w-[350px]" data-node-id="17:93">
            Diseñamos vuestra invitación personalizada y os la entregamos lista para compartir.
          </p>
          <Boton className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch flex gap-[8px] items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0" texto="Ver Colección 2027" />
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center px-[22px] relative shrink-0 w-[390px]" data-node-id="56:1784" data-name="Mobiles">
        <div className="flex h-[296.752px] items-center justify-center relative shrink-0 w-[165.812px]" data-node-id="56:1785">
          <div className="-rotate-12 flex-none">
            <div className="bg-black content-stretch flex h-[280px] items-start pb-[5px] pt-[20px] px-[4px] relative rounded-[18px] w-[110px]" data-name="Movil-Android">
              <div className="absolute h-[263px] left-[4.49px] rounded-bl-[12px] rounded-br-[12px] rounded-tl-[8px] rounded-tr-[8px] top-[12.54px] w-[102px]" data-node-id="56:1786" data-name="pantalla">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[12px] rounded-br-[12px] rounded-tl-[8px] rounded-tr-[8px] size-full" src={imgPantalla} />
              </div>
            </div>
          </div>
        </div>
        <div className="flex h-[296.752px] items-center justify-center relative shrink-0 w-[165.812px]" data-node-id="56:1787">
          <div className="flex-none rotate-12">
            <div className="bg-black content-stretch flex h-[280px] items-start pb-[5px] pt-[20px] px-[4px] relative rounded-[18px] w-[110px]" data-name="Movil-Android">
              <div className="absolute h-[263px] left-[4.42px] rounded-bl-[12px] rounded-br-[12px] rounded-tl-[8px] rounded-tr-[8px] top-[12.07px] w-[102px]" data-node-id="56:1788" data-name="pantalla">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[12px] rounded-br-[12px] rounded-tl-[8px] rounded-tr-[8px] size-full" src={imgPantalla1} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-black content-stretch flex h-[280px] items-start left-[140px] pb-[5px] pt-[20px] px-[4px] rounded-[18px] top-0 w-[110px]" data-node-id="56:1789" data-name="Movil-Android">
          <div className="absolute h-[263px] left-[4px] rounded-bl-[12px] rounded-br-[12px] rounded-tl-[8px] rounded-tr-[8px] top-[12px] w-[102px]" data-node-id="56:1790" data-name="pantalla">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[12px] rounded-br-[12px] rounded-tl-[8px] rounded-tr-[8px] size-full" src={imgPantalla2} />
          </div>
        </div>
      </div>
      <div className="bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] content-stretch flex flex-col gap-[32px] items-center overflow-clip px-[20px] py-[64px] relative shrink-0 w-full" data-node-id="17:101" data-name="Beneficios">
        <Eyebrow className="content-stretch flex gap-[8px] items-center relative shrink-0" texto="POR QUÉ ELEGIRNOS" />
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.25] min-w-full relative shrink-0 text-[26px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] text-center w-[min-content]" data-node-id="17:105">
          Menos tareas para vosotros, más emoción
        </p>
        <div className="[word-break:break-word] bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.2)] border-solid content-stretch flex flex-col gap-[8px] items-start overflow-clip px-[24px] py-[28px] relative rounded-[20px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)] shrink-0 w-full whitespace-nowrap" data-node-id="17:106" data-name="Contenedor">
          <p className="font-['Playfair_Display:Italic'] font-normal italic leading-[normal] relative shrink-0 text-[14px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)]" data-node-id="17:107">
            01
          </p>
          <p className="font-['Playfair_Display:SemiBold'] font-semibold leading-[0.95] relative shrink-0 text-[36px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="17:108">
            Al instante
          </p>
          <p className="font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[10px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] tracking-[1.6px] uppercase" data-node-id="17:109">
            cada confirmación directa
          </p>
        </div>
        <div className="[word-break:break-word] bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.2)] border-solid content-stretch flex flex-col gap-[8px] items-start overflow-clip px-[24px] py-[28px] relative rounded-[20px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)] shrink-0 w-full whitespace-nowrap" data-node-id="17:110" data-name="Contenedor">
          <p className="font-['Playfair_Display:Italic'] font-normal italic leading-[normal] relative shrink-0 text-[14px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)]" data-node-id="17:111">
            02
          </p>
          <p className="font-['Playfair_Display:SemiBold'] font-semibold leading-[0.95] relative shrink-0 text-[36px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="17:112">
            desde 119 €
          </p>
          <p className="font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[10px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] tracking-[1.6px] uppercase" data-node-id="17:113">
            toda vuestra lista
          </p>
        </div>
        <div className="[word-break:break-word] bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.2)] border-solid content-stretch flex flex-col gap-[8px] items-start overflow-clip px-[24px] py-[28px] relative rounded-[20px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)] shrink-0 w-full whitespace-nowrap" data-node-id="17:114" data-name="Contenedor">
          <p className="font-['Playfair_Display:Italic'] font-normal italic leading-[normal] relative shrink-0 text-[14px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)]" data-node-id="17:115">
            03
          </p>
          <p className="font-['Playfair_Display:SemiBold'] font-semibold leading-[0.95] relative shrink-0 text-[36px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="17:116">
            3 días
          </p>
          <p className="font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[10px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] tracking-[1.6px] uppercase" data-node-id="17:117">
            hasta la primera propuesta
          </p>
        </div>
      </div>
      <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch flex flex-col gap-[24px] items-center overflow-clip px-[20px] py-[48px] relative shrink-0 w-full" data-node-id="17:118" data-name="Test de Estilo">
        <Eyebrow className="content-stretch flex gap-[8px] items-center relative shrink-0" texto="TEST DE ESTILO" />
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.2] relative shrink-0 text-[26px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] text-center whitespace-nowrap" data-node-id="17:122">
          ¿No sabéis cuál elegir?
        </p>
        <p className="[word-break:break-word] font-['Playfair_Display:Medium_Italic'] font-medium italic leading-[1.3] relative shrink-0 text-[22px] text-[color:var(--dorado-claro-\/-hover-y-fondos,#d9c4a2)] text-center whitespace-nowrap" data-node-id="17:123">
          Os lo decimos en un minuto.
        </p>
        <Boton className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] content-stretch flex gap-[8px] items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0" texto="Hacer el test" tipo="Dorado" />
      </div>
      <div className="bg-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] content-stretch flex flex-col gap-[24px] items-center overflow-clip px-[20px] py-[64px] relative shrink-0 w-full" data-node-id="17:128" data-name="Precios">
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.25] relative shrink-0 text-[26px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] text-center whitespace-nowrap" data-node-id="17:129">
          Precios claros, pago único
        </p>
        <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border border-[rgba(197,168,128,0.5)] border-solid content-stretch flex flex-col items-start overflow-clip px-[24px] py-[28px] relative rounded-[24px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)] shrink-0 w-full" data-node-id="17:130" data-name="Promesa">
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[28px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="17:131">
            Promesa
          </p>
          <div className="h-[8px] relative shrink-0 w-px" data-node-id="17:132" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] whitespace-nowrap" data-node-id="17:133">
            Vuestra invitación digital.
          </p>
          <div className="h-[20px] relative shrink-0 w-px" data-node-id="17:134" data-name="Separador" />
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-none relative shrink-0 text-[40px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="17:135">
            119 €
          </p>
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="17:136">
            IVA incluido
          </p>
          <div className="h-[20px] relative shrink-0 w-px" data-node-id="17:137" data-name="Separador" />
          <div className="border-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] border-solid border-t content-stretch flex flex-col gap-[8px] items-start overflow-clip pt-[20px] relative shrink-0 w-full" data-node-id="17:138" data-name="Contenedor">
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:139" data-name="Grupo">
              <div className="relative shrink-0 size-[12px]" data-node-id="17:140" data-name="Checkbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
              </div>
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="17:142">
                Colección adaptada
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:143" data-name="Grupo">
              <div className="relative shrink-0 size-[12px]" data-node-id="17:144" data-name="Checkbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
              </div>
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="17:146">
                5 secciones
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:147" data-name="Grupo">
              <div className="relative shrink-0 size-[12px]" data-node-id="17:148" data-name="Checkbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
              </div>
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="17:150">
                2 idiomas
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:151" data-name="Grupo">
              <div className="relative shrink-0 size-[12px]" data-node-id="17:152" data-name="Checkbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
              </div>
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="17:154">
                2 revisiones
              </p>
            </div>
          </div>
          <div className="h-[24px] relative shrink-0 w-px" data-node-id="17:155" data-name="Separador" />
          <Boton className="border border-[var(--placeholders-\/-gris-claro,#c4c4c4)] border-solid content-stretch flex items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0 w-full" icono={false} texto="Configurar Promesa" tipo="Secundario" />
        </div>
        <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] border-2 border-[var(--acento-dorado-\/-oro-base,#c5a880)] border-solid content-stretch flex flex-col items-start overflow-clip pb-[28px] pt-[40px] px-[24px] relative rounded-[24px] shadow-[0px_20px_40px_-20px_rgba(45,45,45,0.75)] shrink-0 w-full" data-node-id="17:158" data-name="Brindis">
          <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] min-w-full relative shrink-0 text-[10px] text-[color:var(--acento-dorado-\/-oro-base,#c5a880)] text-center tracking-[2px] uppercase w-[min-content]" data-node-id="17:159">
            ★ RECOMENDADO
          </p>
          <div className="h-[12px] relative shrink-0 w-px" data-node-id="17:160" data-name="Separador" />
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[28px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="17:161">
            Brindis
          </p>
          <div className="h-[8px] relative shrink-0 w-px" data-node-id="17:162" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="17:163">
            Invitación completa.
          </p>
          <div className="h-[20px] relative shrink-0 w-px" data-node-id="17:164" data-name="Separador" />
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-none relative shrink-0 text-[40px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="17:165">
            199 €
          </p>
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="17:166">
            IVA incluido
          </p>
          <div className="h-[20px] relative shrink-0 w-px" data-node-id="17:167" data-name="Separador" />
          <div className="border-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] border-solid border-t content-stretch flex flex-col gap-[8px] items-start overflow-clip pt-[20px] relative shrink-0 w-full" data-node-id="17:168" data-name="Contenedor">
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:169" data-name="Grupo">
              <div className="relative shrink-0 size-[12px]" data-node-id="17:170" data-name="Checkbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox1} />
              </div>
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="17:172">
                Colección rediseñada
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:173" data-name="Grupo">
              <div className="relative shrink-0 size-[12px]" data-node-id="17:174" data-name="Checkbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox1} />
              </div>
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="17:176">
                Secciones ilimitadas
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:177" data-name="Grupo">
              <div className="relative shrink-0 size-[12px]" data-node-id="17:178" data-name="Checkbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox1} />
              </div>
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="17:180">
                Idiomas ilimitados
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:181" data-name="Grupo">
              <div className="relative shrink-0 size-[12px]" data-node-id="17:182" data-name="Checkbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox1} />
              </div>
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="17:184">
                3 revisiones
              </p>
            </div>
          </div>
          <div className="h-[24px] relative shrink-0 w-px" data-node-id="17:185" data-name="Separador" />
          <Boton className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] content-stretch flex items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0 w-full" icono={false} texto="Configurar Brindis" tipo="Dorado" />
        </div>
        <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border border-[rgba(197,168,128,0.5)] border-solid content-stretch flex flex-col items-start overflow-clip px-[24px] py-[28px] relative rounded-[24px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)] shrink-0 w-full" data-node-id="17:188" data-name="Gala">
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[28px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="17:189">
            Gala
          </p>
          <div className="h-[8px] relative shrink-0 w-px" data-node-id="17:190" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] whitespace-nowrap" data-node-id="17:191">
            Diseño desde cero.
          </p>
          <div className="h-[20px] relative shrink-0 w-px" data-node-id="17:192" data-name="Separador" />
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-none relative shrink-0 text-[40px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="17:193">
            379 €
          </p>
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="17:194">
            IVA incluido
          </p>
          <div className="h-[20px] relative shrink-0 w-px" data-node-id="17:195" data-name="Separador" />
          <div className="border-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] border-solid border-t content-stretch flex flex-col gap-[8px] items-start overflow-clip pt-[20px] relative shrink-0 w-full" data-node-id="17:196" data-name="Contenedor">
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:197" data-name="Grupo">
              <div className="relative shrink-0 size-[12px]" data-node-id="17:198" data-name="Checkbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
              </div>
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="17:200">
                Diseño desde cero
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:201" data-name="Grupo">
              <div className="relative shrink-0 size-[12px]" data-node-id="17:202" data-name="Checkbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
              </div>
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="17:204">
                Todo ilimitado
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:205" data-name="Grupo">
              <div className="relative shrink-0 size-[12px]" data-node-id="17:206" data-name="Checkbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
              </div>
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="17:208">
                5 revisiones
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:209" data-name="Grupo">
              <div className="relative shrink-0 size-[12px]" data-node-id="17:210" data-name="Checkbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
              </div>
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="17:212">
                Servicio exclusivo
              </p>
            </div>
          </div>
          <div className="h-[24px] relative shrink-0 w-px" data-node-id="17:213" data-name="Separador" />
          <Boton className="border border-[var(--placeholders-\/-gris-claro,#c4c4c4)] border-solid content-stretch flex items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0 w-full" icono={false} texto="Configurar Gala" tipo="Secundario" />
        </div>
      </div>
      <div className="bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] content-stretch flex flex-col gap-[20px] items-center overflow-clip px-[20px] py-[64px] relative shrink-0 w-full" data-node-id="17:216" data-name="Testimonios">
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.25] relative shrink-0 text-[24px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] text-center w-full" data-node-id="17:217">
          Lo que nos cuentan después de la boda
        </p>
        <Testimonio autor="— Anna & Pau, 2026" cita="Nos hizo la web de nuestra boda y quedó espectacular. Todo controlado." className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border border-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] border-solid content-stretch drop-shadow-[0px_8px_20px_rgba(0,0,0,0.08)] flex flex-col gap-[20px] items-start px-[40px] py-[32px] relative rounded-[24px] shrink-0 w-full" />
        <Testimonio autor="— Milagros & David, 2026" cita="Nos lo puso todo facilísimo. La invitación era preciosa." className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border border-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] border-solid content-stretch drop-shadow-[0px_8px_20px_rgba(0,0,0,0.08)] flex flex-col gap-[20px] items-start px-[40px] py-[32px] relative rounded-[24px] shrink-0 w-full" />
      </div>
      <div className="bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] content-stretch flex flex-col gap-[10px] items-center overflow-clip px-[20px] py-[64px] relative shrink-0 w-full" data-node-id="17:246" data-name="FAQ">
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[26px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="17:247">
          Preguntas Frecuentes
        </p>
        <div className="h-[20px] relative shrink-0 w-px" data-node-id="17:248" data-name="Separador" />
        <FaqItem className="bg-[var(--blanco-puro,white)] content-stretch drop-shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex gap-[16px] items-center px-[28px] py-[20px] relative rounded-[16px] shrink-0 w-full" pregunta="¿Cuánto tarda?" />
        <FaqItem className="bg-[var(--blanco-puro,white)] content-stretch drop-shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex gap-[16px] items-center px-[28px] py-[20px] relative rounded-[16px] shrink-0 w-full" pregunta="¿Necesitan app?" />
        <FaqItem className="bg-[var(--blanco-puro,white)] content-stretch drop-shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex gap-[16px] items-center px-[28px] py-[20px] relative rounded-[16px] shrink-0 w-full" pregunta="¿Funciona en todos los móviles?" />
        <FaqItem className="bg-[var(--blanco-puro,white)] content-stretch drop-shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex gap-[16px] items-center px-[28px] py-[20px] relative rounded-[16px] shrink-0 w-full" pregunta="¿Qué incluye?" />
        <FaqItem className="bg-[var(--blanco-puro,white)] content-stretch drop-shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex gap-[16px] items-center px-[28px] py-[20px] relative rounded-[16px] shrink-0 w-full" pregunta="¿Cómo recibimos confirmaciones?" />
        <FaqItem className="bg-[var(--blanco-puro,white)] content-stretch drop-shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex gap-[16px] items-center px-[28px] py-[20px] relative rounded-[16px] shrink-0 w-full" pregunta="¿Cambios de última hora?" />
      </div>
      <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch flex flex-col gap-[24px] items-center overflow-clip px-[20px] py-[64px] relative shrink-0 w-full" data-node-id="17:279" data-name="Contacto">
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.25] relative shrink-0 text-[26px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] text-center whitespace-nowrap" data-node-id="17:280">
          ¿Tenéis alguna duda?
        </p>
        <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full opacity-60 relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] text-center w-[min-content]" data-node-id="17:281">
          Escribidnos y os respondemos en menos de 24 h.
        </p>
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:282" data-name="Grupo">
          <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] opacity-70 relative shrink-0 text-[11px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] tracking-[1.76px] uppercase whitespace-nowrap" data-node-id="17:283">
            NOMBRE *
          </p>
          <div className="border-[var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] border-b border-solid content-stretch flex items-start overflow-clip pb-[12px] relative shrink-0 w-full" data-node-id="17:284" data-name="Grupo">
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="17:285">
              Vuestro nombre
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:286" data-name="Grupo">
          <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] opacity-70 relative shrink-0 text-[11px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] tracking-[1.76px] uppercase whitespace-nowrap" data-node-id="17:287">
            EMAIL *
          </p>
          <div className="border-[var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] border-b border-solid content-stretch flex items-start overflow-clip pb-[12px] relative shrink-0 w-full" data-node-id="17:288" data-name="Grupo">
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="17:289">
              nombre@ejemplo.com
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="17:290" data-name="Grupo">
          <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] opacity-70 relative shrink-0 text-[11px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] tracking-[1.76px] uppercase whitespace-nowrap" data-node-id="17:291">
            CONSULTA *
          </p>
          <div className="border-[var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] border-b border-solid content-stretch flex items-start overflow-clip pb-[12px] relative shrink-0 w-full" data-node-id="17:292" data-name="Grupo">
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="17:293">
              Vuestra consulta...
            </p>
          </div>
        </div>
        <Boton className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] content-stretch flex gap-[8px] items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0 w-full" texto="Enviar consulta" tipo="Dorado" />
      </div>
      <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] border-[var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] border-solid border-t content-stretch flex flex-col gap-[16px] items-center overflow-clip px-[20px] py-[32px] relative shrink-0 w-full" data-node-id="17:298" data-name="Footer">
        <LogoModoOscuro className="h-[37px] relative shrink-0 w-[115px]" />
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.5] relative shrink-0 text-[11px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] tracking-[1.76px] uppercase whitespace-nowrap" data-node-id="17:300">
          ATELIER DE INVITACIONES
        </p>
        <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[12px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="17:301">
          © 2026 Invitalier
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[185px] items-start left-[calc(75%+41.5px)] size-[36px] top-[743px]" data-node-id="49:1638" data-name="Boton-Whatssap">
        <div className="relative shrink-0 size-[36px]" data-node-id="49:1639" data-name="fondo-icono-whatssap">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFondoIconoWhatssap} />
        </div>
        <div className="absolute left-[9px] overflow-clip size-[18px] top-[9px]" data-node-id="49:1640" data-name="akar-icons:whatsapp-fill">
          <div className="absolute contents inset-0" data-node-id="49:1641" data-name="Group">
            <div className="absolute contents inset-0" data-node-id="49:1642" data-name="Clip path group">
              <div className="absolute inset-[0_0.48%_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[18px_18px]" data-node-id="49:1645" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
