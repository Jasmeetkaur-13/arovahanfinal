import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MoreHorizontal, Download, Upload } from "lucide-react";
import { managedEmergencyServices } from "@/lib/data";
import { placeholderImages } from "@/lib/placeholder-images";

export default function EmergencyServiceManagementPage() {
  const getImage = (id: string) => placeholderImages.find(p => p.id === id)?.imageUrl || "";

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Emergency Service Management</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add New Emergency Service</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="flex flex-wrap items-end gap-4">
            <div className="grid gap-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" type="number" placeholder="e.g., 1500" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="visiting-charge">Visiting Charge</Label>
              <Input id="visiting-charge" type="number" placeholder="e.g., 500" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="image">Image</Label>
              <Button asChild variant="outline">
                <Label htmlFor="image-upload" className="cursor-pointer">
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Image
                </Label>
              </Button>
              <Input id="image-upload" type="file" className="hidden" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="service-type">Service Type</Label>
              <Input id="service-type" placeholder="e.g., Towing" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="status">Status</Label>
              <Select>
                <SelectTrigger id="status" className="w-[180px]"><SelectValue placeholder="Select Status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button>Add Service</Button>
          </form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle>Manage Emergency Services</CardTitle>
                <Button variant="outline">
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
                <TableHead>Image</TableHead>
                <TableHead>Service Name</TableHead>
                <TableHead>Service Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Visiting Charge</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {managedEmergencyServices.map((service) => (
                <TableRow key={service.id}>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Toggle Status</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                  <TableCell>
                    <Badge variant={service.status === 'Active' ? 'default' : 'secondary'}>{service.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Image src={getImage(service.image)} alt={service.serviceName} width={64} height={48} className="rounded-md object-cover" data-ai-hint="mechanic car" />
                  </TableCell>
                  <TableCell className="font-medium">{service.serviceName}</TableCell>
                  <TableCell>{service.serviceType}</TableCell>
                  <TableCell>₹{service.amount.toLocaleString()}</TableCell>
                  <TableCell>₹{service.visitingCharge.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
