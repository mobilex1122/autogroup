import van from "vanjs-core"

const {div,h1} = van.tags;

const appRoot = document.getElementById("app")


const app = div(h1("APP"))


appRoot?.appendChild(app)






