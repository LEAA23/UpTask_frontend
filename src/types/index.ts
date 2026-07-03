import z from "zod";
import { AuthSchema, NoteSchema, ProjectSchema, TaskProjectSchema, TaskSchema, taskStatusSchema, TeamMemberSchema, UserSchema } from "../schemas";

//Auth Types
export type Auth = z.infer<typeof AuthSchema>;
export type UserLoginForm = Pick<Auth, "email" | "password">;
export type UserRegistrationForm = Pick<Auth, "name" | "email" | "password" | "password_confirmation">;
export type RequestConfirmationCodeForm = Pick<Auth, "email">;
export type ConfirmToken = Pick<Auth, "token">;
export type ResetPasswordForm = Pick<Auth, "email">;
export type NewPasswordForm = Pick<Auth, "password" | "password_confirmation">;
export type UpdateCurrentUserPasswordForm = Pick<Auth, "password" | "password_confirmation" | "current_password">;
export type checkPasswordForm = Pick<Auth, "password">;

//User Types
export type User = z.infer<typeof UserSchema>;
export type UserProfileForm = Pick<User, "name" | "email">;

//Team Types
export type TeamMember = z.infer<typeof TeamMemberSchema>;
export type TeamMemberForm = Pick<TeamMember, "email">;

//Note types
export type Note = z.infer<typeof NoteSchema>;
export type NoteFormData = Pick<Note, "content">;

//Task Types
export type Task =  z.infer<typeof TaskSchema>;
export type TaskStatus = z.infer<typeof taskStatusSchema>;
export type TaskFormData = Pick<Task, "name" | "description">;
export type TaskProject = z.infer<typeof TaskProjectSchema>;

//Project Types
export type Project = z.infer<typeof ProjectSchema>;
export type ProjectFormData = Pick<Project, "projectName" | "clientName" | "description">;