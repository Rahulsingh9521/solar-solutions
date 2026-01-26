import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, useRef, useEffect } from "react";
import { useAppDispatch } from "@/store/hooks";
import { addProject, updateProject, Project } from "@/store/slices/projectsSlice";
import { useToast } from "@/hooks/use-toast";
import { Loader2, X } from "lucide-react";

interface AddProjectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectToEdit?: Project | null;
}

export function AddProjectModal({ open, onOpenChange, projectToEdit }: AddProjectModalProps) {
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const initialFormState = {
    title: "",
    imageUrl: "",
    mediaType: "image" as "image" | "video",
    location: "",
    clientType: "Residential",
    capacity: "",
    description: "",
  };

  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    if (projectToEdit) {
      setFormData({
        title: projectToEdit.title,
        imageUrl: projectToEdit.imageUrl,
        mediaType: (projectToEdit.mediaType as "image" | "video") || "image",
        location: projectToEdit.location,
        clientType: projectToEdit.clientType,
        capacity: projectToEdit.capacity,
        description: projectToEdit.description,
      });
    } else {
      setFormData(initialFormState);
    }
  }, [projectToEdit, open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, clientType: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { 
         toast({
          variant: "destructive",
          title: "File too large",
          description: "Please upload a file smaller than 5MB.",
        });
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          imageUrl: reader.result as string,
          mediaType: file.type.startsWith('video/') ? 'video' : 'image'
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!formData.title || !formData.location || !formData.capacity) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please fill in all required fields.",
      });
      setIsLoading(false);
      return;
    }

    setTimeout(() => {
      if (projectToEdit) {
        // Update existing
        dispatch(updateProject({
          ...formData,
          id: projectToEdit.id,
          mediaType: formData.mediaType as "image" | "video" | null,
          savings: projectToEdit.savings || null,
        }));
         toast({
          title: "Project updated",
          description: "Project details have been successfully updated.",
        });
      } else {
        // Add new
        dispatch(addProject({
          title: formData.title,
          imageUrl: formData.imageUrl || "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop",
          mediaType: formData.mediaType,
          location: formData.location,
          clientType: formData.clientType,
          capacity: formData.capacity,
          description: formData.description,
          savings: null,
        }));
        toast({
          title: "Project added",
          description: "New project has been successfully added to your portfolio.",
        });
      }

      setIsLoading(false);
      onOpenChange(false);
      setFormData(initialFormState);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }, 600);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>{projectToEdit ? "Edit Project" : "Add New Project"}</DialogTitle>
          <DialogDescription>
            {projectToEdit ? "Update project details and media." : "Upload photos or videos of the new solar installation."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">
                Title
              </Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="col-span-3"
                placeholder="e.g. Modern Villa Solar"
                required
              />
            </div>
            
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="media" className="text-right pt-2">
                Media
              </Label>
              <div className="col-span-3">
                 <div className="flex flex-col gap-3">
                    <Input
                      id="media"
                      type="file"
                      ref={fileInputRef}
                      accept="image/*,video/*"
                      onChange={handleFileChange}
                      className="cursor-pointer file:cursor-pointer"
                    />
                    {formData.imageUrl && (
                      <div className="relative rounded-md overflow-hidden border aspect-video bg-muted flex items-center justify-center">
                         {formData.mediaType === 'video' ? (
                            <video src={formData.imageUrl} controls className="h-full w-full object-contain" />
                         ) : (
                            <img src={formData.imageUrl} alt="Preview" className="h-full w-full object-cover" />
                         )}
                         <Button
                           type="button"
                           variant="destructive"
                           size="icon"
                           className="absolute top-2 right-2 h-6 w-6"
                           onClick={() => {
                             setFormData(prev => ({ ...prev, imageUrl: "" }));
                             if (fileInputRef.current) fileInputRef.current.value = "";
                           }}
                         >
                           <X className="h-3 w-3" />
                         </Button>
                      </div>
                    )}
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="location" className="text-right">
                Location
              </Label>
              <Input
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="col-span-3"
                placeholder="e.g. Bangalore, KA"
                required
              />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="type" className="text-right">
                Type
              </Label>
              <div className="col-span-3">
                 <Select value={formData.clientType} onValueChange={handleSelectChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Residential">Residential</SelectItem>
                    <SelectItem value="Commercial">Commercial</SelectItem>
                    <SelectItem value="Industrial">Industrial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="capacity" className="text-right">
                Capacity
              </Label>
              <Input
                id="capacity"
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
                className="col-span-3"
                placeholder="e.g. 5 kW"
                required
              />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">
                Description
              </Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="col-span-3"
                placeholder="Project details..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {projectToEdit ? "Update Project" : "Save Project"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
