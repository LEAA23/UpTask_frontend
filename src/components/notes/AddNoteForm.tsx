import {useForm} from "react-hook-form";
import type { NoteFormData } from "../../types";
import ErrorMessage from "../ErrorMessage";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNote } from "../../api/noteApi";
import { toast } from "react-toastify";
import { useLocation, useParams } from "react-router-dom";

const AddNoteForm = () => {

  const initialValues : NoteFormData = {
    content: ""
  };

  const { register, handleSubmit, formState: {errors} } = useForm<NoteFormData>({defaultValues: initialValues});

  //Cliente para invalidar los queries
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createNote,
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: (data) => {
      toast.success(data);
      queryClient.invalidateQueries({queryKey: ["task", taskId]});
      
      const submitInput = document.querySelector("#content") as HTMLInputElement;
      submitInput.value = "";
      console.log(submitInput?.value)
    }
  });

  //Obtener el id del proyecto y de la tarea
  const params = useParams();
  const projectId  = params.projectId!;

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const taskId = queryParams.get("viewTask")!;

  const handleAddNote = (formData: NoteFormData) => {
    const data = {
      projectId,
      taskId,
      formData
    }
    mutation.mutate(data);
  }

  return (
    <form
      onSubmit={handleSubmit(handleAddNote)}
      className="space-y-3"
      noValidate
    >
        <div className="flex flex-col gap-2">
            <label className="font-bold" htmlFor="content">Crear Nota</label>
            <input type="text" id="content" className="w-full p-3 border border-gray-300" placeholder="Contenido de la nota"
              {...register("content", { required: "El contenido de la nota es obligatorio"})}
            />
            {errors.content && (
              <ErrorMessage>{errors.content.message}</ErrorMessage>
            )}
        </div>

        <input type="submit" className="bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-2 text-white font-black cursor-pointer" value="Crear nota" />
    </form>
  )
}

export default AddNoteForm