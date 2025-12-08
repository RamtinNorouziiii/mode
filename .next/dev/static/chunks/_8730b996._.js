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
"[project]/app/onboarding/preferences/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PreferencesPage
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
const questions = [
    {
        id: "fit",
        title: "What kind of fit makes you feel best?",
        description: "Choose the fit that feels most natural and comfortable for you",
        options: [
            "Fitted - I like it shaped and sleek",
            "Regular - Not too tight, not too loose",
            "Oversized - Loose and comfy"
        ]
    },
    {
        id: "style",
        title: "What's your go-to daily style?",
        description: "Pick the one that best describes how you usually dressed",
        options: [
            "Feminine & Elegant",
            "Casual & Easy",
            "Minimal & Neutral",
            "Trendy & Bold"
        ]
    },
    {
        id: "shoes",
        title: "What shoes do you wear most often?",
        description: "Select the type you reach for the most",
        options: [
            "Sneakers",
            "Flats",
            "Heels",
            "Boots"
        ]
    }
];
function PreferencesPage() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isLoadingData, setIsLoadingData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [answers, setAnswers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PreferencesPage.useEffect": ()=>{
            const loadExistingAnswers = {
                "PreferencesPage.useEffect.loadExistingAnswers": async ()=>{
                    try {
                        const existingAnswers = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$strapi$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUserPreferenceAnswers"])();
                        if (existingAnswers?.style && Array.isArray(existingAnswers.style)) {
                            const answersMap = {};
                            const styleArray = existingAnswers.style;
                            // Map the style array back to question IDs based on order
                            if (styleArray.length >= 1) answersMap.fit = styleArray[0];
                            if (styleArray.length >= 2) answersMap.style = styleArray[1];
                            if (styleArray.length >= 3) answersMap.shoes = styleArray[2];
                            setAnswers(answersMap);
                        }
                    } catch (error) {
                        console.error("Error loading preference answers:", error);
                    } finally{
                        setIsLoadingData(false);
                    }
                }
            }["PreferencesPage.useEffect.loadExistingAnswers"];
            loadExistingAnswers();
        }
    }["PreferencesPage.useEffect"], []);
    const handleSelectAnswer = (questionId, option)=>{
        setAnswers((prev)=>({
                ...prev,
                [questionId]: option
            }));
    };
    const isComplete = questions.every((q)=>answers[q.id]);
    const handleContinue = async ()=>{
        if (!isComplete) return;
        setIsLoading(true);
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$strapi$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["submitPreferenceAnswers"])(answers);
            router.push("/onboarding/loading");
        } catch (error) {
            console.error("Error submitting preferences:", error);
            alert("Failed to save preferences. Please try again.");
        } finally{
            setIsLoading(false);
        }
    };
    if (isLoadingData) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-8 flex items-center justify-center min-h-96",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-muted-foreground",
                children: "Loading your preferences..."
            }, void 0, false, {
                fileName: "[project]/app/onboarding/preferences/page.tsx",
                lineNumber: 99,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/onboarding/preferences/page.tsx",
            lineNumber: 98,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-3xl md:text-4xl font-serif font-bold text-foreground",
                        children: "Let's get to know your style better"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/preferences/page.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-base md:text-lg text-muted-foreground",
                        children: "Just a few quick questions to understand your comfort and fashion habits better."
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/preferences/page.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/preferences/page.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-8",
                children: questions.map((question)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-lg font-semibold text-foreground",
                                        children: question.title
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/preferences/page.tsx",
                                        lineNumber: 119,
                                        columnNumber: 15
                                    }, this),
                                    question.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted-foreground mt-1",
                                        children: question.description
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/preferences/page.tsx",
                                        lineNumber: 120,
                                        columnNumber: 40
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/onboarding/preferences/page.tsx",
                                lineNumber: 118,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 gap-3",
                                children: question.options.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                                        onClick: ()=>handleSelectAnswer(question.id, option),
                                        className: `p-4 cursor-pointer transition-all text-center font-medium rounded-xl ${answers[question.id] === option ? "border-2 border-primary bg-primary/5" : "border border-border hover:border-muted-foreground"}`,
                                        children: option
                                    }, option, false, {
                                        fileName: "[project]/app/onboarding/preferences/page.tsx",
                                        lineNumber: 124,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/preferences/page.tsx",
                                lineNumber: 122,
                                columnNumber: 13
                            }, this)
                        ]
                    }, question.id, true, {
                        fileName: "[project]/app/onboarding/preferences/page.tsx",
                        lineNumber: 117,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/onboarding/preferences/page.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-3 pt-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/onboarding/style-selection",
                        className: "flex-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            size: "lg",
                            className: "w-full bg-transparent",
                            children: "Back"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/preferences/page.tsx",
                            lineNumber: 144,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/preferences/page.tsx",
                        lineNumber: 143,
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
                            fileName: "[project]/app/onboarding/preferences/page.tsx",
                            lineNumber: 149,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/preferences/page.tsx",
                        lineNumber: 148,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/preferences/page.tsx",
                lineNumber: 142,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/onboarding/preferences/page.tsx",
        lineNumber: 105,
        columnNumber: 5
    }, this);
}
_s(PreferencesPage, "+b0kOqRDfnfyuq7cfxHmMeA+eR8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = PreferencesPage;
var _c;
__turbopack_context__.k.register(_c, "PreferencesPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_8730b996._.js.map