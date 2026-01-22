import type { Request, Response } from "express";
import Project from "../models/Project.ts";

export class ProjectController {
  static createProject = async (req: Request, res: Response) => {
    const project = new Project(req.body);

    try {
      await project.save();
      res.send("Proyecto Creado Correctamente");
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Error en la conexión" });
    }
  };

  static getAllProjects = async (_: Request, res: Response) => {
    try {
      const project = await Project.find({});
      res.json(project);
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Error en la conexión" });
    }
  };
  static getProjectById = async (req: Request, res: Response) => {
    try {
      res.json(req.project);
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Error en la conexión" });
    }
  };
  static updateProject = async (req: Request, res: Response) => {
    try {
      req.project.clientName = req.body.clientName;
      req.project.projectName = req.body.projectName;
      req.project.description = req.body.description;
      await req.project.save();
      res.send("Proyecto actualizado correctamente");
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Error en la conexión" });
    }
  };

  static deleteProject = async (req: Request, res: Response) => {
    try {
      await req.project.deleteOne();
      res.send("Proyecto eliminado");
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Error en la conexión" });
    }
  };
}
