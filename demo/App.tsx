import React, { memo } from "react";
import {
  ASCIINav,
  ASCIIHero,
  ASCIIDivider,
  ASCIIBorder,
  ASCIIBox,
  ASCIICursor,
  ASCIITag,
  ASCIINumberLabel,
  ASCIIComment,
  ASCIIProgress,
  ASCIIProgressGroup,
  ASCIIBarChart,
  ASCIIStatBox,
  ASCIIPrompt,
  ASCIIFooter,
  ASCIICard,
  ASCIICardGrid,
  ASCIICardNumber,
  ASCIICardTitle,
  ASCIICardSubtitle,
  ASCIICardDescription,
  ASCIICardTags,
  ASCIITechIcon,
  ASCIITechStack,
  ASCIIContact,
  ASCIIContactItem,
  ASCIIAbout,
  ASCIIArtText,
  ASCIIDotArt,
  ASCIIPortrait,
  ASCIIOrbitalRings,
  ASCIIFloatingPanels,
  ASCIILine,
  ASCIICorner,
  ASCIILogoBox,
  ASCIILogoCard,
  ASCIILogoGrid,
  ASCIIResearchLogs,
  ASCIICaseStudy,
  ASCIILiveMetrics,
  ASCIIContactTerminal,
  ASCIIFrame,
  ASCIIRevealSection,
  ASCIIPieChart,
  ASCIIBarChartV,
  ASCIIAreaChart,
  ASCIILineChart,
  ASCIIButton,
  ASCIIButtonGroup,
  ASCIIInput,
  ASCIITextarea,
  ASCIIInputGroup,
  ASCIICheckbox,
  ASCIISwitch,
  ASCIIRadioGroup,
  ASCIIRadioGroupItem,
  ASCIITabs,
  ASCIITabsList,
  ASCIITabsTrigger,
  ASCIITabsContent,
  ASCIITable,
  ASCIITableHeader,
  ASCIITableBody,
  ASCIITableRow,
  ASCIITableHead,
  ASCIITableCell,
  ASCIITableCaption,
  ASCIIDataTable,
  ASCIIAccordion,
  ASCIIAccordionItem,
  ASCIIAccordionTrigger,
  ASCIIAccordionContent,
  ASCIICollapsible,
  ASCIICollapsibleTrigger,
  ASCIICollapsibleContent,
  ASCIIAlert,
  ASCIIAlertTitle,
  ASCIIAlertDescription,
  ASCIISkeleton,
  ASCIISpinner,
  ToastProvider,
  useToast,
  ASCIIDialog,
  ASCIIDialogTrigger,
  ASCIIDialogContent,
  ASCIIDialogClose,
  ASCIIAlertDialog,
  ASCIIAlertDialogTrigger,
  ASCIIAlertDialogContent,
  ASCIISheet,
  ASCIISheetTrigger,
  ASCIISheetContent,
  ASCIIBreadcrumb,
  ASCIIBreadcrumbItem,
  ASCIIBreadcrumbSeparator,
  ASCIISelect,
  ASCIISelectTrigger,
  ASCIISelectContent,
  ASCIISelectItem,
  ASCIISlider,
} from "ascii-ui";

// ─── Scanlines overlay ──────────────────────────────────────
const Scanlines = memo(function Scanlines() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 au-scanlines z-[100]" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 au-noise z-[101]" aria-hidden="true" />
    </>
  );
});

// ─── Code Highlighter ───────────────────────────────────────
function highlightCode(code: string) {
  let escaped = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const rules = [
    { name: "comment", regex: /\/\/.*/ },
    { name: "string", regex: /"[^"]*"|'[^']*'/ },
    { name: "keyword", regex: /\b(?:import|from|const|let|var|function|return|export|default|useToast|useState)\b/ },
    { name: "tag-comp", regex: /&lt;\/?[A-Z][a-zA-Z0-9_]*/ },
    { name: "tag-html", regex: /&lt;\/?[a-z][a-zA-Z0-9_]*/ },
    { name: "tag-close", regex: /&gt;/ },
    { name: "attr", regex: /\b[a-zA-Z_][a-zA-Z0-9_\-]*(?=\s*=)/ },
    { name: "number", regex: /\b(?:[0-9]+|true|false)\b/ }
  ];

  const combinedRegex = new RegExp(
    rules.map(r => `(${r.regex.source})`).join("|"),
    "g"
  );

  const highlighted = escaped.replace(combinedRegex, (match, ...args) => {
    const index = args.slice(0, rules.length).findIndex(g => g === match);
    if (index === -1) return match;

    const ruleName = rules[index].name;
    switch (ruleName) {
      case "comment":
        return `<span class="text-au-muted/60 font-normal italic">${match}</span>`;
      case "string":
        return `<span class="text-emerald-400">${match}</span>`;
      case "keyword":
        return `<span class="text-purple-400 font-semibold">${match}</span>`;
      case "tag-comp":
        return `<span class="text-cyan-400 font-bold">${match}</span>`;
      case "tag-html":
        return `<span class="text-teal-500 font-medium">${match}</span>`;
      case "tag-close":
        return `<span class="text-cyan-400 font-bold">${match}</span>`;
      case "attr":
        return `<span class="text-amber-400/90">${match}</span>`;
      case "number":
        return `<span class="text-orange-400">${match}</span>`;
      default:
        return match;
    }
  });

  return <code dangerouslySetInnerHTML={{ __html: highlighted }} />;
}

// ─── Code Preview Container ──────────────────────────────────
interface CodePreviewProps {
  title: string;
  code: string;
  children: React.ReactNode;
}

