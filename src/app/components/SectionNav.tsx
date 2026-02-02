import React, { useEffect, useState } from 'react';

interface SectionNavProps {
  sections: Array<{ id: string; title: string }>;
}

export function SectionNav({ sections }: SectionNavProps) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || '');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({ top: elementPosition, behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-20 bg-[var(--mono-white)] border border-[var(--gray-200)] rounded-lg p-4">
      <div className="space-y-1">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className={`w-full text-left px-3 py-2 rounded-md text-sm transition-all ${
              activeSection === section.id
                ? 'bg-[var(--primary-100)] text-[var(--primary-600)] font-medium border border-[var(--primary-400)]'
                : 'text-[var(--gray-600)] hover:bg-[var(--gray-50)] border border-transparent'
            }`}
          >
            {section.title}
          </button>
        ))}
      </div>
    </nav>
  );
}
