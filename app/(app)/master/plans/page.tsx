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
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Download, Dot, Loader2 } from "lucide-react";
import { planApi } from "@/lib/api";
import { ActionMenu } from "@/components/action-menu";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { exportData } from "@/lib/export-utils";
import { toast } from "@/hooks/use-toast";
import type { Plan } from "@/lib/types";

export default function PlanManagementPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [filteredPlans, setFilteredPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [formData, setFormData] = useState({
    hsnSac: "",
    name: "",
    account: "",
    details: "",
    duration: "",
    appointmentCount: 0,
    emergencyCount: 0,
  });
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    loadPlans();
  }, []);

  useEffect(() => {
    let filtered = [...plans];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.account.toLowerCase().includes(query) ||
        p.details.toLowerCase().includes(query)
      );
    }
    
    setFilteredPlans(filtered);
  }, [plans, searchQuery]);

  const loadPlans = async () => {
    try {
      setLoading(true);
      const data = await planApi.getAll({ search: searchQuery });
      setPlans(data);
      setFilteredPlans(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load plans",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    try {
      setActionLoading(true);
      const newPlan = await planApi.create({
        hsnSac: formData.hsnSac,
        name: formData.name,
        account: formData.account,
        details: formData.details,
        duration: formData.duration,
        appointmentCount: formData.appointmentCount,
        emergencyCount: formData.emergencyCount,
        status: 'Active',
      });
      
      setPlans([...plans, newPlan]);
      setIsAddDialogOpen(false);
      resetForm();
      toast({
        title: "Success",
        description: "Plan added successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add plan",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!selectedPlan) return;
    
    try {
      setActionLoading(true);
      const updated = await planApi.update(selectedPlan.id, {
        hsnSac: formData.hsnSac,
        name: formData.name,
        account: formData.account,
        details: formData.details,
        duration: formData.duration,
        appointmentCount: formData.appointmentCount,
        emergencyCount: formData.emergencyCount,
      } as Partial<Plan>);
      
      setPlans(plans.map(p => p.id === updated.id ? updated : p));
      setIsEditDialogOpen(false);
      resetForm();
      toast({
        title: "Success",
        description: "Plan updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update plan",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleStatus = async (plan: Plan) => {
    try {
      setActionLoading(true);
      const updated = await planApi.toggleStatus(plan.id);
      setPlans(plans.map(p => p.id === updated.id ? updated : p));
      toast({
        title: "Success",
        description: `Plan ${updated.status === 'Active' ? 'activated' : 'deactivated'} successfully`,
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

  const handleDelete = async () => {
    if (!selectedPlan) return;
    
    try {
      setActionLoading(true);
      await planApi.delete(selectedPlan.id, false);
      setPlans(plans.filter(p => p.id !== selectedPlan.id));
      setIsDeleteDialogOpen(false);
      toast({
        title: "Success",
        description: "Plan deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete plan",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleExport = () => {
    exportData(filteredPlans, { format: 'csv', filename: 'plans' });
    toast({
      title: "Success",
      description: "Data exported successfully",
    });
  };

  const resetForm = () => {
    setFormData({
      hsnSac: "",
      name: "",
      account: "",
      details: "",
      duration: "",
      appointmentCount: 0,
      emergencyCount: 0,
    });
    setSelectedPlan(null);
  };

  const openEditDialog = (plan: Plan) => {
    setSelectedPlan(plan);
    setFormData({
      hsnSac: plan.hsnSac,
      name: plan.name,
      account: plan.account,
      details: plan.details,
      duration: plan.duration,
      appointmentCount: plan.appointmentCount,
      emergencyCount: plan.emergencyCount,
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
        <h1 className="text-2xl font-bold tracking-tight">Plan Management</h1>
        <Button onClick={() => setIsAddDialogOpen(true)}>Add Plan</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Manage Plans</CardTitle>
          <CardDescription>View, edit, and manage service plans.</CardDescription>
          <div className="flex justify-between items-center pt-4">
            <div className="flex gap-2">
              <Input 
                placeholder="Filter by plan name..." 
                className="max-w-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button variant="outline" onClick={loadPlans} disabled={actionLoading}>
                Filter
              </Button>
            </div>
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
                <TableHead>Status</TableHead>
                <TableHead>Plan Name</TableHead>
                <TableHead>Account</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Appt. Count</TableHead>
                <TableHead>Emerg. Count</TableHead>
                <TableHead>HSN/SAC</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPlans.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center text-muted-foreground">
                    No plans found
                  </TableCell>
                </TableRow>
              ) : (
                filteredPlans.map((plan) => (
                  <TableRow key={plan.id}>
                    <TableCell>
                      <div className="flex items-center">
                        <Dot className={plan.status === 'Active' ? 'text-green-500' : 'text-red-500'} />
                        {plan.status}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{plan.name}</TableCell>
                    <TableCell>{plan.account}</TableCell>
                    <TableCell className="text-muted-foreground max-w-xs truncate">{plan.details}</TableCell>
                    <TableCell>{plan.duration}</TableCell>
                    <TableCell className="text-center">{plan.appointmentCount}</TableCell>
                    <TableCell className="text-center">{plan.emergencyCount}</TableCell>
                    <TableCell>{plan.hsnSac}</TableCell>
                    <TableCell>
                      <ActionMenu
                        onView={() => {
                          setSelectedPlan(plan);
                          toast({
                            title: "Plan Details",
                            description: `Viewing plan ${plan.name}`,
                          });
                        }}
                        onEdit={() => openEditDialog(plan)}
                        onToggleStatus={() => handleToggleStatus(plan)}
                        onDelete={() => {
                          setSelectedPlan(plan);
                          setIsDeleteDialogOpen(true);
                        }}
                        showToggleStatus={true}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Plan Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Plan</DialogTitle>
            <DialogDescription>Enter plan details below.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="hsn">HSN/SAC</Label>
              <Select value={formData.hsnSac} onValueChange={(value) => setFormData({ ...formData, hsnSac: value })}>
                <SelectTrigger id="hsn">
                  <SelectValue placeholder="Select HSN/SAC" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="998729">998729 - Maintenance and Repair Services</SelectItem>
                  <SelectItem value="998739">998739 - Other Technical Services</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="plan-name">Plan Name</Label>
              <Input
                id="plan-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Basic Care"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="account">Account</Label>
              <Input
                id="account"
                value={formData.account}
                onChange={(e) => setFormData({ ...formData, account: e.target.value })}
                placeholder="e.g., Individual"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="duration">Duration</Label>
              <Input
                id="duration"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="e.g., 1 Year"
              />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="details">Details</Label>
              <Textarea
                id="details"
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                placeholder="Enter plan details"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="appointment-count">Appointment Count</Label>
              <Input
                id="appointment-count"
                type="number"
                value={formData.appointmentCount}
                onChange={(e) => setFormData({ ...formData, appointmentCount: parseInt(e.target.value) || 0 })}
                placeholder="e.g., 4"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="emergency-count">Emergency Count</Label>
              <Input
                id="emergency-count"
                type="number"
                value={formData.emergencyCount}
                onChange={(e) => setFormData({ ...formData, emergencyCount: parseInt(e.target.value) || 0 })}
                placeholder="e.g., 1"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAdd} disabled={actionLoading}>
              {actionLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Add Plan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Plan Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Plan</DialogTitle>
            <DialogDescription>Update plan details below.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-hsn">HSN/SAC</Label>
              <Select value={formData.hsnSac} onValueChange={(value) => setFormData({ ...formData, hsnSac: value })}>
                <SelectTrigger id="edit-hsn">
                  <SelectValue placeholder="Select HSN/SAC" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="998729">998729 - Maintenance and Repair Services</SelectItem>
                  <SelectItem value="998739">998739 - Other Technical Services</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-plan-name">Plan Name</Label>
              <Input
                id="edit-plan-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-account">Account</Label>
              <Input
                id="edit-account"
                value={formData.account}
                onChange={(e) => setFormData({ ...formData, account: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-duration">Duration</Label>
              <Input
                id="edit-duration"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="edit-details">Details</Label>
              <Textarea
                id="edit-details"
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-appointment-count">Appointment Count</Label>
              <Input
                id="edit-appointment-count"
                type="number"
                value={formData.appointmentCount}
                onChange={(e) => setFormData({ ...formData, appointmentCount: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-emergency-count">Emergency Count</Label>
              <Input
                id="edit-emergency-count"
                type="number"
                value={formData.emergencyCount}
                onChange={(e) => setFormData({ ...formData, emergencyCount: parseInt(e.target.value) || 0 })}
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

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Plan"
        description={`Are you sure you want to delete ${selectedPlan?.name}? This action can be undone.`}
        confirmText="Delete"
        variant="destructive"
        onConfirm={handleDelete}
      />
    </div>
  );
}
