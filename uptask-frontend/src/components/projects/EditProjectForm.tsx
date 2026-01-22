import { ProjectForm } from "./ProjectForm";
import { useForm } from "react-hook-form";
import type { Project, ProjectFormData } from "@/types/index";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProject } from "@/api/ProjectAPI";
import { toast } from "react-toastify";

interface EditProjectFormProps {
  values: ProjectFormData;
  projectId: Project["_id"];
}

export const EditProjectForm = ({
  values,
  projectId,
}: EditProjectFormProps) => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectFormData>({
    defaultValues: {
      projectName: values.projectName,
      clientName: values.clientName,
      description: values.description,
    },
  });

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: updateProject,
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["editProject", projectId] });
      toast.success(response);
      navigate("/");
    },
  });

  const handleForm = (values: ProjectFormData) => {
    const dataValues = {
      projectId,
      values,
    };
    mutate(dataValues);
  };
  return (
    <>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-black ">Edite Proyecto</h1>
        <p className="text-xl font-light text-gray-500 mt-5">
          Cambie los datos para editar un proyecto
        </p>
        <nav className="my-5">
          <Link
            to="/"
            className="bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"
          >
            Volver a Proyectos
          </Link>
        </nav>
        <form
          className="mt-10 b-white shadow-lg p-10 rounded-lg"
          onSubmit={handleSubmit(handleForm)}
          noValidate
        >
          <ProjectForm register={register} errors={errors} />
          <input
            type="submit"
            value="Editar Proyecto"
            className="bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3 text-white uppercase font-bold cursor-pointer transition-colors"
          />
        </form>
      </div>
    </>
  );
};
