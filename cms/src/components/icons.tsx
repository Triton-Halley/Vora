import { cva, type VariantProps } from "class-variance-authority";
import {
    AlignCenter,
    AlignJustify,
    AlignLeft,
    AlignRight,
    Baseline,
    Bold,
    Calendar,
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    ChevronsUpDown,
    Clock,
    Code2,
    Edit2,
    ExternalLink,
    Eye,
    EyeOff,
    Facebook,
    FileCode,
    FileText,
    Film,
    Folder,
    Globe,
    GripVertical,
    Heading1,
    Heading2,
    Heading3,
    Heading4,
    Heading5,
    Heading6,
    Headphones,
    Heart,
    HelpCircle,
    Image,
    Indent,
    Instagram,
    Italic,
    Keyboard,
    Link2,
    Link2Off,
    Linkedin,
    List,
    ListOrdered,
    Loader,
    Mail,
    Menu,
    MessageSquare,
    MessageSquarePlus,
    Minus,
    Moon,
    MoreHorizontal,
    MoreVertical,
    Outdent,
    PaintBucket,
    Pencil,
    PenTool,
    Pilcrow,
    Pin,
    PinOff,
    Plus,
    PlusCircle,
    Quote,
    RectangleHorizontal,
    RectangleVertical,
    Reply,
    RotateCcw,
    Search,
    Send,
    Settings,
    Smile,
    Strikethrough,
    Subscript,
    Sun,
    Superscript,
    Table,
    Text,
    Trash,
    Underline,
    Upload,
    UserCircle2,
    Video,
    WrapText,
    X,
    Youtube,
    Square,
    Columns2,
    PanelRight,
    PanelLeft,
    Columns3,
    Combine,
    Ungroup,
    MonitorPlay,
    SquareMousePointer,
    LogOut,
    type LucideProps,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Icon = LucideIcon;

const borderAll = (props: LucideProps) => (
    <svg
        viewBox="0 0 24 24"
        height="48"
        width="48"
        focusable="false"
        role="img"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6zm10 13h5a1 1 0 0 0 1-1v-5h-6v6zm-2-6H5v5a1 1 0 0 0 1 1h5v-6zm2-2h6V6a1 1 0 0 0-1-1h-5v6zm-2-6H6a1 1 0 0 0-1 1v5h6V5z" />
    </svg>
);

const borderBottom = (props: LucideProps) => (
    <svg
        viewBox="0 0 24 24"
        height="48"
        width="48"
        focusable="false"
        role="img"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="M13 5a1 1 0 1 0 0-2h-2a1 1 0 1 0 0 2h2zm-8 6a1 1 0 1 0-2 0v2a1 1 0 1 0 2 0v-2zm-2 7a1 1 0 1 1 2 0 1 1 0 0 0 1 1h12a1 1 0 0 0 1-1 1 1 0 1 1 2 0 3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zm17-8a1 1 0 0 0-1 1v2a1 1 0 1 0 2 0v-2a1 1 0 0 0-1-1zM7 4a1 1 0 0 0-1-1 3 3 0 0 0-3 3 1 1 0 0 0 2 0 1 1 0 0 1 1-1 1 1 0 0 0 1-1zm11-1a1 1 0 1 0 0 2 1 1 0 0 1 1 1 1 1 0 1 0 2 0 3 3 0 0 0-3-3z" />
    </svg>
);

const borderLeft = (props: LucideProps) => (
    <svg
        viewBox="0 0 24 24"
        height="48"
        width="48"
        focusable="false"
        role="img"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="M6 21a1 1 0 1 0 0-2 1 1 0 0 1-1-1V6a1 1 0 0 1 1-1 1 1 0 0 0 0-2 3 3 0 0 0-3 3v12a3 3 0 0 0 3 3zm7-16a1 1 0 1 0 0-2h-2a1 1 0 1 0 0 2h2zm6 6a1 1 0 1 1 2 0v2a1 1 0 1 1-2 0v-2zm-5 9a1 1 0 0 1-1 1h-2a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1zm4-17a1 1 0 1 0 0 2 1 1 0 0 1 1 1 1 1 0 1 0 2 0 3 3 0 0 0-3-3zm-1 17a1 1 0 0 0 1 1 3 3 0 0 0 3-3 1 1 0 1 0-2 0 1 1 0 0 1-1 1 1 1 0 0 0-1 1z" />
    </svg>
);

const borderNone = (props: LucideProps) => (
    <svg
        viewBox="0 0 24 24"
        height="48"
        width="48"
        focusable="false"
        role="img"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="M14 4a1 1 0 0 1-1 1h-2a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1zm-9 7a1 1 0 1 0-2 0v2a1 1 0 1 0 2 0v-2zm14 0a1 1 0 1 1 2 0v2a1 1 0 1 1-2 0v-2zm-6 10a1 1 0 1 0 0-2h-2a1 1 0 1 0 0 2h2zM7 4a1 1 0 0 0-1-1 3 3 0 0 0-3 3 1 1 0 0 0 2 0 1 1 0 0 1 1-1 1 1 0 0 0 1-1zm11-1a1 1 0 1 0 0 2 1 1 0 0 1 1 1 1 1 0 1 0 2 0 3 3 0 0 0-3-3zM7 20a1 1 0 0 1-1 1 3 3 0 0 1-3-3 1 1 0 1 1 2 0 1 1 0 0 0 1 1 1 1 0 0 1 1 1zm11 1a1 1 0 1 1 0-2 1 1 0 0 0 1-1 1 1 0 1 1 2 0 3 3 0 0 1-3 3z" />
    </svg>
);

const borderRight = (props: LucideProps) => (
    <svg
        viewBox="0 0 24 24"
        height="48"
        width="48"
        focusable="false"
        role="img"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="M13 5a1 1 0 1 0 0-2h-2a1 1 0 1 0 0 2h2zm-8 6a1 1 0 1 0-2 0v2a1 1 0 1 0 2 0v-2zm9 9a1 1 0 0 1-1 1h-2a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1zM6 3a1 1 0 0 1 0 2 1 1 0 0 0-1 1 1 1 0 0 1-2 0 3 3 0 0 1 3-3zm1 17a1 1 0 0 1-1 1 3 3 0 0 1-3-3 1 1 0 1 1 2 0 1 1 0 0 0 1 1 1 1 0 0 1 1 1zm11 1a1 1 0 1 1 0-2 1 1 0 0 0 1-1V6a1 1 0 0 0-1-1 1 1 0 1 1 0-2 3 3 0 0 1 3 3v12a3 3 0 0 1-3 3z" />
    </svg>
);

const borderTop = (props: LucideProps) => (
    <svg
        viewBox="0 0 24 24"
        height="48"
        width="48"
        focusable="false"
        role="img"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="M3 6a1 1 0 0 0 2 0 1 1 0 0 1 1-1h12a1 1 0 0 1 1 1 1 1 0 1 0 2 0 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3zm2 5a1 1 0 1 0-2 0v2a1 1 0 1 0 2 0v-2zm14 0a1 1 0 1 1 2 0v2a1 1 0 1 1-2 0v-2zm-5 9a1 1 0 0 1-1 1h-2a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1zm-8 1a1 1 0 1 0 0-2 1 1 0 0 1-1-1 1 1 0 1 0-2 0 3 3 0 0 0 3 3zm11-1a1 1 0 0 0 1 1 3 3 0 0 0 3-3 1 1 0 1 0-2 0 1 1 0 0 1-1 1 1 1 0 0 0-1 1z" />
    </svg>
);

const heartEmpty = (props: LucideProps) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        {...props}
    >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
);

