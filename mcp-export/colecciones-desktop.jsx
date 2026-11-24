const imgPantalla = "https://www.figma.com/api/mcp/asset/781f6b81-cf34-4d57-87f6-297de73b4dbf.png";
const imgPantalla1 = "https://www.figma.com/api/mcp/asset/05a1f559-6f56-468e-a811-f04d92ff70dc.png";
const imgPantalla2 = "https://www.figma.com/api/mcp/asset/d0f6b711-e01c-4e39-9bef-02db94eea623.png";
const imgPantalla3 = "https://www.figma.com/api/mcp/asset/7e2ace98-8891-493d-93dc-32052a90392b.png";
const imgPantalla4 = "https://www.figma.com/api/mcp/asset/abf6e564-21e0-498a-9516-46e02b0f04b4.png";
const imgPantalla5 = "https://www.figma.com/api/mcp/asset/d3dc62cd-b827-40b5-ae8a-2af1ca28f6be.png";
const imgPantalla6 = "https://www.figma.com/api/mcp/asset/b75c82ac-7029-4d98-bd3b-7d98e2509d03.png";
const imgPantalla7 = "https://www.figma.com/api/mcp/asset/ae14a3bf-989a-48f7-8e72-247392ec0916.png";
const imgPantalla8 = "https://www.figma.com/api/mcp/asset/9886ddc9-0e78-4452-84c5-804955913d7f.png";
const imgPantalla9 = "https://www.figma.com/api/mcp/asset/50eb9d83-19f9-4c41-a3c4-f10cf1765d2f.png";
const imgPantalla10 = "https://www.figma.com/api/mcp/asset/fe8612f4-8f00-4541-a864-0b12efcb993b.png";
const imgPantalla11 = "https://www.figma.com/api/mcp/asset/45d3b071-88b7-4898-aa65-48528b1df3ea.png";
const imgPantalla12 = "https://www.figma.com/api/mcp/asset/54daf5ff-8bfb-436b-aa7c-f072edb89695.png";
const imgPantalla13 = "https://www.figma.com/api/mcp/asset/2989284d-e66f-4dd6-8cdb-caf673353bcd.png";
const imgPantalla14 = "https://www.figma.com/api/mcp/asset/17d6c968-667d-44ba-8305-2a126f7652d3.png";
const imgPalettes = "https://www.figma.com/api/mcp/asset/f60a21ce-c7ac-4226-9af6-0ad4f24d9e43.svg";
const imgPalettes1 = "https://www.figma.com/api/mcp/asset/44ecce2c-b9f7-41c3-8dbf-cc56631b1c57.svg";
const imgPalettes2 = "https://www.figma.com/api/mcp/asset/44b352a2-68fc-4142-9519-2364c7109439.svg";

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

