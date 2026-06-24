import * as React from 'react';
import React__default from 'react';

declare const CORNERS_RECORD: {
    readonly frame: "<line x1=\"2.5\" y1=\"6\" x2=\"9.5\" y2=\"6\"/><line x1=\"6\" y1=\"2.5\" x2=\"6\" y2=\"9.5\"/><line x1=\"26.5\" y1=\"6\" x2=\"33.5\" y2=\"6\"/><line x1=\"30\" y1=\"2.5\" x2=\"30\" y2=\"9.5\"/><line x1=\"2.5\" y1=\"30\" x2=\"9.5\" y2=\"30\"/><line x1=\"6\" y1=\"26.5\" x2=\"6\" y2=\"33.5\"/><line x1=\"26.5\" y1=\"30\" x2=\"33.5\" y2=\"30\"/><line x1=\"30\" y1=\"26.5\" x2=\"30\" y2=\"33.5\"/>";
    readonly "frame-l": "<line x1=\"6\" y1=\"6\" x2=\"12\" y2=\"6\"/><line x1=\"6\" y1=\"6\" x2=\"6\" y2=\"12\"/><line x1=\"30\" y1=\"6\" x2=\"24\" y2=\"6\"/><line x1=\"30\" y1=\"6\" x2=\"30\" y2=\"12\"/><line x1=\"6\" y1=\"30\" x2=\"12\" y2=\"30\"/><line x1=\"6\" y1=\"30\" x2=\"6\" y2=\"24\"/><line x1=\"30\" y1=\"30\" x2=\"24\" y2=\"30\"/><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"24\"/>";
};
type FrameVariant = keyof typeof CORNERS_RECORD;

type BorderStyle = "solid" | "double" | "dashed" | "dots";
type BorderStyleOrFrame = BorderStyle | FrameVariant;
interface ASCIIBorderProps {
    children: React__default.ReactNode;
    style?: BorderStyleOrFrame;
    className?: string;
    glow?: boolean;
    padding?: string;
}
declare const ASCIIBorder: React__default.NamedExoticComponent<ASCIIBorderProps>;
interface ASCIIBoxProps {
    children: React__default.ReactNode;
    title?: string;
    className?: string;
    variant?: BorderStyleOrFrame | "terminal" | "highlight";
    glow?: boolean;
}
declare const ASCIIBox: React__default.NamedExoticComponent<ASCIIBoxProps>;
declare const ASCIIBorderSVG: React__default.NamedExoticComponent<ASCIIBorderProps>;
declare const ASCIIBoxSVG: React__default.NamedExoticComponent<ASCIIBoxProps>;
interface ASCIIDividerProps {
    label?: string;
    width?: number;
    char?: string;
    className?: string;
    variant?: "line" | "section" | "comment";
}
declare const ASCIIDivider: React__default.NamedExoticComponent<ASCIIDividerProps>;
interface ASCIICursorProps {
    variant?: "block" | "underscore" | "pipe";
    className?: string;
}
declare const ASCIICursor: React__default.NamedExoticComponent<ASCIICursorProps>;
interface ASCIITagProps {
    children: React__default.ReactNode;
    variant?: "default" | "filled" | "outline";
    className?: string;
}
declare const ASCIITag: React__default.NamedExoticComponent<ASCIITagProps>;
interface ASCIINumberLabelProps {
    number: number | string;
    className?: string;
}
declare const ASCIINumberLabel: React__default.NamedExoticComponent<ASCIINumberLabelProps>;
interface ASCIICommentProps {
    children: React__default.ReactNode;
    className?: string;
}
declare const ASCIIComment: React__default.NamedExoticComponent<ASCIICommentProps>;

