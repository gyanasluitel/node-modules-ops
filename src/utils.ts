import chalk from "chalk";

const formatOutput = (answer: string) => {
    // console.log("You entered: ", answer);
    console.log(chalk.green("You entered: ") + chalk.blue(answer));
}

export { formatOutput };