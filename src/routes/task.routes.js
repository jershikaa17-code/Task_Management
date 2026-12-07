router.get("/tasks/:id", requireAuth, loadTaskAccess, taskController.getTask);
router.patch("/tasks/:id", requireAuth, loadTaskAccess, validate({ body: updateTaskSchema }), taskController.updateTask);
router.get("/users/me/tasks", requireAuth, taskController.getMyTasks);
