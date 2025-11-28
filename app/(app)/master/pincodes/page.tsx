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
import { pincodeApi } from "@/lib/api";
import { ActionMenu } from "@/components/action-menu";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { exportData } from "@/lib/export-utils";
import { toast } from "@/hooks/use-toast";
import type { Pincode } from "@/lib/types";

export default function PincodeManagementPage() {
  const [pincodes, setPincodes] = useState<Pincode[]>([]);
  const [filteredPincodes, setFilteredPincodes] = useState<Pincode[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedPincode, setSelectedPincode] = useState<Pincode | null>(null);
  const [formData, setFormData] = useState({
    pincode: "",
    city: "",
    state: "",
    status: "Active" as "Active" | "Inactive",
  });
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    loadPincodes();
  }, []);

  useEffect(() => {
    let filtered = [...pincodes];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.pincode.includes(query) ||
        p.city.toLowerCase().includes(query) ||
        p.state.toLowerCase().includes(query)
      );
    }
    
    setFilteredPincodes(filtered);
  }, [pincodes, searchQuery]);

  const loadPincodes = async () => {
    try {
      setLoading(true);
      const data = await pincodeApi.getAll({ search: searchQuery });
      setPincodes(data);
      setFilteredPincodes(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load pincodes",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    try {
      setActionLoading(true);
      const newPincode = await pincodeApi.create({
        pincode: formData.pincode,
        city: formData.city,
        state: formData.state,
        status: formData.status,
        date: new Date().toISOString().split('T')[0],
      });
      
      setPincodes([...pincodes, newPincode]);
      setIsAddDialogOpen(false);
      resetForm();
      toast({
        title: "Success",
        description: "Pincode added successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add pincode",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!selectedPincode) return;
    
    try {
      setActionLoading(true);
      const updated = await pincodeApi.update(selectedPincode.id, {
        pincode: formData.pincode,
        city: formData.city,
        state: formData.state,
        status: formData.status,
      } as Partial<Pincode>);
      
      setPincodes(pincodes.map(p => p.id === updated.id ? updated : p));
      setIsEditDialogOpen(false);
      resetForm();
      toast({
        title: "Success",
        description: "Pincode updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update pincode",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleStatus = async (pincode: Pincode) => {
    try {
      setActionLoading(true);
      const updated = await pincodeApi.toggleStatus(pincode.id);
      setPincodes(pincodes.map(p => p.id === updated.id ? updated : p));
      toast({
        title: "Success",
        description: `Pincode ${updated.status === 'Active' ? 'activated' : 'deactivated'} successfully`,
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
    if (!selectedPincode) return;
    
    try {
      setActionLoading(true);
      await pincodeApi.delete(selectedPincode.id, false);
      setPincodes(pincodes.filter(p => p.id !== selectedPincode.id));
      setIsDeleteDialogOpen(false);
      toast({
        title: "Success",
        description: "Pincode deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete pincode",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleExport = () => {
    exportData(filteredPincodes, { format: 'csv', filename: 'pincodes' });
    toast({
      title: "Success",
      description: "Data exported successfully",
    });
  };

  const resetForm = () => {
    setFormData({
      pincode: "",
      city: "",
      state: "",
      status: "Active",
    });
    setSelectedPincode(null);
  };

  const openEditDialog = (pincode: Pincode) => {
    setSelectedPincode(pincode);
    setFormData({
      pincode: pincode.pincode,
      city: pincode.city,
      state: pincode.state,
      status: pincode.status,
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
        <h1 className="text-2xl font-bold tracking-tight">Global Pincode Management</h1>
        <Button onClick={() => setIsAddDialogOpen(true)}>Add Pincode</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Manage Pincodes</CardTitle>
          <CardDescription>View and manage serviceable pincodes.</CardDescription>
          <div className="flex justify-end items-center pt-4">
            <Input 
              placeholder="Search pincodes..." 
              className="max-w-sm mr-2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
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
                <TableHead>Pincode</TableHead>
                <TableHead>City</TableHead>
                <TableHead>State</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPincodes.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground">
                    No pincodes found
                  </TableCell>
                </TableRow>
              ) : (
                filteredPincodes.map((pincode) => (
                  <TableRow key={pincode.id}>
                    <TableCell>
                      <ActionMenu
                        onView={() => {
                          setSelectedPincode(pincode);
                          toast({
                            title: "Pincode Details",
                            description: `Viewing pincode ${pincode.pincode}`,
                          });
                        }}
                        onEdit={() => openEditDialog(pincode)}
                        onToggleStatus={() => handleToggleStatus(pincode)}
                        onDelete={() => {
                          setSelectedPincode(pincode);
                          setIsDeleteDialogOpen(true);
                        }}
                        showToggleStatus={true}
                      />
                    </TableCell>
                    <TableCell>
                      <Badge variant={pincode.status === 'Active' ? 'default' : 'secondary'}>
                        {pincode.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{pincode.pincode}</TableCell>
                    <TableCell>{pincode.city}</TableCell>
                    <TableCell>{pincode.state}</TableCell>
                    <TableCell>{pincode.date}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Pincode Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Pincode</DialogTitle>
            <DialogDescription>Enter pincode details below.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="pincode">Pincode</Label>
              <Input
                id="pincode"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                placeholder="e.g., 411057"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="e.g., Pune"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                placeholder="e.g., Maharashtra"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="status">Status</Label>
              <Select value={formData.status} onValueChange={(value: any) => setFormData({ ...formData, status: value })}>
                <SelectTrigger id="status" className="w-[180px]">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAdd} disabled={actionLoading}>
              {actionLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Add Pincode
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Pincode Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Pincode</DialogTitle>
            <DialogDescription>Update pincode details below.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-pincode">Pincode</Label>
              <Input
                id="edit-pincode"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-city">City</Label>
              <Input
                id="edit-city"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-state">State</Label>
              <Input
                id="edit-state"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-status">Status</Label>
              <Select value={formData.status} onValueChange={(value: any) => setFormData({ ...formData, status: value })}>
                <SelectTrigger id="edit-status" className="w-[180px]">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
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
        title="Delete Pincode"
        description={`Are you sure you want to delete pincode ${selectedPincode?.pincode}? This action can be undone.`}
        confirmText="Delete"
        variant="destructive"
        onConfirm={handleDelete}
      />
    </div>
  );
}
