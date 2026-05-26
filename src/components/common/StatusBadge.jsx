function getStatusToneClasses(status) {
  if (status.includes('Cần') || status.includes('Cảnh báo') || status.includes('Chờ')) {
    return 'bg-[#fff3d7] text-[#7a4c00]'
  }

  if (status.includes('Đang')) {
    return 'bg-slas-primary-fixed text-slas-primary'
  }

  return 'bg-[#d9f7e7] text-[#0b6b3a]'
}

export function StatusBadge({ status, className = '' }) {
  return (
    <span className={`rounded-full px-2.5 py-1 font-bold ${getStatusToneClasses(status)} ${className}`}>
      {status}
    </span>
  )
}
