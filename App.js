// const heading = React.createElement("h1" , {id:"heading"} , "Hello World using React.js");

const parent = React.createElement(
    "div",{id:"parent"},
     React.createElement("div",{id:"child"}, 
        [React.createElement("h1",{},"Inside h1"),
         React.createElement("h2",{},"Inside h2"),
        ]
        )
    );
    
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);