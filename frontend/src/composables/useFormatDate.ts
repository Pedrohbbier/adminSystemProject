export function useFormatDate() {
  function formatDate(dateString: string, options?: Intl.DateTimeFormatOptions): string {
    const date = new Date(dateString)
    
    const defaultOptions: Intl.DateTimeFormatOptions = {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      ...options
    }
    
    return date.toLocaleDateString('pt-BR', defaultOptions)
  }

  function formatDateTime(dateString: string): string {
    return formatDate(dateString, {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  function formatRelativeTime(dateString: string): string {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 0) return 'Hoje'
    if (diffDays === 1) return 'Ontem'
    if (diffDays < 7) return `${diffDays} dias atrás`
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} semanas atrás`
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} meses atrás`
    
    return `${Math.ceil(diffDays / 365)} anos atrás`
  }

  return {
    formatDate,
    formatDateTime,
    formatRelativeTime
  }
}

