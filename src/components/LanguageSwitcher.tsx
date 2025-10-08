import React from 'react';
import { useTranslation } from 'react-i18next';

function LanguageSwitcher(): React.JSX.Element {
  const { i18n, t } = useTranslation();

  const changeLanguage = (lng: string): void => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => changeLanguage('en')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          i18n.language === 'en' || i18n.language.startsWith('en')
            ? 'bg-indigo-600 text-white'
            : 'text-gray-700 hover:text-indigo-600'
        }`}
      >
        {t('language.en')}
      </button>
      <span className="text-gray-400">|</span>
      <button
        onClick={() => changeLanguage('he')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          i18n.language === 'he' || i18n.language.startsWith('he')
            ? 'bg-indigo-600 text-white'
            : 'text-gray-700 hover:text-indigo-600'
        }`}
      >
        {t('language.he')}
      </button>
    </div>
  );
}

export default LanguageSwitcher; 