interface ASCIIProgressProps {
    value: number;
    max?: number;
    length?: number;
    showLabel?: boolean;
    label?: string;
    filledChar?: string;
    emptyChar?: string;
    className?: string;
}
declare const ASCIIProgress: React__default.NamedExoticComponent<ASCIIProgressProps>;
interface ProgressItem {
    label: string;
    value: number;
    max?: number;
}
interface ASCIIProgressGroupProps {
    items: ProgressItem[];
    length?: number;
    className?: string;
}
declare const ASCIIProgressGroup: React__default.NamedExoticComponent<ASCIIProgressGroupProps>;
interface ASCIIBarChartProps {
    items: ProgressItem[];
    maxBarWidth?: number;
    className?: string;
}
declare const ASCIIBarChart: React__default.NamedExoticComponent<ASCIIBarChartProps>;
interface ASCIIStatBoxProps {
    stats: {
        label: string;
        value: string | number;
    }[];
    className?: string;
}
declare const ASCIIStatBox: React__default.NamedExoticComponent<ASCIIStatBoxProps>;

interface NavItem {
    label: string;
    href: string;
    number?: number;
}
interface ASCIINavProps {
    items: NavItem[];
    brand?: React__default.ReactNode;
    action?: React__default.ReactNode;
    className?: string;
    heightClass?: string;
}
declare const ASCIINav: React__default.NamedExoticComponent<ASCIINavProps>;
interface ASCIIHeroProps {
    title?: string;
    subtitle?: string;
    prompt?: string;
    description?: string;
    cta?: React__default.ReactNode;
    children?: React__default.ReactNode;
    className?: string;
    lineNumbers?: boolean;
    lineCount?: number;
}
declare const ASCIIHero: React__default.NamedExoticComponent<ASCIIHeroProps>;
interface ASCIIPromptProps {
    command?: string;
    children?: React__default.ReactNode;
    showCursor?: boolean;
    variant?: "input" | "output" | "multi";
    className?: string;
}
declare const ASCIIPrompt: React__default.NamedExoticComponent<ASCIIPromptProps>;
interface ASCIIFooterProps {
    brand?: string;
    year?: number;
    right?: React__default.ReactNode;
    className?: string;
}
declare const ASCIIFooter: React__default.NamedExoticComponent<ASCIIFooterProps>;

interface ASCIICardProps {
    children?: React__default.ReactNode;
    width?: number;
    variant?: "default" | FrameVariant;
    href?: string;
    className?: string;
}
declare const ASCIICard: React__default.NamedExoticComponent<ASCIICardProps>;
interface ASCIICardNumberProps {
    children: React__default.ReactNode;
    className?: string;
}
declare const ASCIICardNumber: React__default.NamedExoticComponent<ASCIICardNumberProps>;
interface ASCIICardTitleProps {
    children: React__default.ReactNode;
    className?: string;
}
declare const ASCIICardTitle: React__default.NamedExoticComponent<ASCIICardTitleProps>;
interface ASCIICardSubtitleProps {
    children: React__default.ReactNode;
    className?: string;
}
declare const ASCIICardSubtitle: React__default.NamedExoticComponent<ASCIICardSubtitleProps>;
interface ASCIICardDescriptionProps {
    children: React__default.ReactNode;
    className?: string;
}
declare const ASCIICardDescription: React__default.NamedExoticComponent<ASCIICardDescriptionProps>;
interface ASCIICardTagsProps {
    tags?: string[];
    children?: React__default.ReactNode;
    className?: string;
}
declare const ASCIICardTags: React__default.NamedExoticComponent<ASCIICardTagsProps>;
interface ASCIICardIconProps {
    children: React__default.ReactNode;
    className?: string;
}
declare const ASCIICardIcon: React__default.NamedExoticComponent<ASCIICardIconProps>;
interface ASCIICardGridProps {
    children: React__default.ReactNode;
    columns?: 1 | 2 | 3 | 4;
    className?: string;
}
declare const ASCIICardGrid: React__default.NamedExoticComponent<ASCIICardGridProps>;
interface ASCIITechIconProps {
    name: string;
    icon?: string;
    className?: string;
}
declare const ASCIITechIcon: React__default.NamedExoticComponent<ASCIITechIconProps>;
interface ASCIITechStackProps {
    children?: React__default.ReactNode;
    className?: string;
    columns?: 4 | 5 | 6 | 7 | 8 | 10;
}
declare const ASCIITechStack: React__default.NamedExoticComponent<ASCIITechStackProps>;
interface ASCIIContactProps {
    children?: React__default.ReactNode;
    className?: string;
}
declare const ASCIIContact: React__default.NamedExoticComponent<ASCIIContactProps>;
interface ASCIIContactItemProps {
    label: string;
    href?: string;
    children: React__default.ReactNode;
    className?: string;
}
declare const ASCIIContactItem: React__default.NamedExoticComponent<ASCIIContactItemProps>;
interface ASCIIAboutProps {
    lines: string[];
    stats?: {
        label: string;
        value: string | number;
    }[];
    skills?: {
        label: string;
        value: number;
    }[];
    className?: string;
}
declare const ASCIIAbout: React__default.NamedExoticComponent<ASCIIAboutProps>;

