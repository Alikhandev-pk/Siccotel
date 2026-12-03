/**
 * Address lines, one per block. A line that has to wrap breaks only after a
 * comma, so short parts such as "Lane 12" are never split across lines.
 */
export function AddressLines({ lines }: { lines: readonly string[] }) {
  return lines.map((line, i) => (
    <span key={`${i}-${line}`} className="block text-balance">
      {line.split(", ").map((part, j, parts) =>
        j < parts.length - 1 ? (
          // The space stays outside the no-wrap span, so the line can break there.
          <span key={j}>
            <span className="whitespace-nowrap">{part},</span>{" "}
          </span>
        ) : (
          <span key={j} className="whitespace-nowrap">
            {part}
          </span>
        ),
      )}
    </span>
  ));
}
