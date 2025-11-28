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
import { Label } from "@/components/ui/label";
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
import { appointmentApi, assignRider, cancelAppointment } from "@/lib/api";
import { ActionMenu } from "@/components/action-menu";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { exportData } from "@/lib/export-utils";
import { toast } from "@/hooks/use-toast";
import type { Appointment } from "@/lib/types";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    service: "",
    date: "",
    time: "",
    vehicle: "",
  });
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    loadAppointments();
  }, []);

  useEffect(() => {
    let filtered = [...appointments];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(a => 
        a.customer.name.toLowerCase().includes(query) ||
        a.customer.phone.includes(query) ||
        a.service.toLowerCase().includes(query) ||
        a.vehicle.toLowerCase().includes(query)
      );
    }
    
    if (statusFilter) {
      filtered = filtered.filter(a => a.status === statusFilter);
    }
    
    setFilteredAppointments(filtered);
  }, [appointments, searchQuery, statusFilter]);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      const data = await appointmentApi.getAll({ search: searchQuery, status: statusFilter });
      setAppointments(data);
      setFilteredAppointments(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load appointments",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    try {
      setActionLoading(true);
      const newAppointment = await appointmentApi.create({
        customer: {
          name: formData.customerName,
          phone: formData.customerPhone,
        },
        service: formData.service,
        status: 'Pending',
        date: formData.date,
        time: formData.time,
        vehicle: formData.vehicle,
      });
      
      setAppointments([...appointments, newAppointment]);
      setIsAddDialogOpen(false);
      resetForm();
      toast({
        title: "Success",
        description: "Appointment added successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add appointment",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!selectedAppointment) return;
    
    try {
      setActionLoading(true);
      const updated = await appointmentApi.update(selectedAppointment.id, {
        customer: {
          name: formData.customerName,
          phone: formData.customerPhone,
        },
        service: formData.service,
        date: formData.date,
        time: formData.time,
        vehicle: formData.vehicle,
      } as Partial<Appointment>);
      
      setAppointments(appointments.map(a => a.id === updated.id ? updated : a));
      setIsEditDialogOpen(false);
      resetForm();
      toast({
        title: "Success",
        description: "Appointment updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update appointment",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!selectedAppointment) return;
    
    try {
      setActionLoading(true);
      const updated = await cancelAppointment(selectedAppointment.id);
      setAppointments(appointments.map(a => a.id === updated.id ? updated : a));
      setIsCancelDialogOpen(false);
      toast({
        title: "Success",
        description: "Appointment cancelled successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to cancel appointment",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedAppointment) return;
    
    try {
      setActionLoading(true);
      await appointmentApi.delete(selectedAppointment.id, false);
      setAppointments(appointments.filter(a => a.id !== selectedAppointment.id));
      setIsDeleteDialogOpen(false);
      toast({
        title: "Success",
        description: "Appointment deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete appointment",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleAssignRider = async (riderId: string) => {
    if (!selectedAppointment) return;
    
    try {
      setActionLoading(true);
      const updated = await assignRider('appointment', selectedAppointment.id, riderId);
      setAppointments(appointments.map(a => a.id === updated.id ? updated : a));
      setIsAssignDialogOpen(false);
      toast({
        title: "Success",
        description: "Rider assigned successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to assign rider",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleExport = () => {
    exportData(filteredAppointments, { format: 'csv', filename: 'appointments' });
    toast({
      title: "Success",
      description: "Data exported successfully",
    });
  };

  const resetForm = () => {
    setFormData({
      customerName: "",
      customerPhone: "",
      service: "",
      date: "",
      time: "",
      vehicle: "",
    });
    setSelectedAppointment(null);
  };

  const openEditDialog = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setFormData({
      customerName: appointment.customer.name,
      customerPhone: appointment.customer.phone,
      service: appointment.service,
      date: appointment.date,
      time: appointment.time,
      vehicle: appointment.vehicle,
    });
    setIsEditDialogOpen(true);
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
        <h1 className="text-2xl font-bold tracking-tight">Appointment Service Listing</h1>
        <Button onClick={() => setIsAddDialogOpen(true)}>Add Appointment</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Appointments</CardTitle>
          <CardDescription>Manage and view all scheduled appointments.</CardDescription>
          <div className="flex flex-wrap items-end gap-4 pt-4">
            <Input 
              placeholder="Search appointments..." 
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
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={loadAppointments} disabled={actionLoading}>
              Apply Filters
            </Button>
            <Button variant="outline" onClick={handleExport} disabled={actionLoading}>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Action</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Service Details</TableHead>
                <TableHead>Customer Details</TableHead>
                <TableHead>Rider Name</TableHead>
                <TableHead>Date & Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAppointments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground">
                    No appointments found
                  </TableCell>
                </TableRow>
              ) : (
                filteredAppointments.map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell>
                      <ActionMenu
                        onView={() => {
                          setSelectedAppointment(appointment);
                          toast({
                            title: "Appointment Details",
                            description: `Viewing appointment ${appointment.id}`,
                          });
                        }}
                        onEdit={() => openEditDialog(appointment)}
                        onAssignRider={() => {
                          setSelectedAppointment(appointment);
                          setIsAssignDialogOpen(true);
                        }}
                        onCancel={() => {
                          setSelectedAppointment(appointment);
                          setIsCancelDialogOpen(true);
                        }}
                        onDelete={() => {
                          setSelectedAppointment(appointment);
                          setIsDeleteDialogOpen(true);
                        }}
                        showAssignRider={true}
                        showCancel={true}
                      />
                    </TableCell>
                    <TableCell>
                      <Badge variant={appointment.status === 'Completed' ? 'default' : appointment.status === 'Pending' ? 'secondary' : 'destructive'}>
                        {appointment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{appointment.service}</div>
                      <div className="text-sm text-muted-foreground">{appointment.vehicle}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{appointment.customer.name}</div>
                      <div className="text-sm text-muted-foreground">{appointment.customer.phone}</div>
                    </TableCell>
                    <TableCell>
                      {appointment.rider ? (
                        <div>
                          <div className="font-medium">{appointment.rider.name}</div>
                          <div className="text-sm text-muted-foreground">{appointment.rider.phone}</div>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">Not Assigned</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div>{appointment.date}</div>
                      <div className="text-sm text-muted-foreground">{appointment.time}</div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Appointment Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Appointment</DialogTitle>
            <DialogDescription>Enter appointment details below.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="customer-name">Customer Name</Label>
              <Input
                id="customer-name"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                placeholder="Enter customer name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="customer-phone">Customer Phone</Label>
              <Input
                id="customer-phone"
                type="tel"
                value={formData.customerPhone}
                onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                placeholder="Enter phone number"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="service">Service</Label>
              <Input
                id="service"
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                placeholder="Enter service type"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="vehicle">Vehicle</Label>
              <Input
                id="vehicle"
                value={formData.vehicle}
                onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                placeholder="Enter vehicle number"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="time">Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAdd} disabled={actionLoading}>
              {actionLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Add Appointment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Appointment Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Appointment</DialogTitle>
            <DialogDescription>Update appointment details below.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-customer-name">Customer Name</Label>
              <Input
                id="edit-customer-name"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-customer-phone">Customer Phone</Label>
              <Input
                id="edit-customer-phone"
                type="tel"
                value={formData.customerPhone}
                onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-service">Service</Label>
              <Input
                id="edit-service"
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-vehicle">Vehicle</Label>
              <Input
                id="edit-vehicle"
                value={formData.vehicle}
                onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-date">Date</Label>
                <Input
                  id="edit-date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-time">Time</Label>
                <Input
                  id="edit-time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEdit} disabled={actionLoading}>
              {actionLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign Rider Dialog */}
      <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Rider</DialogTitle>
            <DialogDescription>Select a rider to assign to this appointment.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Select onValueChange={handleAssignRider}>
              <SelectTrigger>
                <SelectValue placeholder="Select a rider" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="RDR01">Sanjay Patil</SelectItem>
                <SelectItem value="RDR02">Vijay Kumar</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAssignDialogOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel Confirmation Dialog */}
      <ConfirmationDialog
        open={isCancelDialogOpen}
        onOpenChange={setIsCancelDialogOpen}
        title="Cancel Appointment"
        description="Are you sure you want to cancel this appointment?"
        confirmText="Cancel Appointment"
        variant="destructive"
        onConfirm={handleCancel}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Appointment"
        description={`Are you sure you want to delete this appointment? This action can be undone.`}
        confirmText="Delete"
        variant="destructive"
        onConfirm={handleDelete}
      />
    </div>
  );
}
