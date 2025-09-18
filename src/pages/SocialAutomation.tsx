import React from 'react';
import { useTranslation } from 'react-i18next';
import { Share2 } from 'lucide-react';

export const SocialAutomation: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3">
        <div className="p-2 rounded-lg bg-gradient-primary">
          <Share2 className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {t('dashboard.socialAutomation')}
          </h1>
        </div>
      </div>
    </div>
  );
};