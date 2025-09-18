import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Send, Users, TrendingUp } from 'lucide-react';

export const MailAgent: React.FC = () => {
  const { t } = useTranslation();

  const campaigns = [
    { name: 'Welcome Series', status: 'Active', sent: 1250, opened: 875, clicked: 156 },
    { name: 'Product Update', status: 'Completed', sent: 3400, opened: 2380, clicked: 445 },
    { name: 'Newsletter', status: 'Scheduled', sent: 0, opened: 0, clicked: 0 }
  ];

  const templates = [
    { name: 'Welcome Email', type: 'Onboarding', usage: 'High' },
    { name: 'Product Announcement', type: 'Marketing', usage: 'Medium' },
    { name: 'Password Reset', type: 'Transactional', usage: 'Low' }
  ];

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
          <p className="text-muted-foreground">
            Manage email campaigns and automated messaging
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="shadow-soft">
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mx-auto mb-3">
              <Send className="h-6 w-6 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">12,450</div>
            <div className="text-sm text-muted-foreground">Emails Sent</div>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-success/10 mx-auto mb-3">
              <Mail className="h-6 w-6 text-success" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">8,750</div>
            <div className="text-sm text-muted-foreground">Opened</div>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 mx-auto mb-3">
              <TrendingUp className="h-6 w-6 text-accent" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">70.2%</div>
            <div className="text-sm text-muted-foreground">Open Rate</div>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mx-auto mb-3">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">2,840</div>
            <div className="text-sm text-muted-foreground">Subscribers</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Campaigns */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle>Recent Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {campaigns.map((campaign, index) => (
                <div key={index} className="p-4 rounded-lg border">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-foreground">{campaign.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      campaign.status === 'Active' 
                        ? 'bg-success/20 text-success'
                        : campaign.status === 'Completed'
                        ? 'bg-primary/20 text-primary'
                        : 'bg-warning/20 text-warning'
                    }`}>
                      {campaign.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-foreground font-medium">{campaign.sent}</div>
                      <div className="text-muted-foreground">Sent</div>
                    </div>
                    <div>
                      <div className="text-foreground font-medium">{campaign.opened}</div>
                      <div className="text-muted-foreground">Opened</div>
                    </div>
                    <div>
                      <div className="text-foreground font-medium">{campaign.clicked}</div>
                      <div className="text-muted-foreground">Clicked</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4">
              Create New Campaign
            </Button>
          </CardContent>
        </Card>

        {/* Email Templates */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle>Email Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {templates.map((template, index) => (
                <div key={index} className="p-4 rounded-lg bg-gradient-secondary">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-foreground">{template.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      template.usage === 'High' 
                        ? 'bg-success/20 text-success'
                        : template.usage === 'Medium'
                        ? 'bg-warning/20 text-warning'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {template.usage} Usage
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{template.type}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              Manage Templates
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};