interface ASCIIArtTextProps {
    text: string;
    className?: string;
    glow?: boolean;
}
declare const ASCIIArtText: React__default.NamedExoticComponent<ASCIIArtTextProps>;
interface ASCIIDotArtProps {
    seed?: string;
    width?: number;
    height?: number;
    chars?: string;
    className?: string;
}
declare const ASCIIDotArt: React__default.NamedExoticComponent<ASCIIDotArtProps>;
interface ASCIIPortraitProps {
    seed?: string;
    width?: number;
    height?: number;
    chars?: string;
    className?: string;
}
declare const ASCIIPortrait: React__default.NamedExoticComponent<ASCIIPortraitProps>;
interface ASCIIOrbitalRingsProps {
    count?: number;
    className?: string;
}
declare const ASCIIOrbitalRings: React__default.NamedExoticComponent<ASCIIOrbitalRingsProps>;
interface PanelItem {
    label: string;
    value: string;
}
interface ASCIIFloatingPanelsProps {
    panels: PanelItem[];
    className?: string;
}
declare const ASCIIFloatingPanels: React__default.NamedExoticComponent<ASCIIFloatingPanelsProps>;
interface ASCIILineProps {
    width?: number;
    style?: "solid" | "double" | "dots" | "arrows" | "mixed";
    className?: string;
}
declare const ASCIILine: React__default.NamedExoticComponent<ASCIILineProps>;
interface ASCIICornerProps {
    position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
    size?: number;
    className?: string;
}
declare const ASCIICorner: React__default.NamedExoticComponent<ASCIICornerProps>;

interface ASCIILogoBoxProps {
    text: string;
    width?: number;
    className?: string;
}
declare const ASCIILogoBox: React__default.NamedExoticComponent<ASCIILogoBoxProps>;
interface LogoItem {
    name: string;
    text?: string;
    href?: string;
}
interface ASCIILogoCardProps extends LogoItem {
    className?: string;
}
declare const ASCIILogoCard: React__default.NamedExoticComponent<ASCIILogoCardProps>;
interface ASCIILogoGridProps {
    items: LogoItem[];
    columns?: 2 | 3 | 4 | 5 | 6 | 7 | 8;
    className?: string;
}
declare const ASCIILogoGrid: React__default.NamedExoticComponent<ASCIILogoGridProps>;

interface ResearchLog {
    date: string;
    title: string;
}
interface ASCIIResearchLogsProps {
    logs: ResearchLog[];
    className?: string;
}
declare const ASCIIResearchLogs: React__default.NamedExoticComponent<ASCIIResearchLogsProps>;
interface CaseStudyStep {
    phase: string;
    content: string;
}
interface ASCIICaseStudyProps {
    title: string;
    steps: CaseStudyStep[];
    className?: string;
}
declare const ASCIICaseStudy: React__default.NamedExoticComponent<ASCIICaseStudyProps>;
interface Metric {
    label: string;
    value: string;
}
interface ASCIILiveMetricsProps {
    metrics: Metric[];
    className?: string;
}
declare const ASCIILiveMetrics: React__default.NamedExoticComponent<ASCIILiveMetricsProps>;
interface ASCIIContactTerminalProps {
    headline: string;
    subheadline?: string;
    className?: string;
}
declare const ASCIIContactTerminal: React__default.NamedExoticComponent<ASCIIContactTerminalProps>;

interface ASCIIRevealSectionProps {
    children: React__default.ReactNode;
    className?: string;
    as?: keyof React__default.JSX.IntrinsicElements;
}
declare const ASCIIRevealSection: React__default.NamedExoticComponent<ASCIIRevealSectionProps>;

