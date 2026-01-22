import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { deleteProject, getAllProjects } from "@/api/ProjectAPI";
import { ListProjects } from "@/components/projects/ListProjects";
import type { Project } from "../types";
import { toast } from "react-toastify";

export const DashboardView = () => {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: getAllProjects,
  });

  const { mutate } = useMutation({
    mutationFn: deleteProject,
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success(response);
    },
  });

  const deleteHandler = (projectId: Project["_id"]) => {
    mutate(projectId);
  };

  if (isLoading) {
    return <div>Cargando...</div>;
  }

  if (data)
    return (
      <>
        <h1 className="text-5xl font-black ">Mis Proyectos</h1>
        <p className="text-2xl font-light text-gray-500 mt-5">
          Maneja y administra tus proyectos
        </p>
        <nav className="my-5">
          <Link
            to="/project/create"
            className="bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"
          >
            Nuevo Proyecto
          </Link>
        </nav>
        {data.length ? (
          <ListProjects projects={data} deleteHandler={deleteHandler} />
        ) : (
          <p className="text-center py-20 ">
            No hay proyecto aún {""}
            <Link className="text-fuchsia-500 font-bold " to="/project/create">
              crear proyecto
            </Link>
          </p>
        )}
      </>
    );
};
