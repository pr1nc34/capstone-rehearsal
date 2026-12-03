import { fileURLToPathBuffer } from "node:url";

export type Status = "todo" | "doing" | "done"

export type Task = {

    id: number;
    title: string;
    status: Status;
    tags: string[];
    assignee?: string;
};


export function groupByTag(tasks: Task[]): Record<string, Task[]> {

    const groups: Record<string, Task[]> = {};

    for(const task of tasks){
        for(const tag of task.tags){
            if(groups[tag] === undefined){
                groups[tag] = [];
            }

            groups[tag].push(task);
        }
    }

    return groups;
}


// What to filter by. Every field is optional: leaving one out means "any".
export type TaskFilter = {
  status?: Status;
  tag?: string;
  assignee?: string;
};

// Keep only the tasks that match every field set in the filter.
export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  return tasks.filter((task) => {
    if (filter.status !== undefined && task.status !== filter.status) {
      return false;
    }
    if(filter.tag !== undefined && !task.tags.includes(filter.tag)){
        return false;
    }

    if(filter.assignee !== undefined && task.assignee != filter.assignee){
        return false;
    }

    return true;
  });
}