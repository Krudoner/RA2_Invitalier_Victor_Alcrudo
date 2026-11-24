const imgPantalla = "https://www.figma.com/api/mcp/asset/d77d5555-6535-44e6-b048-8db4b0e0a039.png";
const imgPantalla1 = "https://www.figma.com/api/mcp/asset/4f2ca232-9347-4dda-84d7-e3bd8dea10e5.png";
const imgPantalla2 = "https://www.figma.com/api/mcp/asset/d88085ce-989b-4bb3-af7d-98f8a300767c.png";
const imgPantalla3 = "https://www.figma.com/api/mcp/asset/d3d3ee75-f95b-46fb-abb0-c28b4bb5f28a.png";
const imgPantalla4 = "https://www.figma.com/api/mcp/asset/ba2df3d2-9395-4ca8-8b87-8c136f85f3fe.png";
const imgPantalla5 = "https://www.figma.com/api/mcp/asset/eb43bbfa-b2ed-422e-8c7f-491e76207644.png";
const imgPantalla6 = "https://www.figma.com/api/mcp/asset/dbf6c3c5-28cf-48bf-9d2b-a818aa1786ac.png";
const imgPantalla7 = "https://www.figma.com/api/mcp/asset/f0e6dea5-295d-4506-a6f8-674162a327bf.png";
const imgPantalla8 = "https://www.figma.com/api/mcp/asset/c2e1c19e-70c9-4d03-b4ca-36a061a937ee.png";
const imgPantalla9 = "https://www.figma.com/api/mcp/asset/205c7b7e-9908-4dd3-8b52-8615bad8c8a8.png";
const imgPantalla10 = "https://www.figma.com/api/mcp/asset/a962bf4f-e756-462e-9489-cd3f3d61ac4b.png";
const imgPantalla11 = "https://www.figma.com/api/mcp/asset/7ed4f7f9-651a-405a-8952-0aa624992403.png";
const imgPantalla12 = "https://www.figma.com/api/mcp/asset/5c5ac45c-c0e7-4fb8-8214-9defc4eb6384.png";
const imgPantalla13 = "https://www.figma.com/api/mcp/asset/e64f212c-7499-4600-87a5-a373d3755cd6.png";
const imgPantalla14 = "https://www.figma.com/api/mcp/asset/611c3a28-94ef-47d0-855f-407245a9abbc.png";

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

