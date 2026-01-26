import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, MoreVertical, MapPin, Zap, Trash2, Edit } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { deleteProject, Project } from "@/store/slices/projectsSlice";
import { AddProjectModal } from "@/components/admin/AddProjectModal";
import { useToast } from "@/hooks/use-toast";

export default function AdminProjects() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  
  const { projects } = useAppSelector(state => state.projects);
  const dispatch = useAppDispatch();
  const { toast } = useToast();

  const filteredProjects = projects.filter(project => 
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setIsAddModalOpen(true);
  };

  const handleModalClose = (open: boolean) => {
    setIsAddModalOpen(open);
    if (!open) {
      setEditingProject(null); // Reset after closing
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this project?")) {
      dispatch(deleteProject(id));
      toast({
        title: "Project deleted",
        description: "The project has been removed from your portfolio.",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display text-secondary">Projects</h1>
          <p className="text-muted-foreground">Manage your project portfolio.</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add Project
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search projects..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Card key={project.id} className="overflow-hidden group">
            <div className="relative h-48 overflow-hidden bg-black/5">
               {(project.mediaType as string) === 'video' ? (
                  <video 
                    src={project.imageUrl} 
                    className="w-full h-full object-cover"
                    controls={false}
                    muted
                    loop
                    onMouseOver={e => (e.target as HTMLVideoElement).play()}
                    onMouseOut={e => {
                      const v = e.target as HTMLVideoElement;
                      v.pause();
                      v.currentTime = 0;
                    }}
                  />
               ) : (
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
               )}
               <Badge className="absolute top-3 left-3 bg-black/60 hover:bg-black/70 border-none backdrop-blur-sm text-white">
                 {project.clientType}
               </Badge>
            </div>
            <CardHeader className="p-4 pb-2">
              <div className="flex justify-between items-start">
                  <CardTitle className="text-lg font-bold line-clamp-1">{project.title}</CardTitle>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="-mr-2 -mt-2 h-8 w-8 hover:bg-transparent">
                        <MoreVertical className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(project)}>
                        <Edit className="mr-2 h-3.5 w-3.5" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        className="text-destructive"
                        onClick={() => handleDelete(project.id)}
                      >
                        <Trash2 className="mr-2 h-3.5 w-3.5" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
               <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                 <div className="flex items-center gap-2">
                   <MapPin className="h-4 w-4 text-primary shrink-0" />
                   <span className="truncate">{project.location}</span>
                 </div>
                 <div className="flex items-center gap-2">
                   <Zap className="h-4 w-4 text-accent shrink-0" />
                   <span>{project.capacity}</span>
                 </div>
               </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AddProjectModal 
        open={isAddModalOpen} 
        onOpenChange={handleModalClose} 
        projectToEdit={editingProject}
      />
    </div>
  );
}
