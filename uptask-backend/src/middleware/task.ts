import type { Request, Response, NextFunction } from "express"
import Task, { type TaskI } from "../models/Task.ts"

declare global {
  namespace Express {
    interface Request {
      task: TaskI
    }
  }
}

export async function validateTaskExist(
  req: Request,
  res: Response,
  next: NextFunction) {
  try {
    const { taskId } = req.params
    const task = await Task.findById(taskId)

    if (!task) {
      const error = new Error("Tarea no encontrada")
      return res.status(404).json({ error: error.message })
    }



    req.task = task
    next()
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Error en la conexión al validar la task" })
  }
}

export async function taskBelongsToProject(req: Request, res: Response, next: NextFunction) {
  try {
    if (req.task.project.toString() !== req.project._id.toString()) {
      const error = new Error("Tarea no pertenece al Projecto")
      return res.status(404).json({ error: error.message })
    }
    next()
  } catch (error) {
    console.log(error)
    res.status(500).json({ error: "Error en la conexión" })

  }
}
