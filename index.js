module.exports = class JavaScripter {

    constructor() {
        this.widget = null;
        this.window = null;
    }


    start() {
        this.createWidget();
    }


    createWidget() {

        this.widget = document.createElement("div");

        this.widget.id = "javascripter-widget";

        this.widget.innerText = "JS";


        this.widget.style = `
            position: fixed;
            top: 20px;
            left: 20px;

            width: 45px;
            height: 45px;

            background: #5865F2;
            color: white;

            display:flex;
            align-items:center;
            justify-content:center;

            border-radius:12px;

            font-weight:bold;
            font-size:16px;

            cursor:pointer;

            z-index:999999;
            user-select:none;
        `;


        document.body.appendChild(this.widget);


        this.widget.onclick = () => {
            this.openWindow();
        };


        this.drag(this.widget);
    }



    openWindow(){

        if(this.window) return;


        this.window = document.createElement("div");


        this.window.innerHTML = `

        <h3>
        JavaScripter
        </h3>


        <textarea
        id="js-input"
        placeholder="Enter JavaScript..."
        ></textarea>


        <br>


        <button id="execute">
        Execute
        </button>


        <button id="close">
        Close
        </button>


        <h4>
        Console
        </h4>


        <pre id="console">
        </pre>

        `;



        this.window.style = `

            position:fixed;

            top:100px;
            left:100px;

            width:400px;

            background:#111;

            color:white;

            padding:20px;

            border-radius:15px;

            z-index:999999;

        `;



        document.body.appendChild(this.window);



        this.window.querySelector("#close").onclick=()=>{

            this.window.remove();
            this.window=null;

        };


    }



    drag(element){

        let moving=false;
        let x,y;


        element.onmousedown=(e)=>{

            moving=true;

            x=e.clientX-element.offsetLeft;
            y=e.clientY-element.offsetTop;

        };


        document.onmousemove=(e)=>{

            if(!moving)return;

            element.style.left =
            e.clientX-x+"px";


            element.style.top =
            e.clientY-y+"px";

        };


        document.onmouseup=()=>{

            moving=false;

        };

    }



    stop(){

        this.widget?.remove();

        this.window?.remove();

    }

};
