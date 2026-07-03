import { useRef, useEffect } from 'react';

export const InterviewCategoryTabs = ({
  categories,
  activeCategory,
  onCategoryChange,
}) => {
  const tabsRef = useRef([]);

  // Focus synchronization with the active tab button
  useEffect(() => {
    const activeIndex = categories.findIndex(
      (cat) => cat.id === activeCategory
    );
    if (activeIndex !== -1 && tabsRef.current[activeIndex]) {
      tabsRef.current[activeIndex].focus();
    }
  }, [activeCategory, categories]);

  const handleKeyDown = (e) => {
    const currentIndex = categories.findIndex(
      (cat) => cat.id === activeCategory
    );
    if (currentIndex === -1) return;

    let targetIndex = -1;

    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        targetIndex = (currentIndex + 1) % categories.length;
        break;
      case 'ArrowLeft':
        e.preventDefault();
        targetIndex =
          (currentIndex - 1 + categories.length) % categories.length;
        break;
      case 'Home':
        e.preventDefault();
        targetIndex = 0;
        break;
      case 'End':
        e.preventDefault();
        targetIndex = categories.length - 1;
        break;
      default:
        return;
    }

    if (targetIndex !== -1) {
      onCategoryChange(categories[targetIndex].id);
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Interview Categories"
      className="flex items-center gap-1.5 pb-2 overflow-x-auto scrollbar-none border-b border-white/5 outline-none"
      onKeyDown={handleKeyDown}
    >
      {categories.map((category, index) => {
        const isActive = category.id === activeCategory;
        return (
          <button
            key={category.id}
            ref={(el) => (tabsRef.current[index] = el)}
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onCategoryChange(category.id)}
            className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30 border ${
              isActive
                ? 'bg-white/[0.04] text-brand-secondary border-brand-secondary/20 shadow-md shadow-brand-secondary/5 font-bold'
                : 'text-text-secondary border-transparent hover:text-white hover:bg-white/[0.01]'
            }`}
          >
            {category.name}
          </button>
        );
      })}
    </div>
  );
};

export default InterviewCategoryTabs;
