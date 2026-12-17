const BASE_URL = 'http://server.vippo.ru/api'

export interface RoomCategory {
  id: number
  code: string
  name: string
  number_of_apartments: number
  guests: number
  square: number
  number_of_rooms: number
  description: string
  photo: string
  service_icons?: Array<{
    id: number
    name: string
    code: string
  }>
}

export interface CalculationDay {
  date: string
  room_category: string
  code: string
  value: number
  available_rooms: number
}

export interface GuestPayload {
  name: string
  surname: string
  patronymic?: string
  birthday: string
  gender: 'м' | 'ж'
  document_type_id: string
  document_number: string
}

export interface CreateBookingPayload {
  arr_date: string
  dep_date: string
  room_category_id: number
  email: string
  phone: string
  city: string
  guests: GuestPayload[]
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(options.headers || {}),
    },
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok || (data && data.error)) {
    const validationErrors = data?.error?.errors || data?.errors
    const details = validationErrors
      ? Object.values(validationErrors).flat().join(', ')
      : ''
    const message =
      details ||
      data?.error?.message ||
      data?.message ||
      `Ошибка сервера (${response.status})`
    throw new Error(message)
  }

  return data as T
}

export async function getCategories(): Promise<RoomCategory[]> {
  const res = await request<{ data: RoomCategory[] }>('/category')
  return res.data
}

export async function getCategory(id: number | string): Promise<RoomCategory> {
  const res = await request<{ data: RoomCategory }>(`/category/${id}`)
  return res.data
}

export async function calculateStay(params: {
  arr_date: string
  dep_date: string
  room_category_id: number
}): Promise<CalculationDay[]> {
  const res = await request<{ data: CalculationDay[] }>('/calculation', {
    method: 'POST',
    body: JSON.stringify(params),
  })
  return res.data
}

export async function createBooking(payload: CreateBookingPayload): Promise<any> {
  const res = await request<{ data?: any; code?: string }>('/booking', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  return res.data ?? res
}

export async function getBooking(code: string): Promise<any> {
  const res = await request<{ data?: any }>(`/booking/${encodeURIComponent(code)}`)
  return res.data ?? res
}
