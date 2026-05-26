import {
  BadgeCheck,
  BookOpenCheck,
  Brain,
  FileSearch,
  Scale,
  ShieldCheck,
} from 'lucide-react'

export const dashboardStats = [
  {
    label: 'Hồ sơ đang phân tích',
    value: '128',
    change: '+18%',
    icon: FileSearch,
  },
  {
    label: 'Độ tin cậy trung bình',
    value: '92%',
    change: '+6%',
    icon: ShieldCheck,
  },
  {
    label: 'Văn bản được trích dẫn',
    value: '4.8k',
    change: '+32%',
    icon: BookOpenCheck,
  },
  {
    label: 'Vụ việc ưu tiên',
    value: '17',
    change: '-4%',
    icon: Scale,
  },
]

export const recentCases = [
  {
    id: 'HS-2026-041',
    title: 'Tranh chấp hợp đồng cung ứng',
    status: 'Đang RAG',
    confidence: 94,
    owner: 'Nguyen Minh',
  },
  {
    id: 'HS-2026-038',
    title: 'Khiếu nại quyết định hành chính',
    status: 'Cần soát xét',
    confidence: 78,
    owner: 'Tran An',
  },
  {
    id: 'HS-2026-033',
    title: 'Tư vấn đầu tư doanh nghiệp',
    status: 'Hoàn tất',
    confidence: 97,
    owner: 'Le Khanh',
  },
]

export const assistantInsights = [
  {
    title: 'Điều khoản có rủi ro cao',
    description: '3 điều khoản cần đối chiếu với Bộ luật Dân sự và án lệ liên quan.',
    icon: Brain,
  },
  {
    title: 'Nguồn trích dẫn tốt',
    description: '12 văn bản pháp lý có liên quan trực tiếp đến lập luận hiện tại.',
    icon: BadgeCheck,
  },
]
