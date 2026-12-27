// Pages arrive with a soft fade (see .page-in in globals.css).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>
}