interface ASCIIFrameProps {
    children: React__default.ReactNode;
    className?: string;
    as?: "div" | "span" | "section" | "article" | "nav" | "a" | "button";
    href?: string;
    padding?: string;
    minWidth?: string;
    variant?: FrameVariant;
    dim?: number;
}
declare const ASCIIFrame: React__default.NamedExoticComponent<ASCIIFrameProps>;

interface PieData {
    label: string;
    value: number;
}
interface ASCIIPieChartProps {
    data: PieData[];
    size?: number;
    donut?: boolean;
    className?: string;
}
declare const ASCIIPieChart: React__default.NamedExoticComponent<ASCIIPieChartProps>;
interface BarData {
    label: string;
    value: number;
}
interface ASCIIBarChartVProps {
    data: BarData[];
    width?: number;
    height?: number;
    className?: string;
    showGrid?: boolean;
}
declare const ASCIIBarChartV: React__default.NamedExoticComponent<ASCIIBarChartVProps>;
interface LineData {
    label: string;
    value: number;
}
interface ASCIILineChartProps {
    data: LineData[];
    width?: number;
    height?: number;
    className?: string;
    pointChar?: string;
    showGrid?: boolean;
}
declare const ASCIILineChart: React__default.NamedExoticComponent<ASCIILineChartProps>;
interface ASCIIAreaChartProps {
    data: LineData[];
    width?: number;
    height?: number;
    className?: string;
    pointChar?: string;
    fillChar?: string;
    showGrid?: boolean;
}
declare const ASCIIAreaChart: React__default.NamedExoticComponent<ASCIIAreaChartProps>;

interface ASCIIButtonProps extends React__default.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "solid" | "double" | "dashed" | "dots" | "rev" | "default" | "ghost";
    glow?: boolean;
    size?: "sm" | "md" | "lg";
}
declare const ASCIIButton: React__default.ForwardRefExoticComponent<ASCIIButtonProps & React__default.RefAttributes<HTMLButtonElement>>;
declare const ASCIIButtonGroup: React__default.NamedExoticComponent<{
    children: React__default.ReactNode;
    className?: string;
}>;
interface ASCIIInputProps extends React__default.InputHTMLAttributes<HTMLInputElement> {
    prefixLabel?: string;
    glow?: boolean;
    variant?: "default" | "solid" | "dashed" | "dots";
}
declare const ASCIIInput: React__default.ForwardRefExoticComponent<ASCIIInputProps & React__default.RefAttributes<HTMLInputElement>>;
interface ASCIITextareaProps extends React__default.TextareaHTMLAttributes<HTMLTextAreaElement> {
    prefixLabel?: string;
    glow?: boolean;
    variant?: "default" | "solid" | "dashed" | "dots";
}
declare const ASCIITextarea: React__default.ForwardRefExoticComponent<ASCIITextareaProps & React__default.RefAttributes<HTMLTextAreaElement>>;
declare const ASCIIInputGroup: React__default.NamedExoticComponent<{
    children: React__default.ReactNode;
    className?: string;
}>;
interface ASCIICheckboxProps extends Omit<React__default.InputHTMLAttributes<HTMLInputElement>, "type"> {
    label?: string;
    checkedChar?: "x" | "■" | "X";
}
declare const ASCIICheckbox: React__default.ForwardRefExoticComponent<ASCIICheckboxProps & React__default.RefAttributes<HTMLInputElement>>;
interface ASCIISwitchProps extends Omit<React__default.InputHTMLAttributes<HTMLInputElement>, "type"> {
    label?: string;
    variant?: "slider" | "text";
}
declare const ASCIISwitch: React__default.ForwardRefExoticComponent<ASCIISwitchProps & React__default.RefAttributes<HTMLInputElement>>;
interface ASCIIRadioGroupProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, "onChange"> {
    value?: string;
    defaultValue?: string;
    name?: string;
    onChange?: (value: string) => void;
    children: React__default.ReactNode;
}
declare const ASCIIRadioGroup: React__default.ForwardRefExoticComponent<ASCIIRadioGroupProps & React__default.RefAttributes<HTMLDivElement>>;
interface ASCIIRadioGroupItemProps extends Omit<React__default.InputHTMLAttributes<HTMLInputElement>, "type" | "name"> {
    label?: string;
    value: string;
}
declare const ASCIIRadioGroupItem: React__default.ForwardRefExoticComponent<ASCIIRadioGroupItemProps & React__default.RefAttributes<HTMLInputElement>>;

