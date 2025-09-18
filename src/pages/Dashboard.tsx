import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Mail, Share2, TrendingUp, Activity, Clock } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const stats = [
    {
      title: 'Total Users',
      value: '2,847',
      change: '+12%',
      icon: Users,
      color: 'text-primary'
    },
    {
      title: 'Active Sessions',
      value: '1,423',
      change: '+8%',
      icon: Activity,
      color: 'text-success'
    },
    {
      title: 'Messages Sent',
      value: '8,291',
      change: '+23%',
      icon: Mail,
      color: 'text-accent'
    },
    {
      title: 'Automation Tasks',
      value: '156',
      change: '+5%',
      icon: Share2,
      color: 'text-primary'
    }
  ];

  const recentActivity = [
    { action: 'New user registered', time: '2 minutes ago', type: 'user' },
    { action: 'Automation task completed', time: '5 minutes ago', type: 'automation' },
    { action: 'Email campaign sent', time: '15 minutes ago', type: 'email' },
    { action: 'System backup completed', time: '1 hour ago', type: 'system' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {t('dashboard.title')}
        </h1>
        <p className="text-muted-foreground">
          {t('dashboard.welcome')}, {user?.name}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-soft hover:shadow-medium transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-sm text-success mt-1">
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-primary/10 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3 py-2">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">
                      {activity.action}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-gradient-secondary hover:bg-secondary-hover transition-colors cursor-pointer">
                <Users className="h-8 w-8 text-primary mb-2" />
                <p className="font-medium text-foreground">Manage Users</p>
                <p className="text-xs text-muted-foreground">Add or edit users</p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-secondary hover:bg-secondary-hover transition-colors cursor-pointer">
                <Mail className="h-8 w-8 text-primary mb-2" />
                <p className="font-medium text-foreground">Send Campaign</p>
                <p className="text-xs text-muted-foreground">Create email campaign</p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-secondary hover:bg-secondary-hover transition-colors cursor-pointer">
                <Share2 className="h-8 w-8 text-primary mb-2" />
                <p className="font-medium text-foreground">Automation</p>
                <p className="text-xs text-muted-foreground">Set up workflows</p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-secondary hover:bg-secondary-hover transition-colors cursor-pointer">
                <Activity className="h-8 w-8 text-primary mb-2" />
                <p className="font-medium text-foreground">View Reports</p>
                <p className="text-xs text-muted-foreground">Analytics dashboard</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};