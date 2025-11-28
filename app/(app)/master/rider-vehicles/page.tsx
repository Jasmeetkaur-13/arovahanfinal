import Image from "next/image";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Download } from "lucide-react";
import { riderVehicles } from "@/lib/data";
import { placeholderImages } from "@/lib/placeholder-images";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

function AddVehicleDialog() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Add Vehicle</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[725px]">
                <DialogHeader>
                <DialogTitle>Add New Rider Vehicle</DialogTitle>
                <DialogDescription>
                    Fill in the details for the rider's vehicle.
                </DialogDescription>
                </DialogHeader>
                <ScrollArea className="max-h-[70vh]">
                    <div className="grid gap-6 py-4 px-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>Fuel Type</Label>
                                <Select><SelectTrigger><SelectValue placeholder="Select Fuel Type" /></SelectTrigger><SelectContent>
                                    <SelectItem value="petrol">Petrol</SelectItem>
                                    <SelectItem value="diesel">Diesel</SelectItem>
                                    <SelectItem value="cng">CNG</SelectItem>
                                    <SelectItem value="electric">Electric</SelectItem>
                                </SelectContent></Select>
                            </div>
                            <div className="grid gap-2">
                                <Label>Electric Type</Label>
                                <Input placeholder="e.g., High Speed (if applicable)" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="font-semibold">Registration Details</div>
                            <div className="grid grid-cols-2 gap-4">
                                <Input placeholder="Registration Number" />
                                <Input placeholder="Registration State" />
                                <Input placeholder="Owner Name" />
                                <Input type="date" placeholder="Registration Date" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="font-semibold">Vehicle Details</div>
                            <div className="grid grid-cols-2 gap-4">
                                <Input placeholder="Brand" />
                                <Input placeholder="Model" />
                                <Input placeholder="Chassis Number" />
                                <Input placeholder="Engine Number" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="font-semibold">Insurance Details</div>
                             <div className="grid grid-cols-2 gap-4">
                                <Input placeholder="Provider" />
                                <Input type="date" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="font-semibold">PUC Details</div>
                            <div className="grid grid-cols-2 gap-4">
                                <Input placeholder="Provider" />
                                <Input type="date" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="font-semibold">Document Photos</div>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="grid gap-2"><Label>RC Photo</Label><Input type="file" /></div>
                                <div className="grid gap-2"><Label>Insurance Photo</Label><Input type="file" /></div>
                                <div className="grid gap-2"><Label>PUC Photo</Label><Input type="file" /></div>
                            </div>
                        </div>
                    </div>
                </ScrollArea>
                <DialogFooter>
                <Button type="submit">Save Vehicle</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default function RiderVehicleManagementPage() {
  const getImage = (id: string) => placeholderImages.find(p => p.id === id)?.imageUrl || "";

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
       <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Rider Vehicle Management</h1>
        <div className="flex items-center gap-4">
            <AddVehicleDialog />
            <Button variant="outline"><Download className="mr-2 h-4 w-4" />Export</Button>
        </div>
      </div>

      <Card>
        <CardHeader><CardTitle>All Rider Vehicles</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Action</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Fuel/Electric</TableHead>
                <TableHead>Registration</TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Insurance</TableHead>
                <TableHead>PUC</TableHead>
                <TableHead>Documents</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {riderVehicles.map((v) => (
                <TableRow key={v.id}>
                  <TableCell><DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" className="h-8 w-8 p-0"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem>Edit</DropdownMenuItem></DropdownMenuContent></DropdownMenu></TableCell>
                  <TableCell><Badge variant={v.status === 'Active' ? 'default' : 'secondary'}>{v.status}</Badge></TableCell>
                  <TableCell><div className="font-medium">{v.fuelType}</div><div className="text-sm text-muted-foreground">{v.electricType}</div></TableCell>
                  <TableCell><div className="font-medium">{v.registration.number}</div><div className="text-sm text-muted-foreground">{v.registration.state}</div></TableCell>
                  <TableCell><div className="font-medium">{v.vehicle.brand}</div><div className="text-sm text-muted-foreground">{v.vehicle.model}</div></TableCell>
                  <TableCell><div className="font-medium">{v.insurance.provider}</div><div className="text-sm text-muted-foreground">Exp: {v.insurance.expiry}</div></TableCell>
                  <TableCell><div className="font-medium">{v.puc.provider}</div><div className="text-sm text-muted-foreground">Exp: {v.puc.expiry}</div></TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                        <Image src={getImage(v.documents.rc)} alt="RC" width={45} height={30} className="rounded-sm object-cover" data-ai-hint="card document" />
                        <Image src={getImage(v.documents.insurance)} alt="Insurance" width={45} height={30} className="rounded-sm object-cover" data-ai-hint="paperwork policy" />
                        <Image src={getImage(v.documents.puc)} alt="PUC" width={45} height={30} className="rounded-sm object-cover" data-ai-hint="certificate form" />
                    </div>
                  </TableCell>
                  <TableCell>{v.createdDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
