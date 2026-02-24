import type { Request, Response } from "express";
import {
  createTodo,
  deleteTodoById,
  getTodoById,
  getTodos,
  updateTodo,
} from "../service/todos";

import {
  createTodoSchema,
  updateTodoSchema,
  idParamSchema,
} from "../validators/todoValidators";

export const listTodos = (_req: Request, res: Response): void => {
  try {
    const allTodos = getTodos();
    res.json(allTodos);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getSingleTodo = (req: Request, res: Response): void => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const parsed = idParamSchema.safeParse({ id: parseInt(id) });

    if (!parsed.success) {
      res.status(400).json({ errors: parsed.error.flatten() });
      return;
    }

    const todo = getTodoById(parsed.data.id);

    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    res.json(todo);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createSingleTodo = (req: Request, res: Response): void => {
  try {
    const parsed = createTodoSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({ errors: parsed.error.flatten() });
      return;
    }

    const { name, dueDate } = parsed.data;
    const newTodo = createTodo(name, dueDate);

    res.status(201).json(newTodo);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message });
      return;
    }
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateSingleTodo = (req: Request, res: Response): void => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const idParsed = idParamSchema.safeParse({ id: parseInt(id) });
    if (!idParsed.success) {
      res.status(400).json({ errors: idParsed.error.flatten() });
      return;
    }

    const bodyParsed = updateTodoSchema.safeParse(req.body);
    if (!bodyParsed.success) {
      res.status(400).json({ errors: bodyParsed.error.flatten() });
      return;
    }

    const updated = updateTodo(idParsed.data.id, bodyParsed.data);

    if (!updated) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    res.json(updated);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message });
      return;
    }
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteSingleTodo = (req: Request, res: Response): void => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const parsed = idParamSchema.safeParse({ id: parseInt(id) });

    if (!parsed.success) {
      res.status(400).json({ errors: parsed.error.flatten() });
      return;
    }

    const deleted = deleteTodoById(parsed.data.id);

    if (!deleted) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    res.json(deleted);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message });
      return;
    }
    res.status(500).json({ message: "Internal server error" });
  }
};
