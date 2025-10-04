import { loadGameSaving } from "./loadGameSaving";

loadGameSaving().then(saving => {
    console.log(saving);
});