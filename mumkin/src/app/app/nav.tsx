// Page title row inside the staff app.
export default function AppNav({ title, children }: { now?: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="ax-head">
      <h1>{title}</h1>
      {children}
    </header>
  );
}
