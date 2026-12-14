import { createContext, useContext, useState, useId, useMemo } from 'react';

const InspectorContext = createContext(null);

function Inspector({ children, defaultOpenSections = ['geometry', 'appearance'] }) {
  const [openSections, setOpenSections] = useState(defaultOpenSections);

  const toggleSection = (sectionKey) => {
    setOpenSections((prev) =>
      prev.includes(sectionKey)
        ? prev.filter((item) => item !== sectionKey)
        : [...prev, sectionKey],
    );
  };

  const value = useMemo(
    () => ({ openSections, toggleSection }),
    [openSections],
  );

  return (
    <InspectorContext.Provider value={value}>
      <aside
        aria-label="Инспектор параметров дерева"
        className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900"
      >
        {children}
      </aside>
    </InspectorContext.Provider>
  );
}

function InspectorSection({ sectionKey, title, children }) {
  const context = useContext(InspectorContext);
  const contentId = useId();

  if (!context) {
    throw new Error('Inspector.Section должен использоваться внутри Inspector');
  }

  const isOpen = context.openSections.includes(sectionKey);

  return (
    <div className="p-4">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => context.toggleSection(sectionKey)}
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:text-zinc-100"
      >
        <span>{title}</span>
        <span aria-hidden="true" className="font-mono text-xs text-zinc-500">
          {isOpen ? '−' : '+'}
        </span>
      </button>

      {isOpen && (
        <div id={contentId} className="mt-4 space-y-4">
          {children}
        </div>
      )}
    </div>
  );
}

Inspector.Section = InspectorSection;

export { Inspector };
