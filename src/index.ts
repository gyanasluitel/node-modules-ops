// Node JS - HTTP module

// import http from "http";

// const server = http.createServer((req, res) => {
//     res.writeHead(200, { "Content-Type": "text/plain" });
//     res.end("Hello World");
// })

// server.listen(3000, () => {
//     console.log("Server is running on port 3000");
// })


// Node JS - OS module

// import os from "os";

// console.log("OS Platform: ", os.platform());


// Node Js - File System module

// import { writeFile, readFile, mkdir } from "node:fs/promises";

// const createHelloWorld = async () => {
//     await mkdir("output", { recursive: true });
// }

// interface ParsedData {
//     name?: string;
//     age?: number;
// }

// interface UpdatedDikshyant extends ParsedData {
//     address: string;
// }

// const studyFile = async () => {
//     console.log("Current directory", __dirname);
//     console.log("Current file", __filename);

//     const filePath = __dirname + "/../output/dikshyant.json"; 

//     const data = await readFile(filePath, "utf-8");

//     const parsedData: ParsedData[] = JSON.parse(data);

//     console.log(parsedData);

//     const firstElement = parsedData[0];

//     console.log("First element", firstElement);

//     let updatedData: UpdatedDikshyant = {
//             name: firstElement?.name ?? "",
//             age: firstElement?.age ?? 0,
//             address: "Sinamangal"
//         }

//     const outputFilePath = __dirname + "/../output/dikshyant-updated.json";

//     await writeFile(outputFilePath, JSON.stringify(updatedData, null, 2), "utf-8");
// }

// // createHelloWorld();

// studyFile();


// Node JS - Readline module

// import readline from "readline/promises";
// import { formatOutput } from "./utils";

// const readNumberFunc = async () => {
//     const rl = readline.createInterface({
//         input: process.stdin,
//         output: process.stdout
//     });

//     const answer = await rl.question("Enter a number: ");  

//     formatOutput(answer);
//     rl.close();
// }

//  readNumberFunc();


// console.log(new Date().toISOString());
// console.log(new Date().toISOString().replace(/[\W_]+/g, "_"));