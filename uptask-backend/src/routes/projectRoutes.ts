import { Router } from "express";
import { body, param } from "express-validator";
import { ProjectController } from "../controllers/ProjectController.ts";
import { handleInputErrors } from "../middleware/validation.ts";
import { TaskController } from "../controllers/taskController.ts";
import { validateProjectExists, validateSingleProjectExist } from "../middleware/project.ts";
import { taskBelongsToProject, validateTaskExist } from "../middleware/task.ts";

const router = Router();

router.post(
  "/",
  body("projectName")
    .notEmpty()
    .withMessage("El nombre del Proyecto es obligatorio"),
  body("clientName")
    .notEmpty()
    .withMessage("El nombre del Cliente es obligatorio"),
  body("description")
    .notEmpty()
    .withMessage("La Descripción del Proyecto es obligatorio"),
  handleInputErrors,
  ProjectController.createProject,
);

router.get("/", ProjectController.getAllProjects);

router.get(
  "/:id",
  param("id").isMongoId().withMessage("ID no válido"),
  handleInputErrors,
  validateSingleProjectExist,
  ProjectController.getProjectById,
);

router.put(
  "/:id",
  param("id").isMongoId().withMessage("ID no válido"),
  body("projectName")
    .notEmpty()
    .withMessage("El nombre del Proyecto es obligatorio"),
  body("clientName")
    .notEmpty()
    .withMessage("El nombre del Cliente es obligatorio"),
  body("description")
    .notEmpty()
    .withMessage("La Descripción del Proyecto es obligatorio"),
  handleInputErrors,
  validateSingleProjectExist,
  ProjectController.updateProject,

);

router.delete(
  "/:id",
  param("id").isMongoId().withMessage("ID no válido"),
  handleInputErrors,
  validateSingleProjectExist,
  ProjectController.deleteProject,
);

// router for task
router.post(
  "/:projectId/tasks",
  body("name").notEmpty().withMessage("el nombre de la tarea es obligatorio"),
  body("description")
    .notEmpty()
    .withMessage("la descripcion de la tarea es obligatoria"),
  handleInputErrors,
  validateProjectExists,
  TaskController.createTask,
);

router.get(
  "/:projectId/tasks",
  param("projectId").isMongoId().withMessage("ID no válido"),
  handleInputErrors,
  validateProjectExists,
  TaskController.getProjectTasks,
);

router.get(
  "/:projectId/tasks/:taskId",
  param("taskId").isMongoId().withMessage("ID no válido"),
  handleInputErrors,
  validateProjectExists,
  validateTaskExist,
  taskBelongsToProject,
  TaskController.getProjectTaskById,
);


router.put("/:projectId/tasks/:taskId",
  param("taskId").isMongoId().withMessage("ID no válido"),
  body("name").notEmpty().withMessage("El nombre de la tarea es obligatorio"),
  body("description").notEmpty().withMessage("La descripción de la tarea es obligatoria"),
  handleInputErrors,
  validateProjectExists,
  validateTaskExist,
  taskBelongsToProject,
  TaskController.updatedTask

)

router.delete("/:projectId/tasks/:taskId",
  param("taskId").isMongoId().withMessage("ID no válido"),
  handleInputErrors,
  validateProjectExists,
  validateTaskExist,
  taskBelongsToProject,
  TaskController.deleteTask

)

router.post("/:projectId/tasks/:taskId/status",
  param("taskId").isMongoId().withMessage("ID no válido"),
  body("status").notEmpty().withMessage('El estado es obligatorio'),
  handleInputErrors,
  validateProjectExists,
  validateTaskExist,
  taskBelongsToProject,
  TaskController.updateStatus
)

export default router;
