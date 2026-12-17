export function highlightText(text: string) {
  return text.split(/<focus>(.*?)<\/focus>/g).map((part, index) =>
    index % 2 ? (
      <mark key={index} className="text-highlight">
        {part}
      </mark>
    ) : (
      part
    ),
  )
}
