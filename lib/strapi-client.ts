// Strapi client utility for API calls with authentication
//const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "https://strapi-3-nmno.onrender.com"
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"


export interface RGBColor {
  r: number
  g: number
  b: number
}

export function getAuthToken(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem("auth_token")
  }
  return null
}

export function getUserId(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem("user_id")
  }
  return null
}

export interface BodyInfoData {
  gender: string
  height: number
  weight: number
  birthday: string
  foreheadColor: RGBColor
  cheekColor: RGBColor
  chinColor: RGBColor
}

function handleAuthError(error: any): void {
  if (error?.status === 401 || error?.status === 403) {
    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token")
      localStorage.removeItem("user_id")
      window.location.href = "/auth/login"
    }
  }
}

async function checkExistingRecord(collectionName: string, userId: string): Promise<any> {
  const token = getAuthToken()
  if (!token) {
    throw new Error("Authentication required. Please log in first.")
  }

  const response = await fetch(`${STRAPI_URL}/api/${collectionName}?filters[user][id][$eq]=${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (response.status === 401 || response.status === 403) {
    handleAuthError({ status: response.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!response.ok) {
    throw new Error(`Failed to check existing record: ${response.statusText}`)
  }

  const data = await response.json()
  return data.data && data.data.length > 0 ? data.data[0] : null
}

async function createOrUpdateRecord(collectionName: string, payload: any, existingRecord: any | null): Promise<any> {
  const token = getAuthToken()
  if (!token) {
    throw new Error("Authentication required. Please log in first.")
  }

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  }

  if (existingRecord) {
    // UPDATE
    const response = await fetch(`${STRAPI_URL}/api/${collectionName}/${ collectionName==="body-infos" ?existingRecord.id : existingRecord.documentId }`, {
      method: "PUT",
      headers,
      body: JSON.stringify(payload),
    })

    if (response.status === 401 || response.status === 403) {
      handleAuthError({ status: response.status })
      throw new Error("Session expired. Please log in again.")
    }

    if (!response.ok) {
      throw new Error(`Failed to update record: ${response.statusText}`)
    }

    return response.json()
  } else {
    // CREATE
    const response = await fetch(`${STRAPI_URL}/api/${collectionName}`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    })

    if (response.status === 401 || response.status === 403) {
      handleAuthError({ status: response.status })
      throw new Error("Session expired. Please log in again.")
    }

    if (!response.ok) {
      throw new Error(`Failed to create record: ${response.statusText}`)
    }

    return response.json()
  }
}

export async function submitBodyInfo(data: BodyInfoData): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  const existingRecord = await checkExistingRecord("body-infos", userId)

  const payload = {
    data: {
      gender: data.gender,
      height: data.height,
      weight: data.weight,
      birthday: data.birthday,
      foreheadColor: data.foreheadColor,
      cheekColor: data.cheekColor,
      chinColor: data.chinColor,
      user: Number(userId),
    },
  }

  return createOrUpdateRecord("body-infos", payload, existingRecord)
}

export async function submitBodyConditions(data: {
  pregnant: boolean
  postSurgery: boolean
  hijab: boolean
  other: string
}): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  const existingRecord = await checkExistingRecord("body-conditions", userId)

  const payload = {
    data: {
      pregnant: data.pregnant,
      postSurgery: data.postSurgery,
      hijab: data.hijab,
      other: data.other || null,
      user: Number(userId),
    },
  }

  return createOrUpdateRecord("body-conditions", payload, existingRecord)
}

export async function submitStyleSelection(selectedStyles: string[]): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  const existingRecord = await checkExistingRecord("style-selections", userId)

  const payload = {
    data: {
      selectedStyles,
      user: Number(userId),
    },
  }

  return createOrUpdateRecord("style-selections", payload, existingRecord)
}

export async function submitpreferenceAnswerSelection(selectedStyles: string[]): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  const existingRecord = await checkExistingRecord("preference-answers", userId)

  const payload = {
    data: {
      selectedStyles,
      user: Number(userId),
    },
  }

  return createOrUpdateRecord("preference-answers", payload, existingRecord)
}

export async function submitPreferenceAnswers(data: any): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  const existingRecord = await checkExistingRecord("preference-answers", userId)

  const payload = {
    data: {
      style: Object.values(data),
      user: Number(userId),
    },
  }

  return createOrUpdateRecord("preference-answers", payload, existingRecord)
}

export async function uploadPhotoToStrapi(file: File): Promise<number> {
  const token = getAuthToken()

  if (!token) {
    throw new Error("Authentication required. Please log in first.")
  }

  // STEP 1: Upload file to /api/upload
  const formData = new FormData()
  formData.append("files", file)

  const uploadResponse = await fetch(`${STRAPI_URL}/api/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  })

  if (uploadResponse.status === 401 || uploadResponse.status === 403) {
    handleAuthError({ status: uploadResponse.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!uploadResponse.ok) {
    throw new Error(`Failed to upload file: ${uploadResponse.statusText}`)
  }

  const uploadedFiles = await uploadResponse.json()
  if (!uploadedFiles || uploadedFiles.length === 0) {
    throw new Error("No file was uploaded")
  }

  const fileId = uploadedFiles[0].id
  console.log("[v0] File uploaded successfully with ID:", fileId)
  return fileId
}

export async function createPhotoUploadRecord(
  fileId: number,
  outlineData: object = {},
  adjustedPhotoFileId?: number,
): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }
//alert(fileId)
  const existingRecord = await checkExistingRecord("photo-uploads", userId)

  const payload: any = {
    data: {
      photo: fileId,
      outlineData: outlineData,
      user: Number(userId),
    },
  }

  if (adjustedPhotoFileId) {
    payload.data.adjustedPhoto = adjustedPhotoFileId
  }

  return createOrUpdateRecord("photo-uploads", payload, existingRecord)
}

