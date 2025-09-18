import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, Users, Edit, Trash2, Shield } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  permissions: string[];
}

export const AdminPanel: React.FC = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      permissions: ['admin', 'socialAutomation', 'mailAgent']
    },
    {
      id: '2',
      name: 'John Doe',
      email: 'user@example.com',
      role: 'user',
      permissions: ['socialAutomation']
    }
  ]);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'user' as 'admin' | 'user',
    permissions: [] as string[]
  });

  const availablePermissions = [
    { id: 'socialAutomation', label: t('dashboard.socialAutomation') },
    { id: 'mailAgent', label: t('dashboard.mailAgent') }
  ];

  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) {
      toast({
        title: t('common.error'),
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    const user: User = {
      id: Date.now().toString(),
      ...newUser,
      permissions: newUser.role === 'admin' 
        ? ['admin', ...availablePermissions.map(p => p.id)]
        : newUser.permissions
    };

    setUsers(prev => [...prev, user]);
    setNewUser({ name: '', email: '', role: 'user', permissions: [] });
    
    toast({
      title: t('common.success'),
      description: 'User added successfully',
    });
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    toast({
      title: t('common.success'),
      description: 'User deleted successfully',
    });
  };

  const handlePermissionChange = (permission: string, checked: boolean) => {
    setNewUser(prev => ({
      ...prev,
      permissions: checked
        ? [...prev.permissions, permission]
        : prev.permissions.filter(p => p !== permission)
    }));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3">
        <div className="p-2 rounded-lg bg-gradient-primary">
          <Shield className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {t('admin.title')}
          </h1>
          <p className="text-muted-foreground">
            {t('admin.userManagement')}
          </p>
        </div>
      </div>

      <Tabs defaultValue="users" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="users" className="flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span>{t('admin.userList')}</span>
          </TabsTrigger>
          <TabsTrigger value="add-user" className="flex items-center space-x-2">
            <UserPlus className="h-4 w-4" />
            <span>{t('admin.addUser')}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-6">
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle>{t('admin.userList')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-foreground">
                        {t('admin.name')}
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">
                        {t('admin.email')}
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">
                        {t('admin.role')}
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">
                        {t('admin.permissions')}
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">
                        {t('admin.actions')}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4 text-foreground">{user.name}</td>
                        <td className="py-3 px-4 text-muted-foreground">{user.email}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            user.role === 'admin' 
                              ? 'bg-primary text-primary-foreground' 
                              : 'bg-secondary text-secondary-foreground'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex flex-wrap gap-1">
                            {user.permissions.map((permission) => (
                              <span
                                key={permission}
                                className="px-2 py-1 bg-accent/20 text-accent text-xs rounded"
                              >
                                {permission}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleDeleteUser(user.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="add-user" className="space-y-6">
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle>{t('admin.addUser')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">{t('admin.name')}</Label>
                  <Input
                    id="name"
                    value={newUser.name}
                    onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t('admin.email')}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="user@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>{t('admin.role')}</Label>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      value="user"
                      checked={newUser.role === 'user'}
                      onChange={(e) => setNewUser(prev => ({ ...prev, role: e.target.value as 'user' }))}
                      className="text-primary"
                    />
                    <span>User</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      value="admin"
                      checked={newUser.role === 'admin'}
                      onChange={(e) => setNewUser(prev => ({ ...prev, role: e.target.value as 'admin' }))}
                      className="text-primary"
                    />
                    <span>Admin</span>
                  </label>
                </div>
              </div>

              {newUser.role === 'user' && (
                <div className="space-y-2">
                  <Label>{t('admin.permissions')}</Label>
                  <div className="space-y-3">
                    {availablePermissions.map((permission) => (
                      <div key={permission.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={permission.id}
                          checked={newUser.permissions.includes(permission.id)}
                          onCheckedChange={(checked) => 
                            handlePermissionChange(permission.id, checked as boolean)
                          }
                        />
                        <Label htmlFor={permission.id} className="cursor-pointer">
                          {permission.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Button onClick={handleAddUser} className="w-full">
                <UserPlus className="h-4 w-4 mr-2" />
                {t('admin.addUser')}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};