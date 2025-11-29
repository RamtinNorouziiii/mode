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
"[project]/lib/strapi-client.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Strapi client utility for API calls with authentication
__turbopack_context__.s([
    "createPhotoUploadRecord",
    ()=>createPhotoUploadRecord,
    "fetchOnboardingData",
    ()=>fetchOnboardingData,
    "getAuthToken",
    ()=>getAuthToken,
    "getPhotoUploadData",
    ()=>getPhotoUploadData,
    "getStyleAnalysis",
    ()=>getStyleAnalysis,
    "getUserBodyInfo",
    ()=>getUserBodyInfo,
    "getUserId",
    ()=>getUserId,
    "submitBodyConditions",
    ()=>submitBodyConditions,
    "submitBodyInfo",
    ()=>submitBodyInfo,
    "submitPreferenceAnswers",
    ()=>submitPreferenceAnswers,
    "submitStyleSelection",
    ()=>submitStyleSelection,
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
    const documentId = createData.data.id;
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
                selectedStyles,
                user: Number(userId)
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
// const updateResponse = await fetch(`${STRAPI_URL}/api/style-selections/${documentId}`, {
//   method: "PUT",
//   headers: {
//     "Content-Type": "application/json",
//     Authorization: `Bearer ${token}`,
//   },
//   body: JSON.stringify({
//     data: {
//       user: Number(userId),
//     },
//   }),
// })
// if (updateResponse.status === 401 || updateResponse.status === 403) {
//   handleAuthError({ status: updateResponse.status })
//   throw new Error("Session expired. Please log in again.")
// }
// if (!updateResponse.ok) {
//   throw new Error(`Failed to link style selection to user: ${updateResponse.statusText}`)
// }
// return updateResponse.json()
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
    // STEP 2: Create photo-upload record with the file ID
    const payload = {
        data: {
            photo: fileId,
            outlineData: outlineData,
            user: Number(userId)
        }
    };
    // Add adjusted photo if provided
    if (adjustedPhotoFileId) {
        payload.data.adjustedPhoto = adjustedPhotoFileId;
    }
    const createResponse = await fetch(`${STRAPI_URL}/api/photo-uploads`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
    });
    if (createResponse.status === 401 || createResponse.status === 403) {
        handleAuthError({
            status: createResponse.status
        });
        throw new Error("Session expired. Please log in again.");
    }
    if (!createResponse.ok) {
        const errorData = await createResponse.json();
        console.error("[v0] Photo upload creation error:", errorData);
        throw new Error(`Failed to create photo upload record: ${createResponse.statusText}`);
    }
    const result = await createResponse.json();
    console.log("[v0] Photo upload record created:", result);
    return result;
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
}),
"[project]/app/onboarding/upload-photo/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>UploadPhotoPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$strapi$2d$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/strapi-client.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function UploadPhotoPage() {
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [image, setImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [file, setFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isUploading, setIsUploading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const handleDragOver = (e)=>{
        e.preventDefault();
        setIsDragging(true);
    };
    const handleDragLeave = ()=>{
        setIsDragging(false);
    };
    const handleDrop = (e)=>{
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files[0];
        handleFile(droppedFile);
    };
    const handleFileSelect = (e)=>{
        const selectedFile = e.target.files?.[0];
        if (selectedFile) handleFile(selectedFile);
    };
    const handleFile = (selectedFile)=>{
        const reader = new FileReader();
        reader.onload = (e)=>{
            const imageData = e.target?.result;
            setImage(imageData);
            setFile(selectedFile);
            setError(null);
        };
        reader.readAsDataURL(selectedFile);
    };
    const handleNext = async ()=>{
        if (!image || !file) return;
        setIsUploading(true);
        setError(null);
        try {
            const fileId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$strapi$2d$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["uploadPhotoToStrapi"])(file);
            console.log("[v0] File uploaded with ID:", fileId);
            // Store file ID and photo in session for adjust-outline page
            sessionStorage.setItem("uploadedPhotoFileId", String(fileId));
            sessionStorage.setItem("uploadedPhoto", image);
            router.push("/onboarding/adjust-outline");
        } catch (err) {
            console.error("[v0] Photo upload error:", err);
            setError(err.message || "Failed to upload photo. Please try again.");
            setIsUploading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-3xl md:text-4xl font-serif font-bold text-foreground",
                        children: "Upload your full-body photo"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-base md:text-lg text-muted-foreground",
                        children: "Stand straight in good light, wear fitted clothes, and make sure your full body is visible."
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                lineNumber: 75,
                columnNumber: 7
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-lg",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm",
                    children: error
                }, void 0, false, {
                    fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                    lineNumber: 84,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                lineNumber: 83,
                columnNumber: 9
            }, this),
            image ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative bg-muted rounded-2xl overflow-hidden shadow-lg border border-border",
                        style: {
                            aspectRatio: "9/16",
                            maxHeight: "400px"
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: image || "/placeholder.svg",
                            alt: "Uploaded full-body photo",
                            className: "w-full h-full object-cover"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                            lineNumber: 94,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                        lineNumber: 90,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "outline",
                        size: "lg",
                        className: "w-full bg-transparent",
                        onClick: ()=>{
                            setImage(null);
                            setFile(null);
                            setError(null);
                        },
                        children: "Upload Different Photo"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                lineNumber: 89,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                onDragOver: handleDragOver,
                onDragLeave: handleDragLeave,
                onDrop: handleDrop,
                className: `border-2 border-dashed rounded-2xl p-12 text-center transition-colors ${isDragging ? "border-primary bg-accent/10" : "border-muted-foreground/30 hover:border-muted-foreground/60"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-6 flex justify-center gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "60",
                                        height: "120",
                                        viewBox: "0 0 60 120",
                                        className: "mx-auto mb-2 opacity-50",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "30",
                                                cy: "15",
                                                r: "8",
                                                fill: "currentColor"
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                                lineNumber: 125,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                x: "22",
                                                y: "25",
                                                width: "16",
                                                height: "25",
                                                fill: "currentColor"
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                                lineNumber: 126,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                x: "18",
                                                y: "50",
                                                width: "8",
                                                height: "35",
                                                fill: "currentColor"
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                                lineNumber: 127,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                x: "34",
                                                y: "50",
                                                width: "8",
                                                height: "35",
                                                fill: "currentColor"
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                                lineNumber: 128,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                x: "20",
                                                y: "85",
                                                width: "6",
                                                height: "35",
                                                fill: "currentColor"
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                                lineNumber: 129,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                x: "34",
                                                y: "85",
                                                width: "6",
                                                height: "35",
                                                fill: "currentColor"
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                                lineNumber: 130,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                        lineNumber: 124,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-muted-foreground",
                                        children: "Female example"
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                        lineNumber: 132,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                lineNumber: 123,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "60",
                                        height: "120",
                                        viewBox: "0 0 60 120",
                                        className: "mx-auto mb-2 opacity-50",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "30",
                                                cy: "15",
                                                r: "8",
                                                fill: "currentColor"
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                                lineNumber: 136,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                x: "22",
                                                y: "25",
                                                width: "16",
                                                height: "30",
                                                fill: "currentColor"
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                                lineNumber: 137,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                x: "16",
                                                y: "55",
                                                width: "10",
                                                height: "35",
                                                fill: "currentColor"
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                                lineNumber: 138,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                x: "34",
                                                y: "55",
                                                width: "10",
                                                height: "35",
                                                fill: "currentColor"
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                                lineNumber: 139,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                x: "18",
                                                y: "90",
                                                width: "7",
                                                height: "30",
                                                fill: "currentColor"
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                                lineNumber: 140,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                x: "35",
                                                y: "90",
                                                width: "7",
                                                height: "30",
                                                fill: "currentColor"
                                            }, void 0, false, {
                                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                                lineNumber: 141,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                        lineNumber: 135,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-muted-foreground",
                                        children: "Male example"
                                    }, void 0, false, {
                                        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                        lineNumber: 143,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                lineNumber: 134,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                        lineNumber: 122,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: "file-upload",
                        type: "file",
                        accept: "image/*",
                        onChange: handleFileSelect,
                        className: "hidden"
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                        lineNumber: 146,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: "file-upload",
                        className: "cursor-pointer space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-5xl",
                                children: "📷"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                lineNumber: 148,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-semibold text-foreground text-lg",
                                children: "Upload your photo"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                lineNumber: 149,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-muted-foreground",
                                children: "Drag and drop or click to select"
                            }, void 0, false, {
                                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                                lineNumber: 150,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                        lineNumber: 147,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                lineNumber: 114,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-3 pt-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/onboarding/body-conditions",
                        className: "flex-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            size: "lg",
                            className: "w-full bg-transparent",
                            children: "Back"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                            lineNumber: 158,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                        lineNumber: 157,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleNext,
                        className: "flex-1",
                        disabled: isUploading,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            size: "lg",
                            className: "w-full",
                            disabled: !image || isUploading,
                            children: isUploading ? "Uploading..." : "Next"
                        }, void 0, false, {
                            fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                            lineNumber: 163,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                        lineNumber: 162,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/onboarding/upload-photo/page.tsx",
                lineNumber: 156,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/onboarding/upload-photo/page.tsx",
        lineNumber: 74,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_55cfa339._.js.map