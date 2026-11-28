/** Tiny math helpers for question generation. */

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export interface MathQuestion {
  /** display prompt, e.g. "3 × 4 = ?" or a word problem */
  prompt: string;
  /** optional sub-explanation shown after answering */
  explanation: string;
  /** numeric answer */
  answer: number;
  /** acceptable text answers (for display) */
  answerLabel: string;
  /** category tag */
  kind: 'basic' | 'missing' | 'word' | 'reasoning';
}

const PRODUCTS_2_9: Record<number, number[]> = {};
for (let n = 2; n <= 9; n++) {
  PRODUCTS_2_9[n] = Array.from({ length: 10 }, (_, i) => n * i);
}

/** Level 1: Warmup — 5 basic multiplication / division questions (single-digit). */
export function genWarmup(count = 5): MathQuestion[] {
  const qs: MathQuestion[] = [];
  for (let i = 0; i < count; i++) {
    if (Math.random() < 0.5) {
      const a = randInt(2, 9);
      const b = randInt(2, 9);
      qs.push({
        prompt: `${a} × ${b} = ?`,
        explanation: `${a} cộng ${b} lần liên tiếp = ${a * b}`,
        answer: a * b,
        answerLabel: String(a * b),
        kind: 'basic',
      });
    } else {
      const b = randInt(2, 9);
      const q = randInt(2, 9);
      const product = b * q;
      qs.push({
        prompt: `${product} ÷ ${b} = ?`,
        explanation: `${product} chia thành ${b} phần bằng nhau, mỗi phần là ${q}`,
        answer: q,
        answerLabel: String(q),
        kind: 'basic',
      });
    }
  }
  return qs;
}

/** Level 2: Challenge — 10 missing-number questions. */
export function genMissing(count = 10): MathQuestion[] {
  const qs: MathQuestion[] = [];
  for (let i = 0; i < count; i++) {
    const mode = pick([0, 1, 2]);
    if (mode === 0) {
      // a × ? = product
      const a = randInt(2, 9);
      const b = randInt(2, 9);
      qs.push({
        prompt: `${a} × ? = ${a * b}`,
        explanation: `Số cần tìm là ${b}, vì ${a} × ${b} = ${a * b}`,
        answer: b,
        answerLabel: String(b),
        kind: 'missing',
      });
    } else if (mode === 1) {
      // ? × b = product
      const a = randInt(2, 9);
      const b = randInt(2, 9);
      qs.push({
        prompt: `? × ${b} = ${a * b}`,
        explanation: `Số cần tìm là ${a}, vì ${a} × ${b} = ${a * b}`,
        answer: a,
        answerLabel: String(a),
        kind: 'missing',
      });
    } else {
      // product ÷ ? = q
      const b = randInt(2, 9);
      const q = randInt(2, 9);
      qs.push({
        prompt: `${b * q} ÷ ? = ${q}`,
        explanation: `Số cần tìm là ${b}, vì ${b * q} ÷ ${b} = ${q}`,
        answer: b,
        answerLabel: String(b),
        kind: 'missing',
      });
    }
  }
  return qs;
}

const WORD_TEMPLATES: ((a: number, b: number) => { prompt: string; answer: number; explanation: string })[] = [
  (a, b) => ({
    prompt: `Mỗi giỏ có ${a} quả táo, có ${b} giỏ. Hỏi tất cả có mấy quả táo?`,
    answer: a * b,
    explanation: `${a} × ${b} = ${a * b} quả táo.`,
  }),
  (a, b) => ({
    prompt: `Có ${a * b} chiếc kẹo, chia đều cho ${b} bạn. Mỗi bạn được mấy chiếc kẹo?`,
    answer: a,
    explanation: `${a * b} ÷ ${b} = ${a} chiếc kẹo mỗi bạn.`,
  }),
  (a, b) => ({
    prompt: `Đàn gà có ${b} ô, mỗi ô có ${a} con gà. Đàn gà có tất cả mấy con?`,
    answer: a * b,
    explanation: `${a} × ${b} = ${a * b} con gà.`,
  }),
  (a, b) => ({
    prompt: `Cô có ${a * b} bông hoa, xếp đều vào ${a} lọ. Mỗi lọ có mấy bông hoa?`,
    answer: b,
    explanation: `${a * b} ÷ ${a} = ${b} bông hoa mỗi lọ.`,
  }),
  (a, b) => ({
    prompt: `Mỗi học sinh có ${a} quyển vở, lớp có ${b} học sinh. Lớp có tất cả mấy quyển vở?`,
    answer: a * b,
    explanation: `${a} × ${b} = ${a * b} quyển vở.`,
  }),
  (a, b) => ({
    prompt: `Bà có ${a * b} quả cam, chia đều vào ${b} túi. Mỗi túi có mấy quả cam?`,
    answer: a,
    explanation: `${a * b} ÷ ${b} = ${a} quả cam mỗi túi.`,
  }),
];