interface ASCIITabsProps extends React__default.HTMLAttributes<HTMLDivElement> {
    defaultValue: string;
    value?: string;
    onValueChange?: (value: string) => void;
    children: React__default.ReactNode;
}
declare const ASCIITabs: React__default.ForwardRefExoticComponent<ASCIITabsProps & React__default.RefAttributes<HTMLDivElement>>;
interface ASCIITabsListProps extends React__default.HTMLAttributes<HTMLDivElement> {
    children: React__default.ReactNode;
}
declare const ASCIITabsList: React__default.ForwardRefExoticComponent<ASCIITabsListProps & React__default.RefAttributes<HTMLDivElement>>;
interface ASCIITabsTriggerProps extends React__default.ButtonHTMLAttributes<HTMLButtonElement> {
    value: string;
    children: React__default.ReactNode;
}
declare const ASCIITabsTrigger: React__default.ForwardRefExoticComponent<ASCIITabsTriggerProps & React__default.RefAttributes<HTMLButtonElement>>;
interface ASCIITabsContentProps extends React__default.HTMLAttributes<HTMLDivElement> {
    value: string;
    children: React__default.ReactNode;
}
declare const ASCIITabsContent: React__default.ForwardRefExoticComponent<ASCIITabsContentProps & React__default.RefAttributes<HTMLDivElement>>;

declare const ASCIITable: React__default.ForwardRefExoticComponent<React__default.TableHTMLAttributes<HTMLTableElement> & React__default.RefAttributes<HTMLTableElement>>;
declare const ASCIITableHeader: React__default.ForwardRefExoticComponent<React__default.HTMLAttributes<HTMLTableSectionElement> & React__default.RefAttributes<HTMLTableSectionElement>>;
declare const ASCIITableBody: React__default.ForwardRefExoticComponent<React__default.HTMLAttributes<HTMLTableSectionElement> & React__default.RefAttributes<HTMLTableSectionElement>>;
declare const ASCIITableRow: React__default.ForwardRefExoticComponent<React__default.HTMLAttributes<HTMLTableRowElement> & React__default.RefAttributes<HTMLTableRowElement>>;
declare const ASCIITableHead: React__default.ForwardRefExoticComponent<React__default.ThHTMLAttributes<HTMLTableCellElement> & React__default.RefAttributes<HTMLTableCellElement>>;
declare const ASCIITableCell: React__default.ForwardRefExoticComponent<React__default.TdHTMLAttributes<HTMLTableCellElement> & React__default.RefAttributes<HTMLTableCellElement>>;
declare const ASCIITableCaption: React__default.ForwardRefExoticComponent<React__default.HTMLAttributes<HTMLTableCaptionElement> & React__default.RefAttributes<HTMLTableCaptionElement>>;
interface ASCIIDataTableProps {
    columns: {
        header: string;
        accessor: string;
        className?: string;
    }[];
    data: Record<string, any>[];
    caption?: string;
    className?: string;
    variant?: "table" | "raw";
}
declare const ASCIIDataTable: React__default.NamedExoticComponent<ASCIIDataTableProps>;

