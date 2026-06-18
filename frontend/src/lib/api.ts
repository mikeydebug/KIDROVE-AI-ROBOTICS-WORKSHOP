import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

interface EnquiryData {
  name: string
  email: string
  phone: string
  age: number
}

interface ApiResponse {
  success: boolean
  message: string
  data?: {
    id: string
    name: string
    workshopId: string
    startDate: string
  }
  errors?: Array<{ field: string; message: string }>
}

export const submitEnquiry = async (data: EnquiryData): Promise<ApiResponse> => {
  try {
    const response = await axios.post<ApiResponse>(`${API_URL}/api/enquiry`, data, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 10000
    })
    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response) {
      return error.response.data as ApiResponse
    }
    throw new Error('Network error. Please check your connection.')
  }
}
