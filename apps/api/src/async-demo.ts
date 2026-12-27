import { resourceLimits } from "node:worker_threads";
import type { Task } from "./tasks.ts";
import { error } from "node:console";

const fakeDb: Task[] = [
  { id: 1, title: "Write README", status: "done", tags: ["docs"] },
  { id: 2, title: "Create tasks table", status: "doing", tags: ["db"] },
  { id: 3, title: "GET /tasks route", status: "todo", tags: ["api"] },
];

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function loadTask(id: number): 
Promise<Task | undefined> {
    await wait(300);
    if(id <= 0){
        throw new Error("invalid id number");
    }
    return fakeDb.find((task) => task.id === id)
}

try{
    const tsk = await loadTask(-2);
    console.log(tsk);
} catch (err){
    if(err instanceof Error){
        console.log("failed", err.message);
    }
}

const res =  await Promise.allSettled([

    loadTask(1),
    loadTask(-2),
    loadTask(3),

]);

for (const r of res){

    if( r.status === "fulfilled"){
        console.log("ok: ", r.value);
    }else{
        console.log("failed: ", r.reason.message);
    }
}


console.log("still running");


async function withRetry(
  fn: () => Promise<Task | undefined>,
  attempts: number,
): Promise<Task | undefined> {
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      console.log("attempt", attempt, "failed");
      await wait(200);
    }
  }
  throw new Error("gave up")
}

let calls = 0;
async function flakyLoad(): Promise<Task | undefined> {
  calls++;
  if (calls < 3) {
    throw new Error("connection dropped");
  }
  return loadTask(2);
}

console.log("retry got:", await withRetry(flakyLoad, 5));