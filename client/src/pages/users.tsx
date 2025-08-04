import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { DashboardLayout } from "./dashboard";
import { DataTable } from "@/components/ui/data-table";
import { UserForm } from "@/components/forms/user-form";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { getAuthHeaders } from "@/lib/auth";
import { type User, type InsertUser } from "@shared/schema";
import { Plus, Edit, Trash2, Power } from "lucide-react";

export default function Users() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const { data: users = [], isLoading } = useQuery({
    queryKey: ['/api/users'],
    queryFn: async ({ queryKey }) => {
      const response = await fetch(queryKey[0], {
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error('Failed to fetch users');
      return response.json();
    },
  });

  const createUserMutation = useMutation({
    mutationFn: async (data: InsertUser) => {
      return apiRequest('POST', '/api/users', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/users'] });
      setShowForm(false);
      setEditingUser(null);
      toast({
        title: t('saveSuccess'),
        variant: 'default',
      });
    },
    onError: () => {
      toast({
        title: t('errorOccurred'),
        variant: 'destructive',
      });
    },
  });

  const updateUserMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertUser> }) => {
      return apiRequest('PUT', `/api/users/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/users'] });
      setShowForm(false);
      setEditingUser(null);
      toast({
        title: t('updateSuccess'),
        variant: 'default',
      });
    },
    onError: () => {
      toast({
        title: t('errorOccurred'),
        variant: 'destructive',
      });
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest('DELETE', `/api/users/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/users'] });
      setDeletingUser(null);
      toast({
        title: t('deleteSuccess'),
        variant: 'default',
      });
    },
    onError: () => {
      toast({
        title: t('errorOccurred'),
        variant: 'destructive',
      });
    },
  });

  const handleSubmit = async (data: InsertUser) => {
    if (editingUser) {
      await updateUserMutation.mutateAsync({ id: editingUser.id, data });
    } else {
      await createUserMutation.mutateAsync(data);
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleDelete = (user: User) => {
    setDeletingUser(user);
  };

  const handleToggleStatus = async (user: User) => {
    const newStatus = user.status === 'active' ? 'inactive' : 'active';
    await updateUserMutation.mutateAsync({
      id: user.id,
      data: { status: newStatus },
    });
  };

  const confirmDelete = async () => {
    if (deletingUser) {
      await deleteUserMutation.mutateAsync(deletingUser.id);
    }
  };

  // Filter users based on current filters
  const filteredUsers = users.filter((user: User) => {
    if (filters.status && user.status !== filters.status) return false;
    if (filters.role && user.role !== filters.role) return false;
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      return (
        user.firstName.toLowerCase().includes(searchTerm) ||
        user.lastName.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm) ||
        user.phone?.toLowerCase().includes(searchTerm)
      );
    }
    return true;
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      active: "default",
      inactive: "destructive",
      suspended: "secondary",
    };

    return (
      <Badge variant={variants[status] || "outline"} data-testid={`badge-status-${status}`}>
        {t(status)}
      </Badge>
    );
  };

  const getRoleBadge = (role: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      admin: "destructive",
      driver: "secondary",
      customer: "default",
    };

    return (
      <Badge variant={variants[role] || "outline"} data-testid={`badge-role-${role}`}>
        {t(role)}
      </Badge>
    );
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const columns = [
    {
      key: 'id',
      label: t('userId'),
      render: (value: string) => `#${value.slice(-6)}`,
    },
    {
      key: 'name',
      label: t('name'),
      render: (value: any, user: User) => (
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-blue-500 text-white text-sm">
              {getInitials(user.firstName, user.lastName)}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium text-slate-800" data-testid={`text-name-${user.id}`}>
              {user.firstName} {user.lastName}
            </div>
            <div className="text-sm text-slate-500">{user.phone}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'email',
      label: t('email'),
      render: (value: string) => (
        <span className="text-sm text-slate-600" data-testid={`text-email-${value}`}>{value}</span>
      ),
    },
    {
      key: 'role',
      label: t('role'),
      render: (value: string) => getRoleBadge(value),
    },
    {
      key: 'status',
      label: t('status'),
      render: (value: string) => getStatusBadge(value),
    },
    {
      key: 'lastLogin',
      label: t('lastLogin'),
      render: (value: string | null) => 
        value ? new Date(value).toLocaleString() : '-',
    },
    {
      key: 'actions',
      label: t('actions'),
      render: (value: any, user: User) => (
        <div className="flex space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEdit(user)}
            data-testid={`button-edit-${user.id}`}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleToggleStatus(user)}
            data-testid={`button-toggle-${user.id}`}
          >
            <Power className={`h-4 w-4 ${user.status === 'active' ? 'text-yellow-500' : 'text-green-500'}`} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDelete(user)}
            data-testid={`button-delete-${user.id}`}
          >
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      ),
    },
  ];

  const tableFilters = [
    {
      key: 'status',
      label: t('status'),
      type: 'select' as const,
      options: [
        { value: 'active', label: t('active') },
        { value: 'inactive', label: t('inactive') },
        { value: 'suspended', label: t('suspended') },
      ],
    },
    {
      key: 'role',
      label: t('role'),
      type: 'select' as const,
      options: [
        { value: 'admin', label: t('admin') },
        { value: 'driver', label: t('driver') },
        { value: 'customer', label: t('customer') },
      ],
    },
  ];

  return (
    <DashboardLayout title={t('usersManagement')}>
      <div className="p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h2 className="text-xl font-semibold text-slate-800" data-testid="text-page-title">
            {t('usersManagement')}
          </h2>
          <Button
            onClick={() => {
              setEditingUser(null);
              setShowForm(true);
            }}
            data-testid="button-add-user"
          >
            <Plus className="mr-2 h-4 w-4" />
            {t('addNewUser')}
          </Button>
        </div>

        <DataTable
          data={filteredUsers}
          columns={columns}
          filters={tableFilters}
          searchable
          searchPlaceholder="Search users by name, email, or phone..."
          onFilterChange={setFilters}
        />

        <UserForm
          open={showForm}
          onOpenChange={setShowForm}
          onSubmit={handleSubmit}
          user={editingUser}
          isLoading={createUserMutation.isPending || updateUserMutation.isPending}
        />

        <ConfirmationDialog
          open={!!deletingUser}
          onOpenChange={() => setDeletingUser(null)}
          title={t('confirmDelete')}
          description={`Are you sure you want to delete ${deletingUser?.firstName} ${deletingUser?.lastName} (${deletingUser?.email})?`}
          onConfirm={confirmDelete}
          isLoading={deleteUserMutation.isPending}
        />
      </div>
    </DashboardLayout>
  );
}
