import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { DashboardLayout } from "./dashboard";
import { DataTable } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { getAuthHeaders } from "@/lib/auth";
import { type Report } from "@shared/schema";
import { Eye, Check, X } from "lucide-react";

interface ReportWithUser extends Report {
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
}

export default function Reports() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [filters, setFilters] = useState<Record<string, string>>({});

  const { data: reports = [], isLoading } = useQuery({
    queryKey: ['/api/reports'],
    queryFn: async ({ queryKey }) => {
      const response = await fetch(queryKey[0], {
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error('Failed to fetch reports');
      return response.json();
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      return apiRequest('PUT', `/api/reports/${id}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/reports'] });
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

  const handleStatusUpdate = async (id: string, status: string) => {
    await updateStatusMutation.mutateAsync({ id, status });
  };

  // Filter reports based on current filters
  const filteredReports = reports.filter((report: ReportWithUser) => {
    if (filters.status && report.status !== filters.status) return false;
    if (filters.category && report.category !== filters.category) return false;
    if (filters.dateFrom && new Date(report.createdAt) < new Date(filters.dateFrom)) return false;
    if (filters.dateTo && new Date(report.createdAt) > new Date(filters.dateTo)) return false;
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      return (
        report.subject.toLowerCase().includes(searchTerm) ||
        report.description.toLowerCase().includes(searchTerm) ||
        report.user?.firstName.toLowerCase().includes(searchTerm) ||
        report.user?.lastName.toLowerCase().includes(searchTerm) ||
        report.user?.email.toLowerCase().includes(searchTerm)
      );
    }
    return true;
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending: "secondary",
      resolved: "default",
      rejected: "destructive",
    };

    return (
      <Badge variant={variants[status] || "outline"} data-testid={`badge-status-${status}`}>
        {t(status)}
      </Badge>
    );
  };

  const getCategoryBadge = (category: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      technical: "default",
      service: "secondary",
      billing: "outline",
    };

    return (
      <Badge variant={variants[category] || "outline"} data-testid={`badge-category-${category}`}>
        {t(category)}
      </Badge>
    );
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const columns = [
    {
      key: 'id',
      label: t('reportId'),
      render: (value: string) => `#${value.slice(-6)}`,
    },
    {
      key: 'user',
      label: t('user'),
      render: (value: any, report: ReportWithUser) => (
        <div className="flex items-center space-x-3">
          {report.user ? (
            <>
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-blue-500 text-white text-sm">
                  {getInitials(report.user.firstName, report.user.lastName)}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium text-slate-800" data-testid={`text-user-name-${report.id}`}>
                  {report.user.firstName} {report.user.lastName}
                </div>
                <div className="text-sm text-slate-500" data-testid={`text-user-email-${report.id}`}>
                  {report.user.email}
                </div>
              </div>
            </>
          ) : (
            <span className="text-slate-500">Unknown User</span>
          )}
        </div>
      ),
    },
    {
      key: 'category',
      label: t('category'),
      render: (value: string) => getCategoryBadge(value),
    },
    {
      key: 'subject',
      label: t('subject'),
      render: (value: string) => (
        <div className="max-w-xs">
          <span className="text-sm text-slate-800 truncate" data-testid={`text-subject-${value}`}>
            {value}
          </span>
        </div>
      ),
    },
    {
      key: 'status',
      label: t('status'),
      render: (value: string) => getStatusBadge(value),
    },
    {
      key: 'createdAt',
      label: t('date'),
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
    {
      key: 'actions',
      label: t('actions'),
      render: (value: any, report: ReportWithUser) => (
        <div className="flex space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleStatusUpdate(report.id, 'resolved')}
            disabled={report.status === 'resolved' || updateStatusMutation.isPending}
            data-testid={`button-resolve-${report.id}`}
          >
            <Check className="h-4 w-4 text-green-500" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleStatusUpdate(report.id, 'rejected')}
            disabled={report.status === 'rejected' || updateStatusMutation.isPending}
            data-testid={`button-reject-${report.id}`}
          >
            <X className="h-4 w-4 text-red-500" />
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
        { value: 'pending', label: t('pending') },
        { value: 'resolved', label: t('resolved') },
        { value: 'rejected', label: t('rejected') },
      ],
    },
    {
      key: 'category',
      label: t('category'),
      type: 'select' as const,
      options: [
        { value: 'technical', label: t('technical') },
        { value: 'service', label: t('service') },
        { value: 'billing', label: t('billing') },
      ],
    },
    {
      key: 'dateFrom',
      label: t('dateFrom'),
      type: 'date' as const,
    },
    {
      key: 'dateTo',
      label: t('dateTo'),
      type: 'date' as const,
    },
  ];

  return (
    <DashboardLayout title={t('reportsManagement')}>
      <div className="p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h2 className="text-xl font-semibold text-slate-800" data-testid="text-page-title">
            {t('reportsManagement')}
          </h2>
        </div>

        <DataTable
          data={filteredReports}
          columns={columns}
          filters={tableFilters}
          searchable
          searchPlaceholder="Search reports by subject, user, or description..."
          onFilterChange={setFilters}
        />
      </div>
    </DashboardLayout>
  );
}
