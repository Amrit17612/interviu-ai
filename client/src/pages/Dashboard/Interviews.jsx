import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  INTERVIEW_CATEGORIES,
  INTERVIEW_DIFFICULTIES,
  INTERVIEW_TYPES,
  INTERVIEW_TEMPLATES,
} from '../../constants/interviewData';
import { InterviewCategoryTabs } from '../../components/interview/InterviewCategoryTabs';
import { InterviewFilters } from '../../components/interview/InterviewFilters';
import { InterviewCard } from '../../components/interview/InterviewCard';
import { InterviewSection } from '../../components/interview/InterviewSection';
import { EmptyInterviewState } from '../../components/interview/EmptyInterviewState';

// Centralized localization strings for easier internationalization extraction later
const I18N_LABELS = {
  pageTitle: 'Mock Interviews',
  pageSubtitle:
    'Select a role template to begin voice & screen interview practice simulations.',
  sectionTitle: 'Available Interview Configurations',
};

export const Interviews = () => {
  // State Owner for Selection Cockpit
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  // Filtering Pipeline Sequence
  const filteredTemplates = useMemo(() => {
    let result = [...INTERVIEW_TEMPLATES];

    // 1. Filter by Category
    if (selectedCategory !== 'all') {
      result = result.filter(
        (template) => template.category === selectedCategory
      );
    }

    // 2. Filter by Difficulty
    if (selectedDifficulty !== 'all') {
      result = result.filter(
        (template) => template.difficulty === selectedDifficulty
      );
    }

    // 3. Filter by Type
    if (selectedType !== 'all') {
      result = result.filter((template) => template.type === selectedType);
    }

    // 4. Filter by Search Query (Normalized)
    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (normalizedQuery !== '') {
      result = result.filter(
        (template) =>
          template.title.toLowerCase().includes(normalizedQuery) ||
          template.description.toLowerCase().includes(normalizedQuery)
      );
    }

    return result;
  }, [selectedCategory, selectedDifficulty, selectedType, searchQuery]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedDifficulty('all');
    setSelectedType('all');
  };

  const handleStartInterview = (_templateId) => {
    // In future phases, this callback triggers setups, questions, or setups.
    // Presentational contract only: no execution is implemented now.
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-7xl mx-auto p-6 md:p-8 space-y-8"
    >
      {/* Welcome Header Section */}
      <div className="space-y-1.5 select-none">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">
          {I18N_LABELS.pageTitle}
        </h2>
        <p className="text-xs text-text-secondary">
          {I18N_LABELS.pageSubtitle}
        </p>
      </div>

      {/* Category Tabs Selection */}
      <InterviewCategoryTabs
        categories={INTERVIEW_CATEGORIES}
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Search Filters Row */}
      <InterviewFilters
        difficulties={INTERVIEW_DIFFICULTIES}
        types={INTERVIEW_TYPES}
        selectedDifficulty={selectedDifficulty}
        selectedType={selectedType}
        searchQuery={searchQuery}
        onDifficultyChange={setSelectedDifficulty}
        onTypeChange={setSelectedType}
        onSearchChange={setSearchQuery}
        onResetFilters={handleResetFilters}
      />

      {/* Interviews Catalog Section */}
      <InterviewSection title={I18N_LABELS.sectionTitle}>
        {filteredTemplates.length === 0 ? (
          <EmptyInterviewState onReset={handleResetFilters} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => (
              <InterviewCard
                key={template.id}
                title={template.title}
                description={template.description}
                duration={template.duration}
                difficulty={template.difficulty}
                category={template.category}
                type={template.type}
                icon={template.icon}
                onStart={() => handleStartInterview(template.id)}
              />
            ))}
          </div>
        )}
      </InterviewSection>
    </motion.div>
  );
};

export default Interviews;
