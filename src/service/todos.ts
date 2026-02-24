import type { Todo } from "../types/Todo";
import {
  createTodoSchema,
  updateTodoSchema,
  idParamSchema,
} from "../validators/todoValidators";
import { z } from "zod";

let nextTodoId = 3;

const todos: Todo[] = [
  {
    id: 1,
    name: "Buy groceries",
    dueDate: "2024-12-31",
    completed: false,
  },
  {
    id: 2,
    name: "Walk the dog",
    dueDate: "2024-12-31",
    completed: false,
  },
];

export const getTodos = (): Todo[] => [...todos];

export const getTodoById = (id: number): Todo | undefined => {
  try {
    const validatedId = idParamSchema.parse({ id });
    return todos.find((todo) => todo.id === validatedId.id);
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(`Invalid ID: ${error.issues[0].message}`);
    }
    throw error;
  }
};

export const createTodo = (name: string, dueDate: string): Todo => {
  try {
    const validated = createTodoSchema.parse({ name, dueDate });

    const newTodo: Todo = {
      id: nextTodoId++,
      name: validated.name,
      dueDate: validated.dueDate,
      completed: false,
    };

    todos.push(newTodo);
    return newTodo;
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(`Validation failed: ${error.issues[0].message}`);
    }
    throw error;
  }
};

export const updateTodo = (
  id: number,
  updates: Partial<Omit<Todo, "id">>,
): Todo | undefined => {
  try {
    const validatedId = idParamSchema.parse({ id });
    const validatedUpdates = updateTodoSchema.parse(updates);

    const index = todos.findIndex((todo) => todo.id === validatedId.id);
    if (index === -1) return undefined;

    todos[index] = { ...todos[index], ...validatedUpdates };
    return todos[index];
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(`Validation failed: ${error.issues[0].message}`);
    }
    throw error;
  }
};

export const deleteTodoById = (id: number): Todo | undefined => {
  try {
    const validatedId = idParamSchema.parse({ id });
    const index = todos.findIndex((todo) => todo.id === validatedId.id);
    if (index === -1) return undefined;

    const [deleted] = todos.splice(index, 1);
    return deleted;
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(`Invalid ID: ${error.issues[0].message}`);
    }
    throw error;
  }
};
