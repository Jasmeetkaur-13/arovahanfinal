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
import { MoreHorizontal, Download, ExternalLink } from "lucide-react";
import { societies } from "@/lib/data";

export default function SocietyManagementPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
       <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Society Management</h1>
        <div className="flex items-center gap-4">
            <Button>Add Society</Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>All Societies</CardTitle>
            <CardDescription>Manage societies and their onboarding status.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Action</TableHead>
                <TableHead>Onboarding Status</TableHead>
                <TableHead>Society/Complex</TableHead>
                <TableHead>Full Address</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Created Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {societies.map((society) => (
                <TableRow key={society.id}>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Update Status</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                  <TableCell>
                    <Badge variant={society.onboardingStatus === 'Completed' ? 'default' : 'secondary'}>{society.onboardingStatus}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">{society.name}</TableCell>
                  <TableCell>
                    {`${society.address}, ${society.city}, ${society.state} - ${society.pincode}`}
                  </TableCell>
                  <TableCell>
                    <Button asChild variant="ghost" size="sm">
                      <a href={society.locationLink} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </TableCell>
                  <TableCell>{society.createdDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