export function CodePreview({ title, code, children }: CodePreviewProps) {
  const [activeTab, setActiveTab] = React.useState<"preview" | "code">("preview");
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border border-dashed border-au-line/20 rounded bg-au-surface/20 flex flex-col overflow-hidden mb-6">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between border-b border-dashed border-au-line/20 px-4 py-2 bg-au-bg/60 text-xs font-mono gap-2">
        <div className="flex items-center gap-2">
          <span className="text-au-accent/70 font-bold">[■]</span>
          <span className="text-au-fg font-bold tracking-wider uppercase">{title}</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Preview / Code Tab Triggers */}
          <div className="flex items-center border border-dashed border-au-line/30 rounded bg-au-bg overflow-hidden p-0.5">
            <button
              onClick={() => setActiveTab("preview")}
              className={`px-3 py-1 cursor-pointer select-none rounded-sm transition-all text-[11px] font-mono font-bold ${activeTab === "preview"
                ? "bg-au-line/15 text-au-fg"
                : "text-au-muted hover:text-au-fg"
                }`}
            >
              PREVIEW
            </button>
            <button
              onClick={() => setActiveTab("code")}
              className={`px-3 py-1 cursor-pointer select-none rounded-sm transition-all text-[11px] font-mono font-bold ${activeTab === "code"
                ? "bg-au-line/15 text-au-fg"
                : "text-au-muted hover:text-au-fg"
                }`}
            >
              CODE
            </button>
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="px-2.5 py-1.5 border border-dashed border-au-line/30 rounded bg-au-bg text-au-muted hover:text-au-fg hover:border-au-line/60 transition-all cursor-pointer font-mono text-[10px] uppercase font-bold"
          >
            {copied ? "[✓] COPIED" : "[→] COPY"}
          </button>
        </div>
      </div>

      {/* Content panel */}
      <div className="p-6 flex-1 min-h-[100px] flex flex-col justify-center bg-au-surface/5">
        {activeTab === "preview" ? (
          <div className="w-full animate-au-reveal">{children}</div>
        ) : (
          <div className="w-full overflow-x-auto font-mono text-xs leading-relaxed text-au-fg bg-au-bg/40 p-4 border border-dashed border-au-line/10 rounded max-h-[350px] scrollbar-thin">
            <pre className="whitespace-pre">{highlightCode(code)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Section helper ─────────────────────────────────────────
function Section({ id, label, children }: { id?: string; label: string; children: React.ReactNode }) {
  return (
    <ASCIIRevealSection className="px-6 py-16 border-t border-dashed border-au-line/10">
      <div className="max-w-7xl mx-auto">
        <ASCIIDivider label={label} variant="section" className="mb-8" />
        {children}
      </div>
    </ASCIIRevealSection>
  );
}

// ─── Main Demo ──────────────────────────────────────────────
function DemoContent() {
  const { toast } = useToast();
  const [sliderVal, setSliderVal] = React.useState(35);
  const [selectVal, setSelectVal] = React.useState("opt2");
  return (
    <div className="min-h-screen bg-au-bg text-au-fg font-mono relative overflow-x-hidden">
      <Scanlines />

      <ASCIINav
        brand={<ASCIILogoBox text="AC" />}
        items={[
          { label: "Core", href: "#core", number: 1 },
          { label: "Progress", href: "#progress", number: 2 },
          { label: "Layout", href: "#layout", number: 3 },
          { label: "Display", href: "#display", number: 4 },
          { label: "Art", href: "#art", number: 5 },
          { label: "Charts", href: "#charts", number: 6 },
          { label: "Logos", href: "#logos", number: 7 },
          { label: "Premium", href: "#premium", number: 8 },
          { label: "Interactive", href: "#interactive", number: 9 },
        ]}
      />

      {/* HERO */}
      <ASCIIRevealSection className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <ASCIIHero
            prompt="ascii-ui --version"
            title="Components ASCII"
            subtitle="v2.0"
            description="Librería de componentes React con estética terminal ASCII. Bordes punteados SVG, animaciones zero-JS, sombras cero."
          >
            <div className="flex flex-wrap gap-3 mt-6">
              <ASCIITag variant="filled">React 19</ASCIITag>
              <ASCIITag variant="filled">Tailwind v4</ASCIITag>
              <ASCIITag variant="filled">TypeScript</ASCIITag>
              <ASCIITag variant="filled">Zero deps</ASCIITag>
            </div>
          </ASCIIHero>
        </div>
      </ASCIIRevealSection>

      {/* ═══ CORE ═══ */}
      <Section id="core" label="CORE">
        <div className="grid gap-6">
          <CodePreview
            title="ASCIIBorder"
            code={`// Borde con esquinas en forma de '+'
<ASCIIBorder style="frame" padding="1rem">
  <div className="text-sm text-au-muted">ASCIIBorder con style="frame"</div>
</ASCIIBorder>

// Borde con esquinas en forma de 'L'
<ASCIIBorder style="frame-l" padding="1rem">
  <div className="text-sm text-au-muted">ASCIIBorder con style="frame-l"</div>
</ASCIIBorder>`}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <ASCIIBorder style="frame" padding="1rem">
                <div className="text-sm text-au-muted">ASCIIBorder con <strong>style="frame"</strong> — esquinas +</div>
              </ASCIIBorder>
              <ASCIIBorder style="frame-l" padding="1rem">
                <div className="text-sm text-au-muted">ASCIIBorder con <strong>style="frame-l"</strong> — esquinas L</div>
              </ASCIIBorder>
            </div>
          </CodePreview>

          <CodePreview
            title="ASCIIBox"
            code={`// Caja con título y borde frame
<ASCIIBox title="ASCIIBox" variant="frame">
  <div className="text-sm text-au-muted">Box con borde frame y título</div>
</ASCIIBox>

// Caja con título y borde frame-l
<ASCIIBox title="Hi" variant="frame-l">
  <div className="text-sm text-au-muted">Box variant frame-l</div>
</ASCIIBox>`}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <ASCIIBox title="ASCIIBox" variant="frame">
                <div className="text-sm text-au-muted">Box con borde frame y título</div>
              </ASCIIBox>
              <ASCIIBox title="Hi" variant="frame-l">
                <div className="text-sm text-au-muted">Box variant frame-l</div>
              </ASCIIBox>
            </div>
          </CodePreview>

          <CodePreview
            title="Core Inline Elements"
            code={`// Cursores
<ASCIICursor variant="block" />
<ASCIICursor variant="underscore" />
<ASCIICursor variant="pipe" />

// Etiquetas / Tags
<ASCIITag>default</ASCIITag>
<ASCIITag variant="filled">filled</ASCIITag>
<ASCIITag variant="outline">outline</ASCIITag>

// Indicadores numéricos y comentarios
<ASCIINumberLabel number={1} />
<ASCIIComment>comentario</ASCIIComment>`}
          >
            <ASCIIBox variant="frame">
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span className="text-au-muted">Cursor:</span>
                <ASCIICursor variant="block" />
                <ASCIICursor variant="underscore" />
                <ASCIICursor variant="pipe" />
                <span className="text-au-muted ml-4">Tags:</span>
                <ASCIITag>default</ASCIITag>
                <ASCIITag variant="filled">filled</ASCIITag>
                <ASCIITag variant="outline">outline</ASCIITag>
                <span className="text-au-muted ml-4">Label:</span>
                <ASCIINumberLabel number={1} />
                <ASCIIComment>comentario</ASCIIComment>
              </div>
            </ASCIIBox>
          </CodePreview>
        </div>
      </Section>

      {/* ═══ PROGRESS ═══ */}
      <Section id="progress" label="PROGRESS">
        <div className="grid gap-6">
          <CodePreview
            title="Progress & Bar Charts"
            code={`// Grupo de barras de progreso con etiquetas y valores
<ASCIIProgressGroup
  items={[
    { label: "Python", value: 95 },
    { label: "React", value: 85 },
    { label: "TypeScript", value: 80 },
  ]}
/>

// Gráfico de barras horizontal
<ASCIIBarChart
  items={[
    { label: "Frontend", value: 85 },
    { label: "Backend", value: 90 },
    { label: "DevOps", value: 65 },
  ]}
/>`}
          >
            <div className="grid md:grid-cols-2 gap-8">
              <ASCIIBox title="ASCIIProgressGroup">
                <ASCIIProgressGroup
                  items={[
                    { label: "Python", value: 95 },
                    { label: "React", value: 85 },
                    { label: "TypeScript", value: 80 },
                  ]}
                />
              </ASCIIBox>
              <ASCIIBox title="ASCIIBarChart">
                <ASCIIBarChart
                  items={[
                    { label: "Frontend", value: 85 },
                    { label: "Backend", value: 90 },
                    { label: "DevOps", value: 65 },
                  ]}
                />
              </ASCIIBox>
            </div>
          </CodePreview>

          <CodePreview
            title="ASCIIStatBox"
            code={`// Panel de estadísticas de telemetría / métricas
<ASCIIStatBox
  stats={[
    { label: "Components", value: "25+" },
    { label: "Bundle", value: "< 5kb" },
    { label: "Deps", value: "0" },
  ]}
/>`}
          >
            <ASCIIStatBox
              stats={[
                { label: "Components", value: "25+" },
                { label: "Bundle", value: "< 5kb" },
                { label: "Deps", value: "0" },
              ]}
            />
          </CodePreview>
        </div>
      </Section>

      {/* ═══ LAYOUT ═══ */}
      <Section id="layout" label="LAYOUT">
        <div className="grid gap-6">
          <CodePreview
            title="ASCIIPrompt"
            code={`// Entrada de comandos CLI
<ASCIIPrompt command="npm install ascii-ui" />

// Salida de comandos (sin cursor)
<ASCIIPrompt variant="output" showCursor={false}>
  ✓ Installed
</ASCIIPrompt>

// Salida múltiple
<ASCIIPrompt variant="multi" command="ls src">
  <div>components/</div>
  <div>styles/</div>
  <div>utils/</div>
</ASCIIPrompt>`}
          >
            <ASCIIBox variant="frame" title="ASCIIPrompt">
              <div className="space-y-2">
                <ASCIIPrompt command="npm install ascii-ui" />
                <ASCIIPrompt variant="output" showCursor={false}>
                  ✓ Installed
                </ASCIIPrompt>
                <ASCIIPrompt variant="multi" command="ls src">
                  <div>components/</div>
                  <div>styles/</div>
                  <div>utils/</div>
                </ASCIIPrompt>
              </div>
            </ASCIIBox>
          </CodePreview>

          <CodePreview
            title="ASCIIFooter"
            code={`// Pie de página con estilo de terminal
<ASCIIFooter brand="ASCII-UI" year={2026} />`}
          >
            <ASCIIBox variant="frame" title="ASCIIFooter">
              <ASCIIFooter brand="ASCII-UI" year={2026} />
            </ASCIIBox>
          </CodePreview>
        </div>
      </Section>

      {/* ═══ DISPLAY ═══ */}
      <Section id="display" label="DISPLAY">
        <div className="grid gap-6">
          <CodePreview
            title="ASCIICard & ASCIICardGrid"
            code={`// Grid de tarjetas adaptativo usando subcomponentes compuestos
<ASCIICardGrid columns={3}>
  <ASCIICard>
    <ASCIICardNumber>1</ASCIICardNumber>
    <ASCIICardTitle>ASCIICard</ASCIICardTitle>
    <ASCIICardDescription>Card con número y tags</ASCIICardDescription>
    <ASCIICardTags tags={["card"]} />
  </ASCIICard>
  <ASCIICard>
    <ASCIICardNumber>2</ASCIICardNumber>
    <ASCIICardTitle>ASCIITechIcon</ASCIICardTitle>
    <ASCIICardDescription>Icono ASCII de tecnología</ASCIICardDescription>
    <ASCIICardTags tags={["icon"]} />
  </ASCIICard>
  <ASCIICard>
    <ASCIICardNumber>3</ASCIICardNumber>
    <ASCIICardTitle>ASCIIContact</ASCIICardTitle>
    <ASCIICardDescription>Enlaces de contacto</ASCIICardDescription>
    <ASCIICardTags tags={["contact"]} />
  </ASCIICard>
</ASCIICardGrid>`}
          >
            <ASCIIBox variant="frame" title="ASCIICardGrid" className="mb-0">
              <ASCIICardGrid columns={3}>
                <ASCIICard>
                  <ASCIICardNumber>1</ASCIICardNumber>
                  <ASCIICardTitle>ASCIICard</ASCIICardTitle>
                  <ASCIICardDescription>Card con número y tags</ASCIICardDescription>
                  <ASCIICardTags tags={["card"]} />
                </ASCIICard>
                <ASCIICard>
                  <ASCIICardNumber>2</ASCIICardNumber>
                  <ASCIICardTitle>ASCIITechIcon</ASCIICardTitle>
                  <ASCIICardDescription>Icono ASCII de tecnología</ASCIICardDescription>
                  <ASCIICardTags tags={["icon"]} />
                </ASCIICard>
                <ASCIICard>
                  <ASCIICardNumber>3</ASCIICardNumber>
                  <ASCIICardTitle>ASCIIContact</ASCIICardTitle>
                  <ASCIICardDescription>Enlaces de contacto</ASCIICardDescription>
                  <ASCIICardTags tags={["contact"]} />
                </ASCIICard>
              </ASCIICardGrid>
            </ASCIIBox>
          </CodePreview>

          <CodePreview
            title="Tech Stack & Contact"
            code={`// Listado de tecnologías usando children
<ASCIITechStack columns={4}>
  <ASCIITechIcon name="Python" />
  <ASCIITechIcon name="React" />
  <ASCIITechIcon name="Docker" />
  <ASCIITechIcon name="TypeScript" />
</ASCIITechStack>

// Enlaces de contacto usando compound components
<ASCIIContact>
  <ASCIIContactItem label="email" href="mailto:hello@ascii-ui.dev">
    hello@ascii-ui.dev
  </ASCIIContactItem>
  <ASCIIContactItem label="github" href="#">
    github.com/ascii-ui
  </ASCIIContactItem>
</ASCIIContact>`}
          >
            <div className="grid md:grid-cols-2 gap-8 w-full">
              <ASCIIBox variant="frame" title="ASCIITechStack">
                <ASCIITechStack columns={4}>
                  <ASCIITechIcon name="Python" />
                  <ASCIITechIcon name="React" />
                  <ASCIITechIcon name="Docker" />
                  <ASCIITechIcon name="TypeScript" />
                </ASCIITechStack>
              </ASCIIBox>
              <ASCIIBox variant="frame" title="ASCIIContact">
                <ASCIIContact>
                  <ASCIIContactItem label="email" href="mailto:hello@ascii-ui.dev">
                    hello@ascii-ui.dev
                  </ASCIIContactItem>
                  <ASCIIContactItem label="github" href="#">
                    github.com/ascii-ui
                  </ASCIIContactItem>
                </ASCIIContact>
              </ASCIIBox>
            </div>
          </CodePreview>

          <CodePreview
            title="ASCIIAbout"
            code={`// Tarjeta 'Acerca de' con perfil y progreso
<ASCIIAbout
  lines={[
    "Librería de componentes ASCII para React.",
    "Diseñada para portfolios y dashboards retro.",
    "Zero dependencias, ultra rápida.",
  ]}
  stats={[
    { label: "Components", value: "25+" },
    { label: "Size", value: "< 5kb" },
  ]}
  skills={[
    { label: "Python", value: 95 },
    { label: "React", value: 85 },
    { label: "TypeScript", value: 80 },
  ]}
/>`}
          >
            <ASCIIBox variant="frame" title="ASCIIAbout">
              <ASCIIAbout
                lines={[
                  "Librería de componentes ASCII para React.",
                  "Diseñada para portfolios y dashboards retro.",
                  "Zero dependencias, ultra rápida.",
                ]}
                stats={[
                  { label: "Components", value: "25+" },
                  { label: "Size", value: "< 5kb" },
                ]}
                skills={[
                  { label: "Python", value: 95 },
                  { label: "React", value: 85 },
                  { label: "TypeScript", value: 80 },
                ]}
              />
            </ASCIIBox>
          </CodePreview>
        </div>
      </Section>

      {/* ═══ ART ═══ */}
      <Section id="art" label="ART">
        <div className="grid gap-6">
          <CodePreview
            title="ASCIIArtText & ASCIILine"
            code={`// Texto en arte ASCII grande (glowing)
<ASCIIArtText text="ASCII" glow />

// Líneas divisorias de distintos estilos
<ASCIILine width={60} style="solid" />
<ASCIILine width={60} style="double" />
<ASCIILine width={60} style="dots" />
<ASCIILine width={60} style="arrows" />
<ASCIILine width={60} style="mixed" />`}
          >
            <div className="grid md:grid-cols-2 gap-8">
              <ASCIIBox variant="frame" title="ASCIIArtText">
                <ASCIIArtText text="ASCII" glow />
              </ASCIIBox>
              <ASCIIBox variant="frame" title="ASCIILine">
                <div className="space-y-2">
                  <ASCIILine width={60} style="solid" />
                  <ASCIILine width={60} style="double" />
                  <ASCIILine width={60} style="dots" />
                  <ASCIILine width={60} style="arrows" />
                  <ASCIILine width={60} style="mixed" />
                </div>
              </ASCIIBox>
            </div>
          </CodePreview>

          <CodePreview
            title="ASCIIPortrait & ASCIIDotArt"
            code={`// Retrato generado procedimentalmente a partir de una semilla
<ASCIIPortrait seed="demo" width={50} height={50} />

// Arte de puntos procedimental
<ASCIIDotArt seed="demo" width={50} height={15} />`}
          >
            <div className="grid md:grid-cols-2 gap-8 w-full">
              <ASCIIBox variant="frame" title="ASCIIPortrait">
                <ASCIIPortrait seed="demo" width={50} height={50} />
              </ASCIIBox>
              <ASCIIBox variant="frame" title="ASCIIDotArt">
                <ASCIIDotArt seed="demo" width={50} height={15} />
              </ASCIIBox>
            </div>
          </CodePreview>

          <CodePreview
            title="Anillos Orbitales y Paneles Flotantes"
            code={`// Anillos rotatorios ASCII orbitales
<ASCIIOrbitalRings count={2} />

// Paneles flotantes de telemetría (se posicionan absolutamente)
<ASCIIFloatingPanels
  panels={[
    { label: "X:", value: "0" },
    { label: "Y:", value: "0" },
  ]}
/>`}
          >
            <ASCIIBox variant="frame" title="ASCIIOrbitalRings + ASCIIFloatingPanels">
              <div className="relative h-40 flex items-center justify-center">
                <ASCIIOrbitalRings count={2} />
                <span className="relative z-10 text-au-muted text-sm">center</span>
                <ASCIIFloatingPanels
                  panels={[
                    { label: "X:", value: "0" },
                    { label: "Y:", value: "0" },
                  ]}
                />
              </div>
            </ASCIIBox>
          </CodePreview>

          <CodePreview
            title="ASCIICorner"
            code={`// Esquinas decorativas para layouts de terminal
<ASCIICorner position="top-left" size={6} />
<ASCIICorner position="top-right" size={6} />
<ASCIICorner position="bottom-left" size={6} />
<ASCIICorner position="bottom-right" size={6} />`}
          >
            <div className="grid grid-cols-4 gap-4 w-full">
              <ASCIICorner position="top-left" size={6} />
              <ASCIICorner position="top-right" size={6} />
              <ASCIICorner position="bottom-left" size={6} />
              <ASCIICorner position="bottom-right" size={6} />
            </div>
          </CodePreview>
        </div>
      </Section>

      {/* ═══ LOGOS ═══ */}
      <Section id="logos" label="LOGOS">
        <CodePreview
          title="Logo Components"
          code={`// Caja de logotipo simple
<ASCIILogoBox text="SL" />

// Tarjeta de logotipo con nombre de tecnología
<ASCIILogoCard name="Python" text="Py" />

// Grid de logotipos de tecnología
<ASCIILogoGrid
  items={[
    { name: "Python", text: "Py" },
    { name: "React", text: "Rc" },
    { name: "Docker", text: "Do" },
    { name: "Node", text: "Nj" },
  ]}
  columns={2}
/>`}
        >
          <div className="grid md:grid-cols-3 gap-8 w-full">
            <ASCIIBox variant="frame" title="ASCIILogoBox">
              <ASCIILogoBox text="SL" />
            </ASCIIBox>
            <ASCIIBox variant="frame" title="ASCIILogoCard">
              <ASCIILogoCard name="Python" text="Py" />
            </ASCIIBox>
            <ASCIIBox variant="frame" title="ASCIILogoGrid">
              <ASCIILogoGrid
                items={[
                  { name: "Python", text: "Py" },
                  { name: "React", text: "Rc" },
                  { name: "Docker", text: "Do" },
                  { name: "Node", text: "Nj" },
                ]}
                columns={2}
              />
            </ASCIIBox>
          </div>
        </CodePreview>
      </Section>

      {/* ═══ BOX CARDS ═══ */}
      <ASCIIRevealSection className="px-6 py-16 border-t border-dashed border-au-line/10">
        <div className="max-w-7xl mx-auto">
          <ASCIIDivider label="BOX CARDS" variant="section" className="mb-8" />
          <CodePreview
            title="ASCIICardGrid with Frame Variant"
            code={`// Grid de tarjetas de terminal con detalles de proyectos/servicios usando subcomponentes compuestos (variante de marco)
<ASCIICardGrid columns={3}>
  <ASCIICard variant="frame" width={34}>
    <ASCIICardNumber>1</ASCIICardNumber>
    <ASCIICardTitle>DocuMind</ASCIICardTitle>
    <ASCIICardSubtitle>< RAG · NLP ></ASCIICardSubtitle>
    <ASCIICardDescription>Plataforma de chat con documentos usando RAG.</ASCIICardDescription>
    <ASCIICardTags tags={["Python", "FastAPI"]} />
  </ASCIICard>

  <ASCIICard variant="frame" width={34}>
    <ASCIICardNumber>2</ASCIICardNumber>
    <ASCIICardTitle>VisionFlow</ASCIICardTitle>
    <ASCIICardSubtitle>< CV ></ASCIICardSubtitle>
    <ASCIICardDescription>Detección y análisis en tiempo real.</ASCIICardDescription>
    <ASCIICardTags tags={["Python", "YOLOv8"]} />
  </ASCIICard>

  <ASCIICard variant="frame" width={34}>
    <ASCIICardNumber>3</ASCIICardNumber>
    <ASCIICardTitle>PromptStudio</ASCIICardTitle>
    <ASCIICardSubtitle>< LLM Ops ></ASCIICardSubtitle>
    <ASCIICardDescription>Diseña y evalúa prompts para LLMs.</ASCIICardDescription>
    <ASCIICardTags tags={["LangChain"]} />
  </ASCIICard>
</ASCIICardGrid>`}
          >
            <ASCIICardGrid columns={3}>
              <ASCIICard variant="frame" width={34}>
                <ASCIICardNumber>1</ASCIICardNumber>
                <ASCIICardTitle>DocuMind</ASCIICardTitle>
                <ASCIICardSubtitle>{"< RAG · NLP >"}</ASCIICardSubtitle>
                <ASCIICardDescription>Plataforma de chat con documentos usando RAG.</ASCIICardDescription>
                <ASCIICardTags tags={["Python", "FastAPI"]} />
              </ASCIICard>
              <ASCIICard variant="frame" width={34}>
                <ASCIICardNumber>2</ASCIICardNumber>
                <ASCIICardTitle>VisionFlow</ASCIICardTitle>
                <ASCIICardSubtitle>{"< CV >"}</ASCIICardSubtitle>
                <ASCIICardDescription>Detección y análisis en tiempo real.</ASCIICardDescription>
                <ASCIICardTags tags={["Python", "YOLOv8"]} />
              </ASCIICard>
              <ASCIICard variant="frame" width={34}>
                <ASCIICardNumber>3</ASCIICardNumber>
                <ASCIICardTitle>PromptStudio</ASCIICardTitle>
                <ASCIICardSubtitle>{"< LLM Ops >"}</ASCIICardSubtitle>
                <ASCIICardDescription>
                  Diseña y evalúa prompts para LLMs.
                </ASCIICardDescription>
                <ASCIICardTags tags={["LangChain"]} />
              </ASCIICard>
            </ASCIICardGrid>
          </CodePreview>

          <div className="mt-8">
            <CodePreview
              title="ASCIICardGrid (Con Componentes Personalizados / Children)"
              code={`// Grid usando children para colocar cualquier componente dentro
<ASCIICardGrid columns={3}>
  <ASCIIBox variant="solid" title="SISTEMA ACTIVO">
    <div className="p-4 flex flex-col gap-2">
      <div className="text-xs text-au-accent">CONEXION ESTABLE</div>
      <ASCIIProgress value={85} size="sm" showValue />
    </div>
  </ASCIIBox>
  
  <ASCIICard variant="frame" width={34}>
    <ASCIICardNumber>A</ASCIICardNumber>
    <ASCIICardTitle>Nodo Alfa</ASCIICardTitle>
    <ASCIICardSubtitle>< RAG ></ASCIICardSubtitle>
    <ASCIICardDescription>Nodo RAG de respaldo listo.</ASCIICardDescription>
  </ASCIICard>

  <ASCIIBox variant="double" title="TELEMETRIA">
    <div className="p-4 flex flex-col gap-2">
      <div className="text-[10px] text-au-muted">CPU: 42%</div>
      <div className="text-[10px] text-au-muted">RAM: 12GB/32GB</div>
      <ASCIIButton variant="outline" size="sm" className="w-full mt-2">
        REINICIAR
      </ASCIIButton>
    </div>
  </ASCIIBox>
</ASCIICardGrid>`}
            >
              <ASCIICardGrid columns={3}>
                <ASCIIBox variant="solid" title="SISTEMA ACTIVO">
                  <div className="p-4 flex flex-col gap-2 font-mono">
                    <div className="text-xs text-au-accent">CONEXION ESTABLE</div>
                    <ASCIIProgress value={85} size="sm" showValue />
                  </div>
                </ASCIIBox>

                <ASCIICard variant="frame" width={34}>
                  <ASCIICardNumber>A</ASCIICardNumber>
                  <ASCIICardTitle>Nodo Alfa</ASCIICardTitle>
                  <ASCIICardSubtitle>{"< RAG >"}</ASCIICardSubtitle>
                  <ASCIICardDescription>Nodo RAG de respaldo listo.</ASCIICardDescription>
                </ASCIICard>

                <ASCIIBox variant="double" title="TELEMETRIA">
                  <div className="p-4 flex flex-col gap-2 font-mono">
                    <div className="text-[10px] text-au-muted">CPU: 42%</div>
                    <div className="text-[10px] text-au-muted">RAM: 12GB/32GB</div>
                    <ASCIIButton variant="outline" size="sm" className="w-full mt-2 font-mono">
                      REINICIAR
                    </ASCIIButton>
                  </div>
                </ASCIIBox>
              </ASCIICardGrid>
            </CodePreview>
          </div>
        </div>
      </ASCIIRevealSection>

      {/* ═══ CHARTS ═══ */}
      <Section id="charts" label="CHARTS">
        <div className="grid gap-6">
          <CodePreview
            title="Pie & Vertical Bar Charts"
            code={`// Gráfico circular ASCII
<ASCIIPieChart
  data={[
    { label: "Python", value: 40 },
    { label: "React", value: 25 },
    { label: "TypeScript", value: 20 },
    { label: "Otros", value: 15 },
  ]}
  size={13}
/>

// Gráfico de barras vertical
<ASCIIBarChartV
  data={[
    { label: "Python", value: 95 },
    { label: "React", value: 80 },
    { label: "TS", value: 70 },
    { label: "Docker", value: 55 },
  ]}
  width={28}
  height={10}
/>`}
          >
            <div className="grid md:grid-cols-2 gap-8 w-full">
              <ASCIIBox variant="frame" title="ASCIIPieChart">
                <div className="flex flex-col items-center">
                  <ASCIIPieChart
                    data={[
                      { label: "Python", value: 40 },
                      { label: "React", value: 25 },
                      { label: "TypeScript", value: 20 },
                      { label: "Otros", value: 15 },
                    ]}
                    size={13}
                  />
                </div>
              </ASCIIBox>
              <ASCIIBox variant="frame" title="ASCIIBarChartV">
                <ASCIIBarChartV
                  data={[
                    { label: "Python", value: 95 },
                    { label: "React", value: 80 },
                    { label: "TS", value: 70 },
                    { label: "Docker", value: 55 },
                  ]}
                  width={28}
                  height={10}
                />
              </ASCIIBox>
            </div>
          </CodePreview>

          <CodePreview
            title="Line & Area Charts"
            code={`// Gráfico de líneas ASCII
<ASCIILineChart
  data={[
    { label: "Ene", value: 30 },
    { label: "Feb", value: 55 },
    { label: "Mar", value: 42 },
    { label: "Abr", value: 78 },
    { label: "May", value: 90 },
    { label: "Jun", value: 65 },
  ]}
  width={36}
  height={10}
/>

// Gráfico de área rellena
<ASCIIAreaChart
  data={[
    { label: "Q1", value: 40 },
    { label: "Q2", value: 70 },
    { label: "Q3", value: 55 },
    { label: "Q4", value: 88 },
  ]}
  width={30}
  height={10}
/>`}
          >
            <div className="grid md:grid-cols-2 gap-8 w-full">
              <ASCIIBox variant="frame" title="ASCIILineChart">
                <ASCIILineChart
                  data={[
                    { label: "Ene", value: 30 },
                    { label: "Feb", value: 55 },
                    { label: "Mar", value: 42 },
                    { label: "Abr", value: 78 },
                    { label: "May", value: 90 },
                    { label: "Jun", value: 65 },
                  ]}
                  width={36}
                  height={10}
                />
              </ASCIIBox>
              <ASCIIBox variant="frame" title="ASCIIAreaChart">
                <ASCIIAreaChart
                  data={[
                    { label: "Q1", value: 40 },
                    { label: "Q2", value: 70 },
                    { label: "Q3", value: 55 },
                    { label: "Q4", value: 88 },
                  ]}
                  width={30}
                  height={10}
                />
              </ASCIIBox>
            </div>
          </CodePreview>
        </div>
      </Section>

      {/* ═══ PREMIUM ═══ */}
      <Section id="premium" label="PREMIUM">
        <div className="grid gap-6">
          <CodePreview
            title="Research Logs & Live Metrics"
            code={`// Bitácora interactiva de investigación / logs
<ASCIIResearchLogs
  logs={[
    { date: "2026.06.24", title: "Building Multi-Agent Systems" },
    { date: "2026.05.12", title: "Fine-tuning LLMs" },
  ]}
/>

// Métricas de telemetría en tiempo real
<ASCIILiveMetrics
  metrics={[
    { label: "Models", value: "27" },
    { label: "Tokens", value: "4.2B" },
    { label: "Runs", value: "12M" },
  ]}
/>`}
          >
            <div className="grid md:grid-cols-2 gap-8 w-full">
              <ASCIIBox variant="frame" title="ASCIIResearchLogs">
                <ASCIIResearchLogs
                  logs={[
                    { date: "2026.06.24", title: "Building Multi-Agent Systems" },
                    { date: "2026.05.12", title: "Fine-tuning LLMs" },
                  ]}
                />
              </ASCIIBox>
              <ASCIIBox variant="frame" title="ASCIILiveMetrics">
                <ASCIILiveMetrics
                  metrics={[
                    { label: "Models", value: "27" },
                    { label: "Tokens", value: "4.2B" },
                    { label: "Runs", value: "12M" },
                  ]}
                />
              </ASCIIBox>
            </div>
          </CodePreview>

          <CodePreview
            title="Case Study & Contact Terminal"
            code={`// Sección estructurada de caso de estudio / fases
<ASCIICaseStudy
  title="Multi-Agent RAG"
  steps={[
    { phase: "Problema", content: "Baja precisión en consultas" },
    { phase: "Arquitectura", content: "Agents + RAG pipeline" },
    { phase: "Resultado", content: "+40% de precisión" },
  ]}
/>

// Formulario de contacto estilo terminal interactivo
<ASCIIContactTerminal
  headline="Listo para crear."
  subheadline="¿Construimos juntos?"
/>`}
          >
            <div className="grid md:grid-cols-2 gap-8 w-full">
              <ASCIIBox variant="frame" title="ASCIICaseStudy">
                <ASCIICaseStudy
                  title="Multi-Agent RAG"
                  steps={[
                    { phase: "Problema", content: "Baja precisión en consultas" },
                    { phase: "Arquitectura", content: "Agents + RAG pipeline" },
                    { phase: "Resultado", content: "+40% de precisión" },
                  ]}
                />
              </ASCIIBox>
              <ASCIIBox variant="frame" title="ASCIIContactTerminal">
                <ASCIIContactTerminal headline="Listo para crear." subheadline="¿Construimos juntos?" />
              </ASCIIBox>
            </div>
          </CodePreview>

          <CodePreview
            title="ASCIIFrame"
            code={`// Contenedor simple con borde frame de estilo terminal
<ASCIIFrame variant="frame">
  <div className="text-au-muted text-sm">Wrapped content with ASCII frame</div>
</ASCIIFrame>`}
          >
            <ASCIIBox variant="frame" title="ASCIIFrame">
              <ASCIIFrame variant="frame">
                <div className="text-au-muted text-sm">Wrapped content with ASCII frame</div>
              </ASCIIFrame>
            </ASCIIBox>
          </CodePreview>
        </div>
      </Section>

      {/* ═══ INTERACTIVE ═══ */}
      {/* ═══ INTERACTIVE ═══ */}
      <Section id="interactive" label="INTERACTIVE CONTROLS">
        <div className="grid gap-6">
          <CodePreview
            title="ASCIIButton & ASCIIButtonGroup"
            code={`// Botones con distintos estilos/bordes
<ASCIIButton variant="default">default</ASCIIButton>
<ASCIIButton variant="solid">solid</ASCIIButton>
<ASCIIButton variant="double">double</ASCIIButton>
<ASCIIButton variant="dashed">dashed</ASCIIButton>
<ASCIIButton variant="dots">dots</ASCIIButton>
<ASCIIButton variant="rev">reverse</ASCIIButton>
<ASCIIButton variant="ghost">ghost</ASCIIButton>

// Tamaños de botón
<ASCIIButton size="sm" variant="solid">small</ASCIIButton>
<ASCIIButton size="md" variant="solid">medium</ASCIIButton>
<ASCIIButton size="lg" variant="solid">large</ASCIIButton>

// Grupo de botones integrados
<ASCIIButtonGroup>
  <ASCIIButton variant="solid" size="sm">PREV</ASCIIButton>
  <ASCIIButton variant="solid" size="sm">PLAY</ASCIIButton>
  <ASCIIButton variant="solid" size="sm">NEXT</ASCIIButton>
</ASCIIButtonGroup>`}
          >
            <div className="space-y-4 w-full">
              <div className="flex flex-wrap gap-3">
                <ASCIIButton variant="default">default</ASCIIButton>
                <ASCIIButton variant="solid">solid</ASCIIButton>
                <ASCIIButton variant="double">double</ASCIIButton>
                <ASCIIButton variant="dashed">dashed</ASCIIButton>
                <ASCIIButton variant="dots">dots</ASCIIButton>
                <ASCIIButton variant="rev">reverse</ASCIIButton>
                <ASCIIButton variant="ghost">ghost</ASCIIButton>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs text-au-muted">Sizes:</span>
                <ASCIIButton size="sm" variant="solid">small</ASCIIButton>
                <ASCIIButton size="md" variant="solid">medium</ASCIIButton>
                <ASCIIButton size="lg" variant="solid">large</ASCIIButton>
              </div>
              <div className="space-y-2">
                <span className="text-xs text-au-muted block">ButtonGroup:</span>
                <ASCIIButtonGroup>
                  <ASCIIButton variant="solid" size="sm">PREV</ASCIIButton>
                  <ASCIIButton variant="solid" size="sm">PLAY</ASCIIButton>
                  <ASCIIButton variant="solid" size="sm">NEXT</ASCIIButton>
                </ASCIIButtonGroup>
              </div>
            </div>
          </CodePreview>

          <CodePreview
            title="ASCIIInput & ASCIITextarea"
            code={`// Entrada de texto con prefijo
<ASCIIInput placeholder="Enter username..." prefixLabel="user@host:" variant="default" />

// Entrada tipo password con variante de fondo
<ASCIIInput placeholder="Password..." prefixLabel="[SECURE]:" type="password" variant="solid" />

// Grupo de entrada y botón integrados
<ASCIIInputGroup>
  <ASCIIInput placeholder="Search database..." variant="dashed" />
  <ASCIIButton variant="rev" size="md">QUERY</ASCIIButton>
</ASCIIInputGroup>

// Área de texto con borde punteado
<ASCIITextarea placeholder="Input system logs..." prefixLabel="LOGS DESCRIPTION:" variant="dots" />`}
          >
            <div className="space-y-4 w-full">
              <ASCIIInput
                placeholder="Enter username..."
                prefixLabel="user@host:"
                variant="default"
              />
              <ASCIIInput
                placeholder="Password..."
                prefixLabel="[SECURE]:"
                type="password"
                variant="solid"
              />
              <ASCIIInputGroup>
                <ASCIIInput placeholder="Search database..." variant="dashed" />
                <ASCIIButton variant="rev" size="md">QUERY</ASCIIButton>
              </ASCIIInputGroup>
              <ASCIITextarea
                placeholder="Input system logs metadata description..."
                prefixLabel="LOGS DESCRIPTION:"
                variant="dots"
              />
            </div>
          </CodePreview>

          <CodePreview
            title="Checkbox, Switch & Radio"
            code={`// Casillas de verificación (Checkbox)
<ASCIICheckbox label="Enable overrides" defaultChecked />
<ASCIICheckbox label="Debug mode" checkedChar="■" />

// Interruptores (Switch)
<ASCIISwitch label="Warp core" defaultChecked />
<ASCIISwitch label="AI Agent" variant="text" />

// Grupo de selección única (Radio Group)
<ASCIIRadioGroup defaultValue="opt1" name="demo-radios">
  <ASCIIRadioGroupItem label="Prod" value="opt1" />
  <ASCIIRadioGroupItem label="Staging" value="opt2" />
  <ASCIIRadioGroupItem label="Dev" value="opt3" />
</ASCIIRadioGroup>`}
          >
            <div className="grid md:grid-cols-3 gap-6 w-full">
              <div className="space-y-3">
                <span className="text-xs text-au-muted block font-bold">// CHECKBOXES</span>
                <ASCIICheckbox label="Enable overrides" defaultChecked />
                <ASCIICheckbox label="Debug mode" checkedChar="■" />
              </div>

              <div className="space-y-3">
                <span className="text-xs text-au-muted block font-bold">// SWITCHES</span>
                <ASCIISwitch label="Warp core" defaultChecked />
                <ASCIISwitch label="AI Agent" variant="text" />
              </div>

              <div className="space-y-3">
                <span className="text-xs text-au-muted block font-bold">// RADIO GROUP</span>
                <ASCIIRadioGroup defaultValue="opt1" name="demo-radios">
                  <ASCIIRadioGroupItem label="Prod" value="opt1" />
                  <ASCIIRadioGroupItem label="Staging" value="opt2" />
                  <ASCIIRadioGroupItem label="Dev" value="opt3" />
                </ASCIIRadioGroup>
              </div>
            </div>
          </CodePreview>

          <CodePreview
            title="ASCIITabs"
            code={`// Pestañas (Tabs) con contenido interactivo
<ASCIITabs defaultValue="tab-1">
  <ASCIITabsList>
    <ASCIITabsTrigger value="tab-1">CORE CONFIG</ASCIITabsTrigger>
    <ASCIITabsTrigger value="tab-2">NETWORK LOGS</ASCIITabsTrigger>
    <ASCIITabsTrigger value="tab-3">METRICS</ASCIITabsTrigger>
  </ASCIITabsList>
  <ASCIITabsContent value="tab-1">
    <div>THREAD_01: ACTIVE [94%]</div>
  </ASCIITabsContent>
  {/* ... */}
</ASCIITabs>`}
          >
            <ASCIITabs defaultValue="tab-1" className="w-full">
              <ASCIITabsList>
                <ASCIITabsTrigger value="tab-1">CORE CONFIG</ASCIITabsTrigger>
                <ASCIITabsTrigger value="tab-2">NETWORK LOGS</ASCIITabsTrigger>
                <ASCIITabsTrigger value="tab-3">METRICS</ASCIITabsTrigger>
              </ASCIITabsList>
              <ASCIITabsContent value="tab-1" className="space-y-2">
                <div className="text-sm text-au-fg">CORE-X PROCESSOR ASSIGNMENTS:</div>
                <div className="text-xs text-au-muted font-mono bg-au-surface/40 p-3 border border-dashed border-au-line/10">
                  THREAD_01: ACTIVE [94%]<br />
                  THREAD_02: STANDBY [0%]<br />
                  THREAD_03: ACTIVE [12%]
                </div>
              </ASCIITabsContent>
              <ASCIITabsContent value="tab-2">
                <div className="text-xs text-au-muted font-mono space-y-1">
                  <div>15:28:01 [INFO] Connected to gateway 10.0.0.1</div>
                  <div>15:28:05 [WARN] Latency exceeded threshold: 240ms</div>
                  <div>15:28:10 [SUCCESS] Node sync complete.</div>
                </div>
              </ASCIITabsContent>
              <ASCIITabsContent value="tab-3" className="space-y-2">
                <div className="text-sm text-au-fg">Live node metrics:</div>
                <ASCIIDataTable
                  columns={[
                    { header: "NODE ID", accessor: "id" },
                    { header: "MEM LOAD", accessor: "mem" },
                    { header: "TEMP", accessor: "temp" },
                  ]}
                  data={[
                    { id: "NODE_ALPHA", mem: "14.2 GB", temp: "42°C" },
                    { id: "NODE_BETA", mem: "8.1 GB", temp: "39°C" },
                  ]}
                />
              </ASCIITabsContent>
            </ASCIITabs>
          </CodePreview>

          <CodePreview
            title="ASCIIDataTable"
            code={`// Tabla de datos estándar (HTML Table)
<ASCIIDataTable
  columns={[
    { header: "Process", accessor: "proc" },
    { header: "User", accessor: "user" },
    { header: "CPU %", accessor: "cpu" },
    { header: "Status", accessor: "status" },
  ]}
  data={[
    { proc: "systemd", user: "root", cpu: "0.1", status: "RUNNING" },
    { proc: "vite-dev", user: "srsergio", cpu: "1.4", status: "RUNNING" },
  ]}
/>

// Tabla de texto plano (Raw Grid)
<ASCIIDataTable
  variant="raw"
  columns={[
    { header: "ID", accessor: "id" },
    { header: "PORT", accessor: "port" },
  ]}
  data={[
    { id: "0091", port: "5173" },
    { id: "0092", port: "3000" },
  ]}
/>`}
          >
            <div className="space-y-6 w-full">
              <div>
                <span className="text-xs text-au-muted block mb-2 font-bold">// HTML TABLE VARIANT</span>
                <ASCIIDataTable
                  columns={[
                    { header: "Process", accessor: "proc" },
                    { header: "User", accessor: "user" },
                    { header: "CPU %", accessor: "cpu" },
                    { header: "Status", accessor: "status" },
                  ]}
                  data={[
                    { proc: "systemd", user: "root", cpu: "0.1", status: "RUNNING" },
                    { proc: "vite-dev", user: "srsergio", cpu: "1.4", status: "RUNNING" },
                    { proc: "rust-analyzer", user: "srsergio", cpu: "0.0", status: "SLEEPING" },
                  ]}
                />
              </div>
              <div>
                <span className="text-xs text-au-muted block mb-2 font-bold">// RAW TEXT GRID VARIANT</span>
                <ASCIIDataTable
                  variant="raw"
                  columns={[
                    { header: "ID", accessor: "id" },
                    { header: "PORT", accessor: "port" },
                    { header: "PROTOCOL", accessor: "proto" },
                  ]}
                  data={[
                    { id: "0091", port: "5173", proto: "TCP/HTTP" },
                    { id: "0092", port: "3000", proto: "TCP/WS" },
                    { id: "0093", port: "22", proto: "SSH" },
                  ]}
                />
              </div>
            </div>
          </CodePreview>

          <CodePreview
            title="Overlays & Dialogs (ASCIIDialog, ASCIISheet)"
            code={`// Modal Dialog Estándar
<ASCIIDialog>
  <ASCIIDialogTrigger>
    <ASCIIButton variant="solid">OPEN MODAL DIALOG</ASCIIButton>
  </ASCIIDialogTrigger>
  <ASCIIDialogContent>
    <h3>SYSTEM CORE INITIALIZATION</h3>
    <p>Initializing neural subroutines...</p>
    <ASCIIDialogClose>
      <ASCIIButton variant="rev" size="sm">DISMISS</ASCIIButton>
    </ASCIIDialogClose>
  </ASCIIDialogContent>
</ASCIIDialog>

// Sheet deslizable (izquierda o derecha)
<ASCIISheet>
  <ASCIISheetTrigger>
    <ASCIIButton variant="dashed">SLIDE SHEET (RIGHT)</ASCIIButton>
  </ASCIISheetTrigger>
  <ASCIISheetContent side="right">
    <h3>PANEL SETTINGS</h3>
    <ASCIISlider defaultValue={45} />
  </ASCIISheetContent>
</ASCIISheet>`}
          >
            <div className="space-y-4 w-full">
              <div className="flex flex-wrap gap-3">
                {/* Standard Dialog */}
                <ASCIIDialog>
                  <ASCIIDialogTrigger>
                    <ASCIIButton variant="solid">OPEN MODAL DIALOG</ASCIIButton>
                  </ASCIIDialogTrigger>
                  <ASCIIDialogContent>
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-au-fg border-b border-dashed border-au-line/15 pb-2">
                        [x] SYSTEM CORE INITIALIZATION
                      </h3>
                      <p className="text-xs text-au-muted leading-relaxed">
                        Initializing neural subroutines... Core temperature is within safe limits (34.2°C).
                        Awaiting clearance parameters from gateway controller...
                      </p>
                      <div className="flex justify-end pt-2">
                        <ASCIIDialogClose>
                          <ASCIIButton variant="rev" size="sm">DISMISS</ASCIIButton>
                        </ASCIIDialogClose>
                      </div>
                    </div>
                  </ASCIIDialogContent>
                </ASCIIDialog>

                {/* Alert Dialog */}
                <ASCIIAlertDialog>
                  <ASCIIAlertDialogTrigger>
                    <ASCIIButton variant="double">OPEN ALERT MODAL</ASCIIButton>
                  </ASCIIAlertDialogTrigger>
                  <ASCIIAlertDialogContent
                    title="Purge all system cache registers?"
                    description="This operation is irreversible and will reset local parameters to default node variables."
                    onConfirm={() => toast({ title: "PURGE COMPLETED", description: "Registers wiped.", variant: "success" })}
                  />
                </ASCIIAlertDialog>
              </div>

              <div className="flex flex-wrap gap-3">
                {/* Sheet Left */}
                <ASCIISheet>
                  <ASCIISheetTrigger>
                    <ASCIIButton variant="dashed">SLIDE SHEET (LEFT)</ASCIIButton>
                  </ASCIISheetTrigger>
                  <ASCIISheetContent side="left">
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-au-fg border-b border-dashed border-au-line/15 pb-2">
                        PANEL_01: LEFT TELEMETRY
                      </h3>
                      <div className="text-xs text-au-muted space-y-1 font-mono">
                        <div>IP_ADDR: 192.168.1.42</div>
                        <div>GATEWAY: 192.168.1.1</div>
                        <div>SUBMASK: 255.255.255.0</div>
                        <div className="text-au-fg pt-2">CPU USAGE HISTORY:</div>
                        <div className="text-au-line/65">██████░░░░ 60%</div>
                        <div className="text-au-line/65">████████░░ 80%</div>
                        <div className="text-au-line/65">██░░░░░░░░ 20%</div>
                      </div>
                    </div>
                  </ASCIISheetContent>
                </ASCIISheet>

                {/* Sheet Right */}
                <ASCIISheet>
                  <ASCIISheetTrigger>
                    <ASCIIButton variant="dashed">SLIDE SHEET (RIGHT)</ASCIIButton>
                  </ASCIISheetTrigger>
                  <ASCIISheetContent side="right">
                    <div className="space-y-4 font-mono">
                      <h3 className="text-sm font-bold text-au-fg border-b border-dashed border-au-line/15 pb-2">
                        PANEL_02: RIGHT SETTINGS
                      </h3>
                      <div className="space-y-3">
                        <ASCIISwitch label="Enable core diagnostic telemetry" defaultChecked />
                        <ASCIISwitch label="Auto backup" />
                        <ASCIISlider defaultValue={45} />
                      </div>
                    </div>
                  </ASCIISheetContent>
                </ASCIISheet>
              </div>
            </div>
          </CodePreview>

          <CodePreview
            title="Toast Alerts & Navigation (ASCIIAlert, useToast)"
            code={`// Gancho useToast y notificaciones (Toast)
const { toast } = useToast();

<ASCIIButton onClick={() => toast({ title: "SYNC", description: "Updated.", variant: "info" })}>
  INFO TOAST
</ASCIIButton>

// Migas de pan (Breadcrumb)
<ASCIIBreadcrumb>
  <ASCIIBreadcrumbItem>root</ASCIIBreadcrumbItem>
  <ASCIIBreadcrumbSeparator />
  <ASCIIBreadcrumbItem active>node_alpha</ASCIIBreadcrumbItem>
</ASCIIBreadcrumb>`}
          >
            <div className="space-y-4 w-full">
              <div className="flex flex-wrap gap-2">
                <ASCIIButton
                  size="sm"
                  variant="solid"
                  onClick={() => toast({ title: "SYSTEM SYNC", description: "Node database updated.", variant: "info" })}
                >
                  INFO TOAST
                </ASCIIButton>
                <ASCIIButton
                  size="sm"
                  variant="solid"
                  onClick={() => toast({ title: "ACCESS PERMISSION", description: "Node authorization granted.", variant: "success" })}
                >
                  SUCCESS TOAST
                </ASCIIButton>
                <ASCIIButton
                  size="sm"
                  variant="solid"
                  onClick={() => toast({ title: "WARNING OVERHEAT", description: "Reactor chamber exceeds 85°C.", variant: "warning" })}
                >
                  WARN TOAST
                </ASCIIButton>
                <ASCIIButton
                  size="sm"
                  variant="solid"
                  onClick={() => toast({ title: "CRITICAL SYSTEM FAULT", description: "Authorization signature corrupt.", variant: "error" })}
                >
                  ERROR TOAST
                </ASCIIButton>
              </div>

              <div className="border-t border-dashed border-au-line/10 pt-4">
                <span className="text-xs text-au-muted block mb-2 font-bold">// BREADCRUMBS</span>
                <ASCIIBreadcrumb>
                  <ASCIIBreadcrumbItem>root</ASCIIBreadcrumbItem>
                  <ASCIIBreadcrumbSeparator />
                  <ASCIIBreadcrumbItem>telemetry</ASCIIBreadcrumbItem>
                  <ASCIIBreadcrumbSeparator />
                  <ASCIIBreadcrumbItem active>node_alpha</ASCIIBreadcrumbItem>
                </ASCIIBreadcrumb>
              </div>
            </div>
          </CodePreview>

          <CodePreview
            title="Disclosures & Selectors (Accordion, Select, Slider)"
            code={`// Acordeón desplegable (Accordion)
<ASCIIAccordion type="single" defaultValue="item-1">
  <ASCIIAccordionItem value="item-1">
    <ASCIIAccordionTrigger>SECTION 01</ASCIIAccordionTrigger>
    <ASCIIAccordionContent>Content details...</ASCIIAccordionContent>
  </ASCIIAccordionItem>
</ASCIIAccordion>

// Menú desplegable de selección (Select)
<ASCIISelect value={selectVal} onValueChange={setSelectVal}>
  <ASCIISelectTrigger placeholder="Choose environment..." />
  <ASCIISelectContent>
    <ASCIISelectItem value="opt1">Production Node</ASCIISelectItem>
  </ASCIISelectContent>
</ASCIISelect>

// Deslizador interactivo (Slider)
<ASCIISlider value={sliderVal} onChange={setSliderVal} length={15} />`}
          >
            <div className="space-y-4 w-full">
              <span className="text-xs text-au-muted block font-bold">// ACCORDION (SINGLE SELECTION)</span>
              <ASCIIAccordion type="single" defaultValue="item-1">
                <ASCIIAccordionItem value="item-1">
                  <ASCIIAccordionTrigger>SECTION 01: ENGINE CORE USAGE</ASCIIAccordionTrigger>
                  <ASCIIAccordionContent>
                    Core engine is running at 4.2 GHz. Primary thread allocation is assigned to system diagnostics, memory optimization routines, and neural networking subroutines.
                  </ASCIIAccordionContent>
                </ASCIIAccordionItem>
                <ASCIIAccordionItem value="item-2">
                  <ASCIIAccordionTrigger>SECTION 02: GATEWAY SECURE PORTS</ASCIIAccordionTrigger>
                  <ASCIIAccordionContent>
                    Active ports: 22 (SSH), 80 (HTTP), 443 (HTTPS), 5173 (VITE-DEV). Authentication protocols require active SSH keys and SHA-256 signatures.
                  </ASCIIAccordionContent>
                </ASCIIAccordionItem>
              </ASCIIAccordion>

              <div className="grid md:grid-cols-2 gap-4 border-t border-dashed border-au-line/10 pt-4">
                <div className="space-y-2">
                  <span className="text-xs text-au-muted block font-bold">// DROPDOWN SELECT</span>
                  <ASCIISelect value={selectVal} onValueChange={setSelectVal}>
                    <ASCIISelectTrigger placeholder="Choose environment..." />
                    <ASCIISelectContent>
                      <ASCIISelectItem value="opt1">Production Node</ASCIISelectItem>
                      <ASCIISelectItem value="opt2">Staging Sandbox</ASCIISelectItem>
                      <ASCIISelectItem value="opt3">Development Grid</ASCIISelectItem>
                    </ASCIISelectContent>
                  </ASCIISelect>
                </div>

                <div className="space-y-2">
                  <span className="text-xs text-au-muted block font-bold">// INTERACTIVE LEVEL SLIDER</span>
                  <ASCIISlider value={sliderVal} onChange={setSliderVal} length={15} />
                </div>
              </div>
            </div>
          </CodePreview>

          <CodePreview
            title="Status Indicators & Feedback (Alert, Skeleton, Spinner)"
            code={`// Alerta visual de estado (Alert)
<ASCIIAlert variant="warning">
  <ASCIIAlertTitle>REACTOR WARNING</ASCIIAlertTitle>
  <ASCIIAlertDescription>Chamber temperature warning.</ASCIIAlertDescription>
</ASCIIAlert>

// Marcador de posición de carga (Skeleton)
<ASCIISkeleton char="▒" length={20} className="w-full" />

// Cargadores giratorios CLI (Spinner)
<ASCIISpinner speedMs={100} />`}
          >
            <div className="space-y-4 w-full">
              <ASCIIAlert variant="warning">
                <ASCIIAlertTitle>REACTOR WARNING</ASCIIAlertTitle>
                <ASCIIAlertDescription>
                  Chamber temperature warning indicator: sensor logs reports level exceeding safe limits.
                </ASCIIAlertDescription>
              </ASCIIAlert>

              <div className="grid grid-cols-2 gap-4 border-t border-dashed border-au-line/10 pt-4">
                <div className="space-y-2">
                  <span className="text-xs text-au-muted block font-bold">// SKELETON PREVIEW LOADERS</span>
                  <ASCIISkeleton char="▒" length={20} className="w-full" />
                  <ASCIISkeleton char="░" length={30} className="w-2/3" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs text-au-muted block font-bold">// CLI SPINNING LOADERS</span>
                  <div className="flex items-center gap-4 text-xs">
                    <ASCIISpinner speedMs={100} />
                    <span className="text-au-muted">LOADING CORRUPTED DATA...</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <ASCIISpinner speedMs={200} />
                    <span className="text-au-muted">SYNCING DATA STREAM...</span>
                  </div>
                </div>
              </div>
            </div>
          </CodePreview>
        </div>
      </Section>

      <ASCIILine width={120} className="px-6 opacity-30" />

      <ASCIIFooter
        brand="Components ASCII · ascii-ui"
        right={
          <a href="#home" className="hover:text-au-accent transition-colors">
            [ ↑ top ]
          </a>
        }
      />
    </div>
  );
}

export default function Demo() {
  return (
    <ToastProvider>
      <DemoContent />
    </ToastProvider>
  );
}
