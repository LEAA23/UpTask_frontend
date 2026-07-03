import { useQuery } from "@tanstack/react-query";
import { Navigate, useParams } from "react-router-dom"
import { getProjectById } from "../../api/projectApi";
import EditProjectForm from "../../components/projects/EditProjectForm";

const EditProjectView = () => {
  const params = useParams();
  const projectId = params.projectId!;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["editProject", projectId],
    queryFn: () => getProjectById(projectId),
    retry: false
  });

  if(isLoading) console.log("cargando");

  //Redirigue al usuario a una pagina 404
  if(isError) return <Navigate to="/404" />

  if(data) return <EditProjectForm data={data} projectId={projectId}/>
}

export default EditProjectView