import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { X, Plus } from "lucide-react";

const locations = ["Pune", "Bangalore", "Chennai", "Hyderabad", "Mumbai"];
const availableSkills = ["React", "Angular", "Node", "iOS", "Android", "UI/UX", "Java", "Python", ".NET", "DevOps"];
const statusOptions = ["Assigned", "On Bench", "Proposed", "OC", "Resigned"];

const AdminEntry = () => {
  const { toast } = useToast();
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  
  const [formData, setFormData] = useState({
    empNo: "",
    name: "",
    location: "",
    totalExp: "",
    relevantExp: "",
    lastAccount: "",
    reasonForRelease: "",
    durationOnBench: "",
    mentorName: "",
    trainingStatus: "",
    hackerRankResult: "",
    status: "",
    weeklyComments: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addSkill = (skill: string) => {
    if (skill && !selectedSkills.includes(skill)) {
      setSelectedSkills([...selectedSkills, skill]);
      setSkillInput("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSelectedSkills(selectedSkills.filter(skill => skill !== skillToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.empNo || !formData.name || !formData.location) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields (Emp No, Name, Location)",
        variant: "destructive",
      });
      return;
    }

    // This would normally save to database via Supabase
    toast({
      title: "Employee Added Successfully",
      description: `${formData.name} (${formData.empNo}) has been added to the system.`,
    });

    // Reset form
    setFormData({
      empNo: "",
      name: "",
      location: "",
      totalExp: "",
      relevantExp: "",
      lastAccount: "",
      reasonForRelease: "",
      durationOnBench: "",
      mentorName: "",
      trainingStatus: "",
      hackerRankResult: "",
      status: "",
      weeklyComments: "",
    });
    setSelectedSkills([]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Add Employee</h1>
        <p className="text-muted-foreground">
          Enter weekly employee details and bench information
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Employee Information</CardTitle>
          <CardDescription>
            Fill in the details for the bench employee
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="empNo">Employee Number *</Label>
                <Input
                  id="empNo"
                  type="number"
                  value={formData.empNo}
                  onChange={(e) => handleInputChange("empNo", e.target.value)}
                  placeholder="Enter employee number"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Name of Employee *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Select value={formData.location} onValueChange={(value) => handleInputChange("location", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Skills Section */}
            <div className="space-y-2">
              <Label>Skills</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  placeholder="Type skill or select from dropdown"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill(skillInput);
                    }
                  }}
                />
                <Button type="button" onClick={() => addSkill(skillInput)} size="sm">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-2">
                {availableSkills.map((skill) => (
                  <Button
                    key={skill}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addSkill(skill)}
                    disabled={selectedSkills.includes(skill)}
                  >
                    {skill}
                  </Button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedSkills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="ml-1 hover:bg-destructive hover:text-destructive-foreground rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            {/* Experience and Background */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="totalExp">Total Experience (Years)</Label>
                <Input
                  id="totalExp"
                  value={formData.totalExp}
                  onChange={(e) => handleInputChange("totalExp", e.target.value)}
                  placeholder="e.g., 5.5"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="relevantExp">Relevant Experience (Years)</Label>
                <Input
                  id="relevantExp"
                  value={formData.relevantExp}
                  onChange={(e) => handleInputChange("relevantExp", e.target.value)}
                  placeholder="e.g., 3.2"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastAccount">Last Account</Label>
                <Input
                  id="lastAccount"
                  value={formData.lastAccount}
                  onChange={(e) => handleInputChange("lastAccount", e.target.value)}
                  placeholder="Previous client/project"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="durationOnBench">Duration on Bench (Days)</Label>
                <Input
                  id="durationOnBench"
                  type="number"
                  value={formData.durationOnBench}
                  onChange={(e) => handleInputChange("durationOnBench", e.target.value)}
                  placeholder="Number of days"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mentorName">Mentor Name</Label>
                <Input
                  id="mentorName"
                  value={formData.mentorName}
                  onChange={(e) => handleInputChange("mentorName", e.target.value)}
                  placeholder="Assigned mentor"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hackerRankResult">HackerRank Result (%)</Label>
                <Input
                  id="hackerRankResult"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.hackerRankResult}
                  onChange={(e) => handleInputChange("hackerRankResult", e.target.value)}
                  placeholder="0-100"
                />
              </div>
            </div>

            {/* Training Status */}
            <div className="space-y-2">
              <Label>Training Status</Label>
              <RadioGroup
                value={formData.trainingStatus}
                onValueChange={(value) => handleInputChange("trainingStatus", value)}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="training-yes" />
                  <Label htmlFor="training-yes">Yes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="training-no" />
                  <Label htmlFor="training-no">No</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Reason for Release */}
            <div className="space-y-2">
              <Label htmlFor="reasonForRelease">Reason of Release</Label>
              <Textarea
                id="reasonForRelease"
                value={formData.reasonForRelease}
                onChange={(e) => handleInputChange("reasonForRelease", e.target.value)}
                placeholder="Reason for being on bench"
                rows={3}
              />
            </div>

            {/* Weekly Comments */}
            <div className="space-y-2">
              <Label htmlFor="weeklyComments">Weekly Comments</Label>
              <Textarea
                id="weeklyComments"
                value={formData.weeklyComments}
                onChange={(e) => handleInputChange("weeklyComments", e.target.value)}
                placeholder="Weekly status and comments"
                rows={4}
              />
            </div>

            <div className="flex gap-4">
              <Button type="submit" className="flex-1">
                Add Employee
              </Button>
              <Button type="button" variant="outline" className="flex-1">
                Save as Draft
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminEntry;