const imgFlecha = "https://www.figma.com/api/mcp/asset/77e2afa0-9bdb-4ebd-9269-86075ef35b78.svg";
const imgCheckbox = "https://www.figma.com/api/mcp/asset/63fc66e5-b0d8-4b93-81f1-b9faee592749.svg";
const imgCheckbox1 = "https://www.figma.com/api/mcp/asset/2b70f92a-9e72-4474-b94f-71ce954fcd99.svg";
const imgPunto = "https://www.figma.com/api/mcp/asset/f63eb970-6f48-4858-b8d0-8ca6c568895a.svg";

type BotonProps = {
  className?: string;
  icono?: "Sí";
  texto?: string;
  tipo?: "Primario";
};

function Boton({ className, icono = "Sí", texto = "Botón", tipo = "Primario" }: BotonProps) {
  return (
    <div className={className || "bg-[var(--texto-principal-\\/-negro-carbón,#2d2d2d)] content-stretch flex gap-[8px] items-center px-[28px] py-[14px] relative rounded-[999px]"} data-node-id="5:4">
      <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] tracking-[0.35px] whitespace-nowrap" data-node-id="5:5">
        {texto}
      </p>
      <div className="relative shrink-0 size-[16px]" data-node-id="5:6" data-name="Flecha">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFlecha} />
      </div>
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

