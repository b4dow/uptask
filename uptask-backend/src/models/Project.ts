import mongoose, { Schema, Document, Types, type PopulatedDoc } from "mongoose";
import type { TaskI } from "./Task";

export interface ProjectI extends Document {
  projectName: string;
  clientName: string;
  description: string;
  tasks: PopulatedDoc<TaskI & Document>[];
}

const ProjectSchema: Schema = new Schema(
  {
    projectName: {
      type: String,
      required: true,
      trim: true,
    },
    clientName: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    tasks: [
      {
        type: Types.ObjectId,
        ref: "Task",
      },
    ],
  },
  { timestamps: true },
);

const Project = mongoose.model<ProjectI>("Project", ProjectSchema);
export default Project;
