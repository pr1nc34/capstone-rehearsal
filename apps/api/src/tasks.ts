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

    if(filter.assignee !== undefined && task.assignee !== filter.assignee){
        return false;
    }

    return true;
  });
}


export function countByStatus(tasks : Task[]) : Record<Status, number>{

    const counts : Record<Status, number> = {done: 0, doing: 0, todo: 0};

    for (const task of tasks) {
        counts[task.status]++; 
    }

    return counts;
}

export const findTask = (tasks : Task[], id : number) : Task | undefined => {

    return tasks.find((task) => task.id === id);
};

export const titlesByStatus = (tasks: Task[], name: Status): string[] => {return tasks.filter((task) => task.status === name).map((task) => task.title)};

export const updateTask = (task: Task, changes: Partial<Task>): Task => ({...task,...changes});