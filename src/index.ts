// ascii-ui v2 — Premium Monochrome Terminal System

// ─── Core Components ─────────────────────────────────────────
export {
  ASCIIBorder,
  ASCIIBox,
  ASCIIBorderSVG,
  ASCIIBoxSVG,
  ASCIIDivider,
  ASCIICursor,
  ASCIITag,
  ASCIINumberLabel,
  ASCIIComment,
} from "./components/ascii-core";

// ─── Progress & Stats ────────────────────────────────────────
export {
  ASCIIProgress,
  ASCIIProgressGroup,
  ASCIIBarChart,
  ASCIIStatBox,
} from "./components/ascii-progress";

// ─── Layout Components ───────────────────────────────────────
export {
  ASCIINav,
  ASCIIHero,
  ASCIIPrompt,
  ASCIIFooter,
} from "./components/ascii-layout";

// ─── Display Components ──────────────────────────────────────
export {
  ASCIICard,
  ASCIICardGrid,
  ASCIICardNumber,
  ASCIICardTitle,
  ASCIICardSubtitle,
  ASCIICardDescription,
  ASCIICardTags,
  ASCIICardIcon,
  ASCIITechIcon,
  ASCIITechStack,
  ASCIIContact,
  ASCIIContactItem,
  ASCIIAbout,
} from "./components/ascii-display";

// ─── Art Components ──────────────────────────────────────────
export {
  ASCIIArtText,
  ASCIIDotArt,
  ASCIIPortrait,
  ASCIIOrbitalRings,
  ASCIIFloatingPanels,
  ASCIILine,
  ASCIICorner,
} from "./components/ascii-art";

// ─── Logo Components ─────────────────────────────────────────
export {
  ASCIILogoBox,
  ASCIILogoCard,
  ASCIILogoGrid,
} from "./components/ascii-logo";

// ─── Premium Components ──────────────────────────────────────
export {
  ASCIIResearchLogs,
  ASCIICaseStudy,
  ASCIILiveMetrics,
  ASCIIContactTerminal,
} from "./components/ascii-premium";

// ─── Reveal / Performance ────────────────────────────────────
export { ASCIIRevealSection } from "./components/ascii-reveal";

// ─── Frame Wrapper ──────────────────────────────────────────
export { ASCIIFrame } from "./components/ascii-frame";

// ─── Chart Components ───────────────────────────────────────
export {
  ASCIIPieChart,
  ASCIIBarChartV,
  ASCIILineChart,
  ASCIIAreaChart,
} from "./components/ascii-charts";

// ─── Interactive Components ─────────────────────────────────
export {
  ASCIIButton,
  ASCIIButtonGroup,
  ASCIIInput,
  ASCIITextarea,
  ASCIIInputGroup,
  ASCIICheckbox,
  ASCIISwitch,
  ASCIIRadioGroup,
  ASCIIRadioGroupItem,
} from "./components/ascii-interactive";

// ─── Tabs Components ─────────────────────────────────────────
export {
  ASCIITabs,
  ASCIITabsList,
  ASCIITabsTrigger,
  ASCIITabsContent,
} from "./components/ascii-tabs";

// ─── Table Components ────────────────────────────────────────
export {
  ASCIITable,
  ASCIITableHeader,
  ASCIITableBody,
  ASCIITableRow,
  ASCIITableHead,
  ASCIITableCell,
  ASCIITableCaption,
  ASCIIDataTable,
} from "./components/ascii-table";

// ─── Disclosure Components ───────────────────────────────────
export {
  ASCIIAccordion,
  ASCIIAccordionItem,
  ASCIIAccordionTrigger,
  ASCIIAccordionContent,
  ASCIICollapsible,
  ASCIICollapsibleTrigger,
  ASCIICollapsibleContent,
} from "./components/ascii-disclosure";

// ─── Feedback & Toast Components ─────────────────────────────
export {
  ASCIIAlert,
  ASCIIAlertTitle,
  ASCIIAlertDescription,
  ASCIISkeleton,
  ASCIISpinner,
  ToastProvider,
  useToast,
} from "./components/ascii-feedback";

// ─── Overlay Components ───────────────────────────────────────
export {
  ASCIIDialog,
  ASCIIDialogTrigger,
  ASCIIDialogContent,
  ASCIIDialogClose,
  ASCIIAlertDialog,
  ASCIIAlertDialogTrigger,
  ASCIIAlertDialogContent,
  ASCIIAlertDialogClose,
  ASCIISheet,
  ASCIISheetTrigger,
  ASCIISheetContent,
} from "./components/ascii-overlay";

// ─── Navigation & Selection Components ───────────────────────
export {
  ASCIIBreadcrumb,
  ASCIIBreadcrumbItem,
  ASCIIBreadcrumbSeparator,
  ASCIISelect,
  ASCIISelectTrigger,
  ASCIISelectContent,
  ASCIISelectItem,
  ASCIISlider,
} from "./components/ascii-navigation";

// ─── Hooks ───────────────────────────────────────────────────
export { useAsciiReveal } from "./hooks/useAsciiReveal";

// ─── Utilities ───────────────────────────────────────────────
export {
  asciiProgress,
  lineNum,
  asciiLine,
  asciiBox,
  truncate,
  centerText,
  arrow,
  clamp,
} from "./utils/ascii";
