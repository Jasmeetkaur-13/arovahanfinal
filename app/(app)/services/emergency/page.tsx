"use client"

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Download, Loader2 } from "lucide-react";
import { emergencyServiceApi, updateEmergencyStatus } from "@/lib/api";
import { ActionMenu } from "@/components/action-menu";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { exportData } from "@/lib/export-utils";
import { toast } from "@/hooks/use-toast";
import type { EmergencyService } from "@/lib/types";

export default function EmergencyServicesPage() {
  const [services, setServices] = useState<EmergencyService[]>([]);
  const [filteredServices, setFilteredServices] = useState<EmergencyService[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [isUpdateStatusDialogOpen, setIsUpdateStatusDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<EmergencyService | null>(null);
  const [newStatus, setNewStatus] = useState<'Pending' | 'In-Progress' | 'Completed'>('Pending');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    loadServices();
  }, []);

  useEffect(() => {
    let filtered = [...services];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(s => 
        s.customer.name.toLowerCase().includes(query) ||
        s.customer.phone.includes(query) ||
        s.service.toLowerCase().includes(query) ||
        s.serviceType.toLowerCase().includes(query)
      );
    }
    
    if (statusFilter) {
      filtered = filtered.filter(s => s.status === statusFilter);
    }
    
    setFilteredServices(filtered);
  }, [services, searchQuery, statusFilter]);

  const loadServices = async () => {
    try {
      setLoading(true);
      const data = await emergencyServiceApi.getAll({ search: searchQuery, status: statusFilter });
      setServices(data);
      setFilteredServices(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load emergency services",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async () => {
    if (!selectedService) return;
    
    try {
      setActionLoading(true);
      const updated = await updateEmergencyStatus(selectedService.id, newStatus);
      setServices(services.map(s => s.id === updated.id ? updated : s));
      setIsUpdateStatusDialogOpen(false);
      toast({
        title: "Success",
        description: "Status updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update status",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedService) return;
    
    try {
      setActionLoading(true);
      await emergencyServiceApi.delete(selectedService.id, false);
      setServices(services.filter(s => s.id !== selectedService.id));
      setIsDeleteDialogOpen(false);
      toast({
        title: "Success",
        description: "Emergency service deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete emergency service",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleExport = () => {
    exportData(filteredServices, { format: 'csv', filename: 'emergency-services' });
    toast({
      title: "Success",
      description: "Data exported successfully",
    });
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Emergency Service Listing</h1>
        <Button variant="outline" onClick={handleExport} disabled={actionLoading}>
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Emergency Requests</CardTitle>
          <CardDescription>Manage and view all emergency service requests.</CardDescription>
          <div className="flex flex-wrap items-end gap-4 pt-4">
            <Input 
              placeholder="Search emergency services..." 
              className="max-w-xs"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Select value={statusFilter || "all"} onValueChange={(value) => setStatusFilter(value === "all" ? "" : value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="In-Progress">In-Progress</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={loadServices} disabled={actionLoading}>
              Apply Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Action</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Service Type</TableHead>
                <TableHead>Customer Details</TableHead>
                <TableHead>Rider Name</TableHead>
                <TableHead>Created Date/Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredServices.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground">
                    No emergency services found
                  </TableCell>
                </TableRow>
              ) : (
                filteredServices.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell>
                      <ActionMenu
                        onView={() => {
                          setSelectedService(service);
                          toast({
                            title: "Emergency Service Details",
                            description: `Viewing service ${service.id}`,
                          });
                        }}
                        onEdit={() => {
                          setSelectedService(service);
                          setIsUpdateStatusDialogOpen(true);
                          setNewStatus(service.status);
                        }}
                        onDelete={() => {
                          setSelectedService(service);
                          setIsDeleteDialogOpen(true);
                        }}
                        showEdit={false}
                      />
                    </TableCell>
                    <TableCell>
                      <Badge variant={service.status === 'Completed' ? 'default' : service.status === 'In-Progress' ? 'secondary' : 'destructive'}>
                        {service.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{service.service}</TableCell>
                    <TableCell>{service.serviceType}</TableCell>
                    <TableCell>
                      <div className="font-medium">{service.customer.name}</div>
                      <div className="text-sm text-muted-foreground">{service.customer.phone}</div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{service.rider.name}</div>
                        <div className="text-sm text-muted-foreground">{service.rider.phone}</div>
                      </div>
                    </TableCell>
                    <TableCell>{service.dateTime}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Update Status Dialog */}
      <Dialog open={isUpdateStatusDialogOpen} onOpenChange={setIsUpdateStatusDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Status</DialogTitle>
            <DialogDescription>Update the status of this emergency service.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Select value={newStatus} onValueChange={(value: any) => setNewStatus(value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="In-Progress">In-Progress</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUpdateStatusDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateStatus} disabled={actionLoading}>
              {actionLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Update Status
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Emergency Service"
        description={`Are you sure you want to delete this emergency service? This action can be undone.`}
        confirmText="Delete"
        variant="destructive"
        onConfirm={handleDelete}
      />
    </div>
  );
}
