import React from 'react';
import { useTranslation } from 'react-i18next';
import { Mail } from 'lucide-react';

export const MailAgent: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3">
        <div className="p-2 rounded-lg bg-gradient-primary">
          <Mail className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {t('dashboard.mailAgent')}
          </h1>
        </div>
      </div>
    </div>
  );
};