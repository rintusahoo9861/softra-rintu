const parent = React.createElement
("div", {id:"parent"},
[React.createElement("div", {id:"child"},[
        React.createElement("h1",{},"this is h1"),
        React.createElement("h2",{},"this is h2")
        ]),
React.createElement("div", {id:"child2"},[
        React.createElement("h3",{},"this is h3"),
        React.createElement("h4",{},"this is h4")
        ])
]
);
console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent); 