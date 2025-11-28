"use client"

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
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
import { Label } from "@/components/ui/label";
import { Download, Plus, Loader2 } from "lucide-react";
import { customerApi, assignRider } from "@/lib/api";
import { ActionMenu } from "@/components/action-menu";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { exportData } from "@/lib/export-utils";
import { toast } from "@/hooks/use-toast";
import type { Customer } from "@/lib/types";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isRestoreDialogOpen, setIsRestoreDialogOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    society: "",
    pincode: "",
    date: "",
  });
  const [actionLoading, setActionLoading] = useState(false);

  // Fetch customers
  useEffect(() => {
    loadCustomers();
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = [...customers];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(c => 
        c.customerDetails.name.toLowerCase().includes(query) ||
        c.customerDetails.email.toLowerCase().includes(query) ||
        c.customerDetails.phone.includes(query)
      );
    }
    
    if (statusFilter) {
      filtered = filtered.filter(c => c.status === statusFilter);
    }
    
    setFilteredCustomers(filtered);
  }, [customers, searchQuery, statusFilter]);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const data = await customerApi.getAll({ search: searchQuery, status: statusFilter });
      setCustomers(data);
      setFilteredCustomers(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load customers",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    try {
      setActionLoading(true);
      const newCustomer = await customerApi.create({
        status: 'Active',
        accountStatus: 'Unblocked',
        customerDetails: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
        },
        vehicleCount: 0,
        address: {
          society: formData.society,
          pincode: formData.pincode,
          date: formData.date || new Date().toISOString().split('T')[0],
        },
        membershipCount: 0,
        emergencyCount: 0,
        appointmentCount: 0,
        createdDate: new Date().toISOString().split('T')[0],
      });
      
      setCustomers([...customers, newCustomer]);
      setIsAddDialogOpen(false);
      resetForm();
      toast({
        title: "Success",
        description: "Customer added successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add customer",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!selectedCustomer) return;
    
    try {
      setActionLoading(true);
      const updated = await customerApi.update(selectedCustomer.id, {
        customerDetails: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
        },
        address: {
          society: formData.society,
          pincode: formData.pincode,
          date: formData.date,
        },
      } as Partial<Customer>);
      
      setCustomers(customers.map(c => c.id === updated.id ? updated : c));
      setIsEditDialogOpen(false);
      resetForm();
      toast({
        title: "Success",
        description: "Customer updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update customer",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedCustomer) return;
    
    try {
      setActionLoading(true);
      await customerApi.delete(selectedCustomer.id, false);
      setCustomers(customers.filter(c => c.id !== selectedCustomer.id));
      setIsDeleteDialogOpen(false);
      toast({
        title: "Success",
        description: "Customer deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete customer",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleStatus = async (customer: Customer) => {
    try {
      setActionLoading(true);
      const updated = await customerApi.toggleStatus(customer.id);
      setCustomers(customers.map(c => c.id === updated.id ? updated : c));
      toast({
        title: "Success",
        description: `Customer ${updated.status === 'Active' ? 'activated' : 'deactivated'} successfully`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to toggle status",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleAssignRider = async (riderId: string) => {
    if (!selectedCustomer) return;
    
    try {
      setActionLoading(true);
      const updated = await assignRider('customer', selectedCustomer.id, riderId);
      setCustomers(customers.map(c => c.id === updated.id ? updated : c));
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
    exportData(filteredCustomers, { format: 'csv', filename: 'customers' });
    toast({
      title: "Success",
      description: "Data exported successfully",
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      society: "",
      pincode: "",
      date: "",
    });
    setSelectedCustomer(null);
  };

  const openEditDialog = (customer: Customer) => {
    setSelectedCustomer(customer);
    setFormData({
      name: customer.customerDetails.name,
      email: customer.customerDetails.email,
      phone: customer.customerDetails.phone,
      society: customer.address.society,
      pincode: customer.address.pincode,
      date: customer.address.date,
    });
    setIsEditDialogOpen(true);
  };

  const openAssignDialog = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsAssignDialogOpen(true);
  };

  const openDeleteDialog = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsDeleteDialogOpen(true);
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
        <h1 className="text-2xl font-bold tracking-tight">Customer Management</h1>
        <div className="flex items-center gap-2">
          <span className="text-accent font-bold">[</span>
          <Button 
            variant="ghost" 
            className="text-accent hover:text-accent hover:bg-accent/10"
            onClick={handleExport}
            disabled={actionLoading}
          >
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <span className="text-accent font-bold">]</span>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Filter customers by various criteria.</CardDescription>
          <div className="flex flex-wrap items-end gap-4 pt-4">
            <Input 
              placeholder="Search by name, email, phone..." 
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
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={loadCustomers} disabled={actionLoading}>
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
                <TableHead>Assign Rider Name</TableHead>
                <TableHead>Customer Details</TableHead>
                <TableHead>Vehicle Count</TableHead>
                <TableHead>Society/Pincode/Date</TableHead>
                <TableHead>Membership</TableHead>
                <TableHead>Appointment</TableHead>
                <TableHead>Created Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center text-muted-foreground">
                    No customers found
                  </TableCell>
                </TableRow>
              ) : (
                filteredCustomers.map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell>
                      <ActionMenu
                        onView={() => {
                          setSelectedCustomer(customer);
                          toast({
                            title: "Customer Details",
                            description: `Viewing ${customer.customerDetails.name}`,
                          });
                        }}
                        onEdit={() => openEditDialog(customer)}
                        onAssignRider={() => openAssignDialog(customer)}
                        onToggleStatus={() => handleToggleStatus(customer)}
                        onDelete={() => openDeleteDialog(customer)}
                        showAssignRider={true}
                        showToggleStatus={true}
                      />
                    </TableCell>
                    <TableCell>
                      <Badge variant={customer.status === 'Active' ? 'default' : 'secondary'}>
                        {customer.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {customer.assignedRider ? (
                        <span className="text-destructive font-mono text-xs">
                          [{customer.assignedRider}]
                        </span>
                      ) : (
                        <span className="text-muted-foreground text-xs">N/A</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{customer.customerDetails.name}</div>
                      <div className="text-sm text-muted-foreground">{customer.customerDetails.email}</div>
                      <div className="text-sm text-muted-foreground">{customer.customerDetails.phone}</div>
                    </TableCell>
                    <TableCell className="text-center">{customer.vehicleCount}</TableCell>
                    <TableCell>
                      <div className="font-medium">{customer.address.society}</div>
                      <div className="text-sm text-muted-foreground">{customer.address.pincode}</div>
                      <div className="text-sm text-muted-foreground">{customer.address.date}</div>
                    </TableCell>
                    <TableCell className="text-center">{customer.membershipCount}</TableCell>
                    <TableCell className="text-center">{customer.appointmentCount}</TableCell>
                    <TableCell>{customer.createdDate}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Customer Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Customer</DialogTitle>
            <DialogDescription>Enter customer details below.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter customer name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter email"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Enter phone number"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="society">Society</Label>
              <Input
                id="society"
                value={formData.society}
                onChange={(e) => setFormData({ ...formData, society: e.target.value })}
                placeholder="Enter society name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="pincode">Pincode</Label>
              <Input
                id="pincode"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                placeholder="Enter pincode"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAdd} disabled={actionLoading}>
              {actionLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Add Customer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Customer Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Customer</DialogTitle>
            <DialogDescription>Update customer details below.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Name</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-email">Email</Label>
              <Input
                id="edit-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-phone">Phone</Label>
              <Input
                id="edit-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-society">Society</Label>
              <Input
                id="edit-society"
                value={formData.society}
                onChange={(e) => setFormData({ ...formData, society: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-pincode">Pincode</Label>
              <Input
                id="edit-pincode"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
              />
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
            <DialogDescription>Select a rider to assign to this customer.</DialogDescription>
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

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Customer"
        description={`Are you sure you want to delete ${selectedCustomer?.customerDetails.name}? This action can be undone.`}
        confirmText="Delete"
        variant="destructive"
        onConfirm={handleDelete}
      />
    </div>
  );
}