const heartFill = (props: LucideProps) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="currentColor"
        {...props}
    >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
);

const xTwitter = (props: LucideProps) => (
    <svg
        viewBox="0 0 50 50"
        height="48"
        width="48"
        focusable="false"
        role="img"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="M 6.9199219 6 L 21.136719 26.726562 L 6.2285156 44 L 9.40625 44 L 22.544922 28.777344 L 32.986328 44 L 43 44 L 28.123047 22.3125 L 42.203125 6 L 39.027344 6 L 26.716797 20.261719 L 16.933594 6 L 6.9199219 6 z"></path>
    </svg>
);

const bookmark = (props: LucideProps) => (
    <svg
        viewBox="0 0 24 24"
        width="48"
        height="48"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </svg>
);

const unbookmark = (props: LucideProps) => (
    <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </svg>
);


const doubleSideDoubleColumn = (props: LucideProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-columns-3">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M7 3v18" />
        <path d="M17 3v18" />
    </svg>
)
export const Icons = {
    add: Plus,
    alignCenter: AlignCenter,
    alignJustify: AlignJustify,
    alignLeft: AlignLeft,
    alignRight: AlignRight,
    arrowDown: ChevronDown,
    bg: PaintBucket,
    blockquote: Quote,
    bold: Bold,
    borderAll,
    borderBottom,
    borderLeft,
    borderNone,
    borderRight,
    borderTop,
    check: Check,
    chevronRight: ChevronRight,
    chevronsUpDown: ChevronsUpDown,
    clear: X,
    close: X,
    code: Code2,
    codeblock: FileCode,
    color: Baseline,
    column: RectangleVertical,
    comment: MessageSquare,
    commentAdd: MessageSquarePlus,
    delete: Trash,
    dragHandle: GripVertical,
    editing: Edit2,
    emoji: Smile,
    embed: Film,
    externalLink: ExternalLink,
    excalidraw: PenTool,
    h1: Heading1,
    h2: Heading2,
    h3: Heading3,
    h4: Heading4,
    h5: Heading5,
    h6: Heading6,
    hr: Minus,
    image: Image,
    indent: Indent,
    italic: Italic,
    kbd: Keyboard,
    lineHeight: WrapText,
    link: Link2,
    minus: Minus,
    more: MoreHorizontal,
    ol: ListOrdered,
    outdent: Outdent,
    paragraph: Pilcrow,
    refresh: RotateCcw,
    row: RectangleHorizontal,
    search: Search,
    settings: Settings,
    strikethrough: Strikethrough,
    subscript: Subscript,
    superscript: Superscript,
    table: Table,
    text: Text,
    trash: Trash,
    ul: List,
    underline: Underline,
    unlink: Link2Off,
    viewing: Eye,
    globe: Globe,
    instagram: Instagram,
    xTwitter: xTwitter,
    youtube: Youtube,
    facebook: Facebook,
    linkedin: Linkedin,
    heart: Heart,
    send: Send,
    reply: Reply,
    menu: Menu,
    sun: Sun,
    moon: Moon,
    circleUser: UserCircle2,
    mail: Mail,
    chevronLeft: ChevronLeft,
    chevronDown: ChevronDown,
    edit: Pencil,
    x: X,
    quote: Quote,
    video: Video,
    bookmarked: bookmark,
    unbookmarked: unbookmark,
    clock: Clock,
    fileText: FileText,
    headphones: Headphones,
    folder: Folder,
    loading: Loader,
    eye: Eye,
    eyeOff: EyeOff,
    calendar: Calendar,
    plus: Plus,
    moreVertical: MoreVertical,
    help: HelpCircle,
    upload: Upload,
    plusCircle: PlusCircle,
    fillHeart: heartFill,
    emptyHeart: heartEmpty,
    pin: Pin,
    pinOff: PinOff,
    todo: Square,
    fdoubleColumn: Columns2,
    threeColumn: Columns3,
    rightSideDoubleColumn: PanelRight,
    leftSideDoubleColumn: PanelLeft,
    doubleSideDoubleColumn: doubleSideDoubleColumn,
    combine: Combine,
    ungroup: Ungroup,
    squremousepointer: SquareMousePointer,
    media: MonitorPlay,
    logout: LogOut
};

