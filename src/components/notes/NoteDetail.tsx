import { useMemo } from "react";
import { useAuth } from "../../hooks/useAuth";
import type { Note } from "../../types";
import { formatDate } from "../../utils/utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteNote } from "../../api/noteApi";
import { toast } from "react-toastify";
import { useLocation, useParams } from "react-router-dom";

type NoteDetailProps = {
    note: Note;
}

const NoteDetail = ({note} : NoteDetailProps) => {
    const {data, isLoading} = useAuth();

    if(isLoading) return "Cargando...";

    const canDelete = useMemo(() => data?._id === note.createdBy._id, [data]);

    //Obtenemos el id del proyecto y de la tarea
    const params = useParams();
    const projectId = params.projectId!;

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const taskId = queryParams.get("viewTask")!;

    //CLiente paa invaldar los queries
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: deleteNote,
        onSuccess: (data) => {
            toast.success(data);
            queryClient.invalidateQueries({queryKey: ["task", taskId]});
        },
        onError: (error) => {
            toast.error(error.message);
        }
    });

    const handleDeleteNote = (noteId: Note["_id"]) => {
        const data = {
            projectId,
            taskId,
            noteId
        }
        mutation.mutate(data);
    }

    if(data) return (
    <div className="flex justify-between items-center p-3">
        <div>
            <p>
                {note.content} por: <span className="font-bold">{note.createdBy.name}</span>
            </p>
            <p className="text-xs text-slate-500">
                {formatDate(note.createdAt)}
            </p>

        </div>

        {canDelete && (
            <button onClick={() => handleDeleteNote(note._id)} type="button" className="bg-red-400 hover:bg-red-500 p-2 text-xs text-white font-bold cursor-pointer transition-colors">Eliminar</button>
        )}
    </div>
  )
}

export default NoteDetail