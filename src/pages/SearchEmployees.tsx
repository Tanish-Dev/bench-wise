import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Clock, User, Award } from "lucide-react";

const mockEmployees = [
  {
    id: "EMP001",
    name: "John Doe",
    location: "Pune",
    skills: ["React", "Node", "JavaScript"],
    totalExp: "5.5",
    relevantExp: "3.2",
    status: "On Bench",
    daysOnBench: 15,
    hackerRank: 75,
    lastAccount: "TechCorp Solutions",
    mentor: "Sarah Johnson"
  },
  {
    id: "EMP002",
    name: "Jane Smith",
    location: "Bangalore",
    skills: ["Angular", "Java", "TypeScript"],
    totalExp: "4.0",
    relevantExp: "2.8",
    status: "Training",
    daysOnBench: 8,
    hackerRank: 88,
    lastAccount: "Global Systems Inc",
    mentor: "Mike Wilson"
  },
  {
    id: "EMP003",
    name: "Mike Johnson",
    location: "Chennai",
    skills: ["Node", "Python", "MongoDB"],
    totalExp: "6.2",
    relevantExp: "4.1",
    status: "Proposed",
    daysOnBench: 3,
    hackerRank: 92,
    lastAccount: "DataFlow Corp",
    mentor: "Lisa Chen"
  },
  {
    id: "EMP004",
    name: "Sarah Wilson",
    location: "Hyderabad",
    skills: ["UI/UX", "React", "Figma"],
    totalExp: "3.5",
    relevantExp: "2.0",
    status: "On Bench",
    daysOnBench: 22,
    hackerRank: 65,
    lastAccount: "Design Hub",
    mentor: "David Brown"
  },
  {
    id: "EMP005",
    name: "Alex Chen",
    location: "Mumbai",
    skills: ["DevOps", ".NET", "AWS"],
    totalExp: "7.0",
    relevantExp: "5.5",
    status: "Assigned",
    daysOnBench: 0,
    hackerRank: 85,
    lastAccount: "Cloud Solutions Ltd",
    mentor: "Emma Davis"
  },
  {
    id: "EMP006",
    name: "Lisa Wang",
    location: "Pune",
    skills: ["React", "Redux", "JavaScript"],
    totalExp: "4.5",
    relevantExp: "3.0",
    status: "On Bench",
    daysOnBench: 12,
    hackerRank: 82,
    lastAccount: "Frontend Masters",
    mentor: "Tom Anderson"
  }
];

const SearchEmployees = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [nameQuery, setNameQuery] = useState("");
  const [searchResults, setSearchResults] = useState<typeof mockEmployees>([]);
  const [searchType, setSearchType] = useState<"skill" | "name" | "">("");

  const handleSkillSearch = () => {
    if (!searchQuery.trim()) return;
    
    const results = mockEmployees.filter(employee =>
      employee.skills.some(skill =>
        skill.toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
    setSearchResults(results);
    setSearchType("skill");
  };

  const handleNameSearch = () => {
    if (!nameQuery.trim()) return;
    
    const results = mockEmployees.filter(employee =>
      employee.name.toLowerCase().includes(nameQuery.toLowerCase()) ||
      employee.id.toLowerCase().includes(nameQuery.toLowerCase())
    );
    setSearchResults(results);
    setSearchType("name");
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      "On Bench": "warning",
      "Training": "default",
      "Proposed": "secondary",
      "Assigned": "success"
    } as const;
    
    return variants[status as keyof typeof variants] || "default";
  };

  const clearSearch = () => {
    setSearchResults([]);
    setSearchQuery("");
    setNameQuery("");
    setSearchType("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Search Employees</h1>
        <p className="text-muted-foreground">
          Find resources by skill or search for specific employees
        </p>
      </div>

      {/* Search Forms */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search by Skill
            </CardTitle>
            <CardDescription>
              Find resources with specific technical skills
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="e.g., React, Angular, Node..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSkillSearch()}
              />
              <Button onClick={handleSkillSearch}>
                Search
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Example: "Find resources with React skill"
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Search by Name
            </CardTitle>
            <CardDescription>
              Lookup specific employee details quickly
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Employee name or ID..."
                value={nameQuery}
                onChange={(e) => setNameQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleNameSearch()}
              />
              <Button onClick={handleNameSearch}>
                Search
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Search by full name or employee ID
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Search Results
              {searchType === "skill" && (
                <span className="text-muted-foreground text-base font-normal ml-2">
                  - Resources with "{searchQuery}" skill
                </span>
              )}
              {searchType === "name" && (
                <span className="text-muted-foreground text-base font-normal ml-2">
                  - Employees matching "{nameQuery}"
                </span>
              )}
            </h2>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                {searchResults.length} result{searchResults.length !== 1 ? "s" : ""} found
              </span>
              <Button variant="outline" size="sm" onClick={clearSearch}>
                Clear Results
              </Button>
            </div>
          </div>

          <div className="grid gap-4">
            {searchResults.map((employee) => (
              <Card key={employee.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold">{employee.name}</h3>
                          <p className="text-sm text-muted-foreground">{employee.id}</p>
                        </div>
                        <Badge variant={getStatusBadge(employee.status)}>
                          {employee.status}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{employee.location}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{employee.totalExp}y total, {employee.relevantExp}y relevant</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-muted-foreground" />
                          <span>HackerRank: {employee.hackerRank}%</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span>Mentor: {employee.mentor}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div>
                          <span className="text-sm font-medium">Skills: </span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {employee.skills.map((skill) => (
                              <Badge 
                                key={skill} 
                                variant={
                                  searchType === "skill" && 
                                  skill.toLowerCase().includes(searchQuery.toLowerCase()) 
                                    ? "default" 
                                    : "outline"
                                }
                                className="text-xs"
                              >
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="text-sm">
                          <span className="font-medium">Last Account: </span>
                          <span className="text-muted-foreground">{employee.lastAccount}</span>
                        </div>

                        {employee.daysOnBench > 0 && (
                          <div className="text-sm">
                            <span className="font-medium">Days on Bench: </span>
                            <span className={employee.daysOnBench > 30 ? "text-warning font-medium" : "text-muted-foreground"}>
                              {employee.daysOnBench}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex lg:flex-col gap-2">
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                      <Button size="sm">
                        Contact
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {searchType && searchResults.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Results Found</h3>
            <p className="text-muted-foreground">
              {searchType === "skill" 
                ? `No employees found with "${searchQuery}" skill. Try searching for a different skill or check the spelling.`
                : `No employees found matching "${nameQuery}". Try searching with a different name or employee ID.`
              }
            </p>
          </CardContent>
        </Card>
      )}

      {/* Search Tips */}
      {!searchType && (
        <Card>
          <CardHeader>
            <CardTitle>Search Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">Skill Search Examples:</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• "React" - Find all React developers</li>
                  <li>• "Node" - Find Node.js developers</li>
                  <li>• "UI/UX" - Find UI/UX designers</li>
                  <li>• "Java" - Find Java developers</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Name Search Examples:</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• "John" - Find employees named John</li>
                  <li>• "EMP001" - Find employee by ID</li>
                  <li>• "Smith" - Find employees with surname Smith</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SearchEmployees;