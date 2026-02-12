import type { User, Technician, RepairRequest, RepairCategory, RequestStatus } from '../types'
import { CATEGORY_LABELS, STATUS_LABELS } from '../types'

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'علی محمدی', phone: '۰۹۱۲۱۲۳۴۵۶۷', role: 'customer' },
  { id: 'u2', name: 'مریم احمدی', phone: '۰۹۱۲۹۸۷۶۵۴۳', role: 'customer' },
  { id: 'u3', name: 'رضا کریمی', phone: '۰۹۱۲۱۱۱۲۲۲۳', role: 'customer' },
]

export const MOCK_TECHNICIANS: Technician[] = [
  { id: 't1', name: 'حسین برقی', phone: '۰۹۱۲۳۳۳۴۴۴۵', role: 'technician', category: 'electrician', rating: 4.8, completedOrders: 124 },
  { id: 't2', name: 'محمد لوله‌کش', phone: '۰۹۱۲۵۵۵۶۶۶۷', role: 'technician', category: 'plumber', rating: 4.6, completedOrders: 89 },
  { id: 't3', name: 'امیر کولر', phone: '۰۹۱۲۷۷۷۸۸۸۹', role: 'technician', category: 'ac', rating: 4.9, completedOrders: 210 },
  { id: 't4', name: 'سعید پکیج', phone: '۰۹۱۲۹۹۹۰۰۰۱', role: 'technician', category: 'package', rating: 4.7, completedOrders: 156 },
]

function createRequest(
  id: string,
  customerId: string,
  customerName: string,
  customerPhone: string,
  category: RepairCategory,
  description: string,
  address: string,
  preferredDate: string,
  preferredTime: string,
  status: RequestStatus,
  technicianId?: string,
  technicianName?: string,
  report?: string,
  rating?: number,
  price?: number
): RepairRequest {
  return {
    id,
    customerId,
    customerName,
    customerPhone,
    technicianId,
    technicianName,
    category,
    categoryLabel: CATEGORY_LABELS[category],
    description,
    address,
    preferredDate,
    preferredTime,
    status,
    statusLabel: STATUS_LABELS[status],
    createdAt: '۱۴۰۲/۱۱/۱۵',
    updatedAt: '۱۴۰۲/۱۱/۱۶',
    report,
    rating,
    price,
  }
}

export const MOCK_REQUESTS: RepairRequest[] = [
  createRequest(
    'r1',
    'u1',
    'علی محمدی',
    '۰۹۱۲۱۲۳۴۵۶۷',
    'electrician',
    'سیم‌کشی آشپزخانه و نصب پریزهای جدید',
    'تهران، خیابان ولیعصر، پلاک ۱۲۳',
    '۱۴۰۲/۱۱/۲۰',
    '۱۰:۰۰ - ۱۲:۰۰',
    'in_progress',
    't1',
    'حسین برقی',
    'سیم‌کشی انجام شد. پریزها نصب شدند.',
    undefined,
    350000
  ),
  createRequest(
    'r2',
    'u2',
    'مریم احمدی',
    '۰۹۱۲۹۸۷۶۵۴۳',
    'plumber',
    'گرفتگی لوله حمام',
    'تهران، جنت‌آباد، بلوار لاله',
    '۱۴۰۲/۱۱/۱۸',
    '۱۴:۰۰ - ۱۶:۰۰',
    'completed',
    't2',
    'محمد لوله‌کش',
    'لوله بازسازی و تمیز شد.',
    5,
    180000
  ),
  createRequest(
    'r3',
    'u3',
    'رضا کریمی',
    '۰۹۱۲۱۱۱۲۲۲۳',
    'ac',
    'شارژ و سرویس کولر گازی',
    'تهران، پونک، خیابان اشرفی اصفهانی',
    '۱۴۰۲/۱۱/۲۲',
    '۰۹:۰۰ - ۱۱:۰۰',
    'pending',
    undefined,
    undefined,
    undefined,
    undefined,
    undefined
  ),
  createRequest(
    'r4',
    'u1',
    'علی محمدی',
    '۰۹۱۲۱۲۳۴۵۶۷',
    'package',
    'تعمیر پکیج و بررسی شعله',
    'تهران، خیابان ولیعصر، پلاک ۱۲۳',
    '۱۴۰۲/۱۱/۱۹',
    '۱۶:۰۰ - ۱۸:۰۰',
    'assigned',
    't4',
    'سعید پکیج',
    undefined,
    undefined,
    250000
  ),
]

export function addRequest(req: Omit<RepairRequest, 'id' | 'categoryLabel' | 'statusLabel' | 'createdAt'>): RepairRequest {
  const id = `r${Date.now()}`
  const full: RepairRequest = {
    ...req,
    id,
    categoryLabel: CATEGORY_LABELS[req.category],
    statusLabel: STATUS_LABELS[req.status],
    createdAt: new Date().toLocaleDateString('fa-IR'),
  }
  MOCK_REQUESTS.push(full)
  return full
}

export function updateRequestStatus(id: string, status: RequestStatus): void {
  const r = MOCK_REQUESTS.find((x) => x.id === id)
  if (r) {
    r.status = status
    r.statusLabel = STATUS_LABELS[status]
    r.updatedAt = new Date().toLocaleDateString('fa-IR')
  }
}

export function setRequestReport(id: string, report: string): void {
  const r = MOCK_REQUESTS.find((x) => x.id === id)
  if (r) {
    r.report = report
    r.updatedAt = new Date().toLocaleDateString('fa-IR')
  }
}

export function setRequestRating(id: string, rating: number): void {
  const r = MOCK_REQUESTS.find((x) => x.id === id)
  if (r) {
    r.rating = rating
    r.updatedAt = new Date().toLocaleDateString('fa-IR')
  }
}

export function assignTechnician(requestId: string, technicianId: string, technicianName: string): void {
  const r = MOCK_REQUESTS.find((x) => x.id === requestId)
  if (r) {
    r.technicianId = technicianId
    r.technicianName = technicianName
    r.status = 'assigned'
    r.statusLabel = STATUS_LABELS.assigned
    r.updatedAt = new Date().toLocaleDateString('fa-IR')
  }
}