export const iconVariants = cva("", {
    variants: {
        variant: {
            toolbar: "h-5 w-5",
            menuItem: "mr-2 h-5 w-5",
        },
        color: {
            gray: "text-text-white",
            accent: "text-accent-main",
        },
        size: {
            xs: "w-em-icon-xs h-em-icon-xs lg:w-ed-icon-xs lg:h-ed-icon-xs",
            sm: "w-em-icon-sm h-em-icon-sm lg:w-ed-icon-sm lg:h-ed-icon-sm",
            md: "w-em-icon-md h-em-icon-md lg:w-ed-icon-md lg:h-ed-icon-md",
            base: "w-em-icon-base h-em-icon-base lg:w-ed-icon-base lg:h-ed-icon-base",
            lg: "w-em-icon-lg h-em-icon-lg lg:w-ed-icon-lg lg:h-ed-icon-lg",
            xl: "w-em-icon-xl h-em-icon-xl lg:w-ed-icon-xl lg:h-ed-icon-xl",
            "2xl": "w-em-icon-2xl h-em-icon-2xl lg:w-ed-icon-2xl lg:h-ed-icon-2xl",
            "author-profile":
                "w-em-author-profile-size h-em-author-profile-size lg:w-ed-author-profile-size lg:h-ed-author-profile-size",
            "comment-profile":
                "w-em-comment-profile-size h-em-comment-profile-size lg:w-ed-comment-profile-size lg:h-ed-comment-profile-size",
        },
    },
});

export type IconVariants = VariantProps<typeof iconVariants>;
