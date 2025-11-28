import {
  Card,
  CardContent,
  CardDescription,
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
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Building2,
  UserCheck,
  LayoutList,
  Presentation,
  ShieldAlert,
  CalendarCheck
} from "lucide-react";
import { appointments, emergencyServices } from "@/lib/data";

const stats = [
  {
    title: "Appointments",
    icon: CalendarCheck,
    counts: [
      { label: "Total", value: 380 },
      { label: "Completed", value: 250 },
      { label: "Pending", value: 130 },
    ],
  },
  {
    title: "Societies",
    icon: Building2,
    counts: [
      { label: "Total", value: 90 },
      { label: "Active", value: 70 },
      { label: "Inactive", value: 20 },
    ],
  },
  {
    title: "Riders",
    icon: UserCheck,
    counts: [
      { label: "Active", value: 85 },
      { label: "Inactive", value: 15 },
    ],
  },
  {
    title: "Customers",
    icon: Users,
    counts: [
      { label: "Unblocked", value: 120 },
      { label: "Blocked", value: 10 },
    ],
  },
  {
    title: "Sliders",
    icon: Presentation,
    counts: [
      { label: "Published", value: 5 },
      { label: "Unpublished", value: 2 },
    ],
  },
];

export default function Dashboard() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {stat.counts.map((c) => (
                  <div key={c.label} className="flex justify-between items-baseline">
                    <p className="text-xs text-muted-foreground">{c.label}</p>
                    <p className="text-lg font-bold">{c.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><CalendarCheck className="h-5 w-5" /> Recent Appointments</CardTitle>
            <CardDescription>A list of the most recent appointments.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments.slice(0, 5).map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell>
                      <div className="font-medium">{appointment.customer.name}</div>
                      <div className="text-sm text-muted-foreground">{appointment.vehicle}</div>
                    </TableCell>
                    <TableCell>{appointment.service}</TableCell>
                    <TableCell>
                      <Badge variant={appointment.status === 'Completed' ? 'default' : appointment.status === 'Pending' ? 'secondary' : 'destructive'}>
                        {appointment.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShieldAlert className="h-5 w-5" /> Emergency Services</CardTitle>
            <CardDescription>A list of recent emergency service requests.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {emergencyServices.slice(0, 5).map((service) => (
                  <TableRow key={service.id}>
                    <TableCell>
                      <div className="font-medium">{service.customer.name}</div>
                      <div className="text-sm text-muted-foreground">{service.customer.phone}</div>
                    </TableCell>
                    <TableCell>{service.serviceType}</TableCell>
                    <TableCell>
                      <Badge variant={service.status === 'Completed' ? 'default' : service.status === 'In-Progress' ? 'secondary' : 'destructive'}>
                        {service.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
