import { AnalysisPage } from '../pages/AnalysisPage'
import { DashboardPage } from '../pages/DashboardPage'
import { LegalDataManagementPage } from '../pages/LegalDataManagementPage'
import { PredictionPage } from '../pages/PredictionPage'
import { SearchPage } from '../pages/SearchPage'
import { SimilarJudgmentsPage } from '../pages/SimilarJudgmentsPage'

export const pages = {
  overview: {
    title: 'Bảng điều khiển',
    component: DashboardPage,
  },
  search: {
    title: 'Tra cứu Hybrid',
    component: SearchPage,
  },
  analysis: {
    title: 'HS-2024-0892: Tranh chấp hợp đồng thương mại',
    component: AnalysisPage,
  },
  prediction: {
    title: 'Dự đoán Kết quả & Lập luận',
    component: PredictionPage,
  },
  judgments: {
    title: 'Tìm bản án tương tự',
    component: SimilarJudgmentsPage,
  },
  legalData: {
    title: 'Quản lý dữ liệu pháp lý',
    component: LegalDataManagementPage,
  },
  admin: {
    title: 'Quản trị AI',
    component: DashboardPage,
  },
}
