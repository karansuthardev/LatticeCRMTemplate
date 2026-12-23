export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[calc(100svh-73px)] w-full max-w-7xl flex-1 flex-col items-center overflow-hidden border-x border-zinc-200 bg-zinc-100">
      <div className="relative flex min-h-[calc(100svh-73px)] w-full flex-1 items-center justify-center overflow-hidden px-4 py-16 sm:px-6">
        <div className="pointer-events-none absolute inset-0 z-10 m-auto flex h-fit w-fit select-none flex-col text-center text-[min(34vw,420px)] font-semibold text-zinc-200/70">
          <p className="leading-[0.8]">404</p>
        </div>
        <div className="relative z-20 mx-auto flex max-w-xl flex-col items-center gap-4 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">Page not found</p>
          <p className="text-xl font-medium leading-relaxed tracking-wide text-zinc-800 text-balance sm:text-2xl">
            &ldquo;I looked for it in the deepest ocean. I looked for it in the core
            of the earth. I looked for it at the ends of the world. But I never
            seem to find it.&rdquo;
          </p>
          <p className="text-sm text-zinc-500">Mereia Namatua</p>
        </div>
      </div>
    </div>
  );
}
