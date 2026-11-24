const imgFlecha = "https://www.figma.com/api/mcp/asset/255266b6-36f8-43c2-b949-e1597727fed5.svg";
const imgFlecha1 = "https://www.figma.com/api/mcp/asset/5fdd5a3c-8867-47c1-a1e6-9bf4ba26137a.svg";
const img = "https://www.figma.com/api/mcp/asset/b6c49a5b-a368-497d-97da-cef7d35afb59.svg";
const imgStar = "https://www.figma.com/api/mcp/asset/90e662a4-1ffa-472a-aafe-c948dd46d9a9.svg";
const imgRectangle1 = "https://www.figma.com/api/mcp/asset/f991eab6-9e15-4a32-b926-aac4836ce05c.png";
const imgRectangle2 = "https://www.figma.com/api/mcp/asset/13b8926e-91d4-4919-9f3a-008c4b72e0fc.png";
const imgRectangle3 = "https://www.figma.com/api/mcp/asset/67927fa2-800d-403d-949f-05b0f3b74fd3.png";
const imgMarco = "https://www.figma.com/api/mcp/asset/62aa405c-be0c-43f4-997c-b2a4fae8146f.svg";
const imgMarco1 = "https://www.figma.com/api/mcp/asset/5b5102d2-63f4-4905-a163-36d7e883ae40.svg";
const imgMarco2 = "https://www.figma.com/api/mcp/asset/3b18609d-da32-4d61-aa56-2392705379b8.svg";
const imgFondoIconoWhatssap = "https://www.figma.com/api/mcp/asset/0dd7f300-5dea-4abc-9b85-b594c3adcdbb.svg";
const imgGroup = "https://www.figma.com/api/mcp/asset/3919c1e9-b152-4477-a7b3-c2ec853e4e37.svg";
const imgGroup1 = "https://www.figma.com/api/mcp/asset/cf1036ee-0247-466a-ae49-5113bd33e2b3.svg";
const imgMovilColeccion = "https://www.figma.com/api/mcp/asset/deb3369a-b494-40a1-8b34-85b8719ee196.svg";
const imgIndicadorPaleta = "https://www.figma.com/api/mcp/asset/9d0680e0-2c4a-4192-8b1a-9d180275b743.svg";
const imgIconoCheck = "https://www.figma.com/api/mcp/asset/09966c68-1239-4c26-b0bf-d2e9f094932c.svg";
const imgIconoCheck1 = "https://www.figma.com/api/mcp/asset/77734609-1749-4698-a767-ccc5f6ea8064.svg";

function LogoModoOscuro({ className }: { className?: string }) {
  return (
    <div className={className || "h-[37px] relative w-[115px]"} data-node-id="11:123" data-name="Logo_Modo_Oscuro">
      <p className="[word-break:break-word] absolute font-['Playfair_Display:SemiBold'] font-semibold inset-0 leading-[0] text-[0px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="11:121">
        <span className="leading-[normal] text-[28px] text-[color:var(--fondo-principal-\/-crema-claro,#fdfaf6)]">Invit</span>
        <span className="font-['Playfair_Display:Italic'] font-normal italic leading-[normal] text-[28px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)]">alier</span>
      </p>
    </div>
  );
}

type BotonProps = {
  className?: string;
  icono?: boolean;
  texto?: string;
  tipo?: "Primario" | "Secundario" | "Dorado";
};

