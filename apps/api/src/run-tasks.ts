import {groupByTag, type Task, filterTasks, countByStatus, findTask, titlesByStatus, updateTask} from "./tasks.ts"

const tasks: Task[] = [

    {id: 1, title: "Write README", status: "done",  tags: ["docs"],
        assignee: "Price"},
    {id: 2, title: "Create tasks table", status: "doing",  tags: ["db", "api"],
        assignee: "Price"},
    {id: 3, title: "GET /tasks route", status: "todo",  tags: ["api"],
        assignee: "Alice"},
    {id: 4, title: "Login Page", status: "todo",  tags: ["web"]},

    {id: 5, title: "Seed Script", status: "todo", tags: ["db"]}
];

console.log("== Grouped by tag ==");
const byTag = groupByTag(tasks);
for(const [tag, group] of Object.entries(byTag)){
    const titles = group.map((task) => task.title);
    console.log(`${tag} (${group.length}): ${titles.join(", ")}`);
}


function printTitles(label: string, list: Task[]): void {
   const titles = list.map((task) => task.title);
    console.log(`${label}: ${titles.join(", ")}`);
}

console.log("== Filters ==");
printTitles("status todo", filterTasks(tasks, { status: "todo" }));
printTitles("tag api", filterTasks(tasks, { tag: "api" }));
printTitles("assignee Price", filterTasks(tasks, { assignee: "Price" }));
printTitles("todo + db", filterTasks(tasks, { status: "todo", tag: "db" }));
printTitles("no filter", filterTasks(tasks, {}));

console.log(countByStatus(tasks));

console.log(findTask(tasks, 3));
console.log(findTask(tasks, 99))

console.log(titlesByStatus(tasks, "todo"));

const demo: Task = {title: "ahhh", id : 6, status : "todo", tags: ["docs"]};

console.log({ ...demo, status: "done" });
console.log(demo);

console.log(updateTask(demo, { status: "done" }));

const describeTask = ({title, status} : Task) : string => `${title} is ${status}`;
console.log(describeTask(demo));

const missing = findTask(tasks, 99);
console.log(missing?.title);
if(missing === undefined){
    console.log("no task 99")
}else{
    console.log(missing.title);
}

console.log(findTask([], 1));