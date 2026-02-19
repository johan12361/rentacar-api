// convertir a YYYYMMDD y HHMM
export function formatDatetime(datetime: Date): [string, string] {
  const date =
    datetime.getFullYear() +
    String(datetime.getMonth() + 1).padStart(2, '0') +
    String(datetime.getDate()).padStart(2, '0')
  const time = String(datetime.getHours()).padStart(2, '0') + String(datetime.getMinutes()).padStart(2, '0')
  return [date, time]
}
