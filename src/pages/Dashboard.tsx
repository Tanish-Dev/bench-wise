import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Clock, TrendingUp, AlertTriangle } from "lucide-react";

const Dashboard = () => {
  // Mock data - will be replaced with real data from Supabase
  const stats = {
    totalBench: 45,
    newThisWeek: 8,
    assigned: 12,
    training: 15
  };

  const recentEmployees = [
    { id: "EMP001", name: "John Doe", location: "Pune", skill: "React", status: "On Bench", days: 5 },
    { id: "EMP002", name: "Jane Smith", location: "Bangalore", skill: "Angular", status: "Training", days: 12 },
    { id: "EMP003", name: "Mike Johnson", location: "Chennai", skill: "Node", status: "Proposed", days: 3 },
    { id: "EMP004", name: "Sarah Wilson", location: "Hyderabad", skill: "UI/UX", status: "On Bench", days: 8 },
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      "On Bench": "warning",
      "Training": "default",
      "Proposed": "secondary",
      "Assigned": "success"
    } as const;
    
    return variants[status as keyof typeof variants] || "default";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of bench employees and key metrics
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total on Bench</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalBench}</div>
            <p className="text-xs text-muted-foreground">
              +{stats.newThisWeek} from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recently Assigned</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.assigned}</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Training</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.training}</div>
            <p className="text-xs text-muted-foreground">
              Active programs
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Need Attention</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">8</div>
            <p className="text-xs text-muted-foreground">
              &gt;30 days on bench
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Employees Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Bench Additions</CardTitle>
          <CardDescription>
            Latest employees added to the bench this week
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentEmployees.map((employee) => (
              <div
                key={employee.id}
                className="flex items-center justify-between p-4 border border-border rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div>
                    <p className="font-medium">{employee.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {employee.id} • {employee.location}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Badge variant="outline">{employee.skill}</Badge>
                  <Badge variant={getStatusBadge(employee.status)}>
                    {employee.status}
                  </Badge>
                  <div className="text-right">
                    <p className="text-sm font-medium">{employee.days} days</p>
                    <p className="text-xs text-muted-foreground">on bench</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="cursor-pointer hover:bg-accent transition-colors">
          <CardHeader>
            <CardTitle className="text-lg">Add New Employee</CardTitle>
            <CardDescription>
              Register a new employee to bench
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="cursor-pointer hover:bg-accent transition-colors">
          <CardHeader>
            <CardTitle className="text-lg">Generate Report</CardTitle>
            <CardDescription>
              Export weekly bench report
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="cursor-pointer hover:bg-accent transition-colors">
          <CardHeader>
            <CardTitle className="text-lg">View Analytics</CardTitle>
            <CardDescription>
              Detailed charts and insights
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;