export default function ColeccionesDesktop() {
  return (
    <div className="bg-[#f8f4ee] content-stretch flex flex-col items-start relative size-full" data-node-id="74:205" data-name="Colecciones – Desktop">
      <div className="bg-[rgba(248,244,238,0.95)] content-stretch flex gap-[28px] h-[60px] items-center overflow-clip px-[80px] py-[20px] relative shrink-0 w-full" data-node-id="74:206" data-name="Header">
        <LogoModoClaro className="h-[37px] relative shrink-0 w-[115px]" />
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="74:208" data-name="spacer" />
        <a className="[word-break:break-word] block cursor-pointer font-['Inter:Regular'] font-normal leading-[0] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-nowrap" data-node-id="74:209">
          <p className="leading-[normal]">Ventajas</p>
        </a>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[13px] whitespace-nowrap" data-node-id="74:210">
          Colecciones
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-nowrap" data-node-id="74:211">
          Test de Estilo
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-nowrap" data-node-id="74:212">
          Precios
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-nowrap" data-node-id="74:213">
          FAQ
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-nowrap" data-node-id="74:214">
          Contacto
        </p>
        <a className="bg-[#2d2d2d] content-stretch cursor-pointer flex items-center overflow-clip px-[20px] py-[10px] relative rounded-[100px] shrink-0" data-node-id="74:215" data-name="CTA Header">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[13px] text-left whitespace-nowrap" data-node-id="74:216">
            Crear mi invitación
          </p>
        </a>
      </div>
      <div className="bg-[#f8f4ee] content-stretch flex flex-col gap-[24px] items-center justify-center overflow-clip pb-[60px] pt-[100px] px-[80px] relative shrink-0 w-full" data-node-id="74:217" data-name="Hero Colecciones">
        <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="74:218" data-name="Eyebrow">
          <div className="bg-[#c2aa80] h-px relative shrink-0 w-[32px]" data-node-id="74:219" data-name="Rectangle" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[11px] tracking-[3px] whitespace-nowrap" data-node-id="74:220">
            COLECCIONES 2027
          </p>
          <div className="bg-[#c2aa80] h-px relative shrink-0 w-[32px]" data-node-id="74:221" data-name="Rectangle" />
        </div>
        <div className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[0] not-italic relative shrink-0 text-[#2d2d2d] text-[52px] text-center w-[700px]" data-node-id="74:222">
          <p className="leading-[1.1] mb-0">Invitaciones de boda digitales</p>
          <p className="leading-[1.1]">con estilo propio</p>
        </div>
        <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.6] not-italic relative shrink-0 text-[#6b6b6b] text-[16px] text-center w-[600px]" data-node-id="74:223">
          Cada colección es un diseño completo, pensado para un tipo de boda, y llega en varias paletas de color. Abrid las demos en vivo, miradlas como las verán vuestros invitados y quedaos con la que os represente.
        </p>
        <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal gap-[16px] items-center leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="74:224" data-name="Stats">
          <p className="relative shrink-0 text-[#6b6b6b] text-[14px]" data-node-id="74:225">
            5 colecciones
          </p>
          <p className="relative shrink-0 text-[#c2aa80] text-[16px]" data-node-id="74:226">
            ·
          </p>
          <p className="relative shrink-0 text-[#6b6b6b] text-[14px]" data-node-id="74:227">
            23 paletas de color
          </p>
          <p className="relative shrink-0 text-[#c2aa80] text-[16px]" data-node-id="74:228">
            ·
          </p>
          <p className="relative shrink-0 text-[#6b6b6b] text-[14px]" data-node-id="74:229">
            Demo en vivo de todas
          </p>
        </div>
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[13px] whitespace-nowrap" data-node-id="74:230">
          ¿Aún no sabéis qué estilo os va? → Haced el test
        </p>
      </div>
      <div className="bg-[#f8f4ee] content-stretch flex flex-col items-start overflow-clip pb-[60px] px-[80px] relative shrink-0 w-full" data-node-id="74:231" data-name="Índice Colecciones">
        <div className="bg-[rgba(255,255,255,0.7)] border border-[rgba(194,170,128,0.2)] border-solid content-stretch flex items-start overflow-clip relative rounded-[24px] shrink-0 w-full" data-node-id="74:232" data-name="Index Grid">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip pb-[24px] pt-[28px] px-[24px] relative" data-node-id="74:233" data-name="Clásica">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[14px] whitespace-nowrap" data-node-id="74:234">
              01
            </p>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[20px] whitespace-nowrap" data-node-id="74:235">
              Clásica
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[11px] w-[200px]" data-node-id="74:236">
              Un libro de los de antes · Filigrana en oro
            </p>
            <div className="h-[10px] relative shrink-0 w-[80px]" data-node-id="74:237" data-name="Palettes">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPalettes} />
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip pb-[24px] pt-[28px] px-[24px] relative" data-node-id="74:244" data-name="Editorial">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[14px] whitespace-nowrap" data-node-id="74:245">
              02
            </p>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[20px] whitespace-nowrap" data-node-id="74:246">
              Editorial
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[11px] w-[200px]" data-node-id="74:247">
              Revista · Lujo silencioso
            </p>
            <div className="h-[10px] relative shrink-0 w-[52px]" data-node-id="74:248" data-name="Palettes">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPalettes1} />
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip pb-[24px] pt-[28px] px-[24px] relative" data-node-id="74:253" data-name="Moderna">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[14px] whitespace-nowrap" data-node-id="74:254">
              03
            </p>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[20px] whitespace-nowrap" data-node-id="74:255">
              Moderna
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[11px] w-[200px]" data-node-id="74:256">
              Block color · Vanguardia
            </p>
            <div className="h-[10px] relative shrink-0 w-[66px]" data-node-id="74:257" data-name="Palettes">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPalettes2} />
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip pb-[24px] pt-[28px] px-[24px] relative" data-node-id="74:263" data-name="Mediterránea">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[14px] whitespace-nowrap" data-node-id="74:264">
              04
            </p>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[20px] whitespace-nowrap" data-node-id="74:265">
              Mediterránea
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[11px] w-[200px]" data-node-id="74:266">
              Luz, mar y olivos
            </p>
            <div className="h-[10px] relative shrink-0 w-[52px]" data-node-id="74:267" data-name="Palettes">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPalettes1} />
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip pb-[24px] pt-[28px] px-[24px] relative" data-node-id="74:272" data-name="Nocturna">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[14px] whitespace-nowrap" data-node-id="74:273">
              05
            </p>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[20px] whitespace-nowrap" data-node-id="74:274">
              Nocturna
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[11px] w-[200px]" data-node-id="74:275">
              Gala de noche · Art déco
            </p>
            <div className="h-[10px] relative shrink-0 w-[52px]" data-node-id="74:276" data-name="Palettes">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPalettes1} />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#fcfaf7] content-stretch flex gap-[80px] h-[682px] items-center justify-center overflow-clip px-[80px] py-[100px] relative shrink-0 w-full" data-node-id="75:205" data-name="Colección 01 – Clásica">
        <div className="h-[392px] relative shrink-0 w-[573px]" data-node-id="90:205" data-name="Componente - Colecciones">
          <div className="absolute flex h-[296.752px] items-center justify-center left-[221.78px] top-[14px] w-[165.812px]" data-node-id="90:206">
            <div className="flex-none rotate-12">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Lucía">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:207" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[296.752px] items-center justify-center left-[55px] top-[15.13px] w-[165.812px]" data-node-id="90:208">
            <div className="-rotate-12 flex-none">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Clara">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:209" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla1} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#1a1a1a] h-[280px] left-[166px] overflow-clip rounded-[20px] top-[14px] w-[110px]" data-node-id="90:210" data-name="Teléfono Valeria">
            <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:211" data-name="pantalla">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla2} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[550px]" data-node-id="75:213" data-name="Collection Text">
          <div className="[word-break:break-word] content-stretch flex gap-[12px] items-end not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="75:214" data-name="Number Row">
            <p className="font-['Inter:Light'] font-light leading-none relative shrink-0 text-[64px] text-[rgba(194,170,128,0.4)]" data-node-id="75:215">
              01
            </p>
            <div className="content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0" data-node-id="75:216" data-name="Label">
              <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#a68c63] text-[12px] tracking-[2px]" data-node-id="75:217">
                Colección
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[36px]" data-node-id="75:218">
                Clásica
              </p>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[16px] whitespace-nowrap" data-node-id="75:219">
            Un libro de los de antes. Filigrana en oro.
          </p>
          <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.7] not-italic relative shrink-0 text-[#6b6b6b] text-[14px] w-[480px]" data-node-id="75:220">
            Las Clásica transmiten la boda como algo atemporal: letras con alma, ornamentos sutiles y un equilibrio que recuerda a la papelería de toda la vida, pero con la agilidad de lo digital. Cada detalle está pensado para que, al abrir la invitación, tus invitados sientan la importancia del momento.
          </p>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[13px] whitespace-nowrap" data-node-id="75:221">
            Ideal para
          </p>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[6px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="75:222" data-name="Ideal Para List">
            <p className="relative shrink-0" data-node-id="75:223">{`→  Bodas en fincas, cortijos o salones con historia`}</p>
            <p className="relative shrink-0" data-node-id="75:224">{`→  Parejas que valoran lo sobrio y lo elegante`}</p>
            <p className="relative shrink-0" data-node-id="75:225">{`→  Ceremonias religiosas o de protocolo`}</p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[13px] whitespace-nowrap" data-node-id="75:226">
            Lo que la hace única
          </p>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[6px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="75:227" data-name="Unique List">
            <p className="relative shrink-0" data-node-id="75:228">{`✦  Tipografías serif con cuerpo y contraste`}</p>
            <p className="relative shrink-0" data-node-id="75:229">{`✦  Orlas, grecas y filigranas reinterpretadas`}</p>
            <p className="relative shrink-0" data-node-id="75:230">{`✦  Paletas con marfil, champán y tierra`}</p>
          </div>
          <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0" data-node-id="75:231" data-name="CTA Row">
            <div className="bg-[#2d2d2d] content-stretch flex items-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="75:232" data-name="CTA Primary">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[14px] whitespace-nowrap" data-node-id="75:233">
                Crear con Clásica
              </p>
            </div>
            <div className="border border-[rgba(45,45,45,0.2)] border-solid content-stretch flex items-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="75:234" data-name="CTA Secondary">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[14px] whitespace-nowrap" data-node-id="75:235">
                Ver demo en vivo
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f3efe9] content-stretch flex gap-[80px] h-[630px] items-center justify-center overflow-clip px-[80px] py-[100px] relative shrink-0 w-full" data-node-id="76:205" data-name="Colección 02 – Editorial">
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[520px]" data-node-id="76:213" data-name="Collection Text">
          <div className="[word-break:break-word] content-stretch flex gap-[12px] items-end not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="76:214" data-name="Number Row">
            <p className="font-['Inter:Light'] font-light leading-none relative shrink-0 text-[64px] text-[rgba(194,170,128,0.4)]" data-node-id="76:215">
              02
            </p>
            <div className="content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0" data-node-id="76:216" data-name="Frame">
              <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#a68c63] text-[12px] tracking-[2px]" data-node-id="76:217">
                Colección
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[36px]" data-node-id="76:218">
                Editorial
              </p>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[16px] whitespace-nowrap" data-node-id="76:219">
            Revista de alta gama. Lujo silencioso.
          </p>
          <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.7] not-italic relative shrink-0 text-[#6b6b6b] text-[14px] w-[480px]" data-node-id="76:220">
            Las Editorial convierten cada sección de la invitación en una página de revista: tipografía grande y limpia, márgenes amplios, fotos a sangre y jerarquía visual marcada. Para parejas que quieren transmitir buen gusto sin ornamentos.
          </p>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[13px] whitespace-nowrap" data-node-id="76:221">
            Ideal para
          </p>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[6px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="76:222" data-name="Frame">
            <p className="relative shrink-0" data-node-id="76:223">{`→  Bodas urbanas, lofts, hoteles boutique`}</p>
            <p className="relative shrink-0" data-node-id="76:224">{`→  Parejas creativas o del mundo del diseño`}</p>
            <p className="relative shrink-0" data-node-id="76:225">{`→  Ambientes minimalistas con un toque editorial`}</p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[13px] whitespace-nowrap" data-node-id="76:226">
            Lo que la hace única
          </p>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[6px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="76:227" data-name="Frame">
            <p className="relative shrink-0" data-node-id="76:228">{`✦  Layout de columna y bloque al estilo Kinfolk`}</p>
            <p className="relative shrink-0" data-node-id="76:229">{`✦  Whitespace generoso y tipografía display`}</p>
            <p className="relative shrink-0" data-node-id="76:230">{`✦  Paletas neutras con un punto de contraste`}</p>
          </div>
          <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0" data-node-id="76:231" data-name="Frame">
            <div className="bg-[#2d2d2d] content-stretch flex items-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="76:232" data-name="Frame">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[14px] whitespace-nowrap" data-node-id="76:233">
                Crear con Editorial
              </p>
            </div>
            <div className="border border-[rgba(45,45,45,0.2)] border-solid content-stretch flex items-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="76:234" data-name="Frame">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[14px] whitespace-nowrap" data-node-id="76:235">
                Ver demo en vivo
              </p>
            </div>
          </div>
        </div>
        <div className="h-[392px] relative shrink-0 w-[573px]" data-node-id="90:212" data-name="Componente - Colecciones">
          <div className="absolute flex h-[296.752px] items-center justify-center left-[221.78px] top-[14px] w-[165.812px]" data-node-id="90:213">
            <div className="flex-none rotate-12">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Lucía">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:214" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla3} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[296.752px] items-center justify-center left-[55px] top-[15.13px] w-[165.812px]" data-node-id="90:215">
            <div className="-rotate-12 flex-none">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Clara">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:216" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla4} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#1a1a1a] h-[280px] left-[166px] overflow-clip rounded-[20px] top-[14px] w-[110px]" data-node-id="90:217" data-name="Teléfono Valeria">
            <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:218" data-name="pantalla">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla5} />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#fcfaf7] content-stretch flex gap-[80px] h-[594px] items-center justify-center overflow-clip px-[80px] py-[100px] relative shrink-0 w-full" data-node-id="76:236" data-name="Colección 03 – Moderna">
        <div className="h-[392px] relative shrink-0 w-[573px]" data-node-id="90:219" data-name="Componente - Colecciones">
          <div className="absolute flex h-[296.752px] items-center justify-center left-[221.78px] top-[14px] w-[165.812px]" data-node-id="90:220">
            <div className="flex-none rotate-12">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Lucía">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:221" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla6} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[296.752px] items-center justify-center left-[55px] top-[15.13px] w-[165.812px]" data-node-id="90:222">
            <div className="-rotate-12 flex-none">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Clara">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:223" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla7} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#1a1a1a] h-[280px] left-[166px] overflow-clip rounded-[20px] top-[14px] w-[110px]" data-node-id="90:224" data-name="Teléfono Valeria">
            <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:225" data-name="pantalla">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla8} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[560px]" data-node-id="76:244" data-name="Collection Text">
          <div className="[word-break:break-word] content-stretch flex gap-[12px] items-end not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="76:245" data-name="Number Row">
            <p className="font-['Inter:Light'] font-light leading-none relative shrink-0 text-[64px] text-[rgba(194,170,128,0.4)]" data-node-id="76:246">
              03
            </p>
            <div className="content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0" data-node-id="76:247" data-name="Frame">
              <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#a68c63] text-[12px] tracking-[2px]" data-node-id="76:248">
                Colección
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[36px]" data-node-id="76:249">
                Moderna
              </p>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[16px] whitespace-nowrap" data-node-id="76:250">
            Block color. Vanguardia y frescura.
          </p>
          <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.7] not-italic relative shrink-0 text-[#6b6b6b] text-[14px] w-[480px]" data-node-id="76:251">
            Las Moderna juegan con bloques de color vivo, tipografía sans-serif y composiciones asimétricas. Para quien busca una invitación que se salga de lo convencional sin perder legibilidad ni elegancia.
          </p>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[13px] whitespace-nowrap" data-node-id="76:252">
            Ideal para
          </p>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[6px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="76:253" data-name="Frame">
            <p className="relative shrink-0" data-node-id="76:254">{`→  Bodas al aire libre, jardines, terrazas`}</p>
            <p className="relative shrink-0" data-node-id="76:255">{`→  Parejas jóvenes con gusto por el color`}</p>
            <p className="relative shrink-0" data-node-id="76:256">{`→  Celebraciones informales pero con estilo`}</p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[13px] whitespace-nowrap" data-node-id="76:257">
            Lo que la hace única
          </p>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[6px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="76:258" data-name="Frame">
            <p className="relative shrink-0" data-node-id="76:259">{`✦  Colores saturados en bloques geométricos`}</p>
            <p className="relative shrink-0" data-node-id="76:260">{`✦  Tipografía bold y composición dinámica`}</p>
            <p className="relative shrink-0" data-node-id="76:261">{`✦  Paletas vibrantes que rompen con lo nupcial`}</p>
          </div>
          <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0" data-node-id="76:262" data-name="Frame">
            <div className="bg-[#2d2d2d] content-stretch flex items-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="76:263" data-name="Frame">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[14px] whitespace-nowrap" data-node-id="76:264">
                Crear con Moderna
              </p>
            </div>
            <div className="border border-[rgba(45,45,45,0.2)] border-solid content-stretch flex items-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="76:265" data-name="Frame">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[14px] whitespace-nowrap" data-node-id="76:266">
                Ver demo en vivo
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f3efe9] content-stretch flex gap-[80px] h-[636px] items-center justify-center overflow-clip px-[80px] py-[100px] relative shrink-0 w-full" data-node-id="76:267" data-name="Colección 04 – Mediterránea">
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[600px]" data-node-id="76:275" data-name="Collection Text">
          <div className="[word-break:break-word] content-stretch flex gap-[12px] items-end not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="76:276" data-name="Number Row">
            <p className="font-['Inter:Light'] font-light leading-none relative shrink-0 text-[64px] text-[rgba(194,170,128,0.4)]" data-node-id="76:277">
              04
            </p>
            <div className="content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0" data-node-id="76:278" data-name="Frame">
              <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#a68c63] text-[12px] tracking-[2px]" data-node-id="76:279">
                Colección
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[36px]" data-node-id="76:280">
                Mediterránea
              </p>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[16px] whitespace-nowrap" data-node-id="76:281">
            Luz, mar y olivos.
          </p>
          <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.7] not-italic relative shrink-0 text-[#6b6b6b] text-[14px] w-[480px]" data-node-id="76:282">
            Las Mediterránea respiran costa, brisa y vegetación: líneas orgánicas, ilustraciones botánicas sutiles y un aire de naturalidad que casa con bodas junto al mar o entre olivos. Para parejas que conectan con lo natural.
          </p>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[13px] whitespace-nowrap" data-node-id="76:283">
            Ideal para
          </p>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[6px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="76:284" data-name="Frame">
            <p className="relative shrink-0" data-node-id="76:285">{`→  Bodas junto al mar, en masías o entre viñedos`}</p>
            <p className="relative shrink-0" data-node-id="76:286">{`→  Parejas amantes de la naturaleza`}</p>
            <p className="relative shrink-0" data-node-id="76:287">{`→  Ceremonias relajadas con encanto rústico`}</p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[13px] whitespace-nowrap" data-node-id="76:288">
            Lo que la hace única
          </p>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[6px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="76:289" data-name="Frame">
            <p className="relative shrink-0" data-node-id="76:290">{`✦  Elementos botánicos ilustrados a mano`}</p>
            <p className="relative shrink-0" data-node-id="76:291">{`✦  Texturas de papel artesanal`}</p>
            <p className="relative shrink-0" data-node-id="76:292">{`✦  Paletas verdes, terracota y arena`}</p>
          </div>
          <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0" data-node-id="76:293" data-name="Frame">
            <div className="bg-[#2d2d2d] content-stretch flex items-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="76:294" data-name="Frame">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[14px] whitespace-nowrap" data-node-id="76:295">
                Crear con Mediterránea
              </p>
            </div>
            <div className="border border-[rgba(45,45,45,0.2)] border-solid content-stretch flex items-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="76:296" data-name="Frame">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[14px] whitespace-nowrap" data-node-id="76:297">
                Ver demo en vivo
              </p>
            </div>
          </div>
        </div>
        <div className="h-[392px] relative shrink-0 w-[573px]" data-node-id="90:226" data-name="Componente - Colecciones">
          <div className="absolute flex h-[296.752px] items-center justify-center left-[221.78px] top-[14px] w-[165.812px]" data-node-id="90:227">
            <div className="flex-none rotate-12">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Lucía">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:228" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla9} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[296.752px] items-center justify-center left-[55px] top-[15.13px] w-[165.812px]" data-node-id="90:229">
            <div className="-rotate-12 flex-none">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Clara">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:230" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla10} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#1a1a1a] h-[280px] left-[166px] overflow-clip rounded-[20px] top-[14px] w-[110px]" data-node-id="90:231" data-name="Teléfono Valeria">
            <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:232" data-name="pantalla">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla11} />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#fcfaf7] content-stretch flex gap-[80px] h-[607px] items-center justify-center overflow-clip px-[80px] py-[100px] relative shrink-0 w-full" data-node-id="76:298" data-name="Colección 05 – Nocturna">
        <div className="h-[392px] relative shrink-0 w-[573px]" data-node-id="90:233" data-name="Componente - Colecciones">
          <div className="absolute flex h-[296.752px] items-center justify-center left-[221.78px] top-[14px] w-[165.812px]" data-node-id="90:234">
            <div className="flex-none rotate-12">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Lucía">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:235" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla12} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[296.752px] items-center justify-center left-[55px] top-[15.13px] w-[165.812px]" data-node-id="90:236">
            <div className="-rotate-12 flex-none">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Clara">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:237" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla13} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#1a1a1a] h-[280px] left-[166px] overflow-clip rounded-[20px] top-[14px] w-[110px]" data-node-id="90:238" data-name="Teléfono Valeria">
            <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:239" data-name="pantalla">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla14} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[598px]" data-node-id="76:306" data-name="Collection Text">
          <div className="[word-break:break-word] content-stretch flex gap-[12px] items-end not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="76:307" data-name="Number Row">
            <p className="font-['Inter:Light'] font-light leading-none relative shrink-0 text-[64px] text-[rgba(194,170,128,0.4)]" data-node-id="76:308">
              05
            </p>
            <div className="content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0" data-node-id="76:309" data-name="Frame">
              <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#a68c63] text-[12px] tracking-[2px]" data-node-id="76:310">
                Colección
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[36px]" data-node-id="76:311">
                Nocturna
              </p>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[16px] whitespace-nowrap" data-node-id="76:312">
            Gala de noche. Art déco y glamour.
          </p>
          <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.7] not-italic relative shrink-0 text-[#6b6b6b] text-[14px] w-[480px]" data-node-id="76:313">
            Las Nocturna traen el glamour de una gala de noche: fondos oscuros, acentos dorados, tipografía art déco y un aire de sofisticación que eleva la invitación a algo especial. Para bodas que quieren dejar huella desde el primer momento.
          </p>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[13px] whitespace-nowrap" data-node-id="76:314">
            Ideal para
          </p>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[6px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="76:315" data-name="Frame">
            <p className="relative shrink-0" data-node-id="76:316">{`→  Bodas de noche, cenas de gala`}</p>
            <p className="relative shrink-0" data-node-id="76:317">{`→  Parejas con gusto por lo sofisticado`}</p>
            <p className="relative shrink-0" data-node-id="76:318">{`→  Celebraciones en salones, palacios o rooftops`}</p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[13px] whitespace-nowrap" data-node-id="76:319">
            Lo que la hace única
          </p>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[6px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="76:320" data-name="Frame">
            <p className="relative shrink-0" data-node-id="76:321">{`✦  Fondos deep black y midnight blue`}</p>
            <p className="relative shrink-0" data-node-id="76:322">{`✦  Acentos en oro y champán`}</p>
            <p className="relative shrink-0" data-node-id="76:323">{`✦  Tipografía art déco geométrica`}</p>
          </div>
          <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0" data-node-id="76:324" data-name="Frame">
            <div className="bg-[#2d2d2d] content-stretch flex items-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="76:325" data-name="Frame">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[14px] whitespace-nowrap" data-node-id="76:326">
                Crear con Nocturna
              </p>
            </div>
            <div className="border border-[rgba(45,45,45,0.2)] border-solid content-stretch flex items-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="76:327" data-name="Frame">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[14px] whitespace-nowrap" data-node-id="76:328">
                Ver demo en vivo
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#2d2d2d] content-stretch flex flex-col gap-[48px] items-center justify-center overflow-clip px-[80px] py-[100px] relative shrink-0 w-full" data-node-id="77:205" data-name="Packs">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[36px] text-center whitespace-nowrap" data-node-id="77:206">
          Elige tu pack y personalízalo
        </p>
        <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.6] not-italic relative shrink-0 text-[#b3b3b3] text-[14px] text-center w-[500px]" data-node-id="77:207">
          Cada pack incluye una colección y paleta a elegir. Escoge lo que necesitáis y empezad a diseñar vuestra invitación.
        </p>
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0" data-node-id="77:208" data-name="Pack Cards">
          <div className="bg-[#383838] border border-[rgba(89,89,89,0.3)] border-solid content-stretch flex flex-col gap-[20px] items-start overflow-clip px-[32px] py-[36px] relative rounded-[24px] shrink-0 w-[380px]" data-node-id="77:209" data-name="Pack Promesa">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[22px] whitespace-nowrap" data-node-id="77:210">
              Promesa
            </p>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[40px] whitespace-nowrap" data-node-id="77:211">
              119 €
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#a6a6a6] text-[13px] whitespace-nowrap" data-node-id="77:212">
              Lo esencial para empezar
            </p>
            <div className="bg-[rgba(102,102,102,0.3)] h-px relative shrink-0 w-[316px]" data-node-id="77:213" data-name="Rectangle" />
            <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[10px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#ccc] text-[13px] whitespace-pre" data-node-id="77:214" data-name="Frame">
              <p className="relative shrink-0" data-node-id="77:215">{`✓  1 colección + 1 paleta`}</p>
              <p className="relative shrink-0" data-node-id="77:216">{`✓  Texto personalizado`}</p>
              <p className="relative shrink-0" data-node-id="77:217">{`✓  Enlace para compartir`}</p>
              <p className="relative shrink-0" data-node-id="77:218">{`✓  Responsive móvil`}</p>
            </div>
            <div className="border border-[rgba(248,244,238,0.3)] border-solid content-stretch flex h-[48px] items-center justify-center overflow-clip py-[14px] relative rounded-[100px] shrink-0 w-full" data-node-id="77:219" data-name="Frame">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[14px] whitespace-nowrap" data-node-id="77:220">
                Elegir Promesa
              </p>
            </div>
          </div>
          <div className="bg-gradient-to-b border border-[rgba(194,170,128,0.3)] border-solid content-stretch flex flex-col from-[#403d38] gap-[20px] items-start overflow-clip px-[32px] py-[36px] relative rounded-[24px] shrink-0 to-[#594d38] w-[380px]" data-node-id="77:221" data-name="Pack Brindis">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[22px] whitespace-nowrap" data-node-id="77:222">
              Brindis
            </p>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c2aa80] text-[40px] whitespace-nowrap" data-node-id="77:223">
              199 €
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#a6a6a6] text-[13px] whitespace-nowrap" data-node-id="77:224">
              El más elegido por las parejas
            </p>
            <div className="bg-[rgba(102,102,102,0.3)] h-px relative shrink-0 w-[316px]" data-node-id="77:225" data-name="Rectangle" />
            <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[10px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#ccc] text-[13px] whitespace-pre" data-node-id="77:226" data-name="Frame">
              <p className="relative shrink-0" data-node-id="77:227">{`✓  Todo lo de Promesa`}</p>
              <p className="relative shrink-0" data-node-id="77:228">{`✓  Confirmación de asistencia`}</p>
              <p className="relative shrink-0" data-node-id="77:229">{`✓  Mapa interactivo`}</p>
              <p className="relative shrink-0" data-node-id="77:230">{`✓  Cuenta atrás animada`}</p>
              <p className="relative shrink-0" data-node-id="77:231">{`✓  Galería de fotos`}</p>
            </div>
            <div className="bg-[#c2aa80] content-stretch flex h-[48px] items-center justify-center overflow-clip py-[14px] relative rounded-[100px] shrink-0 w-full" data-node-id="77:232" data-name="Frame">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[14px] whitespace-nowrap" data-node-id="77:233">
                Elegir Brindis
              </p>
            </div>
          </div>
          <div className="bg-[#383838] border border-[rgba(89,89,89,0.3)] border-solid content-stretch flex flex-col gap-[20px] items-start overflow-clip px-[32px] py-[36px] relative rounded-[24px] shrink-0 w-[380px]" data-node-id="77:234" data-name="Pack Gala">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[22px] whitespace-nowrap" data-node-id="77:235">
              Gala
            </p>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[40px] whitespace-nowrap" data-node-id="77:236">
              379 €
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#a6a6a6] text-[13px] whitespace-nowrap" data-node-id="77:237">
              La experiencia completa
            </p>
            <div className="bg-[rgba(102,102,102,0.3)] h-px relative shrink-0 w-[316px]" data-node-id="77:238" data-name="Rectangle" />
            <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[10px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#ccc] text-[13px] whitespace-pre" data-node-id="77:239" data-name="Frame">
              <p className="relative shrink-0" data-node-id="77:240">{`✓  Todo lo de Brindis`}</p>
              <p className="relative shrink-0" data-node-id="77:241">{`✓  Mesa y menú personalizados`}</p>
              <p className="relative shrink-0" data-node-id="77:242">{`✓  Lista de reproducción`}</p>
              <p className="relative shrink-0" data-node-id="77:243">{`✓  Libro de firmas digital`}</p>
              <p className="relative shrink-0" data-node-id="77:244">{`✓  Dominio propio`}</p>
              <p className="relative shrink-0" data-node-id="77:245">{`✓  Soporte prioritario`}</p>
            </div>
            <div className="border border-[rgba(248,244,238,0.3)] border-solid content-stretch flex h-[48px] items-center justify-center overflow-clip py-[14px] relative rounded-[100px] shrink-0 w-full" data-node-id="77:246" data-name="Frame">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[14px] whitespace-nowrap" data-node-id="77:247">
                Elegir Gala
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f8f4ee] content-stretch flex flex-col gap-[40px] items-start justify-center overflow-clip p-[80px] relative shrink-0 w-full" data-node-id="77:248" data-name="Incluido en todos">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[28px] text-center whitespace-nowrap" data-node-id="77:249">
          Incluido en todos los packs
        </p>
        <div className="content-stretch flex gap-[40px] items-start overflow-clip relative shrink-0" data-node-id="77:250" data-name="Features Grid">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[16px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#6b6b6b] text-[14px] whitespace-pre" data-node-id="77:251" data-name="Frame">
            <p className="relative shrink-0" data-node-id="77:252">{`✓  Diseño 100% responsive`}</p>
            <p className="relative shrink-0" data-node-id="77:253">{`✓  Enlace personalizable`}</p>
            <p className="relative shrink-0" data-node-id="77:254">{`✓  Carga ultrarrápida`}</p>
            <p className="relative shrink-0" data-node-id="77:255">{`✓  Sin apps – se abre en el navegador`}</p>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[16px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#6b6b6b] text-[14px] whitespace-pre" data-node-id="77:256" data-name="Frame">
            <p className="relative shrink-0" data-node-id="77:257">{`✓  Edición ilimitada hasta la boda`}</p>
            <p className="relative shrink-0" data-node-id="77:258">{`✓  Soporte por WhatsApp`}</p>
            <p className="relative shrink-0" data-node-id="77:259">{`✓  Hosting incluido 1 año`}</p>
            <p className="relative shrink-0" data-node-id="77:260">{`✓  Privacidad: sin tracking de invitados`}</p>
          </div>
          <div className="bg-[#fcfaf7] border border-[rgba(194,170,128,0.2)] border-solid content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[28px] relative rounded-[20px] shrink-0 w-[300px]" data-node-id="77:261" data-name="Custom CTA">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[18px] w-[244px]" data-node-id="77:262">
              ¿Ninguna os encaja del todo?
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] w-[244px]" data-node-id="77:263">
              Podemos adaptar cualquier colección o crear algo único para vosotros.
            </p>
            <div className="bg-[#a68c63] content-stretch flex items-center overflow-clip px-[20px] py-[12px] relative rounded-[100px] shrink-0" data-node-id="77:264" data-name="Frame">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="77:265">
                Hablemos por WhatsApp
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#fcfaf7] content-stretch flex flex-col gap-[24px] items-center justify-center overflow-clip p-[80px] relative shrink-0 w-full" data-node-id="77:266" data-name="CTA Final">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[36px] whitespace-nowrap" data-node-id="77:267">
          ¿Ya tenéis vuestra favorita?
        </p>
        <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.6] not-italic relative shrink-0 text-[#6b6b6b] text-[15px] text-center w-[500px]" data-node-id="77:268">
          Elegid la colección que os represente y empezad a diseñar vuestra invitación. También podéis hablar con nosotros si queréis algo a medida.
        </p>
        <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0" data-node-id="77:269" data-name="Frame">
          <a className="bg-[#2d2d2d] content-stretch cursor-pointer flex items-center overflow-clip px-[28px] py-[16px] relative rounded-[100px] shrink-0" data-node-id="77:270" data-name="Frame">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[15px] text-left whitespace-nowrap" data-node-id="77:271">
              Crear mi invitación
            </p>
          </a>
          <div className="border border-[rgba(45,45,45,0.2)] border-solid content-stretch flex items-center overflow-clip px-[28px] py-[16px] relative rounded-[100px] shrink-0" data-node-id="77:272" data-name="Frame">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[15px] whitespace-nowrap" data-node-id="77:273">
              Hablemos por WhatsApp
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#2d2d2d] content-stretch flex flex-col gap-[12px] items-center justify-center overflow-clip px-[80px] py-[40px] relative shrink-0 w-full" data-node-id="77:274" data-name="Footer">
        <LogoModoOscuro className="h-[37px] relative shrink-0 w-[115px]" />
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#8c8c8c] text-[12px] whitespace-nowrap" data-node-id="77:276">
          © 2027 Invitalier · Invitaciones de boda digitales con estilo propio
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[12px] whitespace-nowrap" data-node-id="77:277">
          Privacidad · Términos · Instagram · WhatsApp
        </p>
      </div>
    </div>
  );
}