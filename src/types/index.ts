export type UserRole = 'customer' | 'technician' | 'admin'

export type RepairCategory =
  | 'electrician'   // برق‌کار
  | 'plumber'       // لوله‌کش
  | 'ac'            // کولرگازی
  | 'package'       // پکیج و آبگرمکن

export type RequestStatus =
  | 'pending'       // در انتظار
  | 'assigned'      // تخصیص داده‌شده
  | 'in_progress'   // در حال انجام
  | 'completed'     // انجام شد
  | 'cancelled'

export interface User {
  id: string
  name: string
  phone: string
  role: UserRole
  avatar?: string
}

export interface Technician extends User {
  role: 'technician'
  category: RepairCategory
  rating: number
  completedOrders: number
}

export interface RepairRequest {
  id: string
  customerId: string
  customerName: string
  customerPhone: string
  technicianId?: string
  technicianName?: string
  category: RepairCategory
  categoryLabel: string
  description: string
  address: string
  preferredDate: string
  preferredTime: string
  status: RequestStatus
  statusLabel: string
  createdAt: string
  updatedAt?: string
  report?: string
  rating?: number
  price?: number
}

export const CATEGORY_LABELS: Record<RepairCategory, string> = {
  electrician: 'برق‌کار',
  plumber: 'لوله‌کش',
  ac: 'کولرگازی',
  package: 'پکیج و آبگرمکن',
}

export const STATUS_LABELS: Record<RequestStatus, string> = {
  pending: 'در انتظار',
  assigned: 'تخصیص داده‌شده',
  in_progress: 'در حال انجام',
  completed: 'انجام شد',
  cancelled: 'لغو شده',
}