export default function ConfiguradorDesktop() {
  return (
    <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] content-stretch flex items-start relative size-full" data-node-id="28:151" data-name="Configurador –Desktop">
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="28:152" data-name="Contenido">
        <div className="content-stretch flex gap-[16px] items-center overflow-clip px-[32px] py-[16px] relative shrink-0 w-full" data-node-id="28:153" data-name="TopBar">
          <LogoModoClaro className="h-[37px] relative shrink-0 w-[115px]" />
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:155" data-name="Separador" />
          <a className="[word-break:break-word] block cursor-pointer font-['Montserrat:Medium'] font-medium leading-[0] relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] whitespace-nowrap" data-node-id="28:156">
            <p className="leading-[1.43]">← Volver a la web</p>
          </a>
        </div>
        <div className="bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] border-[var(--fondo-tarjetas-\/-crema-oscuro,#f0e8d8)] border-b border-solid content-stretch flex items-center overflow-clip px-[32px] py-[16px] relative shrink-0 w-full" data-node-id="28:157" data-name="Pasos">
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:158" data-name="Paso">
            <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:159" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--blanco-puro,white)] text-center whitespace-nowrap" data-node-id="28:160">
                1
              </p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="28:161">
              Pack
            </p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:162">
            ›
          </p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:163" data-name="Paso">
            <div className="border border-[var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:164" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] text-center whitespace-nowrap" data-node-id="28:165">
                2
              </p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="28:166">
              Estética
            </p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:167">
            ›
          </p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:168" data-name="Paso">
            <div className="border border-[var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:169" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] text-center whitespace-nowrap" data-node-id="28:170">
                3
              </p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="28:171">
              Idea
            </p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:172">
            ›
          </p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:173" data-name="Paso">
            <div className="border border-[var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:174" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] text-center whitespace-nowrap" data-node-id="28:175">
                4
              </p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="28:176">
              Secciones
            </p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:177">
            ›
          </p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:178" data-name="Paso">
            <div className="border border-[var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:179" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] text-center whitespace-nowrap" data-node-id="28:180">
                5
              </p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="28:181">
              Idiomas
            </p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:182">
            ›
          </p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:183" data-name="Paso">
            <div className="border border-[var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:184" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] text-center whitespace-nowrap" data-node-id="28:185">
                6
              </p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="28:186">
              Extras
            </p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:187">
            ›
          </p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:188" data-name="Paso">
            <div className="border border-[var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:189" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] text-center whitespace-nowrap" data-node-id="28:190">
                7
              </p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="28:191">
              Vosotros
            </p>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[normal] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:192">
            ›
          </p>
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip px-[8px] relative" data-node-id="28:193" data-name="Paso">
            <div className="border border-[var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="28:194" data-name="Checkbox">
              <p className="[word-break:break-word] font-['Montserrat:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[10px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] text-center whitespace-nowrap" data-node-id="28:195">
                8
              </p>
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--texto-secundario-\/-gris-oscuro,#6e6e6e)] whitespace-nowrap" data-node-id="28:196">
              Resumen
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-h-px overflow-clip p-[48px] relative w-full" data-node-id="28:197" data-name="Paso Pack">
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.2] relative shrink-0 text-[36px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="28:198">
            Elegid vuestro pack
          </p>
          <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[16px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] w-[min-content]" data-node-id="28:199">
            Cada pack incluye un nivel de personalización diferente. Siempre podéis añadir extras después.
          </p>
          <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:200" data-name="Packs">
            <div className="bg-[var(--fondo-principal-\/-crema-claro,#fdfaf6)] border-2 border-[var(--acento-dorado-\/-oro-base,#c5a880)] border-solid content-stretch flex gap-[24px] items-start overflow-clip px-[32px] py-[28px] relative rounded-[20px] shadow-[0px_8px_40px_0px_rgba(0,0,0,0.08)] shrink-0 w-full" data-node-id="28:201" data-name="Promesa">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px overflow-clip relative" data-node-id="28:202" data-name="Info">
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="28:203" data-name="Grupo">
                  <p className="[word-break:break-word] font-['Playfair_Display:Italic'] font-normal italic leading-[normal] relative shrink-0 text-[16px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="28:204">
                    I
                  </p>
                  <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px opacity-50 relative shrink-0 w-[24px]" data-node-id="28:205" data-name="Línea" />
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.3] relative shrink-0 text-[28px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="28:206">
                  Promesa
                </p>
                <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="28:207">
                  desde 119 €
                </p>
                <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip pt-[8px] relative shrink-0 w-full" data-node-id="28:208" data-name="Contenedor">
                  <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:209" data-name="Grupo">
                    <div className="relative shrink-0 size-[14px]" data-node-id="28:210" data-name="Checkbox">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                    </div>
                    <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="28:212">
                      Colección adaptada
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:213" data-name="Grupo">
                    <div className="relative shrink-0 size-[14px]" data-node-id="28:214" data-name="Checkbox">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                    </div>
                    <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="28:216">
                      5 secciones incluidas
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:217" data-name="Grupo">
                    <div className="relative shrink-0 size-[14px]" data-node-id="28:218" data-name="Checkbox">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                    </div>
                    <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="28:220">
                      2 idiomas
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:221" data-name="Grupo">
                    <div className="relative shrink-0 size-[14px]" data-node-id="28:222" data-name="Checkbox">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                    </div>
                    <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="28:224">
                      2 rondas de revisión
                    </p>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[20px] relative rounded-[16px] shrink-0 w-[320px]" data-node-id="28:225" data-name="Proceso">
                <p className="font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[10px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] tracking-[2px] uppercase whitespace-nowrap" data-node-id="28:226">
                  CÓMO FUNCIONA
                </p>
                <p className="font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] w-[min-content]" data-node-id="28:227">
                  Elegís una paleta de nuestra colección y la adaptamos a vuestras fotos y textos.
                </p>
              </div>
              <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[24px]" data-node-id="28:228" data-name="Check">
                <div className="relative shrink-0 size-[12px]" data-node-id="28:229" data-name="Checkbox">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox1} />
                </div>
              </div>
            </div>
            <div className="bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.3)] border-solid content-stretch flex gap-[24px] items-start overflow-clip px-[32px] py-[28px] relative rounded-[20px] shrink-0 w-full" data-node-id="28:231" data-name="Brindis">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px overflow-clip relative" data-node-id="28:232" data-name="Info">
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="28:233" data-name="Grupo">
                  <p className="[word-break:break-word] font-['Playfair_Display:Italic'] font-normal italic leading-[normal] relative shrink-0 text-[16px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="28:234">
                    II
                  </p>
                  <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px opacity-50 relative shrink-0 w-[24px]" data-node-id="28:235" data-name="Línea" />
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.3] relative shrink-0 text-[28px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="28:236">
                  Brindis
                </p>
                <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="28:237">
                  desde 199 €
                </p>
                <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip pt-[8px] relative shrink-0 w-full" data-node-id="28:238" data-name="Contenedor">
                  <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:239" data-name="Grupo">
                    <div className="relative shrink-0 size-[14px]" data-node-id="28:240" data-name="Checkbox">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                    </div>
                    <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="28:242">
                      Colección rediseñada
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:243" data-name="Grupo">
                    <div className="relative shrink-0 size-[14px]" data-node-id="28:244" data-name="Checkbox">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                    </div>
                    <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="28:246">
                      Secciones ilimitadas
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:247" data-name="Grupo">
                    <div className="relative shrink-0 size-[14px]" data-node-id="28:248" data-name="Checkbox">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                    </div>
                    <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="28:250">
                      Idiomas ilimitados
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:251" data-name="Grupo">
                    <div className="relative shrink-0 size-[14px]" data-node-id="28:252" data-name="Checkbox">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                    </div>
                    <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="28:254">
                      3 rondas de revisión
                    </p>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[20px] relative rounded-[16px] shrink-0 w-[320px]" data-node-id="28:255" data-name="Proceso">
                <p className="font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[10px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] tracking-[2px] uppercase whitespace-nowrap" data-node-id="28:256">
                  CÓMO FUNCIONA
                </p>
                <p className="font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] w-[min-content]" data-node-id="28:257">
                  Partimos de una paleta y la rediseñamos con tipografías, colores y detalles a vuestra medida.
                </p>
              </div>
            </div>
            <div className="bg-[var(--blanco-puro,white)] border border-[rgba(197,168,128,0.3)] border-solid content-stretch flex gap-[24px] items-start overflow-clip px-[32px] py-[28px] relative rounded-[20px] shrink-0 w-full" data-node-id="28:258" data-name="Gala">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px overflow-clip relative" data-node-id="28:259" data-name="Info">
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="28:260" data-name="Grupo">
                  <p className="[word-break:break-word] font-['Playfair_Display:Italic'] font-normal italic leading-[normal] relative shrink-0 text-[16px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="28:261">
                    III
                  </p>
                  <div className="bg-[var(--acento-dorado-\/-oro-base,#c5a880)] h-px opacity-50 relative shrink-0 w-[24px]" data-node-id="28:262" data-name="Línea" />
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[1.3] relative shrink-0 text-[28px] text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)] whitespace-nowrap" data-node-id="28:263">
                  Gala
                </p>
                <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] whitespace-nowrap" data-node-id="28:264">
                  desde 379 €
                </p>
                <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip pt-[8px] relative shrink-0 w-full" data-node-id="28:265" data-name="Contenedor">
                  <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:266" data-name="Grupo">
                    <div className="relative shrink-0 size-[14px]" data-node-id="28:267" data-name="Checkbox">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                    </div>
                    <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="28:269">
                      Diseño desde cero
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:270" data-name="Grupo">
                    <div className="relative shrink-0 size-[14px]" data-node-id="28:271" data-name="Checkbox">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                    </div>
                    <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="28:273">
                      Secciones ilimitadas
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:274" data-name="Grupo">
                    <div className="relative shrink-0 size-[14px]" data-node-id="28:275" data-name="Checkbox">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                    </div>
                    <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="28:277">
                      Idiomas ilimitados
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="28:278" data-name="Grupo">
                    <div className="relative shrink-0 size-[14px]" data-node-id="28:279" data-name="Checkbox">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                    </div>
                    <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[14px] text-[color:var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] whitespace-nowrap" data-node-id="28:281">
                      5 rondas de revisión
                    </p>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] bg-[var(--fondo-secciones-\/-crema-medio,#f8f4ee)] content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[20px] relative rounded-[16px] shrink-0 w-[320px]" data-node-id="28:282" data-name="Proceso">
                <p className="font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[10px] text-[color:var(--dorado-oscuro-\/-logo-y-acentos,#86693d)] tracking-[2px] uppercase whitespace-nowrap" data-node-id="28:283">
                  CÓMO FUNCIONA
                </p>
                <p className="font-['Montserrat:Light'] font-light leading-[1.62] min-w-full relative shrink-0 text-[14px] text-[color:var(--texto-cuerpo-\/-carbón-medio,#5a5a5a)] w-[min-content]" data-node-id="28:284">
                  Diseñamos vuestra invitación desde una página en blanco, con un estilo completamente vuestro.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="28:285" data-name="Navegación">
            <Boton className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch cursor-pointer flex gap-[8px] items-center px-[28px] py-[14px] relative rounded-[999px] shrink-0" texto="Continuar" />
          </div>
        </div>
      </div>
      <div className="bg-[var(--texto-principal-\/-negro-carbón,#2d2d2d)] content-stretch flex flex-col gap-[24px] h-full items-start overflow-clip p-[32px] relative shrink-0 w-[380px]" data-node-id="28:287" data-name="Pedido">
        <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] text-[color:var(--acento-dorado-\/-oro-base,#c5a880)] tracking-[2.4px] uppercase whitespace-nowrap" data-node-id="28:288">
          VUESTRO PEDIDO
        </p>
        <div className="border-[var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] border-b border-solid content-stretch flex gap-[8px] items-start overflow-clip pb-[12px] pt-[4px] relative shrink-0 w-full" data-node-id="28:289" data-name="Pack">
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:290">
            Pack
          </p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:291" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:292">
            Promesa
          </p>
        </div>
        <div className="border-[var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] border-b border-solid content-stretch flex gap-[8px] items-start overflow-clip pb-[12px] pt-[4px] relative shrink-0 w-full" data-node-id="28:293" data-name="Estética">
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:294">
            Estética
          </p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:295" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:296">
            —
          </p>
        </div>
        <div className="border-[var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] border-b border-solid content-stretch flex gap-[8px] items-start overflow-clip pb-[12px] pt-[4px] relative shrink-0 w-full" data-node-id="28:297" data-name="Idea">
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:298">
            Idea
          </p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:299" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:300">
            —
          </p>
        </div>
        <div className="border-[var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] border-b border-solid content-stretch flex gap-[8px] items-start overflow-clip pb-[12px] pt-[4px] relative shrink-0 w-full" data-node-id="28:301" data-name="Secciones">
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:302">
            Secciones
          </p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:303" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:304">
            —
          </p>
        </div>
        <div className="border-[var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] border-b border-solid content-stretch flex gap-[8px] items-start overflow-clip pb-[12px] pt-[4px] relative shrink-0 w-full" data-node-id="28:305" data-name="Idiomas">
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:306">
            Idiomas
          </p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:307" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:308">
            —
          </p>
        </div>
        <div className="border-[var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] border-b border-solid content-stretch flex gap-[8px] items-start overflow-clip pb-[12px] pt-[4px] relative shrink-0 w-full" data-node-id="28:309" data-name="Extras">
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:310">
            Extras
          </p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:311" data-name="Separador" />
          <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:312">
            —
          </p>
        </div>
        <div className="content-stretch flex gap-[8px] items-start overflow-clip pt-[8px] relative shrink-0 w-full" data-node-id="28:313" data-name="Total">
          <p className="[word-break:break-word] font-['Montserrat:Medium'] font-medium leading-[1.43] relative shrink-0 text-[14px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:314">
            Total
          </p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="28:315" data-name="Separador" />
          <p className="[word-break:break-word] font-['Playfair_Display:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[28px] text-[color:var(--acento-dorado-\/-oro-base,#c5a880)] whitespace-nowrap" data-node-id="28:316">
            119 €
          </p>
        </div>
        <p className="[word-break:break-word] font-['Montserrat:Light'] font-light leading-[1.62] relative shrink-0 text-[12px] text-[color:var(--bordes-y-líneas-\/-gris-medio,#a8a8a8)] whitespace-nowrap" data-node-id="28:317">
          IVA incluido · Pago único
        </p>
        <div className="border-[var(--texto-títulos-\/-carbón-oscuro,#3d3d3d)] border-solid border-t content-stretch flex flex-col gap-[12px] items-start overflow-clip pt-[20px] relative shrink-0 w-full" data-node-id="28:318" data-name="Confianza">
          <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" data-node-id="28:319" data-name="Grupo">
            <div className="relative shrink-0 size-[6px]" data-node-id="28:320" data-name="Punto">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPunto} />
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] opacity-70 relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:321">
              Pago seguro con Stripe
            </p>
          </div>
          <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" data-node-id="28:322" data-name="Grupo">
            <div className="relative shrink-0 size-[6px]" data-node-id="28:323" data-name="Punto">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPunto} />
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] opacity-70 relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:324">
              Garantía de propuesta
            </p>
          </div>
          <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" data-node-id="28:325" data-name="Grupo">
            <div className="relative shrink-0 size-[6px]" data-node-id="28:326" data-name="Punto">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPunto} />
            </div>
            <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1.5] opacity-70 relative shrink-0 text-[12px] text-[color:var(--fondo-secciones-\/-crema-medio,#f8f4ee)] whitespace-nowrap" data-node-id="28:327">
              Soporte por WhatsApp
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
