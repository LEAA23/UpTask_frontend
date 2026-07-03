import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { Project, TeamMember } from "../../types"
import { addMemberById } from "../../api/teamApi"
import { toast } from "react-toastify"

type SearchResultProps = {
    user: TeamMember;
    projectId: Project["_id"];
    reset:  () => void;
}

const SearchResult = ({projectId, user, reset} : SearchResultProps) => {

    //Query client para invalidar los queries
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: addMemberById,
        onSuccess: (data) => {
            toast.success(data);
            queryClient.invalidateQueries({queryKey: ["projectTeam", projectId]});
            reset();
        },
        onError: (error) => {
            toast.error(error.message);
        }
    });

  return (
    <>
        <p className="mt-10 text-center font-bold">Resultado:</p>
        <div className="flex justify-between items-center">
            <p>{user.name}</p>
            <button
                className="text-purple-600 hover:bg-purple-100 px-10 py-3 font-bold cursor-pointer"
                onClick={() => mutation.mutate({projectId, id: user._id})}
            >
                Agregar al proyecto
            </button>
        </div>
    </>
  )
}

export default SearchResult