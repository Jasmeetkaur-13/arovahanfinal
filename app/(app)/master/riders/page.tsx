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
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Download } from "lucide-react";
import { riders } from "@/lib/data";
import { placeholderImages } from "@/lib/placeholder-images";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";

function AddRiderDialog() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Add Rider</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                <DialogTitle>Add New Rider</DialogTitle>
                <DialogDescription>
                    Fill in the details below to onboard a new rider.
                </DialogDescription>
                </DialogHeader>
                <ScrollArea className="max-h-[70vh]">
                    <div className="grid gap-4 py-4 px-6">
                        <div className="font-semibold">Personal Info</div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input id="phone" type="tel"/>
                            </div>
                            <div className="grid gap-2 col-span-2">
                                <Label htmlFor="email">Email Address</Label>
                                <Input id="email" type="email"/>
                            </div>
                            <div className="grid gap-2 col-span-2">
                                <Label htmlFor="address">Full Address</Label>
                                <Input id="address" />
                            </div>
                        </div>
                        <div className="font-semibold pt-4">Government IDs</div>
                         <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="aadhar">Aadhar Number</Label>
                                <Input id="aadhar" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="pan">PAN Number</Label>
                                <Input id="pan" />
                            </div>
                        </div>
                         <div className="font-semibold pt-4">Onboarding Details</div>
                         <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="job-status">Job Status</Label>
                                <Input id="job-status" placeholder="Online/Offline/On-Duty" />
                            </div>
                             <div className="grid gap-2">
                                <Label htmlFor="rider-status">Rider Status</Label>
                                <Input id="rider-status" placeholder="Approved/Pending" />
                            </div>
                        </div>
                        <div className="font-semibold pt-4">Required Documents</div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="profile-photo">Profile Photo</Label>
                                <Input id="profile-photo" type="file" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="aadhar-photo">Aadhar Photo</Label>
                                <Input id="aadhar-photo" type="file" />
                            </div>
                        </div>
                    </div>
                </ScrollArea>
                <DialogFooter>
                <Button type="submit">Save Rider</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default function RiderManagementPage() {
  const getImage = (id: string) => placeholderImages.find(p => p.id === id)?.imageUrl || "";

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
       <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Rider Management</h1>
        <div className="flex items-center gap-4">
            <AddRiderDialog />
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>All Riders</CardTitle>
            <CardDescription>Manage rider profiles, status, and documents.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Action</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Rider Status</TableHead>
                <TableHead>Job Status</TableHead>
                <TableHead>Rider Details</TableHead>
                <TableHead>Government Details</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Profile</TableHead>
                <TableHead>Aadhar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {riders.map((rider) => (
                <TableRow key={rider.id}>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0"><MoreHorizontal className="h-4 w-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>View Vehicles</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                  <TableCell><Badge variant={rider.status === 'Active' ? 'default' : 'secondary'}>{rider.status}</Badge></TableCell>
                  <TableCell><Badge variant={rider.riderStatus === 'Approved' ? 'default' : 'destructive'}>{rider.riderStatus}</Badge></TableCell>
                  <TableCell><Badge variant="outline">{rider.jobStatus}</Badge></TableCell>
                  <TableCell>
                    <div className="font-medium">{rider.details.name}</div>
                    <div className="text-sm text-muted-foreground">{rider.details.phone}</div>
                    <div className="text-sm text-muted-foreground">{rider.details.email}</div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">Aadhar: {rider.government.aadhar}</div>
                    <div className="text-sm text-muted-foreground">PAN: {rider.government.pan}</div>
                  </TableCell>
                  <TableCell>{rider.address}</TableCell>
                  <TableCell>
                    <Image src={getImage(rider.photos.profile)} alt={rider.details.name} width={40} height={40} className="rounded-full object-cover" data-ai-hint="person portrait" />
                  </TableCell>
                  <TableCell>
                     <Image src={getImage(rider.photos.aadhar)} alt="Aadhar" width={60} height={40} className="rounded-md object-cover" data-ai-hint="document id"/>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
