import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Share2, Calendar, BarChart3, Settings } from 'lucide-react';

export const SocialAutomation: React.FC = () => {
  const { t } = useTranslation();

  const automationFeatures = [
    {
      icon: Calendar,
      title: 'Scheduled Posts',
      description: 'Schedule your social media posts across multiple platforms',
      status: 'Active'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Track engagement and performance metrics',
      status: 'Active'
    },
    {
      icon: Settings,
      title: 'Auto-Responses',
      description: 'Set up automated responses for common inquiries',
      status: 'Pending'
    }
  ];

  const recentPosts = [
    { platform: 'Twitter', content: 'Check out our latest features!', status: 'Posted', time: '2 hours ago' },
    { platform: 'LinkedIn', content: 'Industry insights and trends', status: 'Scheduled', time: '4 hours' },
    { platform: 'Facebook', content: 'Customer success story', status: 'Draft', time: 'Tomorrow' }
  ];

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
          <p className="text-muted-foreground">
            Manage your social media automation and scheduling
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Automation Features */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle>Automation Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {automationFeatures.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-gradient-secondary">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-medium text-foreground">{feature.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        feature.status === 'Active' 
                          ? 'bg-success/20 text-success' 
                          : 'bg-warning/20 text-warning'
                      }`}>
                        {feature.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Posts */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle>Recent Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPosts.map((post, index) => (
                <div key={index} className="p-4 rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-primary">{post.platform}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      post.status === 'Posted' 
                        ? 'bg-success/20 text-success'
                        : post.status === 'Scheduled'
                        ? 'bg-primary/20 text-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {post.status}
                    </span>
                  </div>
                  <p className="text-sm text-foreground mb-2">{post.content}</p>
                  <p className="text-xs text-muted-foreground">{post.time}</p>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4">
              Create New Post
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="shadow-soft">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">1,234</div>
            <div className="text-sm text-muted-foreground">Total Posts</div>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-success mb-2">89%</div>
            <div className="text-sm text-muted-foreground">Engagement Rate</div>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-accent mb-2">5.2K</div>
            <div className="text-sm text-muted-foreground">Total Reach</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};