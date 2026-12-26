/** Page content settles into place on every route change; the header and footer stay put. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
