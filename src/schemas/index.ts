import z from "zod";

//Auth Schemas
export const AuthSchema = z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string(),
    current_password: z.string(),
    password_confirmation: z.string(),
    token: z.string()
});

//User's Schemas
export const UserSchema = AuthSchema.pick({
    email: true,
    name: true
}).extend({
    _id: z.string()
})

//Team's Scehmas
export const TeamMemberSchema = UserSchema.pick({
    email: true,
    name: true,
    _id: true
});
export const TeamMembersSchema = z.array(TeamMemberSchema);

//Notes' Schemas
export const NoteSchema = z.object({
    _id: z.string(),
    content: z.string(),
    createdBy: UserSchema,
    task: z.string(),
    createdAt: z.string()
});

//Task's Schemas
export const taskStatusSchema = z.enum(["pending" , "onHold" , "inProgress" , "underReview" , "completed"]);

const CompletedBySchema = z.object({
    _id: z.string(),
    user: UserSchema,
    status: taskStatusSchema
});

export const TaskSchema = z.object({
    _id: z.string(),
    name: z.string(),
    description: z.string(),
    projectId: z.string(),
    status: taskStatusSchema,
    completedBy: z.array(CompletedBySchema),
    notes: z.array(NoteSchema.extend({
        createdBy: UserSchema
    })),
    createdAt: z.string(),
    updatedAt: z.string()
});

export const TaskProjectSchema = TaskSchema.pick({
    _id: true,
    name: true,
    description: true,
    status: true
});

//Project's Schemas
export const ProjectSchema = z.object({
    _id: z.string(),
    projectName: z.string(),
    clientName: z.string(),
    description: z.string(),
    manager: z.string(),
    tasks: z.array(TaskProjectSchema),
    team: z.array( z.string() )
});

export const DashboardProjectsSchema = z.array(
    ProjectSchema.pick({
        _id: true,
        projectName: true,
        clientName: true,
        description: true,
        manager: true
    })
);

export const EditProjectSchema = ProjectSchema.pick({
    projectName: true,
    clientName: true,
    description: true,
})