export const pipelineSteps = [
  ['FE-02.1', 'Nhập dữ liệu', 'Luật, án lệ, bản án công khai, case nội bộ', 'cloud_upload', 'Hoạt động', 92],
  ['FE-02.2', 'Trích xuất văn bản', 'OCR scan/PDF ảnh, extract DOCX/PDF', 'document_scanner', 'Đang xử lý', 68],
  ['FE-02.3', 'Làm sạch & tiền xử lý', 'Loại nhiễu, chuẩn hóa tiếng Việt, format tài liệu', 'auto_fix_high', 'Cần duyệt', 54],
  ['FE-02.4', 'Quản lý metadata', 'Loại tài liệu, nguồn, lĩnh vực, ngày hiệu lực, tag', 'sell', 'Đầy đủ', 84],
  ['FE-02.5', 'Cấu trúc tài liệu', 'Phần - Chương - Mục - Điều - Khoản - Điểm', 'account_tree', 'Đang map', 61],
  ['FE-02.6', 'Quản lý phiên bản', 'Theo dõi sửa đổi và lịch sử văn bản', 'history', 'Theo dõi', 73],
  ['FE-02.7', 'Trạng thái pháp lý', 'Còn hiệu lực, hết hiệu lực, sửa đổi, thay thế', 'gavel', 'Cảnh báo', 47],
  ['FE-02.8', 'Liên kết dữ liệu', 'Kết nối luật, án lệ và vụ án', 'hub', 'Đang index', 58],
  ['FE-02.9', 'Cập nhật dữ liệu', 'Cập nhật thủ công/bán tự động và kiểm duyệt OCR', 'published_with_changes', 'Chờ duyệt', 39],
]

export const documentQueue = [
  {
    name: 'Luật Đất đai 2024',
    type: 'Luật',
    source: 'Văn bản pháp luật',
    status: 'Còn hiệu lực',
    progress: 'Đã chunk',
    chunks: 428,
    updated: '23/05/2026',
  },
  {
    name: 'Bản án số 13 ngày 26/03/2026 - TAND khu vực 3 Thanh Hóa',
    type: 'Bản án công khai',
    source: 'congbobanan.toaan.gov.vn',
    status: 'Cần kiểm duyệt OCR',
    progress: 'Đang làm sạch',
    chunks: 36,
    updated: '25/05/2026',
  },
  {
    name: 'Án lệ 13/2017/AL',
    type: 'Án lệ',
    source: 'TAND tối cao',
    status: 'Còn hiệu lực',
    progress: 'Đã liên kết',
    chunks: 18,
    updated: '21/05/2026',
  },
  {
    name: 'Case nội bộ HS-2024-0892',
    type: 'Case nội bộ',
    source: 'SLAS',
    status: 'Nội bộ',
    progress: 'Chờ metadata',
    chunks: 24,
    updated: '24/05/2026',
  },
]

export const chunks = [
  ['chunk_001', 'Điều 306. Quyền yêu cầu tiền lãi do chậm thanh toán', 'Luật Thương mại 2005', '0.92'],
  ['chunk_002', 'Bên vi phạm nghĩa vụ thanh toán phải trả lãi trên số tiền chậm trả...', 'Luật Thương mại 2005', '0.88'],
  ['chunk_003', 'Tòa án nhận định bị đơn đã vi phạm nghĩa vụ trả tiền theo cam kết...', 'Bản án số 13/2026', '0.95'],
  ['chunk_004', 'Trích xuất OCR có dấu hiệu lỗi dấu tiếng Việt, cần duyệt lại...', 'Bản án scan PDF', '0.61'],
]

export const dataLinks = [
  ['Luật Thương mại 2005', 'Điều 306', 'Bản án số 13/2026', 'Căn cứ tính lãi chậm thanh toán'],
  ['Bộ luật Dân sự 2015', 'Điều 430', 'Case HS-2024-0892', 'Hợp đồng mua bán tài sản'],
  ['Án lệ 13/2017/AL', 'Hiệu lực hợp đồng', 'Bản án số 377/2026', 'Tham chiếu lập luận'],
]
