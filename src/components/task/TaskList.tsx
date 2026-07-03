import { DndContext, type DragEndEvent } from "@dnd-kit/core";
import { statusTranslations } from "../../locales/es";
import type { Project, TaskProject, TaskStatus } from "../../types"
import DropTask from "./DropTask";
import TaskCard from "./TaskCard";
import { updateTaskStatus } from "../../api/taskApi";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

type TaskListProps = {
    tasks: TaskProject[];
    canEdit: boolean;
}

type GroupedTasks = {
    [key: string] : TaskProject[];
}

const initialStatusGroups : GroupedTasks = {
    pending: [],
    onHold: [],
    inProgress: [],
    underReview: [],
    completed: []
}

const statusStyles : {[key: string] : string}= {
    pending: "border-t-slate-500",
    onHold: "border-t-red-500",
    inProgress: "border-t-blue-500",
    underReview: "border-t-amber-500",
    completed: "border-t-emerald-500"
}

const TaskList = ({tasks, canEdit} : TaskListProps) => {


    //recuperar el id del proyecto
    const params = useParams();
    const projectId = params.projectId!;

    const queryClient = useQueryClient();

    //Mutacion para el estado de la tarea
    const mutation = useMutation({
        mutationFn: updateTaskStatus,
        onSuccess: (data) => {
            toast.success(data);
            queryClient.invalidateQueries({queryKey: ["project", projectId]});
            // queryClient.invalidateQueries({queryKey: ["task", taskId]});
        },
        onError: (error) => {
            toast.error(error.message);
        }
    });

    const groupedTasks = tasks.reduce( (acc, task) => {
        let currentGroup = acc[task.status] ? [...acc[task.status]] : [];
        currentGroup = [...currentGroup, task];
        return { ...acc, [task.status]: currentGroup}
    }, initialStatusGroups );

    const hanldeDragEnd = (e : DragEndEvent) => {
        const {over, active} = e;

        

        if(over && active.id) {
            const taskId = active.id.toString();
            const status = over.id as TaskStatus; 
            mutation.mutate({projectId, taskId, status});

            queryClient.setQueryData(["project", projectId], (oldData : Project) => {
                const updatedTasks = oldData.tasks.map((task) => {
                    if(task._id === taskId) {
                        return {
                            ...task,
                            status
                        }
                    }
                    return task;
                });

                return {
                    ...oldData,
                    tasks: updatedTasks
                }
            });
        }
    }
  return (
    <>
        <h2 className="text-5xl font-black my-10">Tareas</h2>

        <div className='flex gap-5 overflow-x-scroll 2xl:overflow-auto pb-32'>
            <DndContext onDragEnd={hanldeDragEnd}>
                {Object.entries(groupedTasks).map(([status, tasks]) => (
                    <div key={status} className='min-w-[300px] 2xl:min-w-0 2xl:w-1/5'>
                        <h3 className={`capitalize text-xl font-light border border-slate-300 bg-white p-3 border-t-8 ${statusStyles[status]}`}>{statusTranslations[status]}</h3>
                        <DropTask  status={status}/>
                        <ul className='mt-5 space-y-5'>
                            {tasks.length === 0 ? (
                                <li className="text-gray-500 text-center pt-3">No Hay tareas</li>
                            ) : (
                                tasks.map(task => <TaskCard key={task._id} task={task} canEdit={canEdit} />)
                            )}
                        </ul>
                    </div>
                ))}
            </DndContext>
        </div>
    </>
  )
}

export default TaskList