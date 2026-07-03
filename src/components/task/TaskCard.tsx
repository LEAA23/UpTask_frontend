import type { TaskProject } from "../../types"
import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { EllipsisVerticalIcon } from "@heroicons/react/20/solid";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTask } from "../../api/taskApi";
import { toast } from "react-toastify";
import { useDraggable } from "@dnd-kit/core";


type TaskCardProps = {
    task: TaskProject;
    canEdit: boolean;
}

const TaskCard = ({task, canEdit} : TaskCardProps) => {

    //Draggable
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: task._id
    });

    const navigate = useNavigate();

    //Obtener el proyecto
    const params = useParams();
    const projectId = params.projectId!;

    //Intanciamos queryClient
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: deleteTask,
        onSuccess: (data) => {
            toast.success(data);
            queryClient.invalidateQueries({queryKey: ["project", projectId]})

        },
        onError: (error) => {
            toast.error(error.message);
        }
    });

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        padding: "1.25rem",
        backgroundColor: "#FFF",
        width: "300px",
        display: "flex",
        borderWidth: "1px",
        borderColor: "rgb(203 213 255 / var(--tw-border-opacity))"
    } : undefined;
    
  return (
    <li className="p-5 bg-white border border-slate-300 flex justify-between gap-3">
        <div
            {...listeners}
            {...attributes}
            ref={setNodeRef}
            className="min-w-0 flex flex-col gap-y-4"
            style={style}
        >
            <p
                className="text-xl font-bolld text-slate-600 text-left"
            >
                {task.name}
            </p>
            <p className="text-slate-500">{task.description}</p>
        </div>
        <div className="flex shrink-0  gap-x-6">
            <Menu as="div" className="relative flex-none">
                <Menu.Button className="-m-2.5 block p-2.5 text-gray-500 hover:text-gray-900">
                    <span className="sr-only">opciones</span>
                    <EllipsisVerticalIcon className="h-9 w-9" aria-hidden="true" />
                </Menu.Button>
                <Transition as={Fragment} enter="transition ease-out duration-100" enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100" leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100" leaveTo="transform opacity-0 scale-95">
                    <Menu.Items
                        className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none">
                        <Menu.Item>
                            <button type='button' onClick={() => navigate(location.pathname + `?viewTask=${task._id}`)} className='block px-3 py-1 text-sm leading-6 text-gray-900'>
                                Ver Tarea
                            </button>
                        </Menu.Item>
                        {canEdit && (
                            <>
                                <Menu.Item>
                                    <button type='button'  onClick={() => navigate(location.pathname + `?editTask=${task._id}`)} className='block px-3 py-1 text-sm leading-6 text-gray-900'>
                                        Editar Tarea
                                    </button>
                                </Menu.Item>

                                <Menu.Item>
                                    <button type='button' onClick={() => mutation.mutate({projectId, taskId: task._id})} className='block px-3 py-1 text-sm leading-6 text-red-500'>
                                        Eliminar Tarea
                                    </button>
                                </Menu.Item>
                            </>
                        )}
                        
                    </Menu.Items>
                </Transition>
            </Menu>
        </div>
    </li>
  )
}

export default TaskCard