export default function ColeccionesMovil() {
  return (
    <div className="bg-[#f8f4ee] content-stretch flex flex-col items-start relative size-full" data-node-id="81:205" data-name="Colecciones – Móvil">
      <div className="bg-[rgba(248,244,238,0.95)] content-stretch flex h-[56px] items-center overflow-clip px-[20px] py-[16px] relative shrink-0 w-full" data-node-id="81:206" data-name="Header">
        <LogoModoClaro className="h-[37px] relative shrink-0 w-[115px]" />
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="81:208" data-name="Frame" />
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[20px] whitespace-nowrap" data-node-id="81:209">
          ☰
        </p>
      </div>
      <div className="bg-[#f8f4ee] content-stretch flex flex-col gap-[20px] items-center justify-center overflow-clip pb-[40px] pt-[48px] px-[24px] relative shrink-0 w-full" data-node-id="81:210" data-name="Hero">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="81:211" data-name="Frame">
          <div className="bg-[#c2aa80] h-px relative shrink-0 w-[20px]" data-node-id="81:212" data-name="Rectangle" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[10px] tracking-[2px] whitespace-nowrap" data-node-id="81:213">
            COLECCIONES 2027
          </p>
          <div className="bg-[#c2aa80] h-px relative shrink-0 w-[20px]" data-node-id="81:214" data-name="Rectangle" />
        </div>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#2d2d2d] text-[28px] text-center w-[342px]" data-node-id="81:215">
          Invitaciones de boda digitales con estilo propio
        </p>
        <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.6] not-italic relative shrink-0 text-[#6b6b6b] text-[14px] text-center w-[342px]" data-node-id="81:216">
          Cada colección es un diseño completo, pensado para un tipo de boda, y llega en varias paletas de color.
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:217">
          5 colecciones · 23 paletas · Demo en vivo
        </p>
      </div>
      <div className="[word-break:break-word] bg-[#f8f4ee] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip pb-[32px] px-[20px] relative shrink-0 w-full whitespace-nowrap" data-node-id="81:218" data-name="Índice">
        <div className="content-stretch flex gap-[12px] items-center overflow-clip px-[16px] py-[14px] relative shrink-0 w-full" data-node-id="81:219" data-name="Frame">
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a68c63] text-[12px]" data-node-id="81:220">
            01
          </p>
          <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[15px]" data-node-id="81:221">
            Clásica
          </p>
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b6b6b] text-[12px]" data-node-id="81:222">
            Filigrana en oro
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip px-[16px] py-[14px] relative shrink-0 w-full" data-node-id="81:223" data-name="Frame">
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a68c63] text-[12px]" data-node-id="81:224">
            02
          </p>
          <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[15px]" data-node-id="81:225">
            Editorial
          </p>
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b6b6b] text-[12px]" data-node-id="81:226">
            Lujo silencioso
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip px-[16px] py-[14px] relative shrink-0 w-full" data-node-id="81:227" data-name="Frame">
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a68c63] text-[12px]" data-node-id="81:228">
            03
          </p>
          <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[15px]" data-node-id="81:229">
            Moderna
          </p>
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b6b6b] text-[12px]" data-node-id="81:230">
            Vanguardia
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip px-[16px] py-[14px] relative shrink-0 w-full" data-node-id="81:231" data-name="Frame">
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a68c63] text-[12px]" data-node-id="81:232">
            04
          </p>
          <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[15px]" data-node-id="81:233">
            Mediterránea
          </p>
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b6b6b] text-[12px]" data-node-id="81:234">
            Luz y olivos
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip px-[16px] py-[14px] relative shrink-0 w-full" data-node-id="81:235" data-name="Frame">
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a68c63] text-[12px]" data-node-id="81:236">
            05
          </p>
          <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[15px]" data-node-id="81:237">
            Nocturna
          </p>
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b6b6b] text-[12px]" data-node-id="81:238">
            Art déco
          </p>
        </div>
      </div>
      <div className="bg-[#fcfaf7] content-stretch flex flex-col gap-[20px] items-center justify-center overflow-clip px-[24px] py-[48px] relative shrink-0 w-full" data-node-id="81:239" data-name="Col 01 – Clásica">
        <div className="h-[326px] relative shrink-0 w-[438px]" data-node-id="90:240" data-name="Componente - Colecciones">
          <div className="absolute flex h-[296.752px] items-center justify-center left-[221.78px] top-[14px] w-[165.812px]" data-node-id="90:241">
            <div className="flex-none rotate-12">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Lucía">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:242" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[296.752px] items-center justify-center left-[55px] top-[15.13px] w-[165.812px]" data-node-id="90:243">
            <div className="-rotate-12 flex-none">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Clara">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:244" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla1} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#1a1a1a] h-[280px] left-[166px] overflow-clip rounded-[20px] top-[14px] w-[110px]" data-node-id="90:245" data-name="Teléfono Valeria">
            <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:246" data-name="pantalla">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla2} />
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-end not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="81:242" data-name="Frame">
          <p className="font-['Inter:Light'] font-light leading-none relative shrink-0 text-[36px] text-[rgba(194,170,128,0.4)]" data-node-id="81:243">
            01
          </p>
          <div className="content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0" data-node-id="81:244" data-name="Frame">
            <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#a68c63] text-[10px] tracking-[2px]" data-node-id="81:245">
              Colección
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[22px]" data-node-id="81:246">
              Clásica
            </p>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[13px] whitespace-nowrap" data-node-id="81:247">
          Un libro de los de antes.
        </p>
        <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.6] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] w-[342px]" data-node-id="81:248">
          Letras con alma, ornamentos sutiles y equilibrio que recuerda a la papelería de toda la vida.
        </p>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[12px] whitespace-nowrap" data-node-id="81:249">
          Ideal para
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:250">
          → Fincas, cortijos, salones con historia
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:251">
          → Parejas que valoran lo sobrio
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:252">
          → Ceremonias religiosas o de protocolo
        </p>
        <div className="bg-[#2d2d2d] content-stretch flex items-center justify-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="81:253" data-name="Frame">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[13px] whitespace-nowrap" data-node-id="81:254">
            Crear con Clásica
          </p>
        </div>
      </div>
      <div className="bg-[#f3efe9] content-stretch flex flex-col gap-[20px] items-center overflow-clip px-[24px] py-[48px] relative shrink-0 w-full" data-node-id="81:255" data-name="Col 02 – Editorial">
        <div className="h-[326px] relative shrink-0 w-[432px]" data-node-id="90:247" data-name="Componente - Colecciones">
          <div className="absolute flex h-[296.752px] items-center justify-center left-[221.78px] top-[14px] w-[165.812px]" data-node-id="90:248">
            <div className="flex-none rotate-12">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Lucía">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:249" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla3} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[296.752px] items-center justify-center left-[55px] top-[15.13px] w-[165.812px]" data-node-id="90:250">
            <div className="-rotate-12 flex-none">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Clara">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:251" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla4} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#1a1a1a] h-[280px] left-[166px] overflow-clip rounded-[20px] top-[14px] w-[110px]" data-node-id="90:252" data-name="Teléfono Valeria">
            <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:253" data-name="pantalla">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla5} />
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-end not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="81:258" data-name="Frame">
          <p className="font-['Inter:Light'] font-light leading-none relative shrink-0 text-[36px] text-[rgba(194,170,128,0.4)]" data-node-id="81:259">
            02
          </p>
          <div className="content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0" data-node-id="81:260" data-name="Frame">
            <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#a68c63] text-[10px] tracking-[2px]" data-node-id="81:261">
              Colección
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[22px]" data-node-id="81:262">
              Editorial
            </p>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[13px] whitespace-nowrap" data-node-id="81:263">
          Revista de alta gama.
        </p>
        <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.6] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] w-[342px]" data-node-id="81:264">
          Tipografía grande, márgenes amplios y jerarquía visual marcada. Buen gusto sin ornamentos.
        </p>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[12px] whitespace-nowrap" data-node-id="81:265">
          Ideal para
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:266">
          → Bodas urbanas, lofts, boutique
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:267">
          → Parejas creativas
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:268">
          → Ambientes minimalistas
        </p>
        <div className="bg-[#2d2d2d] content-stretch flex items-center justify-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="81:269" data-name="Frame">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[13px] whitespace-nowrap" data-node-id="81:270">
            Crear con Editorial
          </p>
        </div>
      </div>
      <div className="bg-[#fcfaf7] content-stretch flex flex-col gap-[20px] items-center overflow-clip px-[24px] py-[48px] relative shrink-0 w-full" data-node-id="81:271" data-name="Col 03 – Moderna">
        <div className="h-[326px] relative shrink-0 w-[452px]" data-node-id="90:254" data-name="Componente - Colecciones">
          <div className="absolute flex h-[296.752px] items-center justify-center left-[221.78px] top-[14px] w-[165.812px]" data-node-id="90:255">
            <div className="flex-none rotate-12">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Lucía">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:256" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla6} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[296.752px] items-center justify-center left-[55px] top-[15.13px] w-[165.812px]" data-node-id="90:257">
            <div className="-rotate-12 flex-none">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Clara">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:258" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla7} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#1a1a1a] h-[280px] left-[166px] overflow-clip rounded-[20px] top-[14px] w-[110px]" data-node-id="90:259" data-name="Teléfono Valeria">
            <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:260" data-name="pantalla">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla8} />
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-end not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="81:274" data-name="Frame">
          <p className="font-['Inter:Light'] font-light leading-none relative shrink-0 text-[36px] text-[rgba(194,170,128,0.4)]" data-node-id="81:275">
            03
          </p>
          <div className="content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0" data-node-id="81:276" data-name="Frame">
            <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#a68c63] text-[10px] tracking-[2px]" data-node-id="81:277">
              Colección
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[22px]" data-node-id="81:278">
              Moderna
            </p>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[13px] whitespace-nowrap" data-node-id="81:279">
          Block color. Vanguardia.
        </p>
        <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.6] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] w-[342px]" data-node-id="81:280">
          Bloques de color vivo, sans-serif y composiciones asimétricas. Fresca y atrevida.
        </p>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[12px] whitespace-nowrap" data-node-id="81:281">
          Ideal para
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:282">
          → Bodas al aire libre
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:283">
          → Parejas jóvenes
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:284">
          → Celebraciones informales con estilo
        </p>
        <div className="bg-[#2d2d2d] content-stretch flex items-center justify-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="81:285" data-name="Frame">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[13px] whitespace-nowrap" data-node-id="81:286">
            Crear con Moderna
          </p>
        </div>
      </div>
      <div className="bg-[#f3efe9] content-stretch flex flex-col gap-[20px] items-center overflow-clip px-[24px] py-[48px] relative shrink-0 w-full" data-node-id="81:287" data-name="Col 04 – Mediterránea">
        <div className="h-[308px] relative shrink-0 w-[448px]" data-node-id="90:261" data-name="Componente - Colecciones">
          <div className="absolute flex h-[296.752px] items-center justify-center left-[221.78px] top-[14px] w-[165.812px]" data-node-id="90:262">
            <div className="flex-none rotate-12">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Lucía">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:263" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla9} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[296.752px] items-center justify-center left-[55px] top-[15.13px] w-[165.812px]" data-node-id="90:264">
            <div className="-rotate-12 flex-none">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Clara">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:265" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla10} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#1a1a1a] h-[280px] left-[166px] overflow-clip rounded-[20px] top-[14px] w-[110px]" data-node-id="90:266" data-name="Teléfono Valeria">
            <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:267" data-name="pantalla">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla11} />
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-end not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="81:290" data-name="Frame">
          <p className="font-['Inter:Light'] font-light leading-none relative shrink-0 text-[36px] text-[rgba(194,170,128,0.4)]" data-node-id="81:291">
            04
          </p>
          <div className="content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0" data-node-id="81:292" data-name="Frame">
            <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#a68c63] text-[10px] tracking-[2px]" data-node-id="81:293">
              Colección
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[22px]" data-node-id="81:294">
              Mediterránea
            </p>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[13px] whitespace-nowrap" data-node-id="81:295">
          Luz, mar y olivos.
        </p>
        <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.6] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] w-[342px]" data-node-id="81:296">
          Líneas orgánicas, ilustraciones botánicas y un aire de naturalidad junto al mar.
        </p>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[12px] whitespace-nowrap" data-node-id="81:297">
          Ideal para
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:298">
          → Junto al mar, masías, viñedos
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:299">
          → Amantes de la naturaleza
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:300">
          → Ceremonias relajadas
        </p>
        <div className="bg-[#2d2d2d] content-stretch flex items-center justify-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="81:301" data-name="Frame">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[13px] whitespace-nowrap" data-node-id="81:302">
            Crear con Mediterránea
          </p>
        </div>
      </div>
      <div className="bg-[#fcfaf7] content-stretch flex flex-col gap-[20px] items-center overflow-clip px-[24px] py-[48px] relative shrink-0 w-full" data-node-id="81:303" data-name="Col 05 – Nocturna">
        <div className="h-[326px] relative shrink-0 w-[434px]" data-node-id="90:268" data-name="Componente - Colecciones">
          <div className="absolute flex h-[296.752px] items-center justify-center left-[221.78px] top-[14px] w-[165.812px]" data-node-id="90:269">
            <div className="flex-none rotate-12">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Lucía">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:270" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla12} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[296.752px] items-center justify-center left-[55px] top-[15.13px] w-[165.812px]" data-node-id="90:271">
            <div className="-rotate-12 flex-none">
              <div className="bg-[#1a1a1a] h-[280px] overflow-clip relative rounded-[20px] w-[110px]" data-name="Teléfono Clara">
                <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:272" data-name="pantalla">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla13} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#1a1a1a] h-[280px] left-[166px] overflow-clip rounded-[20px] top-[14px] w-[110px]" data-node-id="90:273" data-name="Teléfono Valeria">
            <div className="absolute h-[263px] left-[4px] rounded-[14px] top-[12px] w-[102px]" data-node-id="90:274" data-name="pantalla">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgPantalla14} />
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-end not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="81:306" data-name="Frame">
          <p className="font-['Inter:Light'] font-light leading-none relative shrink-0 text-[36px] text-[rgba(194,170,128,0.4)]" data-node-id="81:307">
            05
          </p>
          <div className="content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0" data-node-id="81:308" data-name="Frame">
            <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#a68c63] text-[10px] tracking-[2px]" data-node-id="81:309">
              Colección
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#2d2d2d] text-[22px]" data-node-id="81:310">
              Nocturna
            </p>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[13px] whitespace-nowrap" data-node-id="81:311">
          Gala de noche. Glamour.
        </p>
        <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.6] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] w-[342px]" data-node-id="81:312">
          Fondos oscuros, acentos dorados y tipografía art déco. Sofisticación que eleva.
        </p>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[12px] whitespace-nowrap" data-node-id="81:313">
          Ideal para
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:314">
          → Bodas de noche, galas
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:315">
          → Gusto por lo sofisticado
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] whitespace-nowrap" data-node-id="81:316">
          → Salones, palacios, rooftops
        </p>
        <div className="bg-[#2d2d2d] content-stretch flex items-center justify-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="81:317" data-name="Frame">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[13px] whitespace-nowrap" data-node-id="81:318">
            Crear con Nocturna
          </p>
        </div>
      </div>
      <div className="bg-[#2d2d2d] content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip px-[24px] py-[60px] relative shrink-0 w-full" data-node-id="82:205" data-name="Packs">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[24px] text-center whitespace-nowrap" data-node-id="82:206">
          Elige tu pack
        </p>
        <div className="bg-[#383838] content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[24px] py-[28px] relative rounded-[20px] shrink-0 w-[342px]" data-node-id="82:207" data-name="Pack Promesa">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[18px] whitespace-nowrap" data-node-id="82:208">
            Promesa
          </p>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[32px] whitespace-nowrap" data-node-id="82:209">
            119 €
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#a6a6a6] text-[12px] whitespace-nowrap" data-node-id="82:210">
            Lo esencial para empezar
          </p>
          <div className="bg-[rgba(102,102,102,0.3)] h-px relative shrink-0 w-[294px]" data-node-id="82:211" data-name="Rectangle" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:212">{`✓  1 colección + 1 paleta`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:213">{`✓  Texto personalizado`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:214">{`✓  Enlace para compartir`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:215">{`✓  Responsive móvil`}</p>
          <div className="border border-[rgba(248,244,238,0.3)] border-solid content-stretch flex h-[44px] items-center justify-center overflow-clip py-[12px] relative rounded-[100px] shrink-0 w-full" data-node-id="82:216" data-name="Frame">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[13px] whitespace-nowrap" data-node-id="82:217">
              Elegir Promesa
            </p>
          </div>
        </div>
        <div className="bg-gradient-to-b border border-[rgba(194,170,128,0.3)] border-solid content-stretch flex flex-col from-[#403d38] gap-[16px] items-start overflow-clip px-[24px] py-[28px] relative rounded-[20px] shrink-0 to-[#594d38] w-[342px]" data-node-id="82:218" data-name="Pack Brindis">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[18px] whitespace-nowrap" data-node-id="82:219">
            Brindis
          </p>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c2aa80] text-[32px] whitespace-nowrap" data-node-id="82:220">
            199 €
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#a6a6a6] text-[12px] whitespace-nowrap" data-node-id="82:221">
            El más elegido
          </p>
          <div className="bg-[rgba(102,102,102,0.3)] h-px relative shrink-0 w-[294px]" data-node-id="82:222" data-name="Rectangle" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:223">{`✓  Todo lo de Promesa`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:224">{`✓  Confirmación de asistencia`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:225">{`✓  Mapa interactivo`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:226">{`✓  Cuenta atrás`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:227">{`✓  Galería de fotos`}</p>
          <div className="bg-[#c2aa80] content-stretch flex h-[44px] items-center justify-center overflow-clip py-[12px] relative rounded-[100px] shrink-0 w-full" data-node-id="82:228" data-name="Frame">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[13px] whitespace-nowrap" data-node-id="82:229">
              Elegir Brindis
            </p>
          </div>
        </div>
        <div className="bg-[#383838] content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[24px] py-[28px] relative rounded-[20px] shrink-0 w-[342px]" data-node-id="82:230" data-name="Pack Gala">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[18px] whitespace-nowrap" data-node-id="82:231">
            Gala
          </p>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[32px] whitespace-nowrap" data-node-id="82:232">
            379 €
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#a6a6a6] text-[12px] whitespace-nowrap" data-node-id="82:233">
            La experiencia completa
          </p>
          <div className="bg-[rgba(102,102,102,0.3)] h-px relative shrink-0 w-[294px]" data-node-id="82:234" data-name="Rectangle" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:235">{`✓  Todo lo de Brindis`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:236">{`✓  Mesa y menú`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:237">{`✓  Lista de reproducción`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:238">{`✓  Libro de firmas`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:239">{`✓  Dominio propio`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#ccc] text-[12px] whitespace-pre" data-node-id="82:240">{`✓  Soporte prioritario`}</p>
          <div className="border border-[rgba(248,244,238,0.3)] border-solid content-stretch flex h-[44px] items-center justify-center overflow-clip py-[12px] relative rounded-[100px] shrink-0 w-full" data-node-id="82:241" data-name="Frame">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[13px] whitespace-nowrap" data-node-id="82:242">
              Elegir Gala
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#f8f4ee] content-stretch flex flex-col gap-[20px] items-start overflow-clip px-[24px] py-[48px] relative shrink-0 w-full" data-node-id="82:243" data-name="Incluido">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[20px] whitespace-nowrap" data-node-id="82:244">
          Incluido en todos los packs
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="82:245">{`✓  Diseño 100% responsive`}</p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="82:246">{`✓  Enlace personalizable`}</p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="82:247">{`✓  Carga ultrarrápida`}</p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="82:248">{`✓  Sin apps – se abre en el navegador`}</p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="82:249">{`✓  Edición ilimitada hasta la boda`}</p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="82:250">{`✓  Soporte por WhatsApp`}</p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="82:251">{`✓  Hosting incluido 1 año`}</p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] whitespace-pre" data-node-id="82:252">{`✓  Privacidad: sin tracking`}</p>
        <div className="bg-[#fcfaf7] border border-[rgba(194,170,128,0.2)] border-solid content-stretch flex flex-col gap-[12px] items-start overflow-clip px-[20px] py-[24px] relative rounded-[16px] shrink-0 w-[342px]" data-node-id="82:253" data-name="Custom CTA">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] w-[302px]" data-node-id="82:254">
            ¿Ninguna os encaja del todo?
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[#6b6b6b] text-[12px] w-[302px]" data-node-id="82:255">
            Podemos adaptar cualquier colección o crear algo único para vosotros.
          </p>
          <div className="bg-[#a68c63] content-stretch flex items-center overflow-clip px-[16px] py-[10px] relative rounded-[100px] shrink-0" data-node-id="82:256" data-name="Frame">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="82:257">
              Hablemos por WhatsApp
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#fcfaf7] content-stretch flex flex-col gap-[20px] items-center justify-center overflow-clip px-[24px] py-[48px] relative shrink-0 w-full" data-node-id="82:258" data-name="CTA Final">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[22px] text-center whitespace-nowrap" data-node-id="82:259">
          ¿Ya tenéis vuestra favorita?
        </p>
        <p className="[word-break:break-word] font-['Inter:Light'] font-light leading-[1.6] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] text-center w-[342px]" data-node-id="82:260">
          Elegid la colección que os represente y empezad a diseñar vuestra invitación.
        </p>
        <div className="content-stretch flex flex-col gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="82:261" data-name="Frame">
          <div className="bg-[#2d2d2d] content-stretch flex items-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="82:262" data-name="Frame">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#f8f4ee] text-[14px] whitespace-nowrap" data-node-id="82:263">
              Crear mi invitación
            </p>
          </div>
          <div className="border border-[rgba(45,45,45,0.2)] border-solid content-stretch flex items-center overflow-clip px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-node-id="82:264" data-name="Frame">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#2d2d2d] text-[14px] whitespace-nowrap" data-node-id="82:265">
              Hablemos por WhatsApp
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#2d2d2d] content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip px-[24px] py-[32px] relative shrink-0 w-full" data-node-id="82:266" data-name="Footer">
        <LogoModoOscuro className="h-[37px] relative shrink-0 w-[115px]" />
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#8c8c8c] text-[11px] whitespace-nowrap" data-node-id="82:268">
          © 2027 Invitalier
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#a68c63] text-[11px] whitespace-nowrap" data-node-id="82:269">
          Privacidad · Términos · Instagram
        </p>
      </div>
    </div>
  );
}