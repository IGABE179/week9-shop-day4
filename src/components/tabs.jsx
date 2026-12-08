export function Tabs({ tabs, current, onChange }) {
  return (
    <nav aria-label="Browsing style" className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={tab.id === current ? "tab active" : "tab"}
          aria-current={tab.id === current ? "page" : undefined}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}