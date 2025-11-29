// Strapi client utility for API calls with authentication
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "https://strapi-1-qxuu.onrender.com"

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

export async function submitBodyInfo(data: BodyInfoData): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  // STEP 1: Create the record WITHOUT the user relation
  const createResponse = await fetch(`${STRAPI_URL}/api/body-infos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      data: {
        gender: data.gender,
        height: data.height,
        weight: data.weight,
        birthday: data.birthday,
        foreheadColor: data.foreheadColor,
        cheekColor: data.cheekColor,
        chinColor: data.chinColor,
      },
    }),
  })

  if (createResponse.status === 401 || createResponse.status === 403) {
    handleAuthError({ status: createResponse.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!createResponse.ok) {
    throw new Error(`Failed to create body info: ${createResponse.statusText}`)
  }

  const createData = await createResponse.json()
  const documentId = createData.data.id

  // STEP 2: Update the record to attach it to the user
  const updateResponse = await fetch(`${STRAPI_URL}/api/body-infos/${documentId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      data: {
        user: Number(userId),
      },
    }),
  })

  if (updateResponse.status === 401 || updateResponse.status === 403) {
    handleAuthError({ status: updateResponse.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!updateResponse.ok) {
    throw new Error(`Failed to link body info to user: ${updateResponse.statusText}`)
  }

  return updateResponse.json()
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

  // STEP 1: Create without user relation
  const createResponse = await fetch(`${STRAPI_URL}/api/body-conditions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      data: {
        pregnant: data.pregnant,
        postSurgery: data.postSurgery,
        hijab: data.hijab,
        other: data.other || null,
      },
    }),
  })

  if (createResponse.status === 401 || createResponse.status === 403) {
    handleAuthError({ status: createResponse.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!createResponse.ok) {
    throw new Error(`Failed to create body conditions: ${createResponse.statusText}`)
  }

  const createData = await createResponse.json()
  const documentId = createData.data.id

  // STEP 2: Update to link to user
  const updateResponse = await fetch(`${STRAPI_URL}/api/body-conditions/${documentId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      data: {
        user: Number(userId),
      },
    }),
  })

  if (updateResponse.status === 401 || updateResponse.status === 403) {
    handleAuthError({ status: updateResponse.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!updateResponse.ok) {
    throw new Error(`Failed to link body conditions to user: ${updateResponse.statusText}`)
  }

  return updateResponse.json()
}

export async function submitStyleSelection(selectedStyles: string[]): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  // STEP 1: Create without user relation
  const createResponse = await fetch(`${STRAPI_URL}/api/style-selections`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      data: {
        selectedStyles,
        user: Number(userId),
      },
    }),
  })

  if (createResponse.status === 401 || createResponse.status === 403) {
    handleAuthError({ status: createResponse.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!createResponse.ok) {
    throw new Error(`Failed to create style selection: ${createResponse.statusText}`)
  }

  const createData = await createResponse.json()
  const documentId = createData.data.id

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

export async function submitPreferenceAnswers(data: {
  fit: string
  dailyStyle: string
  shoes: string
}): Promise<any> {
  const token = getAuthToken()
  const userId = getUserId()

  if (!token || !userId) {
    throw new Error("Authentication required. Please log in first.")
  }

  // STEP 1: Create without user relation
  const createResponse = await fetch(`${STRAPI_URL}/api/preference-answers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      data: {
        fit: data.fit,
        dailyStyle: data.dailyStyle,
        shoes: data.shoes,
      },
    }),
  })

  if (createResponse.status === 401 || createResponse.status === 403) {
    handleAuthError({ status: createResponse.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!createResponse.ok) {
    throw new Error(`Failed to create preference answers: ${createResponse.statusText}`)
  }

  const createData = await createResponse.json()
  const documentId = createData.data.id

  // STEP 2: Update to link to user
  const updateResponse = await fetch(`${STRAPI_URL}/api/preference-answers/${documentId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      data: {
        user: Number(userId),
      },
    }),
  })

  if (updateResponse.status === 401 || updateResponse.status === 403) {
    handleAuthError({ status: updateResponse.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!updateResponse.ok) {
    throw new Error(`Failed to link preference answers to user: ${updateResponse.statusText}`)
  }

  return updateResponse.json()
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

  // STEP 2: Create photo-upload record with the file ID
  const payload: any = {
    data: {
      photo: fileId,
      outlineData: outlineData,
      user: Number(userId),
    },
  }

  // Add adjusted photo if provided
  if (adjustedPhotoFileId) {
    payload.data.adjustedPhoto = adjustedPhotoFileId
  }

  const createResponse = await fetch(`${STRAPI_URL}/api/photo-uploads`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  })

  if (createResponse.status === 401 || createResponse.status === 403) {
    handleAuthError({ status: createResponse.status })
    throw new Error("Session expired. Please log in again.")
  }

  if (!createResponse.ok) {
    const errorData = await createResponse.json()
    console.error("[v0] Photo upload creation error:", errorData)
    throw new Error(`Failed to create photo upload record: ${createResponse.statusText}`)
  }

  const result = await createResponse.json()
  console.log("[v0] Photo upload record created:", result)
  return result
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

  // Check for auth errors in any response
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
