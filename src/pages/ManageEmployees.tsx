import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Filter, Download, Edit, Trash2 } from "lucide-react";

const mockEmployees = [
  {
    id: "EMP001",
    name: "John Doe",
    location: "Pune",
    skills: ["React", "Node"],
    totalExp: "5.5",
    relevantExp: "3.2",
    status: "On Bench",
    daysOnBench: 15,
    hackerRank: 75,
    mentor: "Sarah Johnson"
  },
  {
    id: "EMP002",
    name: "Jane Smith",
    location: "Bangalore",
    skills: ["Angular", "Java"],
    totalExp: "4.0",
    relevantExp: "2.8",
    status: "Training",
    daysOnBench: 8,
    hackerRank: 88,
    mentor: "Mike Wilson"
  },
  {
    id: "EMP003",
    name: "Mike Johnson",
    location: "Chennai",
    skills: ["Node", "Python"],
    totalExp: "6.2",
    relevantExp: "4.1",
    status: "Proposed",
    daysOnBench: 3,
    hackerRank: 92,
    mentor: "Lisa Chen"
  },
  {
    id: "EMP004",
    name: "Sarah Wilson",
    location: "Hyderabad",
    skills: ["UI/UX", "React"],
    totalExp: "3.5",
    relevantExp: "2.0",
    status: "On Bench",
    daysOnBench: 22,
    hackerRank: 65,
    mentor: "David Brown"
  },
  {
    id: "EMP005",
    name: "Alex Chen",
    location: "Mumbai",
    skills: ["DevOps", ".NET"],
    totalExp: "7.0",
    relevantExp: "5.5",
    status: "Assigned",
    daysOnBench: 0,
    hackerRank: 85,
    mentor: "Emma Davis"
  }
];

const ManageEmployees = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [skillFilter, setSkillFilter] = useState("");

  const getStatusBadge = (status: string) => {
    const variants = {
      "On Bench": "warning",
      "Training": "default",
      "Proposed": "secondary",
      "Assigned": "success",
      "Resigned": "destructive"
    } as const;
    
    return variants[status as keyof typeof variants] || "default";
  };

  const getHackerRankBadge = (score: number) => {
    if (score >= 80) return "success";
    if (score >= 60) return "warning";
    return "destructive";
  };

  const filteredEmployees = mockEmployees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !locationFilter || locationFilter === "all" || employee.location === locationFilter;
    const matchesStatus = !statusFilter || statusFilter === "all" || employee.status === statusFilter;
    const matchesSkill = !skillFilter || employee.skills.some(skill => 
      skill.toLowerCase().includes(skillFilter.toLowerCase())
    );

    return matchesSearch && matchesLocation && matchesStatus && matchesSkill;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Manage Employees</h1>
          <p className="text-muted-foreground">
            View and manage all bench employees
          </p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Export Data
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters & Search
          </CardTitle>
          <CardDescription>
            Search and filter employees by various criteria
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-3 text-muted-foreground" />
              <Input
                placeholder="Search by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="Pune">Pune</SelectItem>
                <SelectItem value="Bangalore">Bangalore</SelectItem>
                <SelectItem value="Chennai">Chennai</SelectItem>
                <SelectItem value="Hyderabad">Hyderabad</SelectItem>
                <SelectItem value="Mumbai">Mumbai</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="On Bench">On Bench</SelectItem>
                <SelectItem value="Training">Training</SelectItem>
                <SelectItem value="Proposed">Proposed</SelectItem>
                <SelectItem value="Assigned">Assigned</SelectItem>
              </SelectContent>
            </Select>

            <Input
              placeholder="Filter by skill..."
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredEmployees.length} of {mockEmployees.length} employees
        </p>
      </div>

      {/* Employee Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Skills</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Days on Bench</TableHead>
                <TableHead>HackerRank</TableHead>
                <TableHead>Mentor</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{employee.name}</p>
                      <p className="text-sm text-muted-foreground">{employee.id}</p>
                    </div>
                  </TableCell>
                  <TableCell>{employee.location}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {employee.skills.map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">{employee.totalExp}y total</p>
                      <p className="text-xs text-muted-foreground">{employee.relevantExp}y relevant</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadge(employee.status)}>
                      {employee.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={employee.daysOnBench > 30 ? "text-warning font-medium" : ""}>
                      {employee.daysOnBench}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getHackerRankBadge(employee.hackerRank)}>
                      {employee.hackerRank}%
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">{employee.mentor}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ManageEmployees;