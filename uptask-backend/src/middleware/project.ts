import type { Request, Response, NextFunction } from "express";
import Project, { type ProjectI } from "../models/Project.ts";

declare global {
  namespace Express {
    interface Request {
      project: ProjectI;
    }
  }
}

export async function validateProjectExists(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { projectId } = req.params;
    const project = await Project.findById(projectId).populate("tasks")
    if (!project) {
      const error = new Error("Proyecto no encontrado");
      return res.status(404).json({ error: error.message });
    }
    req.project = project;
    next();
  } catch (error) {
    res.status(500).json({ error: "Hubo un error en la conexión de la DB" });
  }
}

export async function validateSingleProjectExist(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params

    const project = await Project.findById(id).populate("tasks")

    if (!project) {
      const error = new Error("Proyecto no encontrado")
      return res.status(404).json({ error: error.message })
    }

    req.project = project
    next()
  } catch (error) {
    console.log(error)
    res.status(500).json({ error: "Hubo un error en la conexion de la DB" })
  }
}
