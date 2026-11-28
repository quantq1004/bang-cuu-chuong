/**
 * Decorative 3D-ish cartoon castle built entirely with CSS shapes.
 * No external image needed.
 */
export default function Castle() {
  return (
    <div className="relative mx-auto w-full max-w-md select-none" aria-hidden>
      {/* back towers */}
      <div className="absolute left-2 top-10 h-28 w-16">
        <Tower className="from-sky-300 to-sky-400" />
      </div>
      <div className="absolute right-2 top-10 h-28 w-16">
        <Tower className="from-sky-300 to-sky-400" />
      </div>

      {/* main keep */}
      <div className="relative mx-auto h-44 w-56 animate-float-slow">
        {/* main body */}
        <div className="absolute bottom-0 left-1/2 h-32 w-44 -translate-x-1/2 rounded-t-kid bg-gradient-to-b from-sky-200 to-sky-300 shadow-float" />
        {/* battlements */}
        <div className="absolute bottom-32 left-1/2 flex w-44 -translate-x-1/2 justify-between">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-5 w-5 rounded-t-lg bg-sky-300 shadow-sm" />
          ))}
        </div>
        {/* roof */}
        <div className="absolute bottom-36 left-1/2 h-14 w-52 -translate-x-1/2 rounded-t-[100%] bg-gradient-to-b from-berry-400 to-berry-500 shadow-float" />
        {/* flag pole */}
        <div className="absolute bottom-48 left-1/2 h-12 w-1 -translate-x-1/2 bg-cloud-400" />
        {/* flag */}
        <div className="absolute bottom-52 left-1/2 h-7 w-12 origin-left -translate-x-1/2 animate-wiggle rounded-r-md bg-gradient-to-r from-sunshine-400 to-sunshine-500 shadow-kid-pop-sm" />

        {/* door */}
        <div className="absolute bottom-0 left-1/2 h-16 w-12 -translate-x-1/2 rounded-t-full bg-gradient-to-b from-tangerine-600 to-tangerine-700 shadow-kid-inset">
          <div className="absolute bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-sunshine-300" />
        </div>

        {/* windows */}
        <div className="absolute bottom-16 left-3 h-9 w-7 rounded-t-full bg-sunshine-300/90 shadow-kid-inset">
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-sky-400/60" />
        </div>
        <div className="absolute bottom-16 right-3 h-9 w-7 rounded-t-full bg-sunshine-300/90 shadow-kid-inset">
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-sky-400/60" />
        </div>
      </div>

      {/* hill */}
      <div className="relative -mt-4 h-16 w-full rounded-[100%] bg-gradient-to-b from-leaf-400 to-leaf-500 shadow-kid-pop-sm" />
    </div>
  );
}

function Tower({ className = '' }: { className?: string }) {
  return (
    <div className="relative h-full w-full">
      <div className={`absolute bottom-0 h-full w-full rounded-t-lg bg-gradient-to-b ${className} shadow-kid-pop-sm`} />
      <div className="absolute -top-3 left-1/2 h-8 w-12 -translate-x-1/2 rounded-t-[100%] bg-gradient-to-b from-berry-400 to-berry-500 shadow-sm" />
      <div className="absolute bottom-6 left-1/2 h-5 w-4 -translate-x-1/2 rounded-t-full bg-sunshine-200/90" />
    </div>
  );
}
