import type { Request, Response } from "express";
import Task from "../models/Task.ts";

export class TaskController {

  static createTask = async (req: Request, res: Response) => {
    try {
      const task = new Task(req.body);
      task.project = req.project._id;
      req.project.tasks.push(task._id);
      await Promise.allSettled([task.save(), req.project.save()]);
      res.status(201).send("Tarea creada correctamente");
    } catch (error) {
      res.status(500).json({ error: "Hubo un error" });
    }
  };
  static getProjectTasks = async (req: Request, res: Response) => {
    try {
      const tasks = await Task.find({
        project: req.project._id,
      }).populate("project");
      res.status(200).json(tasks);
    } catch (error) {
      res.status(500).json({ error: "Hubo un error" });
    }
  };

  static getProjectTaskById = async (req: Request, res: Response) => {
    try {
      return res.status(200).json(req.task)
    } catch (error) {
      res.status(500).json({ error: "Hubo un error" });
    }
  };
  static updatedTask = async (req: Request, res: Response) => {
    try {
      req.task.name = req.body.name
      req.task.description = req.body.description
      await req.task.save()
      res.send("Tarea actualizada Correctamente")
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: "Hubo un error" })
    }
  }
  static deleteTask = async (req: Request, res: Response) => {
    try {
      req.project.tasks = req.project.tasks.filter(task => task?._id.toString() !== req.task._id.toString())
      await Promise.allSettled([req.task.deleteOne(), req.project.save()])
      res.status(200).send("Tarea eliminada correctamente")
    } catch (error) {

      console.error(error)
      return res.status(500).json({ error: "Error en la conexión de la DDBB" })

    }
  }

  static updateStatus = async (req: Request, res: Response) => {
    try {

      const { status } = req.body
      req.task.status = status
      await req.task.save()
      res.status(200).send("Tarea Actualizada Correctamente")
    } catch (error) {
      console.log(error)
      return res.status(500).json({ error: "Error en la conexión a la DB" })
    }
  }
}