function Boton({ className, icono = false, texto = "Botón", tipo = "Primario" }: BotonProps) {
  const isDoradoAndIcono = tipo === "Dorado" && icono;
  const isDoradoAndNotIcono = tipo === "Dorado" && !icono;
  const isPrimarioAndIcono = tipo === "Primario" && icono;
  const isSecundarioAndNotIcono = tipo === "Secundario" && !icono;
  return (
    <div className={className || `content-stretch flex items-center px-[28px] py-[14px] relative rounded-[999px] ${isDoradoAndIcono ? String.raw`bg-[var(--acento-dorado-\/-oro-base,#c5a880)] gap-[8px]` : isDoradoAndNotIcono ? String.raw`bg-[var(--acento-dorado-\/-oro-base,#c5a880)]` : isSecundarioAndNotIcono ? String.raw`border border-[var(--placeholders-\/-gris-claro,#c4c4c4)] border-solid` : isPrimarioAndIcono ? String.raw`bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] gap-[8px]` : String.raw`bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)]`}`} id={isDoradoAndIcono ? "node-5_16" : isDoradoAndNotIcono ? "node-5_14" : isSecundarioAndNotIcono ? "node-5_8" : isPrimarioAndIcono ? "node-5_4" : "node-5_2"}>
      {(isSecundarioAndNotIcono || tipo === "Dorado") && (
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] tracking-[0.35px] whitespace-nowrap" data-node-id="5:9">
          {texto}
        </p>
      )}
      {tipo === "Primario" && (
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] tracking-[0.35px] whitespace-nowrap" data-node-id="5:3">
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

type EyebrowProps = {
  className?: string;
  alineacion?: "Izquierda";
  texto?: string;
  tono?: "Dorado";
};

function Eyebrow({ className, alineacion = "Izquierda", texto = "ETIQUETA", tono = "Dorado" }: EyebrowProps) {
  return (
    <div className={className || "content-stretch flex gap-[8px] items-center relative"} data-node-id="5:21">
      <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px relative shrink-0 w-[32px]" data-node-id="5:22" data-name="Línea" />
      <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.33] relative shrink-0 text-[12px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] tracking-[2.4px] uppercase whitespace-nowrap" data-node-id="5:23">
        {texto}
      </p>
    </div>
  );
}

type FaqItemProps = {
  className?: string;
  pregunta?: string;
};

function FaqItem({ className, pregunta = "Pregunta frecuente" }: FaqItemProps) {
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

type TestimonioProps = {
  className?: string;
  autor?: string;
  cita?: string;
};

function Testimonio({ className, autor = "— Nombre, Boda 2026", cita = "Texto del testimonio." }: TestimonioProps) {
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

export default function HomeDesktop() {
  return (
    <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] content-stretch flex flex-col items-start relative size-full" data-node-id="6:2" data-name="Home – Desktop">
      <div className="content-stretch flex gap-[24px] items-center overflow-clip px-[40px] py-[16px] relative shrink-0 w-full" data-node-id="6:3" data-name="Header">
        <LogoModoClaro className="block cursor-pointer h-[37px] relative shrink-0 w-[115px]" />
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="6:5" data-name="Spacer" />
        <button className="[word-break:break-word] block cursor-pointer font-['Montserrat:Medium'] font-medium leading-[0] relative shrink-0 text-[13px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] text-left tracking-[0.325px] whitespace-nowrap" data-node-id="6:6">
          <p className="leading-[normal]">Ventajas</p>
        </button>
        <button className="[word-break:break-word] block cursor-pointer font-['Montserrat:Medium'] font-medium leading-[0] relative shrink-0 text-[13px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] text-left tracking-[0.325px] whitespace-nowrap" data-node-id="6:7">
          <p className="leading-[normal]">Colecciones</p>
        </button>
        <button className="[word-break:break-word] block cursor-pointer font-['Montserrat:Medium'] font-medium leading-[0] relative shrink-0 text-[13px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] text-left tracking-[0.325px] whitespace-nowrap" data-node-id="6:8">
          <p className="leading-[normal]">Test de estilo</p>
        </button>
        <button className="[word-break:break-word] block cursor-pointer font-['Montserrat:Medium'] font-medium leading-[0] relative shrink-0 text-[13px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] text-left tracking-[0.325px] whitespace-nowrap" data-node-id="6:9">
          <p className="leading-[normal]">Testimonios</p>
        </button>
        <button className="[word-break:break-word] block cursor-pointer font-['Montserrat:Medium'] font-medium leading-[0] relative shrink-0 text-[13px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] text-left tracking-[0.325px] whitespace-nowrap" data-node-id="6:10">
          <p className="leading-[normal]">Precios</p>
        </button>
        <button className="[word-break:break-word] block cursor-pointer font-['Montserrat:Medium'] font-medium leading-[0] relative shrink-0 text-[13px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] text-left tracking-[0.325px] whitespace-nowrap" data-node-id="6:11">
          <p className="leading-[normal]">Preguntas</p>
        </button>
        <button className="[word-break:break-word] block cursor-pointer font-['Montserrat:Medium'] font-medium leading-[0] relative shrink-0 text-[13px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] text-left tracking-[0.325px] whitespace-nowrap" data-node-id="6:12">
          <p className="leading-[normal]">Contacto</p>
        </button>
        <div className="border border-[var(--placeholders-\/-gris-claro,#c4c4c4)] border-solid content-stretch flex items-start overflow-clip p-[2px] relative rounded-[999px] shrink-0" data-node-id="6:13" data-name="Idiomas">
          <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="6:14" data-name="Idioma ES">
            <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[11px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="6:15">
              ES
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="6:16" data-name="Idioma EN">
            <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] whitespace-nowrap" data-node-id="6:17">
              EN
            </p>
          </div>
        </div>
        <Boton className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch cursor-pointer flex items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0" texto="Crear mi invitación" />
      </div>
      <div className="content-stretch flex gap-[64px] h-[655px] items-center py-[20px] relative shrink-0 w-full" data-node-id="49:1665" data-name="Hero">
        <div className="content-stretch flex flex-col gap-[24px] h-full items-start overflow-clip px-[41px] py-[4px] relative shrink-0 w-[777px]" data-node-id="6:21" data-name="Hero Copy">
          <Eyebrow className="content-stretch flex gap-[8px] items-center relative shrink-0" texto="INVITACIONES 2027" />
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[0] min-w-full relative shrink-0 text-[0px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] w-[min-content]" data-node-id="6:25">
            <span className="leading-[1.1] text-[64px]">{`Invitaciones de boda digitales `}</span>
            <span className="leading-[1.1] text-[64px] text-[color:var(--acento-dorado-\/-oro-base,#c5a880)]">que se viven, no solo se leen</span>
          </p>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[18px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] w-[min-content]" data-node-id="6:26">
            Diseñamos vuestra invitación de boda digital personalizada y os la entregamos lista para compartir, con su enlace y su código QR.
          </p>
          <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0" data-node-id="6:27" data-name="CTAs">
            <Boton className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch cursor-pointer flex gap-[8px] items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0" icono texto="Ver Colección 2027" />
            <Boton className="border border-[var(--placeholders-\/-gris-claro,#c4c4c4)] border-solid content-stretch cursor-pointer flex items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0" texto="¿Hablamos?" tipo="Secundario" />
          </div>
          <div className="content-stretch flex items-start overflow-clip pt-[36px] relative shrink-0 w-full" data-node-id="6:34" data-name="Trust Signals">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip px-[16px] relative" data-node-id="6:35" data-name="Signal 1">
              <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.37] relative shrink-0 text-[20px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] text-center whitespace-nowrap" data-node-id="6:36">
                Garantía de propuesta
              </p>
              <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px opacity-70 relative shrink-0 w-[24px]" data-node-id="6:37" data-name="Línea" />
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[12px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] text-center w-[min-content]" data-node-id="6:38">
                Si la primera no os enamora, la rehacemos. Y si tampoco, os devolvemos el dinero.
              </p>
            </div>
            <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-[80px] opacity-35 relative shrink-0 w-px" data-node-id="6:39" data-name="Sep" />
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip px-[16px] relative" data-node-id="6:40" data-name="Signal 2">
              <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.37] relative shrink-0 text-[20px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] text-center whitespace-nowrap" data-node-id="6:41">
                Sin apps ni registros
              </p>
              <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px opacity-70 relative shrink-0 w-[24px]" data-node-id="6:42" data-name="Línea" />
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[12px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] text-center w-[min-content]" data-node-id="6:43">
                Vuestros invitados la abren con un enlace o el QR, en cualquier móvil.
              </p>
            </div>
            <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-[80px] opacity-35 relative shrink-0 w-px" data-node-id="6:44" data-name="Sep" />
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip px-[16px] relative" data-node-id="6:45" data-name="Signal 3">
              <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.37] relative shrink-0 text-[20px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] text-center whitespace-nowrap" data-node-id="6:46">
                Trato directo
              </p>
              <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px opacity-70 relative shrink-0 w-[24px]" data-node-id="6:47" data-name="Línea" />
              <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[12px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] text-center w-[min-content]" data-node-id="6:48">
                Habláis siempre con quien la diseña, y os responde en menos de 24 h.
              </p>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex items-start left-[978px] top-[26px]" data-node-id="49:1649" data-name="Animacion-Movil">
          <div className="absolute flex h-[573.463px] items-center justify-center left-[107px] top-[5px] w-[320.826px]" data-node-id="49:1650">
            <div className="flex-none rotate-12">
              <div className="h-[541px] relative w-[213px]" data-name="marco">
                <div className="absolute inset-[0_-15.96%_-12.57%_-15.96%]">
                  <img alt="" className="block max-w-none size-full" src={imgMarco} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[573.463px] items-center justify-center left-[-215px] top-[5px] w-[320.826px]" data-node-id="49:1651">
            <div className="-rotate-12 flex-none">
              <div className="h-[541px] relative w-[213px]" data-name="marco">
                <div className="absolute inset-[0_-15.96%_-12.57%_-15.96%]">
                  <img alt="" className="block max-w-none size-full" src={imgMarco1} />
                </div>
              </div>
            </div>
          </div>
          <div className="h-[541px] relative shrink-0 w-[213px]" data-node-id="49:1652" data-name="marco">
            <div className="absolute inset-[0_-15.96%_-12.57%_-15.96%]">
              <img alt="" className="block max-w-none size-full" src={imgMarco2} />
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[185px] items-start left-[1369px] size-[48px] top-[712px]" data-node-id="49:1666" data-name="Boton-Whatssap">
          <div className="relative shrink-0 size-[36px]" data-node-id="49:1667" data-name="fondo-icono-whatssap">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFondoIconoWhatssap} />
          </div>
          <div className="absolute left-[6px] overflow-clip size-[24px] top-[6px]" data-node-id="49:1668" data-name="akar-icons:whatsapp-fill">
            <div className="absolute contents inset-[4.17%]" data-node-id="49:1669" data-name="Group">
              <div className="absolute contents inset-[4.17%]" data-node-id="49:1670" data-name="Clip path group">
                <div className="absolute inset-[4.17%_4.61%_4.17%_4.17%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[22px_22px]" data-node-id="49:1673" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] content-stretch flex flex-col gap-[56px] items-center overflow-clip px-[80px] py-[96px] relative shrink-0 w-full" data-node-id="7:9" data-name="Beneficios">
        <div className="content-stretch flex flex-col gap-[16px] items-center overflow-clip relative shrink-0 w-[600px]" data-node-id="7:10" data-name="Header">
          <Eyebrow className="content-stretch flex gap-[8px] items-center relative shrink-0" texto="POR QUÉ ELEGIRNOS" />
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.12] min-w-full relative shrink-0 text-[48px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] text-center w-[min-content]" data-node-id="7:14">
            Menos tareas para vosotros, más emoción para ellos
          </p>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[16px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] text-center w-[min-content]" data-node-id="7:15">
            Nos encargamos de la parte pesada de las invitaciones para que vosotros solo tengáis que elegir cómo queréis que se vea.
          </p>
        </div>
        <div className="bg-[var(--blanco-puro,white)] border border-[var(--acento-dorado-\/-oro-base,rgba(197,168,128,0.2))] border-solid content-stretch flex items-start overflow-clip relative rounded-[32px] shadow-[0px_8px_40px_0px_rgba(0,0,0,0.08)] shrink-0 w-full" data-node-id="7:16" data-name="Tarjetas">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip px-[44px] py-[36px] relative self-stretch" data-node-id="7:17" data-name="Card 01">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="7:18" data-name="Num">
              <p className="[word-break:break-word] font-['Playfair_Display:Italic'] font-normal italic leading-[normal] relative shrink-0 text-[18px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="7:19">
                01
              </p>
            </div>
            <div className="h-[32px] relative shrink-0 w-px" data-node-id="7:20" data-name="sp" />
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="35:1540">
              <p className="font-['Playfair_Display:SemiBold'] font-semibold leading-[0.95] relative shrink-0 text-[52px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] tracking-[-1.3px] whitespace-nowrap" data-node-id="7:21">
                Al instante
              </p>
              <p className="font-['Montserrat:Medium'] font-medium h-[26px] leading-[normal] min-w-full relative shrink-0 text-[11px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] tracking-[1.76px] uppercase w-[min-content]" data-node-id="7:22">
                cada confirmación, directa a vuestro email
              </p>
            </div>
            <div className="h-[28px] relative shrink-0 w-px" data-node-id="7:23" data-name="sp2" />
            <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px relative shrink-0 w-[40px]" data-node-id="7:24" data-name="Línea" />
            <div className="h-[28px] relative shrink-0 w-px" data-node-id="7:25" data-name="sp3" />
            <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.3] min-w-full relative shrink-0 text-[22px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] w-[min-content]" data-node-id="7:26">
              Ni una llamada para saber quién viene
            </p>
            <div className="h-[12px] relative shrink-0 w-px" data-node-id="7:27" data-name="sp4" />
            <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] w-[min-content]" data-node-id="7:28">
              Cada invitado confirma desde su móvil con acompañantes, niños, alergias, menú y la canción que no puede faltar.
            </p>
          </div>
          <div className="bg-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] relative self-stretch shrink-0 w-px" data-node-id="7:29" data-name="Divisor" />
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip px-[44px] py-[36px] relative self-stretch" data-node-id="7:30" data-name="Card 02">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="7:31" data-name="Num">
              <p className="[word-break:break-word] font-['Playfair_Display:Italic'] font-normal italic leading-[normal] relative shrink-0 text-[18px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="7:32">
                02
              </p>
            </div>
            <div className="h-[32px] relative shrink-0 w-px" data-node-id="7:33" data-name="sp" />
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] h-[62px] items-start relative shrink-0 w-full" data-node-id="35:1539">
              <p className="font-['Playfair_Display:SemiBold'] font-semibold leading-[0.95] relative shrink-0 text-[52px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] tracking-[-1.3px] whitespace-nowrap" data-node-id="7:34">
                desde 119 €
              </p>
              <p className="font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] tracking-[1.76px] uppercase w-[337.333px]" data-node-id="7:35">
                para toda vuestra lista de invitados
              </p>
            </div>
            <div className="h-[28px] relative shrink-0 w-px" data-node-id="7:36" data-name="sp2" />
            <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px relative shrink-0 w-[40px]" data-node-id="7:37" data-name="Línea" />
            <div className="h-[28px] relative shrink-0 w-px" data-node-id="7:38" data-name="sp3" />
            <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.3] min-w-full relative shrink-0 text-[22px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] w-[min-content]" data-node-id="7:39">
              Mucho menos que imprimir y enviar
            </p>
            <div className="h-[12px] relative shrink-0 w-px" data-node-id="7:40" data-name="sp4" />
            <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] w-[min-content]" data-node-id="7:41">
              Un solo precio para todos vuestros invitados, seáis 60 o 300. Sin imprenta, sin sobres, sin sellos.
            </p>
          </div>
          <div className="bg-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] relative self-stretch shrink-0 w-px" data-node-id="7:42" data-name="Divisor" />
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip px-[44px] py-[36px] relative self-stretch" data-node-id="7:43" data-name="Card 03">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="7:44" data-name="Num">
              <p className="[word-break:break-word] font-['Playfair_Display:Italic'] font-normal italic leading-[normal] relative shrink-0 text-[18px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="7:45">
                03
              </p>
            </div>
            <div className="h-[32px] relative shrink-0 w-px" data-node-id="7:46" data-name="sp" />
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="35:1541">
              <p className="font-['Playfair_Display:SemiBold'] font-semibold leading-[0.95] relative shrink-0 text-[52px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] tracking-[-1.3px] whitespace-nowrap" data-node-id="7:47">
                3 días
              </p>
              <p className="font-['Montserrat:Medium'] font-medium leading-[normal] min-w-full relative shrink-0 text-[11px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] tracking-[1.76px] uppercase w-[min-content]" data-node-id="7:48">
                laborables, de vuestras fotos a vuestra primera propuesta
              </p>
            </div>
            <div className="h-[28px] relative shrink-0 w-px" data-node-id="7:49" data-name="sp2" />
            <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px relative shrink-0 w-[40px]" data-node-id="7:50" data-name="Línea" />
            <div className="h-[28px] relative shrink-0 w-px" data-node-id="7:51" data-name="sp3" />
            <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.3] min-w-full relative shrink-0 text-[22px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] w-[min-content]" data-node-id="7:52">
              Lista en pocos días, y cambiable hasta el final
            </p>
            <div className="h-[12px] relative shrink-0 w-px" data-node-id="7:53" data-name="sp4" />
            <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] w-[min-content]" data-node-id="7:54">
              Nos enviáis textos y fotos, y en 3 días laborables tenéis vuestra primera propuesta.
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-center overflow-clip relative shrink-0" data-node-id="7:55" data-name="CTA Row">
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[16px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] whitespace-nowrap" data-node-id="7:56">
            ¿Queréis verlo antes de decidir?
          </p>
          <Boton className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch flex items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0" texto="Ver los diseños" />
        </div>
      </div>
      <div className="bg-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] content-stretch flex flex-col gap-[40px] items-center overflow-clip px-[80px] py-[96px] relative shrink-0 w-full" data-node-id="7:59" data-name="Colecciones">
        <div className="content-stretch flex flex-col gap-[16px] items-center overflow-clip relative shrink-0" data-node-id="7:60" data-name="Header">
          <Eyebrow className="content-stretch flex gap-[8px] items-center relative shrink-0" texto="COLECCIONES 2027" />
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.12] relative shrink-0 text-[48px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] text-center whitespace-nowrap" data-node-id="7:64">
            Elegid el estilo de vuestra historia
          </p>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[16px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] text-center w-[min-content]" data-node-id="7:65">
            Colecciones con personalidad propia, cada una en varias paletas. Elegid la vuestra y probadla en vivo.
          </p>
        </div>
        <div className="[word-break:break-word] bg-[rgba(255,255,255,0.6)] border border-[var(--acento-dorado-\/-oro-base,rgba(197,168,128,0.2))] border-solid content-stretch flex gap-[6px] items-center leading-[normal] overflow-clip p-[6px] relative rounded-[22px] shrink-0 whitespace-nowrap" data-node-id="7:66" data-name="Pestañas">
          <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch flex flex-col gap-[4px] items-center overflow-clip px-[16px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="7:67" data-name="Clásica">
            <p className="font-['Playfair_Display:Italic'] font-normal italic relative shrink-0 text-[12px] text-[color:var(--dorado-claro-\/-hover-y-fondos,#d9c4a2)]" data-node-id="7:68">
              01
            </p>
            <p className="font-['Playfair_Display:SemiBold'] font-semibold relative shrink-0 text-[16px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)]" data-node-id="7:69">
              Clásica
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[4px] items-center overflow-clip px-[16px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="7:70" data-name="Editorial">
            <p className="font-['Playfair_Display:Italic'] font-normal italic relative shrink-0 text-[12px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)]" data-node-id="7:71">
              02
            </p>
            <p className="font-['Playfair_Display:SemiBold'] font-semibold relative shrink-0 text-[16px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="7:72">
              Editorial
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[4px] items-center overflow-clip px-[16px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="7:73" data-name="Moderna">
            <p className="font-['Playfair_Display:Italic'] font-normal italic relative shrink-0 text-[12px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)]" data-node-id="7:74">
              03
            </p>
            <p className="font-['Playfair_Display:SemiBold'] font-semibold relative shrink-0 text-[16px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="7:75">
              Moderna
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[4px] items-center overflow-clip px-[16px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="7:76" data-name="Mediterránea">
            <p className="font-['Playfair_Display:Italic'] font-normal italic relative shrink-0 text-[12px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)]" data-node-id="7:77">
              04
            </p>
            <p className="font-['Playfair_Display:SemiBold'] font-semibold relative shrink-0 text-[16px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="7:78">
              Mediterránea
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[4px] items-center overflow-clip px-[16px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="7:79" data-name="Nocturna">
            <p className="font-['Playfair_Display:Italic'] font-normal italic relative shrink-0 text-[12px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)]" data-node-id="7:80">
              05
            </p>
            <p className="font-['Playfair_Display:SemiBold'] font-semibold relative shrink-0 text-[16px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]" data-node-id="7:81">
              Nocturna
            </p>
          </div>
        </div>
        <div className="bg-[rgba(255,255,255,0.5)] border border-[var(--acento-dorado-\/-oro-base,rgba(197,168,128,0.2))] border-solid content-stretch flex flex-col gap-[40px] items-center overflow-clip p-[56px] relative rounded-[32px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)] shrink-0 w-full" data-node-id="7:82" data-name="Panel Colección">
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0" data-node-id="7:83" data-name="Panel Header">
            <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0" data-node-id="7:84" data-name="Barra paletas">
              <p className="[word-break:break-word] font-['Playfair_Display:Italic'] font-normal italic leading-[normal] relative shrink-0 text-[18px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="7:85">
                01
              </p>
              <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px opacity-70 relative shrink-0 w-[40px]" data-node-id="7:86" data-name="Línea" />
              <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] tracking-[3.3px] uppercase whitespace-nowrap" data-node-id="7:87">
                COLECCIÓN
              </p>
            </div>
            <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.12] relative shrink-0 text-[48px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="7:88">
              Clásica
            </p>
            <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] tracking-[2.75px] uppercase whitespace-nowrap" data-node-id="7:89">
              UN LIBRO DE LOS DE ANTES · FILIGRANA EN ORO
            </p>
            <p className="[word-break:break-word] font-['Playfair_Display:Italic'] font-normal italic leading-[1.62] opacity-80 relative shrink-0 text-[20px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="7:90">
              Vuestra historia, encuadernada como se merece.
            </p>
            <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[16px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] w-[min-content]" data-node-id="7:91">
              Vuestra boda contada como un libro de los de antes: tapa con vuestro monograma en oro, filigrana coronando vuestros nombres, capítulos e índice.
            </p>
          </div>
          <div className="content-stretch flex gap-[64px] items-center overflow-clip relative shrink-0 w-full" data-node-id="7:92" data-name="Contenido">
            <div className="h-[560px] relative shrink-0 w-[220px]" data-node-id="45:193" data-name="Móvil Colección">
              <div className="absolute inset-[0_-15.45%_-12.14%_-15.45%]">
                <img alt="" className="block max-w-none size-full" src={imgMovilColeccion} />
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px overflow-clip relative" data-node-id="7:96" data-name="Paletas">
              <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] tracking-[2.4px] uppercase whitespace-nowrap" data-node-id="7:97">
                ELEGID VUESTRA PALETA
              </p>
              <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="7:98" data-name="Grid">
                <div className="bg-[rgba(255,255,255,0.7)] border border-[var(--placeholders-\/-gris-claro,rgba(196,196,196,0.7))] border-solid content-stretch flex gap-[12px] items-center overflow-clip px-[14px] py-[12px] relative rounded-[16px] shrink-0 w-full" data-node-id="7:99" data-name="Champagne">
                  <div className="h-[20px] relative shrink-0 w-[48px]" data-node-id="7:100" data-name="Indicador paleta">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIndicadorPaleta} />
                  </div>
                  <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="7:104">
                    Champagne
                  </p>
                </div>
                <div className="bg-[rgba(255,255,255,0.7)] border border-[var(--placeholders-\/-gris-claro,rgba(196,196,196,0.7))] border-solid content-stretch flex gap-[12px] items-center overflow-clip px-[14px] py-[12px] relative rounded-[16px] shrink-0 w-full" data-node-id="7:105" data-name="Salvia & Lino">
                  <div className="h-[20px] relative shrink-0 w-[48px]" data-node-id="7:106" data-name="Indicador paleta">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIndicadorPaleta} />
                  </div>
                  <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="7:110">{`Salvia & Lino`}</p>
                </div>
                <div className="bg-[rgba(255,255,255,0.7)] border border-[var(--placeholders-\/-gris-claro,rgba(196,196,196,0.7))] border-solid content-stretch flex gap-[12px] items-center overflow-clip px-[14px] py-[12px] relative rounded-[16px] shrink-0 w-full" data-node-id="7:111" data-name="Arcilla & Seda">
                  <div className="h-[20px] relative shrink-0 w-[48px]" data-node-id="7:112" data-name="Indicador paleta">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIndicadorPaleta} />
                  </div>
                  <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="7:116">{`Arcilla & Seda`}</p>
                </div>
                <div className="bg-[rgba(255,255,255,0.7)] border border-[var(--placeholders-\/-gris-claro,rgba(196,196,196,0.7))] border-solid content-stretch flex gap-[12px] items-center overflow-clip px-[14px] py-[12px] relative rounded-[16px] shrink-0 w-full" data-node-id="7:117" data-name="Azul Medianoche">
                  <div className="h-[20px] relative shrink-0 w-[48px]" data-node-id="7:118" data-name="Indicador paleta">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIndicadorPaleta} />
                  </div>
                  <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[15px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="7:122">
                    Azul Medianoche
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0" data-node-id="7:123" data-name="Acciones">
                <Boton className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch flex items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0" texto="Ver la demo en vivo" />
                <Boton className="border border-[var(--placeholders-\/-gris-claro,#c4c4c4)] border-solid content-stretch cursor-pointer flex items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0" texto="Empezar con esta paleta" tipo="Secundario" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f8f4ee] content-stretch flex flex-col h-[616px] items-center justify-center overflow-clip pb-[96px] px-[40px] relative shadow-[0px_8px_12px_0px_rgba(0,0,0,0.25)] shrink-0 w-full" data-node-id="12:16" data-name="Test de Estilo">
        <div className="absolute content-stretch flex gap-[56px] items-center justify-center left-[40px] overflow-clip p-[56px] rounded-[28px] shadow-[0px_16px_60px_0px_rgba(0,0,0,0.1)] top-[48px] w-[1360px]" data-node-id="12:17" style={{ backgroundImage: "linear-gradient(95.46021243648295deg, rgb(125, 97, 55) 9.6906%, rgb(45, 45, 45) 18.943%, rgb(45, 45, 45) 76.211%, rgb(53, 63, 110) 104.85%)" }} data-name="Card">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative" data-node-id="12:18" data-name="Pregunta">
            <Eyebrow className="content-stretch flex gap-[8px] items-center relative shrink-0" texto="TEST DE ESTILO" />
            <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.2] relative shrink-0 text-[36px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="12:22">
              ¿No sabéis cuál elegir?
            </p>
            <p className="[word-break:break-word] font-['Playfair_Display:Medium_Italic'] font-medium italic leading-[1.2] relative shrink-0 text-[36px] text-[color:var(--dorado-claro-\/-hover-y-fondos,#d9c4a2)] whitespace-nowrap" data-node-id="12:23">
              Os lo decimos en un minuto.
            </p>
            <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full opacity-75 relative shrink-0 text-[16px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] w-[min-content]" data-node-id="12:24">
              Seis preguntas sobre vuestra boda y os recomendamos la colección y la paleta.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[480px]" data-node-id="12:25" data-name="Opciones">
            <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.3] relative shrink-0 text-[28px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="12:26">
              ¿A qué hora os casáis?
            </p>
            <div className="bg-[rgba(255,255,255,0.2)] border border-[rgba(248,244,238,0.1)] border-solid content-stretch flex gap-[12px] items-center overflow-clip p-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="12:27" data-name="Opción De día">
              <div className="h-[70px] relative rounded-[12px] shrink-0 w-[112px]" data-node-id="89:1893">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle1} />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="12:29" data-name="Radio De día">
                <p className="font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[20px]" data-node-id="12:30">
                  De día
                </p>
                <p className="font-['Montserrat:Regular'] font-normal leading-[1.5] opacity-60 relative shrink-0 text-[12px]" data-node-id="12:31">
                  Ceremonia por la mañana
                </p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.2)] border border-[rgba(248,244,238,0.1)] border-solid content-stretch flex gap-[12px] items-center overflow-clip p-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="12:32" data-name="Opción Atardecer">
              <div className="h-[70px] relative rounded-[12px] shrink-0 w-[112px]" data-node-id="89:1902">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle2} />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="12:34" data-name="Radio Atardecer">
                <p className="font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[20px]" data-node-id="12:35">
                  Al atardecer
                </p>
                <p className="font-['Montserrat:Regular'] font-normal leading-[1.5] opacity-60 relative shrink-0 text-[12px]" data-node-id="12:36">
                  Con la luz dorada
                </p>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.2)] border border-[rgba(248,244,238,0.1)] border-solid content-stretch flex gap-[12px] items-center overflow-clip p-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="12:37" data-name="Opción De noche">
              <div className="h-[70px] relative rounded-[12px] shrink-0 w-[112px]" data-node-id="89:1903">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle3} />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="12:39" data-name="Radio De noche">
                <p className="font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[20px]" data-node-id="12:40">
                  De noche
                </p>
                <p className="font-['Montserrat:Regular'] font-normal leading-[1.5] opacity-60 relative shrink-0 text-[12px]" data-node-id="12:41">
                  Cena de gala
                </p>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[718.383px] items-center justify-center left-[-2px] top-[-140px] w-[1399.799px]" data-node-id="89:1909">
            <div className="-rotate-12 flex-none">
              <div className="h-[450.607px] opacity-8 relative w-[1335.292px]" data-name="Logo_Modo_Oscuro">
                <p className="[word-break:break-word] absolute font-['Playfair_Display:SemiBold'] font-semibold inset-[0_2.19%_5.24%_0] leading-[0] text-[0px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="I89:1909;11:121">
                  <span className="leading-[normal] text-[320px] text-[color:var(--fondo-principal-\/-crema-claro,#fdfaf6)]">Invit</span>
                  <span className="font-['Playfair_Display:Italic'] font-normal italic leading-[normal] text-[320px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)]">alier</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] content-stretch flex flex-col gap-[48px] items-center overflow-clip px-[80px] py-[96px] relative shrink-0 w-full" data-node-id="12:42" data-name="Precios">
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.12] relative shrink-0 text-[48px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="12:43">
          Precios claros, pago único
        </p>
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:44" data-name="Tarjetas precios">
          <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border border-[rgba(197,168,128,0.6)] border-solid content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip pb-[32px] pt-[40px] px-[28px] relative rounded-[28px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)]" data-node-id="12:45" data-name="Promesa">
            <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.2] relative shrink-0 text-[36px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="12:46">
              Promesa
            </p>
            <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px relative shrink-0 w-[32px]" data-node-id="12:47" data-name="Línea" />
            <div className="h-[16px] relative shrink-0 w-px" data-node-id="12:48" data-name="Separador" />
            <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[16px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] w-[min-content]" data-node-id="12:49">
              La invitación que anuncia vuestro gran día.
            </p>
            <div className="h-[28px] relative shrink-0 w-px" data-node-id="12:50" data-name="Separador" />
            <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-none relative shrink-0 text-[48px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="12:51">
              119 €
            </p>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="12:52">
              IVA incluido · después, 149 €
            </p>
            <div className="h-[28px] relative shrink-0 w-px" data-node-id="12:53" data-name="Separador" />
            <div className="border-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] border-solid border-t content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[24px] relative shrink-0 w-full" data-node-id="12:54" data-name="Lista características">
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:55" data-name="Característica 1">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:56" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)]" data-node-id="12:58">
                  Colección adaptada
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:59" data-name="Característica 2">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:60" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)]" data-node-id="12:62">
                  5 secciones
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:63" data-name="Característica 3">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:64" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)]" data-node-id="12:66">
                  2 idiomas
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:67" data-name="Característica 4">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:68" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)]" data-node-id="12:70">
                  2 revisiones
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:71" data-name="Característica 5">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:72" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)]" data-node-id="12:74">
                  Confirmaciones por email
                </p>
              </div>
            </div>
            <div className="h-[32px] relative shrink-0 w-px" data-node-id="12:75" data-name="Separador" />
            <Boton className="border border-[var(--placeholders-\/-gris-claro,#c4c4c4)] border-solid content-stretch cursor-pointer flex items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0 w-full" texto="Configurar Promesa" tipo="Secundario" />
          </div>
          <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] border-2 border-[var(--acento-dorado-\/-oro-base,#c5a880)] border-solid content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip pb-[32px] pt-[48px] px-[28px] relative rounded-[28px] shadow-[0px_30px_60px_-30px_rgba(45,45,45,0.75)]" data-node-id="12:78" data-name="Brindis">
            <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] min-w-full relative shrink-0 text-[10px] text-[color:var(--acento-dorado-\/-oro-base,#c5a880)] text-center tracking-[2px] uppercase w-[min-content]" data-node-id="12:79">
              ★ RECOMENDADO
            </p>
            <div className="h-[16px] relative shrink-0 w-px" data-node-id="12:80" data-name="Separador" />
            <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.2] relative shrink-0 text-[36px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="12:81">
              Brindis
            </p>
            <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px relative shrink-0 w-[32px]" data-node-id="12:82" data-name="Línea" />
            <div className="h-[16px] relative shrink-0 w-px" data-node-id="12:83" data-name="Separador" />
            <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[16px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] w-[min-content]" data-node-id="12:84">
              La invitación completa para toda la boda.
            </p>
            <div className="h-[28px] relative shrink-0 w-px" data-node-id="12:85" data-name="Separador" />
            <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-none relative shrink-0 text-[48px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="12:86">
              199 €
            </p>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="12:87">
              IVA incluido · después, 249 €
            </p>
            <div className="h-[28px] relative shrink-0 w-px" data-node-id="12:88" data-name="Separador" />
            <div className="border-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] border-solid border-t content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[24px] relative shrink-0 w-full" data-node-id="12:89" data-name="Lista características">
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:90" data-name="Característica">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:91" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck1} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)]" data-node-id="12:93">
                  Colección rediseñada
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:94" data-name="Característica">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:95" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck1} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)]" data-node-id="12:97">
                  Secciones ilimitadas
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:98" data-name="Característica">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:99" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck1} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)]" data-node-id="12:101">
                  Idiomas ilimitados
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:102" data-name="Característica">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:103" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck1} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)]" data-node-id="12:105">
                  3 revisiones
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:106" data-name="Característica">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:107" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck1} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)]" data-node-id="12:109">
                  Email + Google Sheets
                </p>
              </div>
            </div>
            <div className="h-[32px] relative shrink-0 w-px" data-node-id="12:110" data-name="Separador" />
            <Boton className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] content-stretch cursor-pointer flex items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0 w-full" texto="Configurar Brindis" tipo="Dorado" />
          </div>
          <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border border-[rgba(197,168,128,0.6)] border-solid content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip pb-[32px] pt-[40px] px-[28px] relative rounded-[28px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)]" data-node-id="12:113" data-name="Gala">
            <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.2] relative shrink-0 text-[36px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="12:114">
              Gala
            </p>
            <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px relative shrink-0 w-[32px]" data-node-id="12:115" data-name="Línea" />
            <div className="h-[16px] relative shrink-0 w-px" data-node-id="12:116" data-name="Separador" />
            <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[16px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] w-[min-content]" data-node-id="12:117">
              Diseño desde cero, servicio exclusivo.
            </p>
            <div className="h-[28px] relative shrink-0 w-px" data-node-id="12:118" data-name="Separador" />
            <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-none relative shrink-0 text-[48px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="12:119">
              379 €
            </p>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="12:120">
              IVA incluido · después, 449 €
            </p>
            <div className="h-[28px] relative shrink-0 w-px" data-node-id="12:121" data-name="Separador" />
            <div className="border-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] border-solid border-t content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[24px] relative shrink-0 w-full" data-node-id="12:122" data-name="Lista características">
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:123" data-name="Característica">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:124" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)]" data-node-id="12:126">
                  Diseño desde cero
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:127" data-name="Característica">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:128" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)]" data-node-id="12:130">
                  Secciones ilimitadas
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:131" data-name="Característica">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:132" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)]" data-node-id="12:134">
                  Idiomas ilimitados
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:135" data-name="Característica">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:136" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)]" data-node-id="12:138">
                  5 revisiones
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:139" data-name="Característica">
                <div className="relative shrink-0 size-[14px]" data-node-id="12:140" data-name="Icono check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconoCheck} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Montserrat:Light'] font-light leading-[1.62] min-w-px relative text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)]" data-node-id="12:142">
                  Email + Google Sheets
                </p>
              </div>
            </div>
            <div className="h-[32px] relative shrink-0 w-px" data-node-id="12:143" data-name="Separador" />
            <Boton className="border border-[var(--placeholders-\/-gris-claro,#c4c4c4)] border-solid content-stretch cursor-pointer flex items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0 w-full" texto="Configurar Gala" tipo="Secundario" />
          </div>
        </div>
      </div>
      <div className="bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] content-stretch flex flex-col gap-[48px] items-center overflow-clip p-[80px] relative shrink-0 w-full" data-node-id="12:146" data-name="Testimonios">
        <Eyebrow className="content-stretch flex gap-[8px] items-center relative shrink-0" texto="PAREJAS QUE YA LA HAN VIVIDO" />
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.2] relative shrink-0 text-[36px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] text-center whitespace-nowrap" data-node-id="12:150">
          Lo que nos cuentan después de la boda
        </p>
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:151" data-name="Tarjetas testimonios">
          <Testimonio autor="— Anna & Pau, Boda 2026" cita="Nos hizo la web de nuestra boda y quedó espectacular. Los invitados confirmaban solos y nosotros lo teníamos todo controlado." className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border border-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] border-solid content-stretch drop-shadow-[0px_8px_20px_rgba(0,0,0,0.08)] flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px px-[40px] py-[32px] relative rounded-[24px]" />
          <Testimonio autor="— Milagros & David, Boda 2026" cita="Teníamos muchas dudas con lo digital y nos lo puso todo facilísimo. La invitación era preciosa y los invitados encantados." className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border border-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] border-solid content-stretch drop-shadow-[0px_8px_20px_rgba(0,0,0,0.08)] flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px px-[40px] py-[32px] relative rounded-[24px]" />
        </div>
      </div>
      <div className="bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] content-stretch flex flex-col gap-[12px] items-center overflow-clip px-[200px] py-[96px] relative shrink-0 w-full" data-node-id="12:180" data-name="FAQ">
        <Eyebrow className="content-stretch flex gap-[8px] items-center relative shrink-0" texto="RESOLVEMOS VUESTRAS DUDAS" />
        <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.12] relative shrink-0 text-[48px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="12:184">
          Preguntas Frecuentes
        </p>
        <div className="h-[32px] relative shrink-0 w-px" data-node-id="12:185" data-name="Separador" />
        <FaqItem className="bg-[var(--blanco-puro,white)] content-stretch drop-shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex gap-[16px] items-center px-[28px] py-[20px] relative rounded-[16px] shrink-0 w-full" pregunta="¿Cuánto tarda en estar lista?" />
        <FaqItem className="bg-[var(--blanco-puro,white)] content-stretch drop-shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex gap-[16px] items-center px-[28px] py-[20px] relative rounded-[16px] shrink-0 w-full" pregunta="¿Los invitados tienen que descargar alguna app?" />
        <FaqItem className="bg-[var(--blanco-puro,white)] content-stretch drop-shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex gap-[16px] items-center px-[28px] py-[20px] relative rounded-[16px] shrink-0 w-full" pregunta="¿Funciona en todos los teléfonos?" />
        <FaqItem className="bg-[var(--blanco-puro,white)] content-stretch drop-shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex gap-[16px] items-center px-[28px] py-[20px] relative rounded-[16px] shrink-0 w-full" pregunta="¿Qué puede incluir la invitación?" />
        <FaqItem className="bg-[var(--blanco-puro,white)] content-stretch drop-shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex gap-[16px] items-center px-[28px] py-[20px] relative rounded-[16px] shrink-0 w-full" pregunta="¿Cómo recibimos las confirmaciones?" />
        <FaqItem className="bg-[var(--blanco-puro,white)] content-stretch drop-shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex gap-[16px] items-center px-[28px] py-[20px] relative rounded-[16px] shrink-0 w-full" pregunta="¿Podemos hacer cambios de última hora?" />
      </div>
      <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch flex gap-[80px] items-start overflow-clip px-[80px] py-[96px] relative shrink-0 w-full" data-node-id="12:216" data-name="Contacto">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative" data-node-id="12:217" data-name="Formulario contacto">
          <Eyebrow className="content-stretch flex gap-[8px] items-center relative shrink-0" texto="HABLEMOS" />
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.12] relative shrink-0 text-[48px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] text-center whitespace-nowrap" data-node-id="12:221">
            ¿Tenéis alguna duda?
          </p>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full opacity-60 relative shrink-0 text-[16px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] text-center w-[min-content]" data-node-id="12:222">
            Sobre los packs, colecciones o cómo funciona la invitación.
          </p>
          <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:223" data-name="Fila campos">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="12:224" data-name="Campo nombre">
              <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] opacity-70 relative shrink-0 text-[11px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] tracking-[1.76px] uppercase whitespace-nowrap" data-node-id="12:225">
                NOMBRE *
              </p>
              <div className="border-[var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] border-b border-solid content-stretch flex items-start overflow-clip pb-[12px] relative shrink-0 w-full" data-node-id="12:226" data-name="Input nombre">
                <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="12:227">
                  Vuestro nombre
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="12:228" data-name="Campo email">
              <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] opacity-70 relative shrink-0 text-[11px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] tracking-[1.76px] uppercase whitespace-nowrap" data-node-id="12:229">
                EMAIL *
              </p>
              <div className="border-[var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] border-b border-solid content-stretch flex items-start overflow-clip pb-[12px] relative shrink-0 w-full" data-node-id="12:230" data-name="Input email">
                <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="12:231">
                  nombre@ejemplo.com
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="12:232" data-name="Campo consulta">
            <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] opacity-70 relative shrink-0 text-[11px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] tracking-[1.76px] uppercase whitespace-nowrap" data-node-id="12:233">
              VUESTRA CONSULTA *
            </p>
            <div className="border-[var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] border-b border-solid h-[100px] relative shrink-0 w-full" data-node-id="12:234" data-name="Área de texto" />
          </div>
          <Boton className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] content-stretch flex gap-[8px] items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0 w-full" icono texto="Enviar consulta" tipo="Dorado" />
        </div>
        <div className="content-stretch flex flex-col gap-[32px] items-start overflow-clip relative shrink-0 w-[320px]" data-node-id="12:239" data-name="Info contacto">
          <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] text-[color:var(--acento-dorado-\/-oro-base,#c5a880)] tracking-[2.4px] uppercase whitespace-nowrap" data-node-id="12:240">
            CONTACTO DIRECTO
          </p>
          <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0" data-node-id="12:241" data-name="Email">
            <div className="bg-[var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="12:242" data-name="Icono email">
              <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[color:var(--acento-dorado-\/-oro-base,#c5a880)] whitespace-nowrap" data-node-id="12:243">
                @
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="12:244" data-name="Dato email">
              <p className="font-['Montserrat:Regular'] font-normal leading-[1.5] opacity-50 relative shrink-0 text-[12px]" data-node-id="12:245">
                Email
              </p>
              <p className="font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px]" data-node-id="12:246">
                info@invitalier.com
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0" data-node-id="12:247" data-name="Teléfono">
            <div className="bg-[var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="12:248" data-name="Icono teléfono">
              <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-[color:var(--acento-dorado-\/-oro-base,#c5a880)] whitespace-nowrap" data-node-id="12:249">
                W
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="12:250" data-name="Dato teléfono">
              <p className="font-['Montserrat:Regular'] font-normal leading-[1.5] opacity-50 relative shrink-0 text-[12px]" data-node-id="12:251">
                WhatsApp
              </p>
              <p className="font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px]" data-node-id="12:252">
                +34 600 000 000
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] border-[var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] border-solid border-t content-stretch flex gap-[40px] items-center overflow-clip px-[80px] py-[40px] relative shrink-0 w-full" data-node-id="12:253" data-name="Footer">
        <LogoModoOscuro className="block cursor-pointer h-[37px] relative shrink-0 w-[115px]" />
        <button className="[word-break:break-word] block cursor-pointer font-['Montserrat:Medium'] font-medium leading-[0] relative shrink-0 text-[11px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] text-left tracking-[1.76px] uppercase whitespace-nowrap" data-node-id="12:255">
          <p className="leading-[1.5]">ATELIER DE INVITACIONES</p>
        </button>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="12:256" data-name="Créditos" />
        <button className="[word-break:break-word] block cursor-pointer font-['Montserrat:Regular'] font-normal leading-[0] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] text-left whitespace-nowrap" data-node-id="12:257">
          <p className="leading-[1.5]">Colecciones</p>
        </button>
        <button className="[word-break:break-word] block cursor-pointer font-['Montserrat:Regular'] font-normal leading-[0] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] text-left whitespace-nowrap" data-node-id="12:258">
          <p className="leading-[1.5]">Precios</p>
        </button>
        <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="12:259">
          Aviso legal
        </p>
        <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="12:260">
          Privacidad
        </p>
        <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="12:261">
          Cookies
        </p>
        <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="12:262">
          © 2026 Invitalier
        </p>
      </div>
    </div>
  );
}