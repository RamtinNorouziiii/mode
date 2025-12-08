module.exports = [
"[project]/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}),
"[project]/components/ui/button.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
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
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Slot"] : 'button';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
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
;
}),
"[project]/components/ui/card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
function Card({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
function CardHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-header",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
function CardTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('leading-none font-semibold', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
function CardDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground text-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
function CardAction({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-action",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
function CardContent({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-content",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('px-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
function CardFooter({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-footer",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex items-center px-6 [.border-t]:pt-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 76,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/lib/strapi-client.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
const STRAPI_URL = ("TURBOPACK compile-time value", "http://localhost:1337") || "http://localhost:1337";
function getAuthToken() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return null;
}
function getUserId() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return null;
}
function handleAuthError(error) {
    if (error?.status === 401 || error?.status === 403) {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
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
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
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
}),
"[project]/lib/result-analysis.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COLOR_RECOMMENDATION_TABLE",
    ()=>COLOR_RECOMMENDATION_TABLE,
    "analyzeUserResults",
    ()=>analyzeUserResults,
    "calculateBMI",
    ()=>calculateBMI
]);
const COLOR_RECOMMENDATION_TABLE = {
    Warm: {
        veryFair: {
            bestColours: [
                {
                    name: "Peach Glow",
                    hexcode: "#FF9A8B"
                },
                {
                    name: "Warm Coral",
                    hexcode: "#E07A5F"
                },
                {
                    name: "Apricot Blush",
                    hexcode: "#F8BFA3"
                },
                {
                    name: " Sandy Brown",
                    hexcode: "#F4A460"
                },
                {
                    name: "Light Amber",
                    hexcode: "#FFB84D"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Soft Apricot",
                    hexcode: "#F4C2A1"
                },
                {
                    name: "Peach Cream",
                    hexcode: "#F9C0A9"
                },
                {
                    name: "Golden Peach",
                    hexcode: "#D97758"
                },
                {
                    name: "Salmon",
                    hexcode: "#FF6F61"
                },
                {
                    name: "Light Terracotta",
                    hexcode: "#E8A798"
                }
            ],
            AvoidColors: [
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "Ice Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Thistle",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Gray",
                    hexcode: "#808080"
                },
                {
                    name: "Cold Lavender",
                    hexcode: "#F5E1E6"
                }
            ],
            postivie: "Warm peaches & golds give instant healthy glow",
            negative: "Cool grays & lavenders make you look sickly"
        },
        Fair: {
            bestColours: [
                {
                    name: "Warm Apricot",
                    hexcode: "#F4C2A1"
                },
                {
                    name: "Peach Coral",
                    hexcode: "#FF9A8B"
                },
                {
                    name: "Warm Salmon",
                    hexcode: "#E07A5F"
                },
                {
                    name: "Golden Beige",
                    hexcode: "#E8BFA3"
                },
                {
                    name: "Soft Amber",
                    hexcode: "#FFB84D"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Sandy Brown",
                    hexcode: "#F4A460"
                },
                {
                    name: "Peach Cream",
                    hexcode: "#F9C0A9"
                },
                {
                    name: "Coral",
                    hexcode: "#FF6F61"
                },
                {
                    name: "Golden Peach",
                    hexcode: "#D97758"
                },
                {
                    name: "Terracotta",
                    hexcode: "#F8BFA3"
                }
            ],
            AvoidColors: [
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Slate",
                    hexcode: "#778899"
                },
                {
                    name: "Sky Blue",
                    hexcode: "#87CEEB"
                }
            ],
            postivie: "Peaches & corals make fair golden skin radiant",
            negative: "Cool muted tones turn skin dull & tired"
        },
        Light: {
            bestColours: [
                {
                    name: "Golden Peach",
                    hexcode: "#E8BFA3"
                },
                {
                    name: "Apricot",
                    hexcode: "#F4C2A1"
                },
                {
                    name: "Warm Salmon",
                    hexcode: "#E07A5F"
                },
                {
                    name: "Golden Tan",
                    hexcode: "#D97758"
                },
                {
                    name: "Amber Glow",
                    hexcode: "#FFB84D"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Sandy Brown",
                    hexcode: "#F4A460"
                },
                {
                    name: "Peach",
                    hexcode: "#FF9A8B"
                },
                {
                    name: "Cream",
                    hexcode: "#F9C0A9"
                },
                {
                    name: "Soft Coral",
                    hexcode: "#E8A798"
                },
                {
                    name: "WarmSand",
                    hexcode: "#D4A686"
                }
            ],
            AvoidColors: [
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Sky Blue",
                    hexcode: "#87CEEB"
                },
                {
                    name: "Gray",
                    hexcode: "#A9A9A9"
                }
            ],
            postivie: "Warm bronze tones make light golden skin glow",
            negative: "Cool muted colors make complexion look ashy"
        },
        "light-medium": {
            bestColours: [
                {
                    name: "Golden Sand",
                    hexcode: "#D4A686"
                },
                {
                    name: "Coral Glow",
                    hexcode: "#E07A5F"
                },
                {
                    name: "Warm Tan",
                    hexcode: "#C4967F"
                },
                {
                    name: "Rich Peach",
                    hexcode: "#D97758"
                },
                {
                    name: "Golden Brown",
                    hexcode: "#FFB8B87C4F4D"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Terracotta",
                    hexcode: "#E8A798"
                },
                {
                    name: "Peru",
                    hexcode: "#CD853F"
                },
                {
                    name: "Amber",
                    hexcode: "#FFB84D"
                },
                {
                    name: "Peach Tan",
                    hexcode: "#F9C0A9"
                },
                {
                    name: "Brick",
                    hexcode: "#D8966F"
                }
            ],
            AvoidColors: [
                {
                    name: "NULL",
                    hexcode: "#87CEEB"
                },
                {
                    name: "NULL",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "NULL",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "NULL",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "NULL",
                    hexcode: "#778899"
                }
            ],
            postivie: "Caramel & terracotta make light-medium golden skin glow",
            negative: "Cool grays make skin look exhausted"
        },
        medium: {
            bestColours: [
                {
                    name: "Golden Brown",
                    hexcode: "#B87C4F"
                },
                {
                    name: "Rich Peach",
                    hexcode: "#D97758"
                },
                {
                    name: "Café au Lait",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Peru",
                    hexcode: "#CD853F"
                },
                {
                    name: "Copper",
                    hexcode: "#B87333"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Tan",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Olive Brown",
                    hexcode: "#8B6F47"
                },
                {
                    name: "Chocolate",
                    hexcode: "#D2691E"
                },
                {
                    name: "Coral",
                    hexcode: "#E8A798"
                },
                {
                    name: "Sandy",
                    hexcode: "#F4A460"
                }
            ],
            AvoidColors: [
                {
                    name: "Sky Blue",
                    hexcode: "#87CEEB"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Slate",
                    hexcode: "#778899"
                },
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                }
            ],
            postivie: "Copper & chocolate make medium golden skin pop",
            negative: "Cool muted tones make skin look ashy"
        },
        "medium-tan": {
            bestColours: [
                {
                    name: "Café Noir",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Olive Brown",
                    hexcode: "#8B6F47"
                },
                {
                    name: "Khaki",
                    hexcode: "#9F8170"
                },
                {
                    name: "Olive",
                    hexcode: "#808000"
                },
                {
                    name: "Olive Drab",
                    hexcode: "#6B8E23"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Taupe",
                    hexcode: "#8B7355"
                },
                {
                    name: "Olive Tan",
                    hexcode: "#A68B6F"
                },
                {
                    name: "Sea Green",
                    hexcode: "#8FBC8F"
                },
                {
                    name: "Golden Olive",
                    hexcode: "#B89F83"
                },
                {
                    name: "Khaki",
                    hexcode: "#9F8170"
                }
            ],
            AvoidColors: [
                {
                    name: "NULL",
                    hexcode: "#FFC1CC"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "NULL",
                    hexcode: "#F5E1E6"
                },
                {
                    name: "NULL",
                    hexcode: "#E8B8C8"
                },
                {
                    name: "NULL",
                    hexcode: "#B0E0E6"
                }
            ],
            postivie: "Earthy olives & khakis were made for warm olive skin",
            negative: "Pink & cool pastels turn olive skin gray/green"
        },
        tan: {
            bestColours: [
                {
                    name: "Rich Tan",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Golden Brown",
                    hexcode: "#8B6F47"
                },
                {
                    name: "Sienna",
                    hexcode: "#A0522D"
                },
                {
                    name: "Peru",
                    hexcode: "#CD853F"
                },
                {
                    name: "Copper",
                    hexcode: "#B87333"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Chocolate",
                    hexcode: "#D2691E"
                },
                {
                    name: "Sienna",
                    hexcode: "#A0522D"
                },
                {
                    name: "Saddle Brown",
                    hexcode: "#8B4513"
                },
                {
                    name: "SGolden Brown",
                    hexcode: "#B87C4F"
                },
                {
                    name: "Peach",
                    hexcode: "#D97758"
                }
            ],
            AvoidColors: [
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Slate",
                    hexcode: "#778899"
                },
                {
                    name: "Sky Blue",
                    hexcode: "#87CEEB"
                }
            ],
            postivie: "Rich coppers & chocolates make golden tan skin glow",
            negative: "Cool muted tones look muddy"
        },
        deep: {
            bestColours: [
                {
                    name: "Rich Brown",
                    hexcode: "#8B5A2B"
                },
                {
                    name: "Sienna",
                    hexcode: "#A0522D"
                },
                {
                    name: "Saddle Brown",
                    hexcode: "#8B4513"
                },
                {
                    name: "Deep Copper",
                    hexcode: "#B87333"
                },
                {
                    name: "Dark Red",
                    hexcode: "#800000"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Peru",
                    hexcode: "#CD853F"
                },
                {
                    name: "Tan",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Olive Brown",
                    hexcode: "#8B6F47"
                },
                {
                    name: "Chocolate",
                    hexcode: "#D2691E"
                },
                {
                    name: "Saddle",
                    hexcode: "#8B4513"
                }
            ],
            AvoidColors: [
                {
                    name: "Pastels",
                    hexcode: "#F5E1E6"
                },
                {
                    name: "Light Pink",
                    hexcode: "#E8B8C8"
                },
                {
                    name: "Light Beige",
                    hexcode: "#F0D6DB"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0E0E6"
                },
                {
                    name: "Light Blue",
                    hexcode: "#ADD8E6"
                }
            ],
            postivie: "Jewel tones & rich golds make deep golden skin royal",
            negative: "Pastels make skin look ashy"
        },
        veryDeep: {
            bestColours: [
                {
                    name: "Espresso",
                    hexcode: "#543C2B"
                },
                {
                    name: "Deep Bronze",
                    hexcode: "#604020"
                },
                {
                    name: "ich Ebony",
                    hexcode: "#3F3020"
                },
                {
                    name: "Deep Maroon",
                    hexcode: "#800000"
                },
                {
                    name: "Saddle Brown",
                    hexcode: "#8B4513"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Pure Gold",
                    hexcode: "#FFD700"
                },
                {
                    name: "Deep Emerald",
                    hexcode: "#006400"
                },
                {
                    name: "Ruby",
                    hexcode: "#9B111E"
                },
                {
                    name: "Sapphire",
                    hexcode: "#0F52BA"
                },
                {
                    name: "Pure White",
                    hexcode: "#FFFFFF"
                }
            ],
            AvoidColors: [
                {
                    name: "Pastels",
                    hexcode: "#FFB6C1"
                },
                {
                    name: "Baby Blue",
                    hexcode: "#ADD8E6"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Mint",
                    hexcode: "#98FB98"
                },
                {
                    name: "Baby Pink",
                    hexcode: "#FFC1CC"
                }
            ],
            postivie: "Warm jewel tones & metallics make very deep golden skin regal",
            negative: "Pastels make skin look gray/ashy"
        },
        extremlyDeep: {
            bestColours: [
                {
                    name: "Deep Espresso",
                    hexcode: "#3F2010"
                },
                {
                    name: "Deep Mahogany",
                    hexcode: "#502018"
                },
                {
                    name: "Rich Bronze",
                    hexcode: "#602018"
                },
                {
                    name: "Deep Maroon",
                    hexcode: "#800000"
                },
                {
                    name: "Dark Saddle",
                    hexcode: "#8B4513"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Pure Gold",
                    hexcode: "#FFD700"
                },
                {
                    name: "Deep Emerald",
                    hexcode: "#006400"
                },
                {
                    name: "Ruby",
                    hexcode: "#9B111E"
                },
                {
                    name: "Sapphire",
                    hexcode: "#0F52BA"
                },
                {
                    name: "Pure White",
                    hexcode: "#FFFFFF"
                }
            ],
            AvoidColors: [
                {
                    name: "Pastels",
                    hexcode: "#FFB6C1"
                },
                {
                    name: "Baby Blue",
                    hexcode: "#ADD8E6"
                },
                {
                    name: "Mint",
                    hexcode: "#98FB98"
                },
                {
                    name: "Lavender",
                    hexcode: "#E6E6FA"
                },
                {
                    name: "Rose",
                    hexcode: "#FFE4E1"
                }
            ],
            postivie: "Warm jewel tones & gold make extremely deep skin royal",
            negative: "Any pastel or light color looks chalky"
        }
    },
    Cool: {
        veryFair: {
            bestColours: [
                {
                    name: "Peach Glow",
                    hexcode: "#FF9A8B"
                },
                {
                    name: "Warm Coral",
                    hexcode: "#E07A5F"
                },
                {
                    name: "Apricot Blush",
                    hexcode: "#F8BFA3"
                },
                {
                    name: " Sandy Brown",
                    hexcode: "#F4A460"
                },
                {
                    name: "Light Amber",
                    hexcode: "#FFB84D"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Soft Apricot",
                    hexcode: "#F4C2A1"
                },
                {
                    name: "Peach Cream",
                    hexcode: "#F9C0A9"
                },
                {
                    name: "Golden Peach",
                    hexcode: "#D97758"
                },
                {
                    name: "Salmon",
                    hexcode: "#FF6F61"
                },
                {
                    name: "Light Terracotta",
                    hexcode: "#E8A798"
                }
            ],
            AvoidColors: [
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "Ice Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Thistle",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Gray",
                    hexcode: "#808080"
                },
                {
                    name: "Cold Lavender",
                    hexcode: "#F5E1E6"
                }
            ],
            postivie: "Warm peaches & golds give instant healthy glow",
            negative: "Cool grays & lavenders make you look sickly"
        },
        Fair: {
            bestColours: [
                {
                    name: "Warm Apricot",
                    hexcode: "#F4C2A1"
                },
                {
                    name: "Peach Coral",
                    hexcode: "#FF9A8B"
                },
                {
                    name: "Warm Salmon",
                    hexcode: "#E07A5F"
                },
                {
                    name: "Golden Beige",
                    hexcode: "#E8BFA3"
                },
                {
                    name: "Soft Amber",
                    hexcode: "#FFB84D"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Sandy Brown",
                    hexcode: "#F4A460"
                },
                {
                    name: "Peach Cream",
                    hexcode: "#F9C0A9"
                },
                {
                    name: "Coral",
                    hexcode: "#FF6F61"
                },
                {
                    name: "Golden Peach",
                    hexcode: "#D97758"
                },
                {
                    name: "Terracotta",
                    hexcode: "#F8BFA3"
                }
            ],
            AvoidColors: [
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Slate",
                    hexcode: "#778899"
                },
                {
                    name: "Sky Blue",
                    hexcode: "#87CEEB"
                }
            ],
            postivie: "Peaches & corals make fair golden skin radiant",
            negative: "Cool muted tones turn skin dull & tired"
        },
        Light: {
            bestColours: [
                {
                    name: "Golden Peach",
                    hexcode: "#E8BFA3"
                },
                {
                    name: "Apricot",
                    hexcode: "#F4C2A1"
                },
                {
                    name: "Warm Salmon",
                    hexcode: "#E07A5F"
                },
                {
                    name: "Golden Tan",
                    hexcode: "#D97758"
                },
                {
                    name: "Amber Glow",
                    hexcode: "#FFB84D"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Sandy Brown",
                    hexcode: "#F4A460"
                },
                {
                    name: "Peach",
                    hexcode: "#FF9A8B"
                },
                {
                    name: "Cream",
                    hexcode: "#F9C0A9"
                },
                {
                    name: "Soft Coral",
                    hexcode: "#E8A798"
                },
                {
                    name: "WarmSand",
                    hexcode: "#D4A686"
                }
            ],
            AvoidColors: [
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Sky Blue",
                    hexcode: "#87CEEB"
                },
                {
                    name: "Gray",
                    hexcode: "#A9A9A9"
                }
            ],
            postivie: "Warm bronze tones make light golden skin glow",
            negative: "Cool muted colors make complexion look ashy"
        },
        "light-medium": {
            bestColours: [
                {
                    name: "Golden Sand",
                    hexcode: "#D4A686"
                },
                {
                    name: "Coral Glow",
                    hexcode: "#E07A5F"
                },
                {
                    name: "Warm Tan",
                    hexcode: "#C4967F"
                },
                {
                    name: "Rich Peach",
                    hexcode: "#D97758"
                },
                {
                    name: "Golden Brown",
                    hexcode: "#FFB8B87C4F4D"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Terracotta",
                    hexcode: "#E8A798"
                },
                {
                    name: "Peru",
                    hexcode: "#CD853F"
                },
                {
                    name: "Amber",
                    hexcode: "#FFB84D"
                },
                {
                    name: "Peach Tan",
                    hexcode: "#F9C0A9"
                },
                {
                    name: "Brick",
                    hexcode: "#D8966F"
                }
            ],
            AvoidColors: [
                {
                    name: "NULL",
                    hexcode: "#87CEEB"
                },
                {
                    name: "NULL",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "NULL",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "NULL",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "NULL",
                    hexcode: "#778899"
                }
            ],
            postivie: "Caramel & terracotta make light-medium golden skin glow",
            negative: "Cool grays make skin look exhausted"
        },
        medium: {
            bestColours: [
                {
                    name: "Golden Brown",
                    hexcode: "#B87C4F"
                },
                {
                    name: "Rich Peach",
                    hexcode: "#D97758"
                },
                {
                    name: "Café au Lait",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Peru",
                    hexcode: "#CD853F"
                },
                {
                    name: "Copper",
                    hexcode: "#B87333"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Tan",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Olive Brown",
                    hexcode: "#8B6F47"
                },
                {
                    name: "Chocolate",
                    hexcode: "#D2691E"
                },
                {
                    name: "Coral",
                    hexcode: "#E8A798"
                },
                {
                    name: "Sandy",
                    hexcode: "#F4A460"
                }
            ],
            AvoidColors: [
                {
                    name: "Sky Blue",
                    hexcode: "#87CEEB"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Slate",
                    hexcode: "#778899"
                },
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                }
            ],
            postivie: "Copper & chocolate make medium golden skin pop",
            negative: "Cool muted tones make skin look ashy"
        },
        "medium-tan": {
            bestColours: [
                {
                    name: "Café Noir",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Olive Brown",
                    hexcode: "#8B6F47"
                },
                {
                    name: "Khaki",
                    hexcode: "#9F8170"
                },
                {
                    name: "Olive",
                    hexcode: "#808000"
                },
                {
                    name: "Olive Drab",
                    hexcode: "#6B8E23"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Taupe",
                    hexcode: "#8B7355"
                },
                {
                    name: "Olive Tan",
                    hexcode: "#A68B6F"
                },
                {
                    name: "Sea Green",
                    hexcode: "#8FBC8F"
                },
                {
                    name: "Golden Olive",
                    hexcode: "#B89F83"
                },
                {
                    name: "Khaki",
                    hexcode: "#9F8170"
                }
            ],
            AvoidColors: [
                {
                    name: "NULL",
                    hexcode: "#FFC1CC"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "NULL",
                    hexcode: "#F5E1E6"
                },
                {
                    name: "NULL",
                    hexcode: "#E8B8C8"
                },
                {
                    name: "NULL",
                    hexcode: "#B0E0E6"
                }
            ],
            postivie: "Earthy olives & khakis were made for warm olive skin",
            negative: "Pink & cool pastels turn olive skin gray/green"
        },
        tan: {
            bestColours: [
                {
                    name: "Rich Tan",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Golden Brown",
                    hexcode: "#8B6F47"
                },
                {
                    name: "Sienna",
                    hexcode: "#A0522D"
                },
                {
                    name: "Peru",
                    hexcode: "#CD853F"
                },
                {
                    name: "Copper",
                    hexcode: "#B87333"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Chocolate",
                    hexcode: "#D2691E"
                },
                {
                    name: "Sienna",
                    hexcode: "#A0522D"
                },
                {
                    name: "Saddle Brown",
                    hexcode: "#8B4513"
                },
                {
                    name: "SGolden Brown",
                    hexcode: "#B87C4F"
                },
                {
                    name: "Peach",
                    hexcode: "#D97758"
                }
            ],
            AvoidColors: [
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Slate",
                    hexcode: "#778899"
                },
                {
                    name: "Sky Blue",
                    hexcode: "#87CEEB"
                }
            ],
            postivie: "Rich coppers & chocolates make golden tan skin glow",
            negative: "Cool muted tones look muddy"
        },
        deep: {
            bestColours: [
                {
                    name: "Rich Brown",
                    hexcode: "#8B5A2B"
                },
                {
                    name: "Sienna",
                    hexcode: "#A0522D"
                },
                {
                    name: "Saddle Brown",
                    hexcode: "#8B4513"
                },
                {
                    name: "Deep Copper",
                    hexcode: "#B87333"
                },
                {
                    name: "Dark Red",
                    hexcode: "#800000"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Peru",
                    hexcode: "#CD853F"
                },
                {
                    name: "Tan",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Olive Brown",
                    hexcode: "#8B6F47"
                },
                {
                    name: "Chocolate",
                    hexcode: "#D2691E"
                },
                {
                    name: "Saddle",
                    hexcode: "#8B4513"
                }
            ],
            AvoidColors: [
                {
                    name: "Pastels",
                    hexcode: "#F5E1E6"
                },
                {
                    name: "Light Pink",
                    hexcode: "#E8B8C8"
                },
                {
                    name: "Light Beige",
                    hexcode: "#F0D6DB"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0E0E6"
                },
                {
                    name: "Light Blue",
                    hexcode: "#ADD8E6"
                }
            ],
            postivie: "Jewel tones & rich golds make deep golden skin royal",
            negative: "Pastels make skin look ashy"
        },
        veryDeep: {
            bestColours: [
                {
                    name: "Espresso",
                    hexcode: "#543C2B"
                },
                {
                    name: "Deep Bronze",
                    hexcode: "#604020"
                },
                {
                    name: "ich Ebony",
                    hexcode: "#3F3020"
                },
                {
                    name: "Deep Maroon",
                    hexcode: "#800000"
                },
                {
                    name: "Saddle Brown",
                    hexcode: "#8B4513"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Pure Gold",
                    hexcode: "#FFD700"
                },
                {
                    name: "Deep Emerald",
                    hexcode: "#006400"
                },
                {
                    name: "Ruby",
                    hexcode: "#9B111E"
                },
                {
                    name: "Sapphire",
                    hexcode: "#0F52BA"
                },
                {
                    name: "Pure White",
                    hexcode: "#FFFFFF"
                }
            ],
            AvoidColors: [
                {
                    name: "Pastels",
                    hexcode: "#FFB6C1"
                },
                {
                    name: "Baby Blue",
                    hexcode: "#ADD8E6"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Mint",
                    hexcode: "#98FB98"
                },
                {
                    name: "Baby Pink",
                    hexcode: "#FFC1CC"
                }
            ],
            postivie: "Warm jewel tones & metallics make very deep golden skin regal",
            negative: "Pastels make skin look gray/ashy"
        },
        extremlyDeep: {
            bestColours: [
                {
                    name: "Deep Espresso",
                    hexcode: "#3F2010"
                },
                {
                    name: "Deep Mahogany",
                    hexcode: "#502018"
                },
                {
                    name: "Rich Bronze",
                    hexcode: "#602018"
                },
                {
                    name: "Deep Maroon",
                    hexcode: "#800000"
                },
                {
                    name: "Dark Saddle",
                    hexcode: "#8B4513"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Pure Gold",
                    hexcode: "#FFD700"
                },
                {
                    name: "Deep Emerald",
                    hexcode: "#006400"
                },
                {
                    name: "Ruby",
                    hexcode: "#9B111E"
                },
                {
                    name: "Sapphire",
                    hexcode: "#0F52BA"
                },
                {
                    name: "Pure White",
                    hexcode: "#FFFFFF"
                }
            ],
            AvoidColors: [
                {
                    name: "Pastels",
                    hexcode: "#FFB6C1"
                },
                {
                    name: "Baby Blue",
                    hexcode: "#ADD8E6"
                },
                {
                    name: "Mint",
                    hexcode: "#98FB98"
                },
                {
                    name: "Lavender",
                    hexcode: "#E6E6FA"
                },
                {
                    name: "Rose",
                    hexcode: "#FFE4E1"
                }
            ],
            postivie: "Warm jewel tones & gold make extremely deep skin royal",
            negative: "Any pastel or light color looks chalky"
        }
    },
    Neutral: {
        veryFair: {
            bestColours: [
                {
                    name: "Peach Glow",
                    hexcode: "#FF9A8B"
                },
                {
                    name: "Warm Coral",
                    hexcode: "#E07A5F"
                },
                {
                    name: "Apricot Blush",
                    hexcode: "#F8BFA3"
                },
                {
                    name: " Sandy Brown",
                    hexcode: "#F4A460"
                },
                {
                    name: "Light Amber",
                    hexcode: "#FFB84D"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Soft Apricot",
                    hexcode: "#F4C2A1"
                },
                {
                    name: "Peach Cream",
                    hexcode: "#F9C0A9"
                },
                {
                    name: "Golden Peach",
                    hexcode: "#D97758"
                },
                {
                    name: "Salmon",
                    hexcode: "#FF6F61"
                },
                {
                    name: "Light Terracotta",
                    hexcode: "#E8A798"
                }
            ],
            AvoidColors: [
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "Ice Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Thistle",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Gray",
                    hexcode: "#808080"
                },
                {
                    name: "Cold Lavender",
                    hexcode: "#F5E1E6"
                }
            ],
            postivie: "Warm peaches & golds give instant healthy glow",
            negative: "Cool grays & lavenders make you look sickly"
        },
        Fair: {
            bestColours: [
                {
                    name: "Warm Apricot",
                    hexcode: "#F4C2A1"
                },
                {
                    name: "Peach Coral",
                    hexcode: "#FF9A8B"
                },
                {
                    name: "Warm Salmon",
                    hexcode: "#E07A5F"
                },
                {
                    name: "Golden Beige",
                    hexcode: "#E8BFA3"
                },
                {
                    name: "Soft Amber",
                    hexcode: "#FFB84D"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Sandy Brown",
                    hexcode: "#F4A460"
                },
                {
                    name: "Peach Cream",
                    hexcode: "#F9C0A9"
                },
                {
                    name: "Coral",
                    hexcode: "#FF6F61"
                },
                {
                    name: "Golden Peach",
                    hexcode: "#D97758"
                },
                {
                    name: "Terracotta",
                    hexcode: "#F8BFA3"
                }
            ],
            AvoidColors: [
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Slate",
                    hexcode: "#778899"
                },
                {
                    name: "Sky Blue",
                    hexcode: "#87CEEB"
                }
            ],
            postivie: "Peaches & corals make fair golden skin radiant",
            negative: "Cool muted tones turn skin dull & tired"
        },
        Light: {
            bestColours: [
                {
                    name: "Golden Peach",
                    hexcode: "#E8BFA3"
                },
                {
                    name: "Apricot",
                    hexcode: "#F4C2A1"
                },
                {
                    name: "Warm Salmon",
                    hexcode: "#E07A5F"
                },
                {
                    name: "Golden Tan",
                    hexcode: "#D97758"
                },
                {
                    name: "Amber Glow",
                    hexcode: "#FFB84D"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Sandy Brown",
                    hexcode: "#F4A460"
                },
                {
                    name: "Peach",
                    hexcode: "#FF9A8B"
                },
                {
                    name: "Cream",
                    hexcode: "#F9C0A9"
                },
                {
                    name: "Soft Coral",
                    hexcode: "#E8A798"
                },
                {
                    name: "WarmSand",
                    hexcode: "#D4A686"
                }
            ],
            AvoidColors: [
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Sky Blue",
                    hexcode: "#87CEEB"
                },
                {
                    name: "Gray",
                    hexcode: "#A9A9A9"
                }
            ],
            postivie: "Warm bronze tones make light golden skin glow",
            negative: "Cool muted colors make complexion look ashy"
        },
        "light-medium": {
            bestColours: [
                {
                    name: "Golden Sand",
                    hexcode: "#D4A686"
                },
                {
                    name: "Coral Glow",
                    hexcode: "#E07A5F"
                },
                {
                    name: "Warm Tan",
                    hexcode: "#C4967F"
                },
                {
                    name: "Rich Peach",
                    hexcode: "#D97758"
                },
                {
                    name: "Golden Brown",
                    hexcode: "#FFB8B87C4F4D"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Terracotta",
                    hexcode: "#E8A798"
                },
                {
                    name: "Peru",
                    hexcode: "#CD853F"
                },
                {
                    name: "Amber",
                    hexcode: "#FFB84D"
                },
                {
                    name: "Peach Tan",
                    hexcode: "#F9C0A9"
                },
                {
                    name: "Brick",
                    hexcode: "#D8966F"
                }
            ],
            AvoidColors: [
                {
                    name: "NULL",
                    hexcode: "#87CEEB"
                },
                {
                    name: "NULL",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "NULL",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "NULL",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "NULL",
                    hexcode: "#778899"
                }
            ],
            postivie: "Caramel & terracotta make light-medium golden skin glow",
            negative: "Cool grays make skin look exhausted"
        },
        medium: {
            bestColours: [
                {
                    name: "Golden Brown",
                    hexcode: "#B87C4F"
                },
                {
                    name: "Rich Peach",
                    hexcode: "#D97758"
                },
                {
                    name: "Café au Lait",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Peru",
                    hexcode: "#CD853F"
                },
                {
                    name: "Copper",
                    hexcode: "#B87333"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Tan",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Olive Brown",
                    hexcode: "#8B6F47"
                },
                {
                    name: "Chocolate",
                    hexcode: "#D2691E"
                },
                {
                    name: "Coral",
                    hexcode: "#E8A798"
                },
                {
                    name: "Sandy",
                    hexcode: "#F4A460"
                }
            ],
            AvoidColors: [
                {
                    name: "Sky Blue",
                    hexcode: "#87CEEB"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Slate",
                    hexcode: "#778899"
                },
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                }
            ],
            postivie: "Copper & chocolate make medium golden skin pop",
            negative: "Cool muted tones make skin look ashy"
        },
        "medium-tan": {
            bestColours: [
                {
                    name: "Café Noir",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Olive Brown",
                    hexcode: "#8B6F47"
                },
                {
                    name: "Khaki",
                    hexcode: "#9F8170"
                },
                {
                    name: "Olive",
                    hexcode: "#808000"
                },
                {
                    name: "Olive Drab",
                    hexcode: "#6B8E23"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Taupe",
                    hexcode: "#8B7355"
                },
                {
                    name: "Olive Tan",
                    hexcode: "#A68B6F"
                },
                {
                    name: "Sea Green",
                    hexcode: "#8FBC8F"
                },
                {
                    name: "Golden Olive",
                    hexcode: "#B89F83"
                },
                {
                    name: "Khaki",
                    hexcode: "#9F8170"
                }
            ],
            AvoidColors: [
                {
                    name: "NULL",
                    hexcode: "#FFC1CC"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "NULL",
                    hexcode: "#F5E1E6"
                },
                {
                    name: "NULL",
                    hexcode: "#E8B8C8"
                },
                {
                    name: "NULL",
                    hexcode: "#B0E0E6"
                }
            ],
            postivie: "Earthy olives & khakis were made for warm olive skin",
            negative: "Pink & cool pastels turn olive skin gray/green"
        },
        tan: {
            bestColours: [
                {
                    name: "Rich Tan",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Golden Brown",
                    hexcode: "#8B6F47"
                },
                {
                    name: "Sienna",
                    hexcode: "#A0522D"
                },
                {
                    name: "Peru",
                    hexcode: "#CD853F"
                },
                {
                    name: "Copper",
                    hexcode: "#B87333"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Chocolate",
                    hexcode: "#D2691E"
                },
                {
                    name: "Sienna",
                    hexcode: "#A0522D"
                },
                {
                    name: "Saddle Brown",
                    hexcode: "#8B4513"
                },
                {
                    name: "SGolden Brown",
                    hexcode: "#B87C4F"
                },
                {
                    name: "Peach",
                    hexcode: "#D97758"
                }
            ],
            AvoidColors: [
                {
                    name: "Lilac",
                    hexcode: "#C8A2C8"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0C4DE"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Slate",
                    hexcode: "#778899"
                },
                {
                    name: "Sky Blue",
                    hexcode: "#87CEEB"
                }
            ],
            postivie: "Rich coppers & chocolates make golden tan skin glow",
            negative: "Cool muted tones look muddy"
        },
        deep: {
            bestColours: [
                {
                    name: "Rich Brown",
                    hexcode: "#8B5A2B"
                },
                {
                    name: "Sienna",
                    hexcode: "#A0522D"
                },
                {
                    name: "Saddle Brown",
                    hexcode: "#8B4513"
                },
                {
                    name: "Deep Copper",
                    hexcode: "#B87333"
                },
                {
                    name: "Dark Red",
                    hexcode: "#800000"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Peru",
                    hexcode: "#CD853F"
                },
                {
                    name: "Tan",
                    hexcode: "#A67B5B"
                },
                {
                    name: "Olive Brown",
                    hexcode: "#8B6F47"
                },
                {
                    name: "Chocolate",
                    hexcode: "#D2691E"
                },
                {
                    name: "Saddle",
                    hexcode: "#8B4513"
                }
            ],
            AvoidColors: [
                {
                    name: "Pastels",
                    hexcode: "#F5E1E6"
                },
                {
                    name: "Light Pink",
                    hexcode: "#E8B8C8"
                },
                {
                    name: "Light Beige",
                    hexcode: "#F0D6DB"
                },
                {
                    name: "Powder Blue",
                    hexcode: "#B0E0E6"
                },
                {
                    name: "Light Blue",
                    hexcode: "#ADD8E6"
                }
            ],
            postivie: "Jewel tones & rich golds make deep golden skin royal",
            negative: "Pastels make skin look ashy"
        },
        veryDeep: {
            bestColours: [
                {
                    name: "Espresso",
                    hexcode: "#543C2B"
                },
                {
                    name: "Deep Bronze",
                    hexcode: "#604020"
                },
                {
                    name: "ich Ebony",
                    hexcode: "#3F3020"
                },
                {
                    name: "Deep Maroon",
                    hexcode: "#800000"
                },
                {
                    name: "Saddle Brown",
                    hexcode: "#8B4513"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Pure Gold",
                    hexcode: "#FFD700"
                },
                {
                    name: "Deep Emerald",
                    hexcode: "#006400"
                },
                {
                    name: "Ruby",
                    hexcode: "#9B111E"
                },
                {
                    name: "Sapphire",
                    hexcode: "#0F52BA"
                },
                {
                    name: "Pure White",
                    hexcode: "#FFFFFF"
                }
            ],
            AvoidColors: [
                {
                    name: "Pastels",
                    hexcode: "#FFB6C1"
                },
                {
                    name: "Baby Blue",
                    hexcode: "#ADD8E6"
                },
                {
                    name: "Lavender",
                    hexcode: "#D8BFD8"
                },
                {
                    name: "Mint",
                    hexcode: "#98FB98"
                },
                {
                    name: "Baby Pink",
                    hexcode: "#FFC1CC"
                }
            ],
            postivie: "Warm jewel tones & metallics make very deep golden skin regal",
            negative: "Pastels make skin look gray/ashy"
        },
        extremlyDeep: {
            bestColours: [
                {
                    name: "Deep Espresso",
                    hexcode: "#3F2010"
                },
                {
                    name: "Deep Mahogany",
                    hexcode: "#502018"
                },
                {
                    name: "Rich Bronze",
                    hexcode: "#602018"
                },
                {
                    name: "Deep Maroon",
                    hexcode: "#800000"
                },
                {
                    name: "Dark Saddle",
                    hexcode: "#8B4513"
                }
            ],
            VeryGoodColors: [
                {
                    name: "Pure Gold",
                    hexcode: "#FFD700"
                },
                {
                    name: "Deep Emerald",
                    hexcode: "#006400"
                },
                {
                    name: "Ruby",
                    hexcode: "#9B111E"
                },
                {
                    name: "Sapphire",
                    hexcode: "#0F52BA"
                },
                {
                    name: "Pure White",
                    hexcode: "#FFFFFF"
                }
            ],
            AvoidColors: [
                {
                    name: "Pastels",
                    hexcode: "#FFB6C1"
                },
                {
                    name: "Baby Blue",
                    hexcode: "#ADD8E6"
                },
                {
                    name: "Mint",
                    hexcode: "#98FB98"
                },
                {
                    name: "Lavender",
                    hexcode: "#E6E6FA"
                },
                {
                    name: "Rose",
                    hexcode: "#FFE4E1"
                }
            ],
            postivie: "Warm jewel tones & gold make extremely deep skin royal",
            negative: "Any pastel or light color looks chalky"
        }
    }
};
function analyzeBodyShape(outlineData) {
    if (!outlineData) return "Not determined";
    // Simple heuristic based on outline points
    // In a real app, this would be more sophisticated
    const keys = Object.keys(outlineData || {});
    if (keys.length === 0) return "Not determined";
    return "Analyzed from your photo";
}
function rankStyles(selectedStyles, preferenceStyles) {
    const styleSet = new Set(selectedStyles);
    const preferenceSet = new Set(preferenceStyles);
    const best = [];
    const avoid = [];
    // Styles that appear in both selections get higher ranking
    selectedStyles.forEach((style)=>{
        if (preferenceSet.has(style)) {
            best.push(style);
        } else {
            best.push(style);
        }
    });
    // Remove duplicates and limit to top styles
    const bestUnique = Array.from(new Set(best)).slice(0, 5);
    // Styles to avoid (not selected but in preferences)
    preferenceStyles.forEach((style)=>{
        if (!styleSet.has(style) && avoid.length < 3) {
            avoid.push(style);
        }
    });
    return {
        best: bestUnique,
        avoid
    };
}
function getRecommendedPatterns(styles) {
    const patternMap = {
        Minimalist: [
            "Solid colors",
            "Geometric patterns",
            "Pinstripes"
        ],
        Classic: [
            "Floral",
            "Polka dots",
            "Checks"
        ],
        Bohemian: [
            "Paisley",
            "Ethnic prints",
            "Tie-dye"
        ],
        Romantic: [
            "Floral",
            "Lace patterns",
            "Delicate prints"
        ],
        Athletic: [
            "Color blocking",
            "Technical prints",
            "Monochrome"
        ],
        Edgy: [
            "Abstract",
            "Leather textures",
            "Bold graphics"
        ]
    };
    const patterns = new Set();
    styles.forEach((style)=>{
        const stylePatterns = patternMap[style] || [
            "Solids",
            "Minimalist prints"
        ];
        stylePatterns.forEach((p)=>patterns.add(p));
    });
    return Array.from(patterns).slice(0, 4);
}
function getRecommendedAccessories(styles, conditions) {
    const baseAccessories = {
        Minimalist: [
            "Structured handbags",
            "Delicate jewelry",
            "Classic watches"
        ],
        Classic: [
            "Pearl jewelry",
            "Leather bags",
            "Scarves"
        ],
        Bohemian: [
            "Layered necklaces",
            "Woven bags",
            "Statement rings"
        ],
        Romantic: [
            "Dainty necklaces",
            "Crossbody bags",
            "Hair accessories"
        ],
        Athletic: [
            "Sneakers",
            "Sporty watches",
            "Backpacks"
        ],
        Edgy: [
            "Statement jewelry",
            "Boots",
            "Leather accessories"
        ]
    };
    const accessories = new Set();
    styles.forEach((style)=>{
        const styleAccessories = baseAccessories[style] || [
            "Minimalist jewelry",
            "Functional pieces"
        ];
        styleAccessories.forEach((a)=>accessories.add(a));
    });
    // Add condition-specific accessories
    if (conditions?.hijab) {
        accessories.add("Hijab styling accessories");
        accessories.add("Layered jewelry for hijab styling");
    }
    return Array.from(accessories).slice(0, 5);
}
function analyzeUserResults(data) {
    const { bodyInfo, styles, preferences, photo, conditions } = data;
    const skinTone = bodyInfo.skinTone;
    const lightness = bodyInfo.lightness;
    const colorData = COLOR_RECOMMENDATION_TABLE[skinTone]?.[lightness];
    const bestColors = colorData?.bestColours || [];
    const veryGoodColors = colorData?.VeryGoodColors || [];
    const avoidColors = colorData?.AvoidColors || [];
    const colorPositive = colorData?.postivie || "";
    const colorNegative = colorData?.negative || "";
    // Analyze body shape
    const bodyShape = analyzeBodyShape(photo?.outlineData);
    // Rank styles
    const { best: bestStyles, avoid: avoidStyles } = rankStyles(styles?.selectedStyles || [], preferences?.style || []);
    // Get recommended patterns and accessories
    const recommendedPatterns = getRecommendedPatterns(bestStyles);
    const recommendedAccessories = getRecommendedAccessories(bestStyles, conditions);
    const photoUrl = photo?.photo?.url || "";
    // Calculate BMI
    const bmi = calculateBMI(bodyInfo.height, bodyInfo.weight);
    return {
        bestColors,
        veryGoodColors,
        avoidColors,
        bestStyles,
        avoidStyles,
        recommendedPatterns,
        recommendedAccessories,
        bodyShape,
        photoUrl,
        skinTone,
        lightness,
        height: bodyInfo.height,
        weight: bodyInfo.weight,
        colorPositive,
        colorNegative,
        bmi
    };
}
function calculateBMI(heightCm, weightKg) {
    // Convert height from cm to meters
    const heightM = heightCm / 100;
    // BMI = weight (kg) / height (m)²
    const bmi = Number.parseFloat((weightKg / (heightM * heightM)).toFixed(1));
    let category = "";
    let riskLevel = "";
    let color = "";
    if (bmi < 18.5) {
        category = "Underweight";
        riskLevel = "Increased";
        color = "bg-blue-100 text-blue-900 border-blue-300";
    } else if (bmi >= 18.5 && bmi < 25) {
        category = "Normal Weight";
        riskLevel = "Least";
        color = "bg-green-100 text-green-900 border-green-300";
    } else if (bmi >= 25 && bmi < 30) {
        category = "Overweight";
        riskLevel = "Increased";
        color = "bg-yellow-100 text-yellow-900 border-yellow-300";
    } else if (bmi >= 30 && bmi < 35) {
        category = "Obese Class I";
        riskLevel = "High";
        color = "bg-orange-100 text-orange-900 border-orange-300";
    } else if (bmi >= 35 && bmi < 40) {
        category = "Obese Class II";
        riskLevel = "Very High";
        color = "bg-red-100 text-red-900 border-red-300";
    } else {
        category = "Obese Class III";
        riskLevel = "Extremely High";
        color = "bg-red-200 text-red-950 border-red-400";
    }
    return {
        bmi,
        category,
        riskLevel,
        color
    };
}
}),
"[project]/app/onboarding/results/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ResultsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$strapi$2d$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/strapi-client.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$result$2d$analysis$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/result-analysis.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
const STRAPI_URL = ("TURBOPACK compile-time value", "http://localhost:1337");
function ResultsPage() {
    const [analysis, setAnalysis] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const loadAnalysis = async ()=>{
            try {
                const userSummary = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$strapi$2d$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchUserSummary"])();
                if (userSummary) {
                    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$result$2d$analysis$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["analyzeUserResults"])(userSummary);
                    setAnalysis(result);
                } else {
                    setError("No user data found. Please complete the onboarding first.");
                }
            } catch (err) {
                console.error("[v0] Error loading analysis:", err);
                setError("Failed to load your style analysis. Please try again.");
            } finally{
                setIsLoading(false);
            }
        };
        loadAnalysis();
    }, []);
    if (isLoading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center space-y-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-3xl md:text-4xl font-serif font-bold text-foreground text-balance",
                            children: "Analyzing your style..."
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/results/page.tsx",
                            lineNumber: 42,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-base md:text-lg text-muted-foreground text-balance",
                            children: "This may take a moment."
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/results/page.tsx",
                            lineNumber: 45,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/onboarding/results/page.tsx",
                    lineNumber: 41,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex gap-2 justify-center",
                    children: [
                        ...Array(3)
                    ].map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-3 h-3 rounded-full bg-primary animate-bounce",
                            style: {
                                animationDelay: `${i * 0.2}s`
                            }
                        }, i, false, {
                            fileName: "[project]/app/onboarding/results/page.tsx",
                            lineNumber: 49,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/onboarding/results/page.tsx",
                    lineNumber: 47,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/onboarding/results/page.tsx",
            lineNumber: 40,
            columnNumber: 7
        }, this);
    }
    if (error || !analysis) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-3xl md:text-4xl font-serif font-bold text-foreground",
                            children: "Error"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/results/page.tsx",
                            lineNumber: 64,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-base text-muted-foreground",
                            children: error || "Unable to load results"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/results/page.tsx",
                            lineNumber: 65,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/onboarding/results/page.tsx",
                    lineNumber: 63,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    href: "/onboarding/intro",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        size: "lg",
                        className: "w-full",
                        children: "Start Over"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 68,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/onboarding/results/page.tsx",
                    lineNumber: 67,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/onboarding/results/page.tsx",
            lineNumber: 62,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-3xl md:text-4xl font-serif font-bold text-foreground",
                        children: "Your Personal Style Analysis"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-base md:text-lg text-muted-foreground",
                        children: "Based on your photo and preferences, here's what makes your style unique."
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/results/page.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-6 rounded-2xl border border-border",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xl font-semibold text-foreground mb-4",
                        children: "Your Profile"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 gap-4 mb-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted-foreground mb-1",
                                        children: "Height"
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                        lineNumber: 89,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-semibold text-foreground",
                                        children: [
                                            analysis.height,
                                            " cm"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                        lineNumber: 90,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/onboarding/results/page.tsx",
                                lineNumber: 88,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted-foreground mb-1",
                                        children: "Weight"
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                        lineNumber: 93,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-semibold text-foreground",
                                        children: [
                                            analysis.weight,
                                            " kg"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                        lineNumber: 94,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/onboarding/results/page.tsx",
                                lineNumber: 92,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-border pt-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "text-lg font-semibold text-foreground mb-3",
                                children: "Body Mass Index (BMI)"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/results/page.tsx",
                                lineNumber: 100,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `p-4 rounded-xl border-2 ${analysis.bmi.color}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm opacity-75 mb-1",
                                                        children: "Your BMI"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                                        lineNumber: 104,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-4xl font-bold",
                                                        children: analysis.bmi.bmi
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                                        lineNumber: 105,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/onboarding/results/page.tsx",
                                                lineNumber: 103,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-right",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-lg font-semibold mb-1",
                                                        children: analysis.bmi.category
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                                        lineNumber: 108,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm opacity-75",
                                                        children: [
                                                            "Risk: ",
                                                            analysis.bmi.riskLevel
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                                        lineNumber: 109,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/onboarding/results/page.tsx",
                                                lineNumber: 107,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                        lineNumber: 102,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs opacity-75 leading-relaxed",
                                        children: [
                                            "BMI Classification: ",
                                            analysis.bmi.category,
                                            " is defined as BMI between the ranges for this category. This is based on your height and weight measurements."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                        lineNumber: 112,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/onboarding/results/page.tsx",
                                lineNumber: 101,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 99,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/results/page.tsx",
                lineNumber: 85,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-6 rounded-2xl border border-border",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xl font-semibold text-foreground mb-3",
                        children: "Skin Undertone"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-muted-foreground",
                                children: [
                                    "Undertone: ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-semibold text-foreground",
                                        children: analysis.skinTone
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                        lineNumber: 124,
                                        columnNumber: 24
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/onboarding/results/page.tsx",
                                lineNumber: 123,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-muted-foreground",
                                children: [
                                    "Lightness: ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-semibold text-foreground capitalize",
                                        children: analysis.lightness
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                        lineNumber: 127,
                                        columnNumber: 24
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/onboarding/results/page.tsx",
                                lineNumber: 126,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-muted-foreground leading-relaxed mt-3",
                                children: [
                                    "Your skin has a ",
                                    analysis.skinTone.toLowerCase(),
                                    " undertone with ",
                                    analysis.lightness.toLowerCase(),
                                    " ",
                                    "lightness. This helps us recommend colors that will make you glow."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/onboarding/results/page.tsx",
                                lineNumber: 129,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/results/page.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-6 rounded-2xl border border-border",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-xl font-semibold text-foreground mb-2",
                                    children: "Best Colors"
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/results/page.tsx",
                                    lineNumber: 140,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-green-600 dark:text-green-400 font-medium",
                                    children: [
                                        "✓ ",
                                        analysis.colorPositive
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/onboarding/results/page.tsx",
                                    lineNumber: 141,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/onboarding/results/page.tsx",
                            lineNumber: 139,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3",
                            children: [
                                console.log("SSSSS", analysis),
                                analysis.bestColors.map((color)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-full aspect-square rounded-lg border-2 border-green-500 shadow-sm",
                                                style: {
                                                    backgroundColor: color.hexcode
                                                },
                                                title: color.name
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/results/page.tsx",
                                                lineNumber: 147,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-medium text-foreground text-center leading-tight",
                                                children: color.name
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/results/page.tsx",
                                                lineNumber: 152,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, color.hexcode, true, {
                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                        lineNumber: 146,
                                        columnNumber: 15
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/onboarding/results/page.tsx",
                            lineNumber: 143,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/onboarding/results/page.tsx",
                    lineNumber: 138,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/onboarding/results/page.tsx",
                lineNumber: 137,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-6 rounded-2xl border border-border",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-xl font-semibold text-foreground",
                            children: "Very Good Colors"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/results/page.tsx",
                            lineNumber: 162,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3",
                            children: analysis.veryGoodColors.map((color)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-full aspect-square rounded-lg border-2 border-blue-400 shadow-sm",
                                            style: {
                                                backgroundColor: color.hexcode
                                            },
                                            title: color.name
                                        }, void 0, false, {
                                            fileName: "[project]/app/onboarding/results/page.tsx",
                                            lineNumber: 166,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs font-medium text-foreground text-center leading-tight",
                                            children: color.name
                                        }, void 0, false, {
                                            fileName: "[project]/app/onboarding/results/page.tsx",
                                            lineNumber: 171,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, color.hexcode, true, {
                                    fileName: "[project]/app/onboarding/results/page.tsx",
                                    lineNumber: 165,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/results/page.tsx",
                            lineNumber: 163,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/onboarding/results/page.tsx",
                    lineNumber: 161,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/onboarding/results/page.tsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-6 rounded-2xl border border-destructive/20 bg-destructive/5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-xl font-semibold text-foreground mb-2",
                                    children: "Colors to Avoid"
                                }, void 0, false, {
                                    fileName: "[project]/app/onboarding/results/page.tsx",
                                    lineNumber: 182,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-destructive font-medium",
                                    children: [
                                        "✗ ",
                                        analysis.colorNegative
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/onboarding/results/page.tsx",
                                    lineNumber: 183,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/onboarding/results/page.tsx",
                            lineNumber: 181,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3",
                            children: analysis.avoidColors.map((color)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2 opacity-60",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-full aspect-square rounded-lg border-2 border-destructive/40 shadow-sm relative",
                                            style: {
                                                backgroundColor: color.hexcode
                                            },
                                            title: color.name,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-0 flex items-center justify-center",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-0.5 h-8 bg-destructive/60 absolute transform rotate-45"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/onboarding/results/page.tsx",
                                                    lineNumber: 194,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/results/page.tsx",
                                                lineNumber: 193,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/onboarding/results/page.tsx",
                                            lineNumber: 188,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs font-medium text-foreground text-center leading-tight",
                                            children: color.name
                                        }, void 0, false, {
                                            fileName: "[project]/app/onboarding/results/page.tsx",
                                            lineNumber: 197,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, color.hexcode, true, {
                                    fileName: "[project]/app/onboarding/results/page.tsx",
                                    lineNumber: 187,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/results/page.tsx",
                            lineNumber: 185,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/onboarding/results/page.tsx",
                    lineNumber: 180,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/onboarding/results/page.tsx",
                lineNumber: 179,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-6 rounded-2xl border border-border",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xl font-semibold text-foreground mb-3",
                        children: "Body Shape Analysis"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 206,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground",
                        children: [
                            "Body Shape: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-semibold text-foreground",
                                children: analysis.bodyShape
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/results/page.tsx",
                                lineNumber: 208,
                                columnNumber: 23
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 207,
                        columnNumber: 9
                    }, this),
                    analysis.photoUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4 rounded-lg overflow-hidden",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            src: STRAPI_URL + analysis.photoUrl || "/placeholder.svg",
                            alt: "Your uploaded photo",
                            width: 300,
                            height: 400,
                            className: "w-full h-auto"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/results/page.tsx",
                            lineNumber: 212,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 211,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/results/page.tsx",
                lineNumber: 205,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-6 rounded-2xl border border-border",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xl font-semibold text-foreground mb-3",
                        children: "Your Best Styles"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 225,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: analysis.bestStyles.map((style)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium",
                                children: style
                            }, style, false, {
                                fileName: "[project]/app/onboarding/results/page.tsx",
                                lineNumber: 228,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 226,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/results/page.tsx",
                lineNumber: 224,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-6 rounded-2xl border border-border",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xl font-semibold text-foreground mb-3",
                        children: "Recommended Patterns"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 237,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "space-y-2",
                        children: analysis.recommendedPatterns.map((pattern)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "text-muted-foreground flex items-start gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-primary mt-1",
                                        children: "•"
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                        lineNumber: 241,
                                        columnNumber: 15
                                    }, this),
                                    pattern
                                ]
                            }, pattern, true, {
                                fileName: "[project]/app/onboarding/results/page.tsx",
                                lineNumber: 240,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 238,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/results/page.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-6 rounded-2xl border border-border",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xl font-semibold text-foreground mb-3",
                        children: "Recommended Accessories"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 250,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "space-y-2",
                        children: analysis.recommendedAccessories.map((accessory)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "text-muted-foreground flex items-start gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-primary mt-1",
                                        children: "•"
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/results/page.tsx",
                                        lineNumber: 254,
                                        columnNumber: 15
                                    }, this),
                                    accessory
                                ]
                            }, accessory, true, {
                                fileName: "[project]/app/onboarding/results/page.tsx",
                                lineNumber: 253,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 251,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/results/page.tsx",
                lineNumber: 249,
                columnNumber: 7
            }, this),
            analysis.avoidStyles.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-6 rounded-2xl border border-border/50 bg-destructive/5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xl font-semibold text-foreground mb-3",
                        children: "Styles to Reconsider"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 264,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: analysis.avoidStyles.map((style)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "px-3 py-1 rounded-full bg-destructive/10 text-destructive text-sm font-medium",
                                children: style
                            }, style, false, {
                                fileName: "[project]/app/onboarding/results/page.tsx",
                                lineNumber: 267,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 265,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/results/page.tsx",
                lineNumber: 263,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid md:grid-cols-2 gap-3 pt-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "outline",
                        size: "lg",
                        className: "w-full rounded-xl bg-transparent",
                        children: "Build Your Capsule Wardrobe"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 282,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        size: "lg",
                        className: "w-full rounded-xl",
                        children: "Explore Trends"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/results/page.tsx",
                        lineNumber: 285,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/results/page.tsx",
                lineNumber: 281,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: "/",
                className: "block",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                    variant: "ghost",
                    size: "lg",
                    className: "w-full",
                    children: "Back to Home"
                }, void 0, false, {
                    fileName: "[project]/app/onboarding/results/page.tsx",
                    lineNumber: 292,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/onboarding/results/page.tsx",
                lineNumber: 291,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/onboarding/results/page.tsx",
        lineNumber: 77,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_d51caf58._.js.map