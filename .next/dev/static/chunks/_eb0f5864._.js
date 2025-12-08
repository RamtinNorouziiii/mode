(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
    variants: {
        variant: {
            default: 'bg-primary text-primary-foreground hover:bg-primary/90',
            destructive: 'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
            outline: 'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
            secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
            ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
            link: 'text-primary underline-offset-4 hover:underline'
        },
        size: {
            default: 'h-9 px-4 py-2 has-[>svg]:px-3',
            sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
            lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
            icon: 'size-9',
            'icon-sm': 'size-8',
            'icon-lg': 'size-10'
        }
    },
    defaultVariants: {
        variant: 'default',
        size: 'default'
    }
});
function Button({ className, variant, size, asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : 'button';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/button.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
_c = Button;
;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card,
    "CardAction",
    ()=>CardAction,
    "CardContent",
    ()=>CardContent,
    "CardDescription",
    ()=>CardDescription,
    "CardFooter",
    ()=>CardFooter,
    "CardHeader",
    ()=>CardHeader,
    "CardTitle",
    ()=>CardTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
;
;
function Card({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = Card;
function CardHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-header",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_c1 = CardHeader;
function CardTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('leading-none font-semibold', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_c2 = CardTitle;
function CardDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground text-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_c3 = CardDescription;
function CardAction({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-action",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
_c4 = CardAction;
function CardContent({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-content",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('px-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
_c5 = CardContent;
function CardFooter({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-footer",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex items-center px-6 [.border-t]:pt-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 76,
        columnNumber: 5
    }, this);
}
_c6 = CardFooter;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "Card");
__turbopack_context__.k.register(_c1, "CardHeader");
__turbopack_context__.k.register(_c2, "CardTitle");
__turbopack_context__.k.register(_c3, "CardDescription");
__turbopack_context__.k.register(_c4, "CardAction");
__turbopack_context__.k.register(_c5, "CardContent");
__turbopack_context__.k.register(_c6, "CardFooter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/color-utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Utility function to convert HEX to RGB
__turbopack_context__.s([
    "hexToRgb",
    ()=>hexToRgb,
    "rgbToHex",
    ()=>rgbToHex
]);
function hexToRgb(hex) {
    const parsed = hex.replace("#", "");
    return {
        r: Number.parseInt(parsed.substring(0, 2), 16),
        g: Number.parseInt(parsed.substring(2, 4), 16),
        b: Number.parseInt(parsed.substring(4, 6), 16)
    };
}
function rgbToHex(r, g, b) {
    return "#" + [
        r,
        g,
        b
    ].map((x)=>{
        const hex = x.toString(16);
        return hex.length === 1 ? "0" + hex : hex;
    }).join("");
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/onboarding/skin-tone-color-selector.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SkinToneColorSelector",
    ()=>SkinToneColorSelector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$color$2d$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/color-utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function SkinToneColorSelector({ label, value, onChange }) {
    _s();
    const hexValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$color$2d$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgbToHex"])(value.r, value.g, value.b);
    const [colorHex, setColorHex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(hexValue);
    const handleColorChange = (e)=>{
        const newHex = e.target.value;
        setColorHex(newHex);
        const rgb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$color$2d$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hexToRgb"])(newHex);
        onChange(rgb);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center justify-between gap-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block text-sm font-semibold text-foreground mb-2",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/components/onboarding/skin-tone-color-selector.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "color",
                        value: colorHex,
                        onChange: handleColorChange,
                        className: "w-full h-12 rounded-xl cursor-pointer border-2 border-border hover:border-primary transition-colors"
                    }, void 0, false, {
                        fileName: "[project]/components/onboarding/skin-tone-color-selector.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/onboarding/skin-tone-color-selector.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-16 h-16 rounded-full border-2 border-border shadow-md",
                style: {
                    backgroundColor: colorHex
                }
            }, void 0, false, {
                fileName: "[project]/components/onboarding/skin-tone-color-selector.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/onboarding/skin-tone-color-selector.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_s(SkinToneColorSelector, "kjg18xMLTVlaoMJxK/SrBtVdzqU=");
_c = SkinToneColorSelector;
var _c;
__turbopack_context__.k.register(_c, "SkinToneColorSelector");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/strapi-client.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Strapi client utility for API calls with authentication
//const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "https://strapi-3-nmno.onrender.com"
__turbopack_context__.s([
    "createPhotoUploadRecord",
    ()=>createPhotoUploadRecord,
    "fetchOnboardingData",
    ()=>fetchOnboardingData,
    "fetchUserSummary",
    ()=>fetchUserSummary,
    "getAuthToken",
    ()=>getAuthToken,
    "getPhotoUploadData",
    ()=>getPhotoUploadData,
    "getStyleAnalysis",
    ()=>getStyleAnalysis,
    "getUserBodyConditions",
    ()=>getUserBodyConditions,
    "getUserBodyInfo",
    ()=>getUserBodyInfo,
    "getUserId",
    ()=>getUserId,
    "getUserPreferenceAnswers",
    ()=>getUserPreferenceAnswers,
    "getUserStyleSelection",
    ()=>getUserStyleSelection,
    "submitBodyConditions",
    ()=>submitBodyConditions,
    "submitBodyInfo",
    ()=>submitBodyInfo,
    "submitPreferenceAnswers",
    ()=>submitPreferenceAnswers,
    "submitStyleSelection",
    ()=>submitStyleSelection,
    "submitpreferenceAnswerSelection",
    ()=>submitpreferenceAnswerSelection,
    "uploadPhotoToStrapi",
    ()=>uploadPhotoToStrapi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const STRAPI_URL = ("TURBOPACK compile-time value", "http://localhost:1337") || "http://localhost:1337";
function getAuthToken() {
    if ("TURBOPACK compile-time truthy", 1) {
        return localStorage.getItem("auth_token");
    }
    //TURBOPACK unreachable
    ;
}
function getUserId() {
    if ("TURBOPACK compile-time truthy", 1) {
        return localStorage.getItem("user_id");
    }
    //TURBOPACK unreachable
    ;
}
function handleAuthError(error) {
    if (error?.status === 401 || error?.status === 403) {
        if ("TURBOPACK compile-time truthy", 1) {
            localStorage.removeItem("auth_token");
            localStorage.removeItem("user_id");
            window.location.href = "/auth/login";
        }
    }
}
async function checkExistingRecord(collectionName, userId) {
    const token = getAuthToken();
    if (!token) {
        throw new Error("Authentication required. Please log in first.");
    }
    const response = await fetch(`${STRAPI_URL}/api/${collectionName}?filters[user][id][$eq]=${userId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    if (response.status === 401 || response.status === 403) {
        handleAuthError({
            status: response.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!response.ok) {
        throw new Error(`Failed to check existing record: ${response.statusText}`);
    }
    const data = await response.json();
    return data.data && data.data.length > 0 ? data.data[0] : null;
}
async function createOrUpdateRecord(collectionName, payload, existingRecord) {
    const token = getAuthToken();
    if (!token) {
        throw new Error("Authentication required. Please log in first.");
    }
    const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
    };
    if (existingRecord) {
        // UPDATE
        const response = await fetch(`${STRAPI_URL}/api/${collectionName}/${collectionName === "body-infos" ? existingRecord.id : existingRecord.documentId}`, {
            method: "PUT",
            headers,
            body: JSON.stringify(payload)
        });
        if (response.status === 401 || response.status === 403) {
            handleAuthError({
                status: response.status
            });
            throw new Error("Session expired. Please log in again.");
        }
        if (!response.ok) {
            throw new Error(`Failed to update record: ${response.statusText}`);
        }
        return response.json();
    } else {
        // CREATE
        const response = await fetch(`${STRAPI_URL}/api/${collectionName}`, {
            method: "POST",
            headers,
            body: JSON.stringify(payload)
        });
        if (response.status === 401 || response.status === 403) {
            handleAuthError({
                status: response.status
            });
            throw new Error("Session expired. Please log in again.");
        }
        if (!response.ok) {
            throw new Error(`Failed to create record: ${response.statusText}`);
        }
        return response.json();
    }
}
async function submitBodyInfo(data) {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    const existingRecord = await checkExistingRecord("body-infos", userId);
    const payload = {
        data: {
            gender: data.gender,
            height: data.height,
            weight: data.weight,
            birthday: data.birthday,
            foreheadColor: data.foreheadColor,
            cheekColor: data.cheekColor,
            chinColor: data.chinColor,
            user: Number(userId)
        }
    };
    return createOrUpdateRecord("body-infos", payload, existingRecord);
}
async function submitBodyConditions(data) {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    const existingRecord = await checkExistingRecord("body-conditions", userId);
    const payload = {
        data: {
            pregnant: data.pregnant,
            postSurgery: data.postSurgery,
            hijab: data.hijab,
            other: data.other || null,
            user: Number(userId)
        }
    };
    return createOrUpdateRecord("body-conditions", payload, existingRecord);
}
async function submitStyleSelection(selectedStyles) {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    const existingRecord = await checkExistingRecord("style-selections", userId);
    const payload = {
        data: {
            selectedStyles,
            user: Number(userId)
        }
    };
    return createOrUpdateRecord("style-selections", payload, existingRecord);
}
async function submitpreferenceAnswerSelection(selectedStyles) {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    const existingRecord = await checkExistingRecord("preference-answers", userId);
    const payload = {
        data: {
            selectedStyles,
            user: Number(userId)
        }
    };
    return createOrUpdateRecord("preference-answers", payload, existingRecord);
}
async function submitPreferenceAnswers(data) {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    const existingRecord = await checkExistingRecord("preference-answers", userId);
    const payload = {
        data: {
            style: Object.values(data),
            user: Number(userId)
        }
    };
    return createOrUpdateRecord("preference-answers", payload, existingRecord);
}
async function uploadPhotoToStrapi(file) {
    const token = getAuthToken();
    if (!token) {
        throw new Error("Authentication required. Please log in first.");
    }
    // STEP 1: Upload file to /api/upload
    const formData = new FormData();
    formData.append("files", file);
    const uploadResponse = await fetch(`${STRAPI_URL}/api/upload`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`
        },
        body: formData
    });
    if (uploadResponse.status === 401 || uploadResponse.status === 403) {
        handleAuthError({
            status: uploadResponse.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!uploadResponse.ok) {
        throw new Error(`Failed to upload file: ${uploadResponse.statusText}`);
    }
    const uploadedFiles = await uploadResponse.json();
    if (!uploadedFiles || uploadedFiles.length === 0) {
        throw new Error("No file was uploaded");
    }
    const fileId = uploadedFiles[0].id;
    console.log("[v0] File uploaded successfully with ID:", fileId);
    return fileId;
}
async function createPhotoUploadRecord(fileId, outlineData = {}, adjustedPhotoFileId) {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    //alert(fileId)
    const existingRecord = await checkExistingRecord("photo-uploads", userId);
    const payload = {
        data: {
            photo: fileId,
            outlineData: outlineData,
            user: Number(userId)
        }
    };
    if (adjustedPhotoFileId) {
        payload.data.adjustedPhoto = adjustedPhotoFileId;
    }
    return createOrUpdateRecord("photo-uploads", payload, existingRecord);
}
async function getPhotoUploadData() {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    const response = await fetch(`${STRAPI_URL}/api/photo-uploads?filters[user][id][$eq]=${userId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    if (response.status === 401 || response.status === 403) {
        handleAuthError({
            status: response.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!response.ok) {
        throw new Error(`Failed to fetch photo upload data: ${response.statusText}`);
    }
    const data = await response.json();
    return data.data && data.data.length > 0 ? data.data[0] : null;
}
async function getStyleAnalysis() {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    const response = await fetch(`${STRAPI_URL}/api/style-analyses?filters[user][id][$eq]=${userId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    if (response.status === 401 || response.status === 403) {
        handleAuthError({
            status: response.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!response.ok) {
        throw new Error(`Failed to fetch style analysis: ${response.statusText}`);
    }
    const data = await response.json();
    return data.data && data.data.length > 0 ? data.data[0] : null;
}
async function getUserBodyInfo() {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    const response = await fetch(`${STRAPI_URL}/api/body-infos?filters[user][id][$eq]=${userId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    if (response.status === 401 || response.status === 403) {
        handleAuthError({
            status: response.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!response.ok) {
        throw new Error(`Failed to fetch body info: ${response.statusText}`);
    }
    const data = await response.json();
    return data.data && data.data.length > 0 ? data.data[0] : null;
}
async function getUserBodyConditions() {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    const response = await fetch(`${STRAPI_URL}/api/body-conditions?filters[user][id][$eq]=${userId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    if (response.status === 401 || response.status === 403) {
        handleAuthError({
            status: response.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!response.ok) {
        throw new Error(`Failed to fetch body conditions: ${response.statusText}`);
    }
    const data = await response.json();
    return data.data && data.data.length > 0 ? data.data[0] : null;
}
async function getUserStyleSelection() {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    const response = await fetch(`${STRAPI_URL}/api/style-selections?filters[user][id][$eq]=${userId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    if (response.status === 401 || response.status === 403) {
        handleAuthError({
            status: response.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!response.ok) {
        throw new Error(`Failed to fetch style selection: ${response.statusText}`);
    }
    const data = await response.json();
    return data.data && data.data.length > 0 ? data.data[0] : null;
}
async function getUserPreferenceAnswers() {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    const response = await fetch(`${STRAPI_URL}/api/preference-answers?filters[user][id][$eq]=${userId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    if (response.status === 401 || response.status === 403) {
        handleAuthError({
            status: response.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!response.ok) {
        throw new Error(`Failed to fetch preference answers: ${response.statusText}`);
    }
    const data = await response.json();
    return data.data && data.data.length > 0 ? data.data[0] : null;
}
async function fetchOnboardingData() {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required.");
    }
    const [bodyInfoRes, conditionsRes, stylesRes, prefsRes] = await Promise.all([
        fetch(`${STRAPI_URL}/api/body-infos?filters[user][id][$eq]=${userId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }),
        fetch(`${STRAPI_URL}/api/body-conditions?filters[user][id][$eq]=${userId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }),
        fetch(`${STRAPI_URL}/api/style-selections?filters[user][id][$eq]=${userId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }),
        fetch(`${STRAPI_URL}/api/preference-answers?filters[user][id][$eq]=${userId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
    ]);
    if (bodyInfoRes.status === 401 || bodyInfoRes.status === 403 || conditionsRes.status === 401 || conditionsRes.status === 403 || stylesRes.status === 401 || stylesRes.status === 403 || prefsRes.status === 401 || prefsRes.status === 403) {
        handleAuthError({
            status: 401
        });
        throw new Error("Session expired. Please log in again.");
    }
    const bodyInfo = (await bodyInfoRes.json()).data?.[0];
    const bodyConditions = (await conditionsRes.json()).data?.[0];
    const styleSelection = (await stylesRes.json()).data?.[0];
    const preferenceAnswers = (await prefsRes.json()).data?.[0];
    return {
        bodyInfo,
        bodyConditions,
        styleSelection,
        preferenceAnswers
    };
}
async function fetchUserSummary() {
    const token = getAuthToken();
    if (!token) {
        if ("TURBOPACK compile-time truthy", 1) {
            window.location.href = "/auth/login";
        }
        throw new Error("Authentication required. Please log in first.");
    }
    try {
        const response = await fetch(`${STRAPI_URL}/api/user-summary`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        if (response.status === 401 || response.status === 403) {
            handleAuthError({
                status: response.status
            });
            throw new Error("Session expired. Please log in again.");
        }
        if (!response.ok) {
            throw new Error(`Failed to fetch user summary: ${response.statusText}`);
        }
        const data = await response.json();
        return data.data || data;
    } catch (error) {
        console.error("[v0] Error fetching user summary:", error);
        throw error;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/onboarding/body-info/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BodyInfoPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$onboarding$2f$skin$2d$tone$2d$color$2d$selector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/onboarding/skin-tone-color-selector.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$strapi$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/strapi-client.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
function BodyInfoPage() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isLoadingData, setIsLoadingData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [formData, setFormData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        gender: "",
        height: "",
        weight: "",
        birthday: "",
        foreheadColor: {
            r: 255,
            g: 204,
            b: 170
        },
        cheekColor: {
            r: 255,
            g: 179,
            b: 145
        },
        chinColor: {
            r: 240,
            g: 192,
            b: 163
        }
    });
    const genderOptions = [
        "Female",
        "Male",
        "Non-binary"
    ];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BodyInfoPage.useEffect": ()=>{
            const loadExistingData = {
                "BodyInfoPage.useEffect.loadExistingData": async ()=>{
                    try {
                        const existingData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$strapi$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUserBodyInfo"])();
                        if (existingData) {
                            setFormData({
                                gender: existingData.gender || "",
                                height: existingData.height?.toString() || "",
                                weight: existingData.weight?.toString() || "",
                                birthday: existingData.birthday || "",
                                foreheadColor: existingData.foreheadColor || {
                                    r: 255,
                                    g: 204,
                                    b: 170
                                },
                                cheekColor: existingData.cheekColor || {
                                    r: 255,
                                    g: 179,
                                    b: 145
                                },
                                chinColor: existingData.chinColor || {
                                    r: 240,
                                    g: 192,
                                    b: 163
                                }
                            });
                        }
                    } catch (error) {
                        console.error("Error loading body info:", error);
                    } finally{
                        setIsLoadingData(false);
                    }
                }
            }["BodyInfoPage.useEffect.loadExistingData"];
            loadExistingData();
        }
    }["BodyInfoPage.useEffect"], []);
    const handleGenderSelect = (gender)=>{
        setFormData((prev)=>({
                ...prev,
                gender
            }));
    };
    const handleInputChange = (field, value)=>{
        setFormData((prev)=>({
                ...prev,
                [field]: value
            }));
    };
    const handleColorChange = (colorField, color)=>{
        setFormData((prev)=>({
                ...prev,
                [colorField]: color
            }));
    };
    const isComplete = formData.gender && formData.height && formData.weight && formData.birthday;
    const handleContinue = async ()=>{
        if (!isComplete) return;
        setIsLoading(true);
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$strapi$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["submitBodyInfo"])({
                gender: formData.gender,
                height: Number.parseInt(formData.height),
                weight: Number.parseInt(formData.weight),
                birthday: formData.birthday,
                foreheadColor: formData.foreheadColor,
                cheekColor: formData.cheekColor,
                chinColor: formData.chinColor
            });
            sessionStorage.setItem("bodyInfo", JSON.stringify(formData));
            router.push("/onboarding/body-conditions");
        } catch (error) {
            console.error("Error submitting body info:", error);
            alert("Failed to save body information. Please try again.");
        } finally{
            setIsLoading(false);
        }
    };
    if (isLoadingData) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-8 flex items-center justify-center min-h-96",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-muted-foreground",
                children: "Loading your information..."
            }, void 0, false, {
                fileName: "[project]/app/onboarding/body-info/page.tsx",
                lineNumber: 95,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/onboarding/body-info/page.tsx",
            lineNumber: 94,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-3xl md:text-4xl font-serif font-bold text-foreground",
                    children: "Tell us about yourself"
                }, void 0, false, {
                    fileName: "[project]/app/onboarding/body-info/page.tsx",
                    lineNumber: 103,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/onboarding/body-info/page.tsx",
                lineNumber: 102,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-semibold text-foreground",
                                children: "Gender"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/body-info/page.tsx",
                                lineNumber: 109,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-3 gap-3",
                                children: genderOptions.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                                        onClick: ()=>handleGenderSelect(option),
                                        className: `p-4 cursor-pointer transition-all text-center font-medium rounded-xl ${formData.gender === option ? "border-2 border-primary bg-primary/5" : "border border-border hover:border-muted-foreground"}`,
                                        children: option
                                    }, option, false, {
                                        fileName: "[project]/app/onboarding/body-info/page.tsx",
                                        lineNumber: 112,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/body-info/page.tsx",
                                lineNumber: 110,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/onboarding/body-info/page.tsx",
                        lineNumber: 108,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: "height",
                                className: "block text-sm font-semibold text-foreground",
                                children: "Height (cm)"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/body-info/page.tsx",
                                lineNumber: 129,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: "height",
                                type: "number",
                                placeholder: "e.g., 170",
                                value: formData.height,
                                onChange: (e)=>handleInputChange("height", e.target.value),
                                className: "w-full px-4 py-3 border border-input rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/body-info/page.tsx",
                                lineNumber: 132,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/onboarding/body-info/page.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: "weight",
                                className: "block text-sm font-semibold text-foreground",
                                children: "Weight (kg)"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/body-info/page.tsx",
                                lineNumber: 144,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: "weight",
                                type: "number",
                                placeholder: "e.g., 55",
                                value: formData.weight,
                                onChange: (e)=>handleInputChange("weight", e.target.value),
                                className: "w-full px-4 py-3 border border-input rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/body-info/page.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/onboarding/body-info/page.tsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6 p-6 bg-gradient-to-br from-amber-50/40 to-rose-50/40 rounded-2xl border border-border",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-lg font-semibold text-foreground mb-2",
                                        children: "Skin Tone Detection"
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/body-info/page.tsx",
                                        lineNumber: 159,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted-foreground",
                                        children: "Select colors from three areas of your face using the color pickers below."
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/body-info/page.tsx",
                                        lineNumber: 160,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/onboarding/body-info/page.tsx",
                                lineNumber: 158,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$onboarding$2f$skin$2d$tone$2d$color$2d$selector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SkinToneColorSelector"], {
                                        label: "Forehead Color",
                                        value: formData.foreheadColor,
                                        onChange: (color)=>handleColorChange("foreheadColor", color)
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/body-info/page.tsx",
                                        lineNumber: 166,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$onboarding$2f$skin$2d$tone$2d$color$2d$selector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SkinToneColorSelector"], {
                                        label: "Cheek Color",
                                        value: formData.cheekColor,
                                        onChange: (color)=>handleColorChange("cheekColor", color)
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/body-info/page.tsx",
                                        lineNumber: 172,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$onboarding$2f$skin$2d$tone$2d$color$2d$selector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SkinToneColorSelector"], {
                                        label: "Chin Color",
                                        value: formData.chinColor,
                                        onChange: (color)=>handleColorChange("chinColor", color)
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/body-info/page.tsx",
                                        lineNumber: 178,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/onboarding/body-info/page.tsx",
                                lineNumber: 165,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/onboarding/body-info/page.tsx",
                        lineNumber: 157,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: "birthday",
                                className: "block text-sm font-semibold text-foreground",
                                children: "Birthday"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/body-info/page.tsx",
                                lineNumber: 188,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: "birthday",
                                type: "date",
                                value: formData.birthday,
                                onChange: (e)=>handleInputChange("birthday", e.target.value),
                                className: "w-full px-4 py-3 border border-input rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/body-info/page.tsx",
                                lineNumber: 191,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/onboarding/body-info/page.tsx",
                        lineNumber: 187,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/body-info/page.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-3 pt-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/onboarding/intro",
                        className: "flex-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            size: "lg",
                            className: "w-full bg-transparent",
                            children: "Back"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/body-info/page.tsx",
                            lineNumber: 204,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/body-info/page.tsx",
                        lineNumber: 203,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleContinue,
                        className: "flex-1",
                        disabled: !isComplete || isLoading,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            size: "lg",
                            className: "w-full",
                            disabled: !isComplete || isLoading,
                            children: isLoading ? "Saving..." : "Continue"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/body-info/page.tsx",
                            lineNumber: 209,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/body-info/page.tsx",
                        lineNumber: 208,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/body-info/page.tsx",
                lineNumber: 202,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/onboarding/body-info/page.tsx",
        lineNumber: 101,
        columnNumber: 5
    }, this);
}
_s(BodyInfoPage, "XKf3u0esj79A2NFPKttmOGtWwjI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = BodyInfoPage;
var _c;
__turbopack_context__.k.register(_c, "BodyInfoPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_eb0f5864._.js.map