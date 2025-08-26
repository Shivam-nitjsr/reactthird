const element=React.createElement("h1",{id:"first",classNAme:"shivam",style:{backgroundColor:"blue",fontSize:"30px",color:"pink"}},"Hello Shivam Bhai");

// ReactDOM.render(element,document.getElementById("root"));

// Upar wala line chal to jaiga lekin error because react 18 me Not supported

// new way


const element2=React.createElement("h1",{id:"second",className:"fourth"},"hello Bhai namaste");

const root=ReactDOM.createRoot(document.getElementById("root"));

root.render(element);
root.render(element2);

// render karne se purana data saaf aur naya wala enter suppose dono ko dalna hai

const div1=React.createElement("div",{},[element,element2]);

root.render(div1);