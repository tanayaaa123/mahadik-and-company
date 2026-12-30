export default function Eyebrow({ children, className = '' }) {
  return <div className={'mb-6 flex items-center gap-3 text-[14px] font-medium text-accent ' + className}><span aria-hidden="true" className="h-px w-8 bg-current" />{children}</div>
}
