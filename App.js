
const parent = React.createElement("div", {id: "parent"}, [
  React.createElement("div", {id: "child1"}, [
   React.createElement("h1", {}, "it is h1 tag"),
   React.createElement("h2", {}, "it is h2 tag")
  ]),
  React.createElement("div", {id: "child1"}, [
   React.createElement("h1", {}, "it is h1 tag"),
   React.createElement("h2", {}, "it is h2 tag")
  ])])

    console.log(parent)
   const root = ReactDOM.createRoot(document.getElementById("root"))
   root.render(parent);   