interface ASCIIAccordionProps extends React__default.HTMLAttributes<HTMLDivElement> {
    type?: "single" | "multiple";
    defaultValue?: string | string[];
    value?: string | string[];
    onValueChange?: (value: any) => void;
    children: React__default.ReactNode;
}
declare const ASCIIAccordion: React__default.ForwardRefExoticComponent<ASCIIAccordionProps & React__default.RefAttributes<HTMLDivElement>>;
interface ASCIIAccordionItemProps extends React__default.HTMLAttributes<HTMLDivElement> {
    value: string;
    children: React__default.ReactNode;
}
declare const ASCIIAccordionItem: React__default.ForwardRefExoticComponent<ASCIIAccordionItemProps & React__default.RefAttributes<HTMLDivElement>>;
interface ASCIIAccordionTriggerProps extends React__default.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React__default.ReactNode;
}
declare const ASCIIAccordionTrigger: React__default.ForwardRefExoticComponent<ASCIIAccordionTriggerProps & React__default.RefAttributes<HTMLButtonElement>>;
interface ASCIIAccordionContentProps extends React__default.HTMLAttributes<HTMLDivElement> {
    children: React__default.ReactNode;
}
declare const ASCIIAccordionContent: React__default.ForwardRefExoticComponent<ASCIIAccordionContentProps & React__default.RefAttributes<HTMLDivElement>>;
interface ASCIICollapsibleProps extends React__default.HTMLAttributes<HTMLDivElement> {
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    children: React__default.ReactNode;
}
declare const ASCIICollapsible: React__default.ForwardRefExoticComponent<ASCIICollapsibleProps & React__default.RefAttributes<HTMLDivElement>>;
interface ASCIICollapsibleTriggerProps extends React__default.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React__default.ReactNode;
}
declare const ASCIICollapsibleTrigger: React__default.ForwardRefExoticComponent<ASCIICollapsibleTriggerProps & React__default.RefAttributes<HTMLButtonElement>>;
interface ASCIICollapsibleContentProps extends React__default.HTMLAttributes<HTMLDivElement> {
    children: React__default.ReactNode;
}
declare const ASCIICollapsibleContent: React__default.ForwardRefExoticComponent<ASCIICollapsibleContentProps & React__default.RefAttributes<HTMLDivElement>>;

interface ASCIIAlertProps extends React__default.HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "info" | "warning" | "error" | "success";
}
declare const ASCIIAlert: React__default.ForwardRefExoticComponent<ASCIIAlertProps & React__default.RefAttributes<HTMLDivElement>>;
declare const ASCIIAlertTitle: React__default.ForwardRefExoticComponent<React__default.HTMLAttributes<HTMLHeadingElement> & React__default.RefAttributes<HTMLHeadingElement>>;
declare const ASCIIAlertDescription: React__default.ForwardRefExoticComponent<React__default.HTMLAttributes<HTMLDivElement> & React__default.RefAttributes<HTMLDivElement>>;
interface ASCIISkeletonProps extends React__default.HTMLAttributes<HTMLDivElement> {
    char?: string;
    length?: number;
}
declare const ASCIISkeleton: React__default.NamedExoticComponent<ASCIISkeletonProps>;
interface ASCIISpinnerProps extends React__default.HTMLAttributes<HTMLSpanElement> {
    speedMs?: number;
}
declare const ASCIISpinner: React__default.NamedExoticComponent<ASCIISpinnerProps>;
interface Toast {
    id: string;
    title?: string;
    description?: string;
    variant?: "default" | "info" | "warning" | "error" | "success";
    duration?: number;
}
interface ToastContextType {
    toast: (opts: Omit<Toast, "id">) => void;
    toasts: Toast[];
    dismiss: (id: string) => void;
}
declare const useToast: () => ToastContextType;
declare const ToastProvider: ({ children }: {
    children: React__default.ReactNode;
}) => React__default.JSX.Element;