export async function getPhotoUploadData(): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  const response = await fetch(`${STRAPI_URL}/api/photo-uploads?filters[user][id][$eq]=${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (response.status === 401 || response.status === 403) {
    handleAuthError({ status: response.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch photo upload data: ${response.statusText}`)
  }

  const data = await response.json()
  return data.data && data.data.length > 0 ? data.data[0] : null
}

export async function getStyleAnalysis(): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  const response = await fetch(`${STRAPI_URL}/api/style-analyses?filters[user][id][$eq]=${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (response.status === 401 || response.status === 403) {
    handleAuthError({ status: response.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch style analysis: ${response.statusText}`)
  }

  const data = await response.json()
  return data.data && data.data.length > 0 ? data.data[0] : null
}

export async function getUserBodyInfo(): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  const response = await fetch(`${STRAPI_URL}/api/body-infos?filters[user][id][$eq]=${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (response.status === 401 || response.status === 403) {
    handleAuthError({ status: response.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch body info: ${response.statusText}`)
  }

  const data = await response.json()
  return data.data && data.data.length > 0 ? data.data[0] : null
}

export async function getUserBodyConditions(): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  const response = await fetch(`${STRAPI_URL}/api/body-conditions?filters[user][id][$eq]=${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (response.status === 401 || response.status === 403) {
    handleAuthError({ status: response.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch body conditions: ${response.statusText}`)
  }

  const data = await response.json()
  return data.data && data.data.length > 0 ? data.data[0] : null
}

export async function getUserStyleSelection(): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  const response = await fetch(`${STRAPI_URL}/api/style-selections?filters[user][id][$eq]=${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (response.status === 401 || response.status === 403) {
    handleAuthError({ status: response.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch style selection: ${response.statusText}`)
  }

  const data = await response.json()
  return data.data && data.data.length > 0 ? data.data[0] : null
}

export async function getUserPreferenceAnswers(): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  const response = await fetch(`${STRAPI_URL}/api/preference-answers?filters[user][id][$eq]=${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (response.status === 401 || response.status === 403) {
    handleAuthError({ status: response.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch preference answers: ${response.statusText}`)
  }

  const data = await response.json()
  return data.data && data.data.length > 0 ? data.data[0] : null
}

export async function fetchOnboardingData(): Promise<{
  bodyInfo: any
  bodyConditions: any
  styleSelection: any
  preferenceAnswers: any
}> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required.")
  }

  const [bodyInfoRes, conditionsRes, stylesRes, prefsRes] = await Promise.all([
    fetch(`${STRAPI_URL}/api/body-infos?filters[user][id][$eq]=${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
    fetch(`${STRAPI_URL}/api/body-conditions?filters[user][id][$eq]=${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
    fetch(`${STRAPI_URL}/api/style-selections?filters[user][id][$eq]=${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
    fetch(`${STRAPI_URL}/api/preference-answers?filters[user][id][$eq]=${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  ])

  if (
    bodyInfoRes.status === 401 ||
    bodyInfoRes.status === 403 ||
    conditionsRes.status === 401 ||
    conditionsRes.status === 403 ||
    stylesRes.status === 401 ||
    stylesRes.status === 403 ||
    prefsRes.status === 401 ||
    prefsRes.status === 403
  ) {
    handleAuthError({ status: 401 })
    throw new Error("Session expired. Please log in again.")
  }

  const bodyInfo = (await bodyInfoRes.json()).data?.[0]
  const bodyConditions = (await conditionsRes.json()).data?.[0]
  const styleSelection = (await stylesRes.json()).data?.[0]
  const preferenceAnswers = (await prefsRes.json()).data?.[0]

  return {
    bodyInfo,
    bodyConditions,
    styleSelection,
    preferenceAnswers,
  }
}
export async function fetchUserSummary(): Promise<any | null> {
  const token = getAuthToken()

  if (!token) {
    if (typeof window !== "undefined") {
      window.location.href = "/auth/login"
    }
    throw new Error("Authentication required. Please log in first.")
  }

  try {
    const response = await fetch(`${STRAPI_URL}/api/user-summary`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    if (response.status === 401 || response.status === 403) {
      handleAuthError({ status: response.status })
      throw new Error("Session expired. Please log in again.")
    }

    if (!response.ok) {
      throw new Error(`Failed to fetch user summary: ${response.statusText}`)
    }

    const data = await response.json()
    return data.data || data
  } catch (error) {
    console.error("[v0] Error fetching user summary:", error)
    throw error
  }
}