/** Level 3: Smart — 10 word problems. */
export function genWordProblems(count = 10): MathQuestion[] {
  const qs: MathQuestion[] = [];
  for (let i = 0; i < count; i++) {
    const a = randInt(2, 9);
    const b = randInt(2, 9);
    const tpl = pick(WORD_TEMPLATES);
    const w = tpl(a, b);
    qs.push({
      prompt: w.prompt,
      explanation: w.explanation,
      answer: w.answer,
      answerLabel: String(w.answer),
      kind: 'word',
    });
  }
  return qs;
}

const REASONING_TEMPLATES: (() => MathQuestion)[] = [
  () => {
    const a = randInt(2, 9);
    const b = randInt(2, 9);
    const c = randInt(2, 9);
    return {
      prompt: `Tính nhẩm: ${a} × ${b} + ${c} = ?`,
      explanation: `${a} × ${b} = ${a * b}, rồi ${a * b} + ${c} = ${a * b + c}.`,
      answer: a * b + c,
      answerLabel: String(a * b + c),
      kind: 'reasoning',
    };
  },
  () => {
    const a = randInt(2, 9);
    const b = randInt(2, 9);
    const c = randInt(2, a * b - 1 > 1 ? a * b - 1 : 2);
    return {
      prompt: `Tính nhẩm: ${a * b} − ${c} = ?  (gợi ý: ${a} × ${b} = ${a * b})`,
      explanation: `${a} × ${b} = ${a * b}, rồi ${a * b} − ${c} = ${a * b - c}.`,
      answer: a * b - c,
      answerLabel: String(a * b - c),
      kind: 'reasoning',
    };
  },
  () => {
    const b = randInt(2, 9);
    const q = randInt(2, 9);
    const product = b * q;
    return {
      prompt: `Số nào chia ${b} được thương ${q} và dư 0?`,
      explanation: `${product} ÷ ${b} = ${q} (dư 0), nên số cần tìm là ${product}.`,
      answer: product,
      answerLabel: String(product),
      kind: 'reasoning',
    };
  },
  () => {
    const n = randInt(2, 9);
    return {
      prompt: `Số ${n} nhân với chính nó bằng mấy?`,
      explanation: `${n} × ${n} = ${n * n}.`,
      answer: n * n,
      answerLabel: String(n * n),
      kind: 'reasoning',
    };
  },
  () => {
    const a = randInt(2, 9);
    const b = randInt(2, 9);
    const d = randInt(2, 9);
    return {
      prompt: `Tính: (${a} × ${b}) ÷ ${d} = ?  (chia hết)`,
      explanation: `${a} × ${b} = ${a * b}, rồi ${a * b} ÷ ${d} = ${a * b / d}.`,
      answer: (a * b) / d,
      answerLabel: String((a * b) / d),
      kind: 'reasoning',
    };
  },
];

/** Level 4: Super Brain — 10 mixed reasoning questions. */
export function genReasoning(count = 10): MathQuestion[] {
  const qs: MathQuestion[] = [];
  // filter to ones that divide evenly for the division template
  for (let i = 0; i < count; i++) {
    let q = pick(REASONING_TEMPLATES)();
    let guard = 0;
    while (!Number.isInteger(q.answer) && guard < 10) {
      q = pick(REASONING_TEMPLATES)();
      guard++;
    }
    qs.push({ ...q, answer: Math.round(q.answer) });
  }
  return qs;
}

export { PRODUCTS_2_9 };