interface ASCIIDialogProps {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    defaultOpen?: boolean;
    children: React__default.ReactNode;
}
declare const ASCIIDialog: ({ open, onOpenChange, defaultOpen, children }: ASCIIDialogProps) => React__default.JSX.Element;
interface ASCIIDialogTriggerProps {
    asChild?: boolean;
    children: React__default.ReactNode;
}
declare const ASCIIDialogTrigger: ({ children }: ASCIIDialogTriggerProps) => React__default.ReactElement<any, string | React__default.JSXElementConstructor<any>>;
interface ASCIIDialogContentProps extends React__default.HTMLAttributes<HTMLDivElement> {
    children: React__default.ReactNode;
}
declare const ASCIIDialogContent: React__default.ForwardRefExoticComponent<ASCIIDialogContentProps & React__default.RefAttributes<HTMLDivElement>>;
declare const ASCIIDialogClose: ({ children }: {
    children: React__default.ReactNode;
}) => React__default.ReactElement<any, string | React__default.JSXElementConstructor<any>>;
declare const ASCIIAlertDialog: ({ open, onOpenChange, defaultOpen, children }: ASCIIDialogProps) => React__default.JSX.Element;
declare const ASCIIAlertDialogTrigger: ({ children }: ASCIIDialogTriggerProps) => React__default.ReactElement<any, string | React__default.JSXElementConstructor<any>>;
declare const ASCIIAlertDialogClose: ({ children }: {
    children: React__default.ReactNode;
}) => React__default.ReactElement<any, string | React__default.JSXElementConstructor<any>>;
interface ASCIIAlertDialogContentProps extends React__default.HTMLAttributes<HTMLDivElement> {
    title: string;
    description?: string;
    cancelText?: string;
    confirmText?: string;
    onConfirm: () => void;
}
declare const ASCIIAlertDialogContent: React__default.ForwardRefExoticComponent<ASCIIAlertDialogContentProps & React__default.RefAttributes<HTMLDivElement>>;
interface ASCIISheetProps {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    defaultOpen?: boolean;
    children: React__default.ReactNode;
}
declare const ASCIISheet: ({ open, onOpenChange, defaultOpen, children }: ASCIISheetProps) => React__default.JSX.Element;
declare const ASCIISheetTrigger: ({ children }: {
    children: React__default.ReactNode;
}) => React__default.ReactElement<any, string | React__default.JSXElementConstructor<any>>;
interface ASCIISheetContentProps extends React__default.HTMLAttributes<HTMLDivElement> {
    side?: "left" | "right";
    children: React__default.ReactNode;
}
declare const ASCIISheetContent: React__default.ForwardRefExoticComponent<ASCIISheetContentProps & React__default.RefAttributes<HTMLDivElement>>;

interface ASCIIBreadcrumbProps extends React__default.HTMLAttributes<HTMLElement> {
    children: React__default.ReactNode;
}
declare const ASCIIBreadcrumb: React__default.ForwardRefExoticComponent<ASCIIBreadcrumbProps & React__default.RefAttributes<HTMLElement>>;
interface ASCIIBreadcrumbItemProps extends React__default.LiHTMLAttributes<HTMLLIElement> {
    children: React__default.ReactNode;
    active?: boolean;
}
declare const ASCIIBreadcrumbItem: React__default.ForwardRefExoticComponent<ASCIIBreadcrumbItemProps & React__default.RefAttributes<HTMLLIElement>>;
declare const ASCIIBreadcrumbSeparator: React__default.NamedExoticComponent<{
    children?: React__default.ReactNode;
    className?: string;
}>;
interface ASCIISelectProps {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    children: React__default.ReactNode;
}
declare const ASCIISelect: ({ value, defaultValue, onValueChange, children }: ASCIISelectProps) => React__default.JSX.Element;
interface ASCIISelectTriggerProps extends React__default.ButtonHTMLAttributes<HTMLButtonElement> {
    placeholder?: string;
}
declare const ASCIISelectTrigger: React__default.ForwardRefExoticComponent<ASCIISelectTriggerProps & React__default.RefAttributes<HTMLButtonElement>>;
declare const ASCIISelectContent: ({ children, className }: {
    children: React__default.ReactNode;
    className?: string;
}) => React__default.JSX.Element;
interface ASCIISelectItemProps extends React__default.HTMLAttributes<HTMLDivElement> {
    value: string;
    children: string;
}
declare const ASCIISelectItem: React__default.ForwardRefExoticComponent<ASCIISelectItemProps & React__default.RefAttributes<HTMLDivElement>>;
interface ASCIISliderProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, "onChange"> {
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    length?: number;
    onChange?: (val: number) => void;
}
declare const ASCIISlider: React__default.ForwardRefExoticComponent<ASCIISliderProps & React__default.RefAttributes<HTMLDivElement>>;

