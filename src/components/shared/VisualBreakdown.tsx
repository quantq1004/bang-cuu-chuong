interface VisualBreakdownProps {
  /** "mul" = repeated addition (baskets), "div" = equal sharing (groups) */
  mode: 'mul' | 'div';
  a: number;
  b: number;
  object: 'apple' | 'candy' | 'flower' | 'star';
}

const EMOJI: Record<VisualBreakdownProps['object'], string> = {
  apple: '🍎',
  candy: '🍬',
  flower: '🌸',
  star: '⭐',
};

const LABEL: Record<VisualBreakdownProps['object'], string> = {
  apple: 'quả táo',
  candy: 'chiếc kẹo',
  flower: 'bông hoa',
  star: 'ngôi sao',
};

export default function VisualBreakdown({ mode, a, b, object }: VisualBreakdownProps) {
  const emoji = EMOJI[object];
  const label = LABEL[object];

  if (mode === 'mul') {
    // a groups, each with b items -> a × b
    return (
      <div className="rounded-kid bg-white p-4 shadow-kid-pop-sm">
        <p className="mb-3 text-center font-display text-base font-bold text-cloud-600">
          {a} nhóm, mỗi nhóm có {b} {label}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {Array.from({ length: a }, (_, i) => (
            <div
              key={i}
              className="animate-pop-in rounded-2xl border-2 border-sky-100 bg-sky-50 p-2"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="mb-1 text-center font-display text-xs font-bold text-sky-500">
                Nhóm {i + 1}
              </div>
              <div className="flex max-w-[120px] flex-wrap justify-center gap-0.5 text-2xl leading-none">
                {Array.from({ length: b }, (_, j) => (
                  <span key={j} className="animate-pop-in" style={{ animationDelay: `${i * 60 + j * 30}ms` }}>
                    {emoji}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center font-body text-sm text-cloud-500">
          {a} + {a}{Array.from({ length: b - 1 }, () => ` + ${a}`).join('')} = {a} × {b} = <strong className="text-leaf-600">{a * b}</strong>
        </p>
      </div>
    );
  }

  // div mode: total = a*b, share into b groups of a
  const total = a * b;
  return (
    <div className="rounded-kid bg-white p-4 shadow-kid-pop-sm">
      <p className="mb-3 text-center font-display text-base font-bold text-cloud-600">
        Có {total} {label}, chia đều vào {b} phần
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {Array.from({ length: b }, (_, i) => (
          <div
            key={i}
            className="animate-pop-in rounded-2xl border-2 border-tangerine-100 bg-tangerine-50 p-2"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="mb-1 text-center font-display text-xs font-bold text-tangerine-500">
              Phần {i + 1}
            </div>
            <div className="flex max-w-[120px] flex-wrap justify-center gap-0.5 text-2xl leading-none">
              {Array.from({ length: a }, (_, j) => (
                <span key={j} className="animate-pop-in" style={{ animationDelay: `${i * 80 + j * 30}ms` }}>
                  {emoji}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-center font-body text-sm text-cloud-500">
        {total} ÷ {b} = <strong className="text-tangerine-600">{a}</strong> {label} mỗi phần
      </p>
    </div>
  );
}
