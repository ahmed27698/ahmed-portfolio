export type ThemeId =
    | "midnight-blue"
    | "emerald-pro"
    | "royal-purple"
    | "crimson-elite"
    | "amber-gold"
    | "arctic-frost"
    | "obsidian-mono";

export type ColorMode = "dark" | "light";

export interface Theme {
    id: ThemeId;
    name: string;
    description: string;
    preview: {
        bg: string;
        surface: string;
        accent: string;
        text: string;
    };
    colors: {
        bg: string;
        bgSecondary: string;
        surface: string;
        surfaceHover: string;
        card: string;
        cardHover: string;
        border: string;
        borderHover: string;
        text: string;
        textSecondary: string;
        textMuted: string;
        accent: string;
        accentHover: string;
        accentMuted: string;
        glow: string;
    };
}

export const themes: Theme[] = [
    {
        id: "midnight-blue",
        name: "Midnight Blue",
        description: "Deep navy · Electric blue",
        preview: {
            bg: "#0a0f1e",
            surface: "#111827",
            accent: "#3b82f6",
            text: "#f1f5f9",
        },
        colors: {
            bg: "#0a0f1e",
            bgSecondary: "#0d1526",
            surface: "#111827",
            surfaceHover: "#1a2540",
            card: "#131d35",
            cardHover: "#1a2745",
            border: "#1e3a5f",
            borderHover: "#2563eb",
            text: "#f1f5f9",
            textSecondary: "#94a3b8",
            textMuted: "#475569",
            accent: "#3b82f6",
            accentHover: "#60a5fa",
            accentMuted: "#1d4ed8",
            glow: "rgba(59,130,246,0.3)",
        },
    },
    {
        id: "emerald-pro",
        name: "Emerald Pro",
        description: "Dark emerald · Green highlights",
        preview: {
            bg: "#071a12",
            surface: "#0d2418",
            accent: "#10b981",
            text: "#ecfdf5",
        },
        colors: {
            bg: "#071a12",
            bgSecondary: "#09201a",
            surface: "#0d2418",
            surfaceHover: "#143320",
            card: "#0f2d1e",
            cardHover: "#183d29",
            border: "#1a4d32",
            borderHover: "#059669",
            text: "#ecfdf5",
            textSecondary: "#6ee7b7",
            textMuted: "#374151",
            accent: "#10b981",
            accentHover: "#34d399",
            accentMuted: "#065f46",
            glow: "rgba(16,185,129,0.3)",
        },
    },
    {
        id: "royal-purple",
        name: "Royal Purple",
        description: "Rich purple · Luxury startup",
        preview: {
            bg: "#0f0a1e",
            surface: "#1a1035",
            accent: "#8b5cf6",
            text: "#faf5ff",
        },
        colors: {
            bg: "#0f0a1e",
            bgSecondary: "#130e25",
            surface: "#1a1035",
            surfaceHover: "#231545",
            card: "#1c1238",
            cardHover: "#271a4a",
            border: "#3b1f6a",
            borderHover: "#7c3aed",
            text: "#faf5ff",
            textSecondary: "#c4b5fd",
            textMuted: "#4c1d95",
            accent: "#8b5cf6",
            accentHover: "#a78bfa",
            accentMuted: "#5b21b6",
            glow: "rgba(139,92,246,0.3)",
        },
    },
    {
        id: "crimson-elite",
        name: "Crimson Elite",
        description: "Deep red · High-end presence",
        preview: {
            bg: "#1a0a0a",
            surface: "#2d1010",
            accent: "#ef4444",
            text: "#fef2f2",
        },
        colors: {
            bg: "#1a0a0a",
            bgSecondary: "#1f0d0d",
            surface: "#2d1010",
            surfaceHover: "#3d1515",
            card: "#311212",
            cardHover: "#421818",
            border: "#5c1a1a",
            borderHover: "#dc2626",
            text: "#fef2f2",
            textSecondary: "#fca5a5",
            textMuted: "#7f1d1d",
            accent: "#ef4444",
            accentHover: "#f87171",
            accentMuted: "#991b1b",
            glow: "rgba(239,68,68,0.3)",
        },
    },
    {
        id: "amber-gold",
        name: "Amber Gold",
        description: "Golden highlights · Executive",
        preview: {
            bg: "#1a1200",
            surface: "#2a1f00",
            accent: "#f59e0b",
            text: "#fffbeb",
        },
        colors: {
            bg: "#1a1200",
            bgSecondary: "#1f1500",
            surface: "#2a1f00",
            surfaceHover: "#382a00",
            card: "#2d2100",
            cardHover: "#3d2d00",
            border: "#5a4000",
            borderHover: "#d97706",
            text: "#fffbeb",
            textSecondary: "#fcd34d",
            textMuted: "#78350f",
            accent: "#f59e0b",
            accentHover: "#fbbf24",
            accentMuted: "#92400e",
            glow: "rgba(245,158,11,0.3)",
        },
    },
    {
        id: "arctic-frost",
        name: "Arctic Frost",
        description: "Clean light · Apple-inspired",
        preview: {
            bg: "#f8fafc",
            surface: "#ffffff",
            accent: "#0ea5e9",
            text: "#0f172a",
        },
        colors: {
            bg: "#f0f4f8",
            bgSecondary: "#e8eef5",
            surface: "#ffffff",
            surfaceHover: "#f1f5f9",
            card: "#ffffff",
            cardHover: "#f8fafc",
            border: "#cbd5e1",
            borderHover: "#0ea5e9",
            text: "#0f172a",
            textSecondary: "#475569",
            textMuted: "#94a3b8",
            accent: "#0ea5e9",
            accentHover: "#38bdf8",
            accentMuted: "#e0f2fe",
            glow: "rgba(14,165,233,0.2)",
        },
    },
    {
        id: "obsidian-mono",
        name: "Obsidian Mono",
        description: "Monochrome · Minimalist luxury",
        preview: {
            bg: "#000000",
            surface: "#111111",
            accent: "#e5e5e5",
            text: "#ffffff",
        },
        colors: {
            bg: "#000000",
            bgSecondary: "#020202",
            surface: "#0a0a0a",
            surfaceHover: "#111111",
            card: "#0a0a0a",
            cardHover: "#111111",
            border: "#1a1a1a",
            borderHover: "#333333",
            text: "#ffffff",
            textSecondary: "#888888",
            textMuted: "#555555",
            accent: "#00ff88",
            accentHover: "#33ff99",
            accentMuted: "#00cc66", 
            glow: "rgba(0, 255, 136, 0.2)",
        },
    },
];