interface UseAsciiRevealOptions {
    threshold?: number;
    rootMargin?: string;
    triggerOnce?: boolean;
}
declare function useAsciiReveal<T extends HTMLElement = HTMLDivElement>({ threshold, rootMargin, triggerOnce, }?: UseAsciiRevealOptions): {
    ref: React.RefObject<T | null>;
    isVisible: boolean;
};

/**
 * Generates an ASCII progress bar
 * @param percent - Value from 0 to 100
 * @param length - Number of character slots
 * @param filled - Character for filled slots (default: █)
 * @param empty - Character for empty slots (default: ░)
 * @returns Formatted progress bar string
 */
declare function asciiProgress(percent: number, length?: number, filled?: string, empty?: string): string;
/**
 * Generates a line number prefix
 */
declare function lineNum(n: number, pad?: number): string;
/**
 * Creates a horizontal ASCII line
 */
declare function asciiLine(width: number, char?: string): string;
/**
 * Creates a box with ASCII borders
 */
declare function asciiBox(content: string[], width?: number): string;
/**
 * Truncates text with ellipsis
 */
declare function truncate(str: string, max: number): string;
/**
 * Pads text to center within a width
 */
declare function centerText(text: string, width: number): string;
/**
 * Generates ASCII arrow
 */
declare function arrow(direction?: "right" | "left" | "up" | "down"): string;
/**
 * Clamp a number between min and max
 */
declare function clamp(value: number, min: number, max: number): number;

export { ASCIIAbout, ASCIIAccordion, ASCIIAccordionContent, ASCIIAccordionItem, ASCIIAccordionTrigger, ASCIIAlert, ASCIIAlertDescription, ASCIIAlertDialog, ASCIIAlertDialogClose, ASCIIAlertDialogContent, ASCIIAlertDialogTrigger, ASCIIAlertTitle, ASCIIAreaChart, ASCIIArtText, ASCIIBarChart, ASCIIBarChartV, ASCIIBorder, ASCIIBorderSVG, ASCIIBox, ASCIIBoxSVG, ASCIIBreadcrumb, ASCIIBreadcrumbItem, ASCIIBreadcrumbSeparator, ASCIIButton, ASCIIButtonGroup, ASCIICard, ASCIICardDescription, ASCIICardGrid, ASCIICardIcon, ASCIICardNumber, ASCIICardSubtitle, ASCIICardTags, ASCIICardTitle, ASCIICaseStudy, ASCIICheckbox, ASCIICollapsible, ASCIICollapsibleContent, ASCIICollapsibleTrigger, ASCIIComment, ASCIIContact, ASCIIContactItem, ASCIIContactTerminal, ASCIICorner, ASCIICursor, ASCIIDataTable, ASCIIDialog, ASCIIDialogClose, ASCIIDialogContent, ASCIIDialogTrigger, ASCIIDivider, ASCIIDotArt, ASCIIFloatingPanels, ASCIIFooter, ASCIIFrame, ASCIIHero, ASCIIInput, ASCIIInputGroup, ASCIILine, ASCIILineChart, ASCIILiveMetrics, ASCIILogoBox, ASCIILogoCard, ASCIILogoGrid, ASCIINav, ASCIINumberLabel, ASCIIOrbitalRings, ASCIIPieChart, ASCIIPortrait, ASCIIProgress, ASCIIProgressGroup, ASCIIPrompt, ASCIIRadioGroup, ASCIIRadioGroupItem, ASCIIResearchLogs, ASCIIRevealSection, ASCIISelect, ASCIISelectContent, ASCIISelectItem, ASCIISelectTrigger, ASCIISheet, ASCIISheetContent, ASCIISheetTrigger, ASCIISkeleton, ASCIISlider, ASCIISpinner, ASCIIStatBox, ASCIISwitch, ASCIITable, ASCIITableBody, ASCIITableCaption, ASCIITableCell, ASCIITableHead, ASCIITableHeader, ASCIITableRow, ASCIITabs, ASCIITabsContent, ASCIITabsList, ASCIITabsTrigger, ASCIITag, ASCIITechIcon, ASCIITechStack, ASCIITextarea, ToastProvider, arrow, asciiBox, asciiLine, asciiProgress, centerText, clamp, lineNum, truncate, useAsciiReveal, useToast };
