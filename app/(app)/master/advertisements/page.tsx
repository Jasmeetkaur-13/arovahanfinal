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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MoreHorizontal, Download, Upload } from "lucide-react";
import { advertisements } from "@/lib/data";
import { placeholderImages } from "@/lib/placeholder-images";

export default function AdvertisementManagementPage() {
  const getImage = (id: string) => placeholderImages.find(p => p.id === id)?.imageUrl || "";

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Advertisement Management</h1>
        <Button>Add Advertisement</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Manage Advertisements</CardTitle>
          <CardDescription>View, edit, and manage advertisements.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Action</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Image</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Linking</TableHead>
                <TableHead>Published Date</TableHead>
                <TableHead>End Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {advertisements.map((ad) => (
                <TableRow key={ad.id}>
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
                    <Badge variant={ad.status === 'Published' ? 'default' : 'secondary'}>{ad.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Image src={getImage(ad.image)} alt={ad.title} width={100} height={50} className="rounded-md object-cover" data-ai-hint="promotion marketing"/>
                  </TableCell>
                  <TableCell className="font-medium">{ad.title}</TableCell>
                  <TableCell>
                    <div className="font-medium">{ad.linkingType}</div>
                    {ad.linkingValue && <div className="text-sm text-muted-foreground truncate max-w-[150px]">{ad.linkingValue}</div>}
                  </TableCell>
                  <TableCell>{ad.publishedDate}</TableCell>
                  <TableCell>{ad.endDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
