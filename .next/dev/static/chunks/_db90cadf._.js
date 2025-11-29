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
"[project]/lib/strapi-client.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Strapi client utility for API calls with authentication
__turbopack_context__.s([
    "fetchOnboardingData",
    ()=>fetchOnboardingData,
    "getAuthToken",
    ()=>getAuthToken,
    "getStyleAnalysis",
    ()=>getStyleAnalysis,
    "getUserBodyInfo",
    ()=>getUserBodyInfo,
    "getUserId",
    ()=>getUserId,
    "linkPhotoToUser",
    ()=>linkPhotoToUser,
    "submitBodyConditions",
    ()=>submitBodyConditions,
    "submitBodyInfo",
    ()=>submitBodyInfo,
    "submitPreferenceAnswers",
    ()=>submitPreferenceAnswers,
    "submitStyleSelection",
    ()=>submitStyleSelection,
    "uploadPhoto",
    ()=>uploadPhoto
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
async function submitBodyInfo(data) {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    // STEP 1: Create the record WITHOUT the user relation
    const createResponse = await fetch(`${STRAPI_URL}/api/body-infos`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            data: {
                gender: data.gender,
                height: data.height,
                weight: data.weight,
                birthday: data.birthday,
                foreheadColor: data.foreheadColor,
                cheekColor: data.cheekColor,
                chinColor: data.chinColor
            }
        })
    });
    if (createResponse.status === 401 || createResponse.status === 403) {
        handleAuthError({
            status: createResponse.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!createResponse.ok) {
        throw new Error(`Failed to create body info: ${createResponse.statusText}`);
    }
    const createData = await createResponse.json();
    const documentId = createData.data.id;
    // STEP 2: Update the record to attach it to the user
    const updateResponse = await fetch(`${STRAPI_URL}/api/body-infos/${documentId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            data: {
                user: Number(userId)
            }
        })
    });
    if (updateResponse.status === 401 || updateResponse.status === 403) {
        handleAuthError({
            status: updateResponse.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!updateResponse.ok) {
        throw new Error(`Failed to link body info to user: ${updateResponse.statusText}`);
    }
    return updateResponse.json();
}
async function submitBodyConditions(data) {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    // STEP 1: Create without user relation
    const createResponse = await fetch(`${STRAPI_URL}/api/body-conditions`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            data: {
                pregnant: data.pregnant,
                postSurgery: data.postSurgery,
                hijab: data.hijab,
                other: data.other || null
            }
        })
    });
    if (createResponse.status === 401 || createResponse.status === 403) {
        handleAuthError({
            status: createResponse.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!createResponse.ok) {
        throw new Error(`Failed to create body conditions: ${createResponse.statusText}`);
    }
    const createData = await createResponse.json();
    const documentId = createData.data.documentId;
    // STEP 2: Update to link to user
    const updateResponse = await fetch(`${STRAPI_URL}/api/body-conditions/${documentId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            data: {
                user: Number(userId)
            }
        })
    });
    if (updateResponse.status === 401 || updateResponse.status === 403) {
        handleAuthError({
            status: updateResponse.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!updateResponse.ok) {
        throw new Error(`Failed to link body conditions to user: ${updateResponse.statusText}`);
    }
    return updateResponse.json();
}
async function submitStyleSelection(selectedStyles) {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    // STEP 1: Create without user relation
    const createResponse = await fetch(`${STRAPI_URL}/api/style-selections`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            data: {
                selectedStyles
            }
        })
    });
    if (createResponse.status === 401 || createResponse.status === 403) {
        handleAuthError({
            status: createResponse.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!createResponse.ok) {
        throw new Error(`Failed to create style selection: ${createResponse.statusText}`);
    }
    const createData = await createResponse.json();
    const documentId = createData.data.id;
    // STEP 2: Update to link to user
    const updateResponse = await fetch(`${STRAPI_URL}/api/style-selections/${documentId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            data: {
                user: Number(userId)
            }
        })
    });
    if (updateResponse.status === 401 || updateResponse.status === 403) {
        handleAuthError({
            status: updateResponse.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!updateResponse.ok) {
        throw new Error(`Failed to link style selection to user: ${updateResponse.statusText}`);
    }
    return updateResponse.json();
}
async function submitPreferenceAnswers(data) {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    // STEP 1: Create without user relation
    const createResponse = await fetch(`${STRAPI_URL}/api/preference-answers`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            data: {
                fit: data.fit,
                dailyStyle: data.dailyStyle,
                shoes: data.shoes
            }
        })
    });
    if (createResponse.status === 401 || createResponse.status === 403) {
        handleAuthError({
            status: createResponse.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!createResponse.ok) {
        throw new Error(`Failed to create preference answers: ${createResponse.statusText}`);
    }
    const createData = await createResponse.json();
    const documentId = createData.data.id;
    // STEP 2: Update to link to user
    const updateResponse = await fetch(`${STRAPI_URL}/api/preference-answers/${documentId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            data: {
                user: Number(userId)
            }
        })
    });
    if (updateResponse.status === 401 || updateResponse.status === 403) {
        handleAuthError({
            status: updateResponse.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!updateResponse.ok) {
        throw new Error(`Failed to link preference answers to user: ${updateResponse.statusText}`);
    }
    return updateResponse.json();
}
async function uploadPhoto(file) {
    const token = getAuthToken();
    if (!token) {
        throw new Error("Authentication required. Please log in first.");
    }
    const formData = new FormData();
    formData.append("files", file);
    const response = await fetch(`${STRAPI_URL}/api/upload`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`
        },
        body: formData
    });
    return null;
    //TURBOPACK unreachable
    ;
    const data = undefined;
}
async function linkPhotoToUser(photoUrl) {
    const token = getAuthToken();
    const userId = getUserId();
    if (!token || !userId) {
        throw new Error("Authentication required. Please log in first.");
    }
    // Get the user's existing body info
    const bodyInfoResponse = await fetch(`${STRAPI_URL}/api/body-infos?filters[user][id][$eq]=${userId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    if (bodyInfoResponse.status === 401 || bodyInfoResponse.status === 403) {
        handleAuthError({
            status: bodyInfoResponse.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!bodyInfoResponse.ok) {
        throw new Error(`Failed to fetch body info: ${bodyInfoResponse.statusText}`);
    }
    const bodyInfoData = await bodyInfoResponse.json();
    const bodyInfo = bodyInfoData.data && bodyInfoData.data.length > 0 ? bodyInfoData.data[0] : null;
    if (!bodyInfo) {
        throw new Error("No body info found. Please complete body info step first.");
    }
    // Update body info with photo URL
    const updateResponse = await fetch(`${STRAPI_URL}/api/body-infos/${bodyInfo.id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            data: {
                photo: photoUrl
            }
        })
    });
    if (updateResponse.status === 401 || updateResponse.status === 403) {
        handleAuthError({
            status: updateResponse.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!updateResponse.ok) {
        throw new Error(`Failed to link photo to user: ${updateResponse.statusText}`);
    }
    return updateResponse.json();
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
    // Check for auth errors in any response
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/onboarding/body-conditions/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BodyConditionsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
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
function BodyConditionsPage() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [conditions, setConditions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        pregnancy: false,
        postSurgery: false,
        hijab: false,
        other: false,
        otherText: ""
    });
    const handleToggle = (key)=>{
        setConditions((prev)=>({
                ...prev,
                [key]: !prev[key]
            }));
    };
    const handleOtherChange = (text)=>{
        setConditions((prev)=>({
                ...prev,
                otherText: text
            }));
    };
    const conditionOptions = [
        {
            id: "pregnancy",
            label: "Pregnancy",
            icon: "👶",
            description: "Affects fit and style preferences during pregnancy"
        },
        {
            id: "postSurgery",
            label: "Post-surgery or special body support",
            icon: "💪",
            description: "Recovering or managing special body support needs"
        },
        {
            id: "hijab",
            label: "Wearing hijab / modest dressing preference",
            icon: "🧕",
            description: "Modest dressing style preferences"
        },
        {
            id: "other",
            label: "Other",
            icon: "✨",
            description: "Something special about your body"
        }
    ];
    const handleContinue = async ()=>{
        setIsLoading(true);
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$strapi$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["submitBodyConditions"])({
                pregnant: conditions.pregnancy,
                postSurgery: conditions.postSurgery,
                hijab: conditions.hijab,
                other: conditions.otherText
            });
            router.push("/onboarding/upload-photo");
        } catch (error) {
            console.error("Error submitting body conditions:", error);
            alert("Failed to save conditions. Please try again.");
        } finally{
            setIsLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-3xl md:text-4xl font-serif font-bold text-foreground",
                        children: "Every body is unique - let us know if there's something special about yours."
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-base md:text-lg text-muted-foreground",
                        children: "Please select any conditions that may affect your fit or style preferences."
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                children: conditionOptions.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                        onClick: ()=>handleToggle(option.id),
                        className: `p-6 cursor-pointer transition-all rounded-2xl shadow-sm hover:shadow-md ${conditions[option.id] ? "border-2 border-primary bg-primary/5" : "border border-border hover:border-primary/30"}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-start gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-4xl",
                                            children: option.icon
                                        }, void 0, false, {
                                            fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                                            lineNumber: 105,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "block font-semibold text-foreground cursor-pointer",
                                                    children: option.label
                                                }, void 0, false, {
                                                    fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                                                    lineNumber: 107,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-muted-foreground mt-1",
                                                    children: option.description
                                                }, void 0, false, {
                                                    fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                                                    lineNumber: 108,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                                            lineNumber: 106,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                                    lineNumber: 104,
                                    columnNumber: 15
                                }, this),
                                option.id === "other" && conditions.other && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "text",
                                    placeholder: "Please describe...",
                                    value: conditions.otherText,
                                    onChange: (e)=>handleOtherChange(e.target.value),
                                    onClick: (e)=>e.stopPropagation(),
                                    className: "w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-all"
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                                    lineNumber: 112,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                            lineNumber: 103,
                            columnNumber: 13
                        }, this)
                    }, option.id, false, {
                        fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                        lineNumber: 94,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                lineNumber: 92,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-3 pt-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/onboarding/body-info",
                        className: "flex-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            size: "lg",
                            className: "w-full bg-transparent",
                            children: "Back"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                            lineNumber: 129,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleContinue,
                        className: "flex-1",
                        disabled: isLoading,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            size: "lg",
                            className: "w-full",
                            disabled: isLoading,
                            children: isLoading ? "Saving..." : "Continue"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                            lineNumber: 134,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/body-conditions/page.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/onboarding/body-conditions/page.tsx",
        lineNumber: 82,
        columnNumber: 5
    }, this);
}
_s(BodyConditionsPage, "u+onhR3AZXjjfc2WY6+99eYDNpk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = BodyConditionsPage;
var _c;
__turbopack_context__.k.register(_c, "BodyConditionsPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_db90cadf._.js.map