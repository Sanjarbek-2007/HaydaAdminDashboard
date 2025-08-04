import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { DashboardLayout } from "./dashboard";
import { DataTable } from "@/components/ui/data-table";
import { CarForm } from "@/components/forms/car-form";
// import { CarMap } from "@/components/map/car-map";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { getAuthHeaders } from "@/lib/auth";
import { type Car, type InsertCar } from "@shared/schema";
import { Plus, Map, Eye, Edit, Trash2 } from "lucide-react";

export default function Cars() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [deletingCar, setDeletingCar] = useState<Car | null>(null);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const { data: cars = [], isLoading } = useQuery({
    queryKey: ['/api/cars'],
    queryFn: async ({ queryKey }) => {
      const response = await fetch(queryKey[0], {
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error('Failed to fetch cars');
      return response.json();
    },
  });

  const createCarMutation = useMutation({
    mutationFn: async (data: InsertCar) => {
      return apiRequest('POST', '/api/cars', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cars'] });
      setShowForm(false);
      setEditingCar(null);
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

  const updateCarMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertCar> }) => {
      return apiRequest('PUT', `/api/cars/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cars'] });
      setShowForm(false);
      setEditingCar(null);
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

  const deleteCarMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest('DELETE', `/api/cars/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cars'] });
      setDeletingCar(null);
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

  const handleSubmit = async (data: InsertCar) => {
    if (editingCar) {
      await updateCarMutation.mutateAsync({ id: editingCar.id, data });
    } else {
      await createCarMutation.mutateAsync(data);
    }
  };

  const handleEdit = (car: Car) => {
    setEditingCar(car);
    setShowForm(true);
  };

  const handleDelete = (car: Car) => {
    setDeletingCar(car);
  };

  const confirmDelete = async () => {
    if (deletingCar) {
      await deleteCarMutation.mutateAsync(deletingCar.id);
    }
  };

  // Filter cars based on current filters
  const filteredCars = cars.filter((car: Car) => {
    if (filters.status && car.status !== filters.status) return false;
    if (filters.model && !car.model.toLowerCase().includes(filters.model.toLowerCase())) return false;
    if (filters.plateNumber && !car.plateNumber.toLowerCase().includes(filters.plateNumber.toLowerCase())) return false;
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      return (
        car.make.toLowerCase().includes(searchTerm) ||
        car.model.toLowerCase().includes(searchTerm) ||
        car.plateNumber.toLowerCase().includes(searchTerm) ||
        car.location?.toLowerCase().includes(searchTerm)
      );
    }
    return true;
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      active: "default",
      inactive: "destructive",
      maintenance: "secondary",
    };

    return (
      <Badge variant={variants[status] || "outline"} data-testid={`badge-status-${status}`}>
        {t(status)}
      </Badge>
    );
  };

  const columns = [
    {
      key: 'id',
      label: t('carId'),
      render: (value: string) => `#${value.slice(-6)}`,
    },
    {
      key: 'make',
      label: t('model'),
      render: (value: string, car: Car) => (
        <div>
          <div className="font-medium text-slate-800" data-testid={`text-model-${car.id}`}>
            {car.make} {car.model}
          </div>
          <div className="text-sm text-slate-500">{car.year}</div>
        </div>
      ),
    },
    {
      key: 'plateNumber',
      label: t('plateNumber'),
      render: (value: string) => (
        <span className="font-mono text-sm" data-testid={`text-plate-${value}`}>{value}</span>
      ),
    },
    {
      key: 'status',
      label: t('status'),
      render: (value: string) => getStatusBadge(value),
    },
    {
      key: 'location',
      label: t('location'),
      render: (value: string) => value || '-',
    },
    {
      key: 'actions',
      label: t('actions'),
      render: (value: any, car: Car) => (
        <div className="flex space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEdit(car)}
            data-testid={`button-edit-${car.id}`}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDelete(car)}
            data-testid={`button-delete-${car.id}`}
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
        { value: 'maintenance', label: t('maintenance') },
      ],
    },
    {
      key: 'model',
      label: t('model'),
      type: 'text' as const,
    },
    {
      key: 'plateNumber',
      label: t('plateNumber'),
      type: 'text' as const,
    },
  ];

  return (
    <DashboardLayout title={t('carsManagement')}>
      <div className="p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h2 className="text-xl font-semibold text-slate-800" data-testid="text-page-title">
            {t('carsManagement')}
          </h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              onClick={() => setShowMap(!showMap)}
              data-testid="button-toggle-map"
            >
              <Map className="mr-2 h-4 w-4" />
              {showMap ? t('hideMap') : t('viewOnMap')}
            </Button>
            <Button
              onClick={() => {
                setEditingCar(null);
                setShowForm(true);
              }}
              data-testid="button-add-car"
            >
              <Plus className="mr-2 h-4 w-4" />
              {t('addNewCar')}
            </Button>
          </div>
        </div>

        {showMap && (
          <div className="bg-white rounded-lg shadow-sm border p-4">
            <h3 className="text-lg font-medium text-slate-800 mb-4">
              {t('realTimeCarLocations')}
            </h3>
            <div className="h-96 bg-slate-100 rounded-lg flex items-center justify-center">
              <p className="text-slate-600">Map component will be available once Leaflet is installed</p>
            </div>
          </div>
        )}

        <DataTable
          data={filteredCars}
          columns={columns}
          filters={tableFilters}
          searchable
          searchPlaceholder="Search cars..."
          onFilterChange={setFilters}
        />

        <CarForm
          open={showForm}
          onOpenChange={setShowForm}
          onSubmit={handleSubmit}
          car={editingCar}
          isLoading={createCarMutation.isPending || updateCarMutation.isPending}
        />

        <ConfirmationDialog
          open={!!deletingCar}
          onOpenChange={() => setDeletingCar(null)}
          title={t('confirmDelete')}
          description={`Are you sure you want to delete ${deletingCar?.make} ${deletingCar?.model} (${deletingCar?.plateNumber})?`}
          onConfirm={confirmDelete}
          isLoading={deleteCarMutation.isPending}
        />
      </div>
    </DashboardLayout>
  );
}
