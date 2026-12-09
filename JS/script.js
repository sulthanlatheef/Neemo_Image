/*
===========================================
Nemo Client Version
(Update this for every release)
===========================================
*/

const NEMO_VERSION = "1.3.6 Beta";

/*
===========================================
Control Server
===========================================
*/

const CONTROL_SERVER =
    "https://neemo-controller-server.onrender.com";
   
   
    const expandLogsBtn =
    document.getElementById(
        "expandLogsBtn"
    );
const refreshLogsBtn =
    document.getElementById("refreshLogsBtn");
const logsModal =
    document.getElementById(
        "logsModal"
    );

const closeLogsModal =
    document.getElementById(
        "closeLogsModal"
    );

const modalLogContainer =
    document.getElementById(
        "modalLogContainer"
    );


    const loadBtn =
        document.getElementById("loadFramesBtn");

    const generateBtn =
        document.getElementById("generateBtn");

   const imageFile =
    document.getElementById("imageFile");

const selectImageBtn =
    document.getElementById("selectImageBtn");

const uploadImageBtn =
    document.getElementById("uploadImageBtn");
let imageUploadRunning = false;
let generateRunning = false;
let flaskIsRunning = false;

const selectedImageName =
    document.getElementById("selectedImageName");

    const responseBox =
        document.getElementById("responseBox");

    const copyBtn =
        document.getElementById("copyBtn");

    const dropdown =
        document.getElementById("dropdown");

    const selectHeader =
        document.getElementById("selectHeader");

    const selectedText =
        document.getElementById("selectedText");

    const fileKeyEl =
        document.getElementById("fileKey");

    const framesLoadedEl =
        document.getElementById("framesLoaded");
    let Neemobtnstatus = false;

   function updateNeemoButtonState() {

    if (!Neemobtnstatus) {

        const shouldDisable = flaskIsRunning;

        startNemoBtn.disabled = shouldDisable;

        startNemoBtn.style.opacity =
            shouldDisable
                ? "0.6"
                : "1";

        startNemoBtn.style.cursor =
            shouldDisable
                ? "not-allowed"
                : "pointer";
    }
}


    const selectedFrameEl =
        document.getElementById("selectedFrame");
    const startServerBtn =
    document.getElementById("startServerBtn");

const stopServerBtn =
    document.getElementById("stopServerBtn");

const restartServerBtn =
    document.getElementById("restartServerBtn");

const logContainer =
    document.getElementById("logContainer");
const startNemoBtn =
    document.getElementById(
        "startNemoBtn"
    );
const stopNemoBtn =
    document.getElementById(
        "stopNemoBtn"
    );
const startNemoText =
    document.getElementById(
        "startNemoText"
    );
const flaskStatus =
    document.getElementById(
        "flaskStatus"
    );
const stickBottomBtn =
    document.getElementById(
        "stickBottomBtn"
    );
const debugFilterBtn =
    document.getElementById(
        "debugFilterBtn"
    );
const logSearchInput =
    document.getElementById(
        "logSearchInput"
    );
const expandResponseBtn =
    document.getElementById(
        "expandResponseBtn"
    );
const downloadResponseBtn =
    document.getElementById(
        "downloadResponseBtn"
    );

const responseModal =
    document.getElementById(
        "responseModal"
    );

const closeResponseModal =
    document.getElementById(
        "closeResponseModal"
    );

const modalResponseContainer =
    document.getElementById(
        "modalResponseContainer"
    );
const jsonSearchInput =
    document.getElementById(
        "jsonSearchInput"
    );

const jsonSearchCount =
    document.getElementById(
        "jsonSearchCount"
    );

const nextJsonMatch =
    document.getElementById(
        "nextJsonMatch"
    );

const prevJsonMatch =
    document.getElementById(
        "prevJsonMatch"
    );


const envToggle = document.getElementById("environmentToggle");
const localLabel = document.getElementById("localLabel");
const devLabel = document.getElementById("devLabel");
const logsPanel = document.getElementById("logsPanel");

let environment = "local";

function updateUploadImageButtonState() {

    const shouldDisable =
        !flaskIsRunning ||
        imageUploadRunning;

    uploadImageBtn.disabled =
        shouldDisable;

    uploadImageBtn.style.opacity =
        shouldDisable
            ? "0.6"
            : "1";

    uploadImageBtn.style.cursor =
        shouldDisable
            ? "not-allowed"
            : "pointer";
}

function generateButtonState() {

    const shouldDisable =
        !flaskIsRunning ||
        generateRunning;

    uploadHtmlCssBtn.disabled =
        shouldDisable;

    uploadHtmlCssBtn.style.opacity =
        shouldDisable
            ? "0.6"
            : "1";

    uploadHtmlCssBtn.style.cursor =
        shouldDisable
            ? "not-allowed"
            : "pointer";
}

envToggle.addEventListener("change", async function () {

    if (this.checked) {
        environment = "dev";
        localLabel.classList.remove("active");
        devLabel.classList.add("active");

        logsPanel.classList.add("dev-mode");

    } else {
        environment = "local";
        localLabel.classList.add("active");
        devLabel.classList.remove("active");

        logsPanel.classList.remove("dev-mode");
    }

    try {

        const response = await fetch("http://127.0.0.1:3001/set-environment", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                environment: environment
            })
        });

        const result = await response.json();

        console.log("Environment updated:", result.environment);

    } catch (err) {
        console.error("Failed to update environment:", err);
    }

});

async function loadEnvironment() {

    try {

        const response = await fetch("http://127.0.0.1:3001/get-environment");
        const data = await response.json();

        environment = data.environment;

        if (environment === "dev") {

            envToggle.checked = true;
            localLabel.classList.remove("active");
            devLabel.classList.add("active");

            logsPanel.classList.add("dev-mode");

        } else {

            envToggle.checked = false;
            localLabel.classList.add("active");
            devLabel.classList.remove("active");

            logsPanel.classList.remove("dev-mode");
        }

    } catch (err) {

        console.error("Failed to load environment:", err);

    }

}

window.addEventListener("DOMContentLoaded", loadEnvironment);

window.addEventListener("DOMContentLoaded", loadEnvironment);
function searchJson(){

    const query =
        jsonSearchInput.value
        .trim()
        .toLowerCase();

    currentSearchText =
        query;

    searchMatches = [];

    currentMatchIndex = -1;

    if(!query){

        jsonSearchCount.textContent =
            "0 / 0";

        renderVirtualRows();

        return;
    }

    virtualLines.forEach(

        (line,index)=>{

            if(

                line
                .toLowerCase()
                .includes(query)

            ){

                searchMatches.push(index);

            }

        }

    );

    if(searchMatches.length){

        currentMatchIndex = 0;

        jumpToMatch(0);

    }

    updateSearchCounter();

    renderVirtualRows();
}

function searchNormalJson(){

    const query =
        jsonSearchInput.value
        .trim()
        .toLowerCase();

    normalSearchMatches = [];

    normalMatchIndex = -1;

   
   if(!query){

    jsonSearchCount.textContent =
        "0 / 0";

    renderNormalRows();

    return;
}

   normalLines.forEach(

    (line,index)=>{

        if(

            line
            .toLowerCase()
            .includes(query)

        ){

            normalSearchMatches.push(
                index
            );
        }
    }
);

  if(
    normalSearchMatches.length
){

    normalMatchIndex = 0;

    renderNormalRows();

    jumpToNormalMatch(0);
}

    updateNormalCounter();
}
function updateNormalCounter(){

    if(
        !normalSearchMatches.length
    ){

        jsonSearchCount.textContent =
            "0 / 0";

        return;
    }

    jsonSearchCount.textContent =

        `${normalMatchIndex + 1}
         /
         ${normalSearchMatches.length}`;
}

    

function jumpToNormalMatch(
    index
){

    const rows =

        modalResponseContainer
        .querySelectorAll(
            ".json-line"
        );

    const target =

        rows[
            normalSearchMatches[
                index
            ]
        ];

    if(!target){
        return;
    }

    target.scrollIntoView({

        behavior:"smooth",

        block:"center"
    });

}
function updateSearchCounter(){

    if(!searchMatches.length){

        jsonSearchCount.textContent =
            "0 / 0";

        return;
    }

    jsonSearchCount.textContent =

        `${currentMatchIndex + 1}
         /
         ${searchMatches.length}`;
}

function jumpToMatch(index){

    const viewport =
        document.getElementById(
            "virtualViewport"
        );

    if(!viewport){
        return;
    }

    const targetLine =
        searchMatches[index];

    viewport.scrollTop =

        targetLine *
        LINE_HEIGHT;
}
nextJsonMatch.addEventListener(

    "click",

    ()=>{

        const viewport =

            document.getElementById(
                "virtualViewport"
            );

        if(viewport){

            if(
                !searchMatches.length
            ){
                return;
            }

            currentMatchIndex++;

            if(
                currentMatchIndex >=
                searchMatches.length
            ){

                currentMatchIndex = 0;
            }

            jumpToMatch(
                currentMatchIndex
            );

            updateSearchCounter();

            renderVirtualRows();

        }else{

            if(
                !normalSearchMatches.length
            ){
                return;
            }

            normalMatchIndex++;

            if(
                normalMatchIndex >=
                normalSearchMatches.length
            ){

                normalMatchIndex = 0;
            }
                renderNormalRows();

            jumpToNormalMatch(
                normalMatchIndex
            );
        

            updateNormalCounter();
        }
    }
);
prevJsonMatch.addEventListener(

    "click",

    ()=>{

        const viewport =

            document.getElementById(
                "virtualViewport"
            );

        if(viewport){

            if(
                !searchMatches.length
            ){
                return;
            }

            currentMatchIndex--;

            if(
                currentMatchIndex < 0
            ){

                currentMatchIndex =
                    searchMatches.length - 1;
            }

            jumpToMatch(
                currentMatchIndex
            );

            updateSearchCounter();

            renderVirtualRows();

        }else{

            if(
                !normalSearchMatches.length
            ){
                return;
            }

            normalMatchIndex--;

            if(
                normalMatchIndex < 0
            ){

                normalMatchIndex =
                    normalSearchMatches.length - 1;
            }
            renderNormalRows();;

            jumpToNormalMatch(
                normalMatchIndex
            );
            

            updateNormalCounter();
        }
    }
);
jsonSearchInput.addEventListener(

    "input",

    ()=>{

        const viewport =

            document.getElementById(
                "virtualViewport"
            );

        if(viewport){

            searchJson();

        }else{

            searchNormalJson();
        }
    }
);
    modalResponseContainer.addEventListener(

    "wheel",

    (e)=>{

        if(
            e.shiftKey ||
            e.altKey
        ){

            e.preventDefault();

            modalResponseContainer.scrollLeft +=
                e.deltaY;
        }
    },

    { passive:false }
);
    let currentFileKey = "";

    let frameList = [];

    let selectedIndex = null;
    let virtualLines = [];
    let normalLines = [];

const LINE_HEIGHT = 24;
let searchMatches = [];

let currentMatchIndex = -1;

let currentSearchText = "";
let normalSearchMatches = [];
let fullResponseText = "";
const RESPONSE_PREVIEW_LINES = 100;

let normalMatchIndex = -1;

const BUFFER_LINES = 0;
    let stickToBottom = false;
    let debugFilterEnabled = false;

stickBottomBtn.addEventListener(
    "click",
    () => {

        stickToBottom =
            !stickToBottom;

        if(stickToBottom){

            stickBottomBtn.classList.add(
                "active"
            );

            stickBottomBtn.innerHTML = `
                <i class="fa-solid fa-satellite-dish"></i>
                Following Logs
            `;

            modalLogContainer.scrollTop =
                modalLogContainer.scrollHeight;

        }else{

            stickBottomBtn.classList.remove(
                "active"
            );

            stickBottomBtn.innerHTML = `
                <i class="fa-solid fa-anchor"></i>
                Stick To Surface
            `;
        }
    }
);
debugFilterBtn.addEventListener(
    "click",
    () => {

        debugFilterEnabled =
            !debugFilterEnabled;

        debugFilterBtn.classList.toggle(
            "active"
        );

        if(debugFilterEnabled){

            debugFilterBtn.innerHTML = `
                <i class="fa-solid fa-bug"></i>
                Debug Filter
            `;

        }else{

            debugFilterBtn.innerHTML = `
                <i class="fa-solid fa-bug"></i>
                Debug Filter
            `;
        }

        applyDebugHighlight();
    }
);
logSearchInput.addEventListener(
    "input",
    filterLogs
);
expandResponseBtn.addEventListener(
    "click",
    openResponseModal
);

closeResponseModal.addEventListener(
    "click",
    closeResponseViewer
);

responseModal.addEventListener(
    "click",
    (e)=>{

        if(e.target === responseModal){

            closeResponseViewer();
        }
    }
);

document.addEventListener(
    "keydown",
    (e)=>{

        if(
            e.key === "Escape" &&
            responseModal.classList.contains(
                "active"
            )
        ){

            closeResponseViewer();
        }
    }
);
function syntaxHighlightJson(json){

    if(typeof json !== "string"){

        json = JSON.stringify(
            json,
            null,
            4
        );
    }

    json = json
        .replace(/&/g,"&amp;")
        .replace(/</g,"&lt;")
        .replace(/>/g,"&gt;");

    return json.replace(

        /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,

        function(match){

            let cls = "json-number";

            if(/^"/.test(match)){

                if(/:$/.test(match)){

                    cls = "json-key";

                }else{

                    cls = "json-string";
                }

            }else if(
                /true|false/.test(match)
            ){

                cls = "json-boolean";

            }else if(
                /null/.test(match)
            ){

                cls = "json-null";
            }

            return `<span class="${cls}">${match}</span>`;
        }
    );
}
function addLineNumbers(
    jsonText
){

    const lines =
        jsonText.split("\n");

    return lines.map(

        (line,index)=>`

<div class="json-line">

    <span class="json-line-number">
        ${index + 1}
    </span>

    <span
        class="json-line-content"
        data-original="${encodeURIComponent(line)}"
    >

        ${
            syntaxHighlightJson(
                line
            )
        }

    </span>

</div>`

    ).join("");
}
function highlightSearchMatch(
    line,
    lineIndex
){

    if(!currentSearchText){

        return line;
    }

    const regex =
        new RegExp(
            currentSearchText,
            "gi"
        );

    const isCurrentLine =

        searchMatches[
            currentMatchIndex
        ] === lineIndex;

    return line.replace(

        regex,

        isCurrentLine

        ?

        "___CURRENT_MATCH___$&___END_MATCH___"

        :

        "___MATCH___$&___END_MATCH___"
    );
}
function highlightNormalMatch(
    line,
    lineIndex
){

    const query =
        jsonSearchInput.value
        .trim()
        .toLowerCase();

    if(!query){
        return line;
    }

    const regex =
        new RegExp(
            query,
            "gi"
        );

    const isCurrentLine =

        normalSearchMatches[
            normalMatchIndex
        ] === lineIndex;

    return line.replace(

        regex,

        isCurrentLine

        ?

        "___CURRENT_MATCH___$&___END_MATCH___"

        :

        "___MATCH___$&___END_MATCH___"
    );
}
function renderNormalRows(){

    let html = "";

    normalLines.forEach(

        (line,index)=>{

            const rawLine =

                highlightNormalMatch(
                    line,
                    index
                );

            let lineHtml =

                syntaxHighlightJson(
                    rawLine
                );

            lineHtml =

                lineHtml

                .replaceAll(
                    "___MATCH___",
                    '<span class="json-search-hit">'
                )

                .replaceAll(
                    "___CURRENT_MATCH___",
                    '<span class="current-json-match">'
                )

                .replaceAll(
                    "___END_MATCH___",
                    '</span>'
                );

html += `
<div
    class="json-line"
    style="
        display:flex;
        align-items:center;
        height:${LINE_HEIGHT}px;
    "
>
    <span class="json-line-number">${index + 1}</span>

    <span class="json-line-content">${lineHtml}</span>

</div>`;
        }
    );

    modalResponseContainer.innerHTML =
        html;
}
function renderVirtualRows(){
    

    const viewport =
        document.getElementById(
            "virtualViewport"
        );

    const content =
        document.getElementById(
            "virtualContent"
        );

    if(
        !viewport ||
        !content
    ){
        return;
    }

    const scrollTop =
        viewport.scrollTop;

    const viewportHeight =
        viewport.clientHeight;

    const startIndex =
        Math.max(
            0,
            Math.floor(
                scrollTop /
                LINE_HEIGHT
            ) - BUFFER_LINES
        );

    const visibleCount =
        Math.ceil(
            viewportHeight /
            LINE_HEIGHT
        ) + BUFFER_LINES * 2;

    const endIndex =
        Math.min(
            virtualLines.length,
            startIndex +
            visibleCount
        );

    let html = "";

    for(
    let i = startIndex;
    i < endIndex;
    i++
){

   const rawLine =

    highlightSearchMatch(
        virtualLines[i],
        i
    );

let lineHtml =

    syntaxHighlightJson(
        rawLine
    );
    lineHtml =

    lineHtml

    .replaceAll(

        "___MATCH___",

        '<span class="json-search-hit">'
    )

    .replaceAll(

        "___CURRENT_MATCH___",

        '<span class="current-json-match">'
    )

    .replaceAll(

        "___END_MATCH___",

        '</span>'
    );
  

   html += `
<div
    class="json-line"
    style="
        position:absolute;
        top:${i * LINE_HEIGHT}px;
        left:0;
        right:0;
        height:${LINE_HEIGHT}px;
        display:flex;
    "
>
    <span class="json-line-number">${i + 1}</span>
    <span class="json-line-content">${lineHtml}</span>
</div>`;
}
    content.innerHTML = html;

if(startIndex === 0){

    setTimeout(()=>{

        const row =
            document.querySelector(
                ".json-line"
            );

        if(row){

        }

    },100);
}
}
function openVirtualViewer(
    jsonText
){

    virtualLines =
        jsonText.split("\n");

    modalResponseContainer.innerHTML = `

        <div
<div
    id="virtualViewport"
    style="
        margin-top:0px;
        position:relative;
        height:100%;
        overflow-y:auto;
        overflow-x:auto;
        box-sizing:border-box;
    "
>
            <div
                id="virtualSpacer"
                style="
                    height:${
                        virtualLines.length *
                        LINE_HEIGHT
                    }px;
                "
            ></div>

            <div
    id="virtualContent"
    style="
        position:absolute;
        top:0;
        left:0;
        
        margin:0;
        padding:0;
    "
></div>

        </div>

    `;

    const viewport =
        document.getElementById(
            "virtualViewport"
        );
    viewport.addEventListener(

    "wheel",

    (e)=>{

        /*
        -----------------------------------
        SHIFT + WHEEL = HORIZONTAL SCROLL
        -----------------------------------
        */

        if(e.shiftKey){

            e.preventDefault();

            viewport.scrollLeft +=
                e.deltaY;
        }
    },

    { passive:false }
);

    viewport.addEventListener(
    "scroll",
    ()=>{

        renderVirtualRows();
    }
);

    renderVirtualRows();
}
function openResponseModal(){
    jsonSearchInput.value = "";

jsonSearchCount.textContent =
    "0 / 0";

searchMatches = [];

currentMatchIndex = -1;

normalSearchMatches = [];

normalMatchIndex = -1;

    try{

        const json =
    JSON.parse(
        fullResponseText
    );

       const jsonText =
    JSON.stringify(
        json,
        null,
        4
    );
    normalLines =
    jsonText.split("\n");

const lineCount =
    jsonText.split("\n").length;



if(lineCount > 5000){
     document
        .getElementById(
            "virtualizationIndicator"
        )
        .style.display = "flex";

    openVirtualViewer(
        jsonText
    );

    openVirtualViewer(
        jsonText
    );

}else{

renderNormalRows();
} 

    }catch{

        modalResponseContainer.textContent =
    fullResponseText;        
    }

    responseModal.classList.add(
        "active"
    );
}


function closeResponseViewer(){

    responseModal.classList.remove(
        "active"
    );
    document
    .getElementById(
        "virtualizationIndicator"
    )
    .style.display = "none";
}
function filterLogs(){

    const query =
        logSearchInput.value
        .trim()
        .toLowerCase();

    const logs =
        modalLogContainer.children;

    let matchCount = 0;

    for(const log of logs){

        const text =
            log.textContent.toLowerCase();

        if(
            query === "" ||
            text.includes(query)
        ){

            log.style.display = "";

            matchCount++;

        }else{

            log.style.display = "none";
        }
    }

    if(
        query !== "" &&
        matchCount === 0
    ){

        logSearchInput.classList.add(
            "search-no-match"
        );

    }else{

        logSearchInput.classList.remove(
            "search-no-match"
        );
    }
}
function applyDebugHighlight(){

    const logs =
        modalLogContainer.children;

    for(const log of logs){

        const text =
            log.textContent.toLowerCase();

        if(
            debugFilterEnabled &&
            text.includes("neemo")
        ){

            log.classList.add(
                "debug-highlight"
            );

        }else{

            log.classList.remove(
                "debug-highlight"
            );
        }
    }
}
function refreshLogsModal() {

    modalLogContainer.replaceChildren();

    const normalLogs =
        Array.from(logContainer.children);

    normalLogs.forEach((sourceLine) => {

        const modalLine =
            sourceLine.cloneNode(true);

        /*
        |--------------------------------------------------------------------------
        | SEARCH FILTER
        |--------------------------------------------------------------------------
        */

        if(
            logSearchInput.value &&
            !modalLine.textContent
                .toLowerCase()
                .includes(
                    logSearchInput.value.toLowerCase()
                )
        ){

            modalLine.style.display = "none";
        }


        /*
        |--------------------------------------------------------------------------
        | DEBUG HIGHLIGHT
        |--------------------------------------------------------------------------
        */

        if(
            debugFilterEnabled &&
            modalLine.textContent
                .toLowerCase()
                .includes("neemo")
        ){

            modalLine.classList.add(
                "debug-highlight"
            );
        }


        modalLogContainer.appendChild(
            modalLine
        );

    });


    /*
    |--------------------------------------------------------------------------
    | STICK TO BOTTOM
    |--------------------------------------------------------------------------
    */

    if(stickToBottom){

        modalLogContainer.scrollTop =
            modalLogContainer.scrollHeight;

    }
}
function openLogsModal(){

    refreshLogsModal();

    filterLogs();
    applyDebugHighlight();

    logsModal.classList.add("active");

    if(stickToBottom){

        modalLogContainer.scrollTop =
            modalLogContainer.scrollHeight;

    }
}
function closeLogsViewer(){

    /*
    |--------------------------------------------------------------------------
    | CLOSE MODAL
    |--------------------------------------------------------------------------
    */

    logsModal.classList.remove(
        "active"
    );


    /*
    |--------------------------------------------------------------------------
    | DESTROY MODAL LOG DOM
    |--------------------------------------------------------------------------
    */

    modalLogContainer.replaceChildren();

}


expandLogsBtn.addEventListener(
    "click",
    openLogsModal
);

closeLogsModal.addEventListener(
    "click",
    closeLogsViewer
);

/* Click outside */

logsModal.addEventListener(
    "click",
    (e) => {

        if(e.target === logsModal){

            closeLogsViewer();
        }
    }
);

/* ESC key */

document.addEventListener(
    "keydown",
    (e) => {

        if(
            e.key === "Escape" &&
            logsModal.classList.contains(
                "active"
            )
        ){

            closeLogsViewer();
        }
    }
);

/*
|--------------------------------------------------------------------------
| NEMO STATUS
|--------------------------------------------------------------------------
*/

async function checkNemoStatus(){

    try{

        const res = await fetch(
            "http://127.0.0.1:3001/status"
        );

        if(res.ok){

             const slider =
        envToggle.nextElementSibling;

    if(slider){

        slider.style.setProperty(
            "--toggle-ball-color",
            "#ffffff"
        );

    }

    flaskIsRunning = true;
    updateNeemoButtonState();

            // startNemoBtn.disabled = true;

            // startNemoBtn.style.opacity = "0.6";

            // startNemoBtn.style.cursor =
            //     "not-allowed";

             startNemoBtn.innerHTML = `
                <i class="fas fa-play"></i>
                Neemo Active
            `;
            /*
    |--------------------------------------------------------------------------
    | DISABLE DEPENDENT CONTROLS
    |--------------------------------------------------------------------------
    */
   envToggle.disabled=false;

    flaskIsRunning = true;
    updateUploadImageButtonState();

    generateButtonState();

    startServerBtn.disabled = false;
    startServerBtn.style.opacity = "1";
    startServerBtn.style.cursor = "pointer";

    stopServerBtn.disabled = false;
    stopServerBtn.style.opacity = "1";
    stopServerBtn.style.cursor = "pointer";

    restartServerBtn.disabled = false;
    restartServerBtn.style.opacity = "1";
    restartServerBtn.style.cursor = "pointer";

        }else{

            throw new Error();
        }

    } catch(error){

    console.error("Neemo status check failed:", error);

    /*
    |--------------------------------------------------------------------------
    | SWITCH BACK TO LOCAL
    |--------------------------------------------------------------------------
    */

    environment = "local";

    envToggle.checked = false;
    envToggle.disabled = true;

    localLabel.classList.add("active");
    devLabel.classList.remove("active");

    logsPanel.classList.remove("dev-mode");


    /*
    |--------------------------------------------------------------------------
    | SLIDER BALL → RED
    |--------------------------------------------------------------------------
    */

    const slider =
        envToggle.nextElementSibling;

    if(slider){

        slider.style.setProperty(
            "--toggle-ball-color",
            "#ef4444"
        );

    }


    /*
    |--------------------------------------------------------------------------
    | NEMO BUTTON
    |--------------------------------------------------------------------------
    */
flaskIsRunning = false;
    updateNeemoButtonState();
    // startNemoBtn.disabled = false;

    // startNemoBtn.style.opacity = "1";

    // startNemoBtn.style.cursor = "pointer";

    startNemoText.textContent =
        "Start Neemo";


    /*
    |--------------------------------------------------------------------------
    | DISABLE DEPENDENT CONTROLS
    |--------------------------------------------------------------------------
    */

   flaskIsRunning = false;
   updateUploadImageButtonState();

   generateButtonState();

    startServerBtn.disabled = true;
    startServerBtn.style.opacity = "0.6";
    startServerBtn.style.cursor = "not-allowed";

    stopServerBtn.disabled = true;
    stopServerBtn.style.opacity = "0.6";
    stopServerBtn.style.cursor = "not-allowed";

    restartServerBtn.disabled = true;
    restartServerBtn.style.opacity = "0.6";
    restartServerBtn.style.cursor = "not-allowed";
}
}
checkNemoStatus();

setInterval(
    checkNemoStatus,
    3000
);
    /*
|--------------------------------------------------------------------------
| LIVE LOGS
|--------------------------------------------------------------------------
*/
function updateLogWarningState() {

    const logsPanel =
        document.querySelector(".logs-panel");

    const restartBtn =
        document.getElementById("restartServerBtn");

    const logCount =
        logContainer.children.length;

    if (logCount > 2000) {

        logsPanel.classList.add(
            "log-warning"
        );

        restartBtn.classList.add(
            "warning-restart"
        );

    } else {

        logsPanel.classList.remove(
            "log-warning"
        );

        restartBtn.classList.remove(
            "warning-restart"
        );
    }
}

let lastLogCount = 0;

/*
|--------------------------------------------------------------------------
| LOG DOM MEMORY LIMIT
|--------------------------------------------------------------------------
| Keep the normal log container between ~100 and 200 logs.
| When it exceeds 200, remove the oldest 100.
|--------------------------------------------------------------------------
*/

const MAX_LOG_DOM = 200;
const TRIM_LOG_DOM = 100;

async function fetchLogs(){

    try{

        /*
        |--------------------------------------------------------------------------
        | PREVENT OVERLAPPING REQUESTS
        |--------------------------------------------------------------------------
        */

        if(fetchLogs.running){
            return;
        }

        fetchLogs.running = true;


        /*
        |--------------------------------------------------------------------------
        | FETCH LOGS
        |--------------------------------------------------------------------------
        */

        const res = await fetch(
            "http://127.0.0.1:3001/logs"
        );

        const data =
            await res.json();

        const logs =
            data.logs || [];


        /*
        |--------------------------------------------------------------------------
        | TOTAL SERVER LOG COUNT
        |--------------------------------------------------------------------------
        */

        totalLogCount =
            logs.length;


        /*
        |--------------------------------------------------------------------------
        | SERVER LOG RESET DETECTION
        |--------------------------------------------------------------------------
        */

        if(logs.length < lastLogCount){

            lastLogCount = 0;

            /*
            | Clear normal log DOM on reset
            */

            //logContainer.replaceChildren();

            /*
            | Modal is cleared only if currently open
            */

            if(
                logsModal.classList.contains(
                    "active"
                )
            ){

                modalLogContainer.replaceChildren();

            }
        }


        /*
        |--------------------------------------------------------------------------
        | NO NEW LOGS
        |--------------------------------------------------------------------------
        */

        if(logs.length === lastLogCount){

            updateLogWarningState();

            return;
        }


        /*
        |--------------------------------------------------------------------------
        | REMOVE WAITING MESSAGE
        |--------------------------------------------------------------------------
        */

        const waitingMessage =
            logContainer.querySelector(
                ".waiting-log"
            );

        if(waitingMessage){

            waitingMessage.remove();
        }


        /*
        |--------------------------------------------------------------------------
        | CALCULATE WHAT SHOULD ACTUALLY BE RENDERED
        |--------------------------------------------------------------------------
        |
        | Never render more than the newest 200 logs.
        |
        */

        const startIndex =
            Math.max(
                lastLogCount,
                logs.length - MAX_LOG_DOM
            );


        /*
        |--------------------------------------------------------------------------
        | ADD ONLY NECESSARY LOGS
        |--------------------------------------------------------------------------
        */

        for(
            let i = startIndex;
            i < logs.length;
            i++
        ){

            const line =
                document.createElement("div");


            /*
            |--------------------------------------------------------------------------
            | LOG TEXT
            |--------------------------------------------------------------------------
            */

            line.textContent =
                logs[i];


            /*
            |--------------------------------------------------------------------------
            | LOG CARD STYLE
            |--------------------------------------------------------------------------
            */

            line.style.marginBottom =
                "10px";

            line.style.padding =
                "10px 14px";

            line.style.borderRadius =
                "14px";

            line.style.fontWeight =
                "500";

            line.style.wordBreak =
                "break-word";

            line.style.transition =
                "0.25s";

            line.style.border =
                "1px solid rgba(255,255,255,0.05)";

            line.style.backdropFilter =
                "blur(12px)";


            /*
            |--------------------------------------------------------------------------
            | ALTERNATING COLORS
            |--------------------------------------------------------------------------
            */

            if(i % 2 === 0){

                /*
                |--------------------------------------------------------------------------
                | GREEN LOG
                |--------------------------------------------------------------------------
                */

                line.style.color =
                    "#00ff88";

                line.style.background =
                    "rgba(0,255,136,0.07)";

                line.style.boxShadow =
                    "0 0 18px rgba(0,255,136,0.08)";

            }else{

                /*
                |--------------------------------------------------------------------------
                | BLUE LOG
                |--------------------------------------------------------------------------
                */

                line.style.color =
                    "#38bdf8";

                line.style.background =
                    "rgba(56,189,248,0.07)";

                line.style.boxShadow =
                    "0 0 18px rgba(56,189,248,0.08)";
            }


            /*
            |--------------------------------------------------------------------------
            | HOVER EFFECT
            |--------------------------------------------------------------------------
            */

            line.addEventListener(
                "mouseenter",
                ()=>{

                    line.style.transform =
                        "translateX(4px)";
                }
            );

            line.addEventListener(
                "mouseleave",
                ()=>{

                    line.style.transform =
                        "translateX(0px)";
                }
            );


            /*
            |--------------------------------------------------------------------------
            | APPEND TO NORMAL LOG CONTAINER
            |--------------------------------------------------------------------------
            */

            logContainer.appendChild(
                line
            );

        }


        /*
        |--------------------------------------------------------------------------
        | TRIM NORMAL LOG DOM
        |--------------------------------------------------------------------------
        */

        if(
            logContainer.children.length >
            MAX_LOG_DOM
        ){

            for(
                let i = 0;
                i < TRIM_LOG_DOM;
                i++
            ){

                if(
                    logContainer.firstElementChild
                ){

                    logContainer.removeChild(
                        logContainer.firstElementChild
                    );

                }

            }

        }


        /*
        |--------------------------------------------------------------------------
        | UPDATE LAST LOG COUNT
        |--------------------------------------------------------------------------
        */

        lastLogCount =
            logs.length;


        /*
        |--------------------------------------------------------------------------
        | UPDATE WARNING STATE
        |--------------------------------------------------------------------------
        */

        updateLogWarningState();


        /*
        |--------------------------------------------------------------------------
        | AUTO SCROLL NORMAL LOG CONTAINER
        |--------------------------------------------------------------------------
        */

        logContainer.scrollTop =
            logContainer.scrollHeight;


        /*
        |--------------------------------------------------------------------------
        | MODAL IS ONLY UPDATED WHEN IT IS ACTUALLY OPEN
        |--------------------------------------------------------------------------
        |
        | Hidden modal log elements are NOT kept alive.
        |
        */

      

    }catch(error){

        console.error(
            "Log fetch error:",
            error
        );

    }finally{

        fetchLogs.running = false;

    }
}
refreshLogsBtn.addEventListener(
    "click",
    refreshLogsModal
);
/*
|--------------------------------------------------------------------------
| REFRESH LOGS
|--------------------------------------------------------------------------
*/

setInterval(
    fetchLogs,
    500
);
    /*
    |--------------------------------------------------------------------------
    | LOADING UI
    |--------------------------------------------------------------------------
    */

    function setLoading(text){
        startResponseTimer();

    responseBox.innerHTML = `

        <div class="loading">

            <lottie-player
                src="https://lottie.host/911371b4-7b18-4ff8-9234-351a695e7f35/AAdXLwMbtC.json"
                background="transparent"
                speed="1"
                style="width:252px;height:252px;margin-top:-180px;"
                loop
                autoplay
            ></lottie-player>

            <div" style="font-size:18px; margin-top:15px;">${text}</div>

        </div>

    `;
}
let responseTimerInterval;
let responseStartTime;

function startResponseTimer(){

    const timer =
        document.getElementById("responseTimer");

    timer.style.display = "flex";

    responseStartTime = Date.now();

    clearInterval(responseTimerInterval);

    responseTimerInterval = setInterval(()=>{

        const elapsed =
            Math.floor(
                (Date.now() - responseStartTime)/1000
            );

        const minutes =
            String(Math.floor(elapsed/60))
            .padStart(2,"0");

        const seconds =
            String(elapsed%60)
            .padStart(2,"0");

        timer.querySelector("span").textContent =
            `${minutes}:${seconds}`;

    },1000);
}

function stopResponseTimer(){

    clearInterval(responseTimerInterval);

    // Hide after 2 seconds
   

}

    /*
    |--------------------------------------------------------------------------
    | DROPDOWN
    |--------------------------------------------------------------------------
    */

   
 
    /*
    |--------------------------------------------------------------------------
    | LOAD FRAMES
    |--------------------------------------------------------------------------
    */
   const serverStatus =
    document.getElementById("serverStatus");

async function checkServerStatus(){

    try{

        const res = await fetch(
    "api.php?action=health"
);

        const data = await res.json();
       

        if (data.status === "ok"){

            serverStatus.classList.remove(
                "status-offline"
            );

            document.getElementById(
                "serverAnimation"
            ).innerHTML = `

                <lottie-player
                    src="https://lottie.host/a6718bbf-7eef-48af-bfde-7bdfec792ce5/iz14kIgi9t.json"
                    background="transparent"
                    speed="1"
                    loop
                    autoplay
                ></lottie-player>

            `;

            serverStatus.innerHTML = `
                <div class="status-dot"></div>
                Server Connected
            `;

        }else{

            throw new Error();
        }

    }catch(error){

        serverStatus.classList.add(
            "status-offline"
        );

        document.getElementById(
            "serverAnimation"
        ).innerHTML = `

            <lottie-player
                src="https://lottie.host/3a691b93-5f1f-4bd2-8892-bea32eae90b1/6Vyt6gGdLd.json"
                background="transparent"
                speed="1"
                loop
                autoplay
            ></lottie-player>

        `;

        serverStatus.innerHTML = `
            <div class="status-dot offline"></div>
            Server Down
        `;
    }
}

checkServerStatus();
async function checkControllerStatus() {

    const controllerStatus =
        document.getElementById("controllerStatus");

    try {

        const res = await fetch(
            "api.php?action=controller"
        );

        const data = await res.json();

        if (data.status === "ok") {

            controllerStatus.classList.remove(
                "status-offline"
            );

            controllerStatus.innerHTML = `
                <div class="status-dot"></div>
                Controller Active
            `;

        } else {

            throw new Error();

        }

    } catch (error) {

        controllerStatus.classList.add(
            "status-offline"
        );

        controllerStatus.innerHTML = `
            <div class="status-dot offline"></div>
            Controller Down
        `;
    }
}

setInterval(() => {
    checkServerStatus();
    checkControllerStatus();
}, 5000);
async function updateStartServerButton() {

    try {

        const res = await fetch("api.php?action=health");
        const data = await res.json();

        if (data.status === "ok") {

            startServerBtn.disabled = true;
            startServerBtn.innerHTML = `
                <i class="fa-solid fa-circle-check"></i>
                Running
            `;

        } 
    } catch (error) {

        // Server is down
        startServerBtn.disabled = false;
        startServerBtn.innerHTML = `
            <i class="fa-solid fa-play"></i>
            Start
        `;
    }
}

// Check immediately
updateStartServerButton();


// Check every 500 ms
setInterval(updateStartServerButton, 5000);
const imageCard =
    document.getElementById("imageCard");

const imageSubtitle =
    document.getElementById(
        "imageSubtitle"
    );

const imageSuccess =
    document.getElementById("imageSuccess");

// ===========================================
// IMAGE DELETE BUTTON
// ===========================================

const removeImageBtn = document.createElement("button");

removeImageBtn.type = "button";
removeImageBtn.id = "removeImageBtn";
removeImageBtn.innerHTML =
    '<i class="fa-solid fa-trash"></i>';

removeImageBtn.title = "Remove image";

removeImageBtn.style.cssText = `
    position: absolute;
    top: 12px;
    right: 12px;
    width: 36px;
    height: 36px;
    border: none;
    border-radius: 10px;
    background: rgba(239, 68, 68, 0.15);
    color: #ef4444;
    display: none;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 10;
    transition: 0.2s ease;
`;

removeImageBtn.addEventListener("mouseenter", () => {
    removeImageBtn.style.background =
        "rgba(239, 68, 68, 0.25)";
    removeImageBtn.style.transform =
        "scale(1.08)";
});

removeImageBtn.addEventListener("mouseleave", () => {
    removeImageBtn.style.background =
        "rgba(239, 68, 68, 0.15)";
    removeImageBtn.style.transform =
        "scale(1)";
});

// Prevent the card click event from opening the file picker
removeImageBtn.addEventListener("click", (event) => {

    event.preventDefault();
    event.stopPropagation();

    // Remove selected file
    imageFile.value = "";

    // Reset filename
    selectedImageName.textContent =
        "No image selected";

    selectedImageName.style.color = "";

    // Reset subtitle
    imageSubtitle.innerHTML =
        '<i class="fa-solid fa-image"></i> Select an Image';

    imageSubtitle.style.color = "";

    // Remove selected card state
    imageCard.classList.remove("selected");

    // Hide trash button
    removeImageBtn.style.display = "none";
});

// Make sure the card can position the button correctly
imageCard.style.position = "relative";

// Add trash button to the image card
imageCard.appendChild(removeImageBtn);

imageCard.addEventListener("click", (event) => {

    event.preventDefault();

    imageFile.click();

});

const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10 MB

imageFile.addEventListener("change", () => {

    if (!imageFile.files.length)
        return;

    const file = imageFile.files[0];

    // Check image size
    if (file.size > MAX_IMAGE_SIZE) {

        selectedImageName.textContent =
            "Image too large. Max size 10 MB!";

        selectedImageName.style.color =
            "#ef4444";

        setTimeout(() => {

            selectedImageName.textContent =
                "No image selected";

            selectedImageName.style.color = "";

        }, 3000);

        // Clear the invalid file
      imageFile.value = "";

imageCard.classList.remove("selected");
removeImageBtn.style.display = "none";

return;
    }

    const fileName = file.name;

    selectedImageName.textContent =
        fileName.length > 15
            ? fileName.substring(0, 15) + "..."
            : fileName;

    selectedImageName.style.color = "";

    imageSubtitle.innerHTML =
        '<i class="fa-solid fa-circle-check"></i> Image Selected';

    imageSubtitle.style.color =
        "#22c55e";

    imageCard.classList.add(
        "selected"
    );
removeImageBtn.style.display = "flex";
});
[
    "dragenter",
    "dragover"
].forEach(event=>{

    imageCard.addEventListener(

        event,

        e=>{

            e.preventDefault();

            imageCard.classList.add(
                "dragover"
            );

        }

    );

});

[
    "dragleave",
    "drop"
].forEach(event=>{

    imageCard.addEventListener(

        event,

        e=>{

            e.preventDefault();

            imageCard.classList.remove(
                "dragover"
            );

        }

    );

});

imageCard.addEventListener(

    "drop",

    e=>{

        imageFile.files =
            e.dataTransfer.files;

        imageFile.dispatchEvent(
            new Event("change")
        );

    }

);

   uploadImageBtn.addEventListener(
    "click",
    async ()=>{
   

    responseBox.style.color="#0bf160";

    if(!imageFile.files.length){

    selectedImageName.textContent =
        "Please select an image !";

    selectedImageName.style.color =
        "#ef4444";

    setTimeout(() => {

        selectedImageName.textContent =
            "No image selected";

        selectedImageName.style.color =
            "";

    }, 3000);

    return;

}
imageUploadRunning = true;

updateUploadImageButtonState();

    setLoading(
        "<p style='margin-top:-43px'>Processing Image...</p>"
    );

    try{

        const formData =
            new FormData();

        formData.append(
            "image",
            imageFile.files[0]
        );

        const res = await fetch(
    "api.php?action=upload_image",
    {
        method: "POST",
        body: formData
    }
);

const data =
    await res.json();

stopResponseTimer();

if (!res.ok || data.status === "error") {

    throw new Error(
        data.message ||
        `Request failed with status ${res.status}`
    );

}
imageUploadRunning = false;

updateUploadImageButtonState();

displayResponse(
    JSON.stringify(
        data,
        null,
        2
    )
);

    }

    catch(error){

    imageUploadRunning = false;

    updateUploadImageButtonState();

    stopResponseTimer();

    responseBox.style.color = "#ef4444";

    responseBox.innerHTML = `
        Unexpected error while uploading image.Please ensure VPN is connected and server is running!<span
            id="uploadErrorInfo"
            title="Show error details"
            style="
                display:inline-flex;
                align-items:center;
                justify-content:center;
                width:23px;
                height:23px;
                margin-left:9px;

                background:#ef4444;
                color:#ffffff;

                border-radius:50%;

                font-size:14.5px;
                font-weight:900;
                font-family:Arial, sans-serif;

                cursor:pointer;
                user-select:none;
                vertical-align:middle;

                transition:
                    background-color 0.2s ease,
                    transform 0.2s ease,
                    box-shadow 0.2s ease;
            "
        >i</span>
    `;

    const infoButton =
        document.getElementById("uploadErrorInfo");

    infoButton.addEventListener("mouseenter", () => {

        infoButton.style.backgroundColor = "#dc2626";
        infoButton.style.transform = "scale(1.12)";
        infoButton.style.boxShadow =
            "0 0 8px rgba(239, 68, 68, 0.45)";

    });

    infoButton.addEventListener("mouseleave", () => {

        infoButton.style.backgroundColor = "#ef4444";
        infoButton.style.transform = "scale(1)";
        infoButton.style.boxShadow = "none";

    });

    infoButton.addEventListener("click", () => {

        responseBox.textContent =
            error.message || "Unknown error";

        responseBox.style.color = "#ef4444";

    });

    console.error(error);
}

});

const htmlCard =
    document.getElementById("htmlCard");

const cssCard =
    document.getElementById("cssCard");

const htmlFile =
    document.getElementById("htmlFile");

const cssFile =
    document.getElementById("cssFile");

const selectedHtmlName =
    document.getElementById("selectedHtmlName");

const selectedCssName =
    document.getElementById("selectedCssName");

// ===========================================
// REMOVE FILE BUTTONS
// ===========================================

function createRemoveFileButton(card, fileInput, fileNameElement, defaultText) {

    const removeBtn = document.createElement("button");

    removeBtn.type = "button";
    removeBtn.innerHTML =
        '<i class="fa-solid fa-trash"></i>';

    // removeBtn.title = "Remove file";

    removeBtn.style.cssText = `
        position: absolute;
        top: 15px;
        right: 15px;
        width: 34px;
        height: 34px;
        border: none;
        border-radius: 40px;
        background: rgba(239, 68, 68, 0.15);
        color: #ef4444;
        display: none;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 10;
        transition: 0.2s ease;
    `;

    removeBtn.addEventListener("mouseenter", () => {
        removeBtn.style.background =
            "rgba(239, 68, 68, 0.25)";

        removeBtn.style.transform =
            "scale(1.08)";
    });

    removeBtn.addEventListener("mouseleave", () => {
        removeBtn.style.background =
            "rgba(239, 68, 68, 0.15)";

        removeBtn.style.transform =
            "scale(1)";
    });

    removeBtn.addEventListener("click", (event) => {

        event.preventDefault();
        event.stopPropagation();

        // Clear selected file
        fileInput.value = "";

        // Reset filename
        fileNameElement.textContent =
            defaultText;

        fileNameElement.style.color = "";

        // Remove selected styling
        card.classList.remove("selected");

        // Hide trash icon
        removeBtn.style.display = "none";
    });

    card.style.position = "relative";
    card.appendChild(removeBtn);

    return removeBtn;
}
    const removeHtmlBtn =
    createRemoveFileButton(
        htmlCard,
        htmlFile,
        selectedHtmlName,
        "No file selected"
    );

const removeCssBtn =
    createRemoveFileButton(
        cssCard,
        cssFile,
        selectedCssName,
        "No file selected"
    );
htmlCard.addEventListener("click",()=>{

    htmlFile.click();

});
cssCard.addEventListener("click",()=>{

    cssFile.click();

});

cssFile.addEventListener("change",()=>{

    if(!cssFile.files.length)
        return;

    selectedCssName.textContent =
        cssFile.files[0].name;

    cssCard.classList.add(
        "selected"
    );

});

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

function displayFileName(element, file) {

    element.textContent =
        file.name.length > 20
            ? file.name.substring(0, 20) + "..."
            : file.name;

}

function showFileSizeError(element) {

    element.textContent =
        "Max size 10 MB";

    element.style.color =
        "#ef4444";

    setTimeout(() => {

        element.textContent =
            "No file selected";

        element.style.color =
            "";

    }, 3000);

}


// HTML FILE

htmlFile.addEventListener("change", () => {

    if (!htmlFile.files.length)
        return;

    const file =
        htmlFile.files[0];

    if (file.size > MAX_FILE_SIZE) {

        showFileSizeError(
            selectedHtmlName
        );

       htmlFile.value = "";

htmlCard.classList.remove("selected");
removeHtmlBtn.style.display = "none";

return;

    }

    displayFileName(
        selectedHtmlName,
        file
    );

    selectedHtmlName.style.color =
        "";

    htmlCard.classList.add(
        "selected"
    );
removeHtmlBtn.style.display = "flex";
});


// CSS FILE

cssFile.addEventListener("change", () => {

    if (!cssFile.files.length)
        return;

    const file =
        cssFile.files[0];

    if (file.size > MAX_FILE_SIZE) {

        showFileSizeError(
            selectedCssName
        );

       cssFile.value = "";

cssCard.classList.remove("selected");
removeCssBtn.style.display = "none";

return;

    }

    displayFileName(
        selectedCssName,
        file
    );

    selectedCssName.style.color =
        "";

    cssCard.classList.add(
        "selected"
    );
    removeCssBtn.style.display = "flex";

});

/*
|--------------------------------------------------------------------------
| RESPONSE DISPLAY
|--------------------------------------------------------------------------
| Store the complete response but render only the first 100 lines
| in the normal response panel.
|--------------------------------------------------------------------------
*/

function displayResponse(text) {

    fullResponseText =
        String(text);

    const newlinePositions = [];

    let searchStart = 0;

    for (
        let i = 0;
        i < RESPONSE_PREVIEW_LINES;
        i++
    ) {

        const newlineIndex =
            fullResponseText.indexOf(
                "\n",
                searchStart
            );

        if (newlineIndex === -1) {
            break;
        }

        newlinePositions.push(
            newlineIndex
        );

        searchStart =
            newlineIndex + 1;
    }


    /*
    |--------------------------------------------------------------------------
    | RESPONSE FITS WITHIN PREVIEW LIMIT
    |--------------------------------------------------------------------------
    */

    if (
        newlinePositions.length <
        RESPONSE_PREVIEW_LINES
    ) {

        responseBox.textContent =
            fullResponseText;

        return;
    }


    /*
    |--------------------------------------------------------------------------
    | SHOW ONLY FIRST 100 LINES
    |--------------------------------------------------------------------------
    */

    const previewEnd =
        newlinePositions[
            RESPONSE_PREVIEW_LINES - 1
        ];

    const preview =
        fullResponseText.slice(
            0,
            previewEnd
        );

    responseBox.textContent =
        preview +
        "\n\n" +
        "────────────────────────────────────────\n" +
        "Response preview limited to 100 lines.\n" +
        "Please use the Expand Response button to view the complete response.\n" +
        "────────────────────────────────────────";
}

    /*
    |--------------------------------------------------------------------------
    | GENERATE JSON
    |--------------------------------------------------------------------------
    */

   uploadHtmlCssBtn.addEventListener(

    "click",

    async ()=>{

       if(!htmlFile.files.length){

    selectedHtmlName.textContent =
        "Please select an HTML file";

    selectedHtmlName.style.color =
        "#ef4444";

    setTimeout(() => {

        selectedHtmlName.textContent =
            "No file selected";

        selectedHtmlName.style.color =
            "";

    }, 3000);

    return;

}
generateRunning = true;
generateButtonState();

        responseBox.style.color="#0bf160";

        setLoading(
            "<p style='margin-top:-43px'>Generating JSON...</p>"
        );

        try{

            const formData =
                new FormData();

            formData.append(
                "html",
                htmlFile.files[0]
            );

            if(cssFile.files.length){

                formData.append(

                    "css",

                    cssFile.files[0]

                );

            }

           const res =
    await fetch(
        "api.php?action=upload_html_css",
        {
            method: "POST",
            body: formData
        }
    );

const data =
    await res.json();

stopResponseTimer();

if (!res.ok || data.status === "error") {
    throw new Error(
        data.message ||
        `Request failed with status ${res.status}`
    );
}

displayResponse(
    JSON.stringify(
        data,
        null,
        2
    )
);
generateRunning = false;
generateButtonState();
        }

        catch(error){

            stopResponseTimer();
            generateRunning = false;
             generateButtonState();

            responseBox.style.color="#ef4444";

            responseBox.textContent=

"Unexpected error while uploading HTML/CSS. Please ensure VPN is connected and server is running!";

            console.error(error);

        }

    }

);


/*
|--------------------------------------------------------------------------
| DOWNLOAD COMPLETE RESPONSE
|--------------------------------------------------------------------------
*/

downloadResponseBtn.addEventListener("click", () => {

    const text = fullResponseText;

    // No response available
    if (!text.trim()) {

        downloadResponseBtn.classList.add("download-error");

        setTimeout(() => {
            downloadResponseBtn.classList.remove("download-error");
        }, 2000);

        return;
    }

    // Create JSON file
    const blob = new Blob(
        [text],
        { type: "application/json;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);

    const downloadLink = document.createElement("a");

    downloadLink.href = url;
    downloadLink.download = "Neemo-response.json";

    document.body.appendChild(downloadLink);

    downloadLink.click();

    document.body.removeChild(downloadLink);

    URL.revokeObjectURL(url);

});



    /*
    |--------------------------------------------------------------------------
    | COPY
    |--------------------------------------------------------------------------
    */

    copyBtn.addEventListener("click", async ()=>{

       const text =
    fullResponseText;

        if(!text.trim()){
            return;
        }

        try{

            await navigator.clipboard.writeText(
                text
            );

copyBtn.innerHTML =
    '<i class="fa-solid fa-circle-check btn-icon"></i> Copied!';

            setTimeout(()=>{

                copyBtn.innerHTML =
    '<i class="fa-solid fa-copy btn-icon"></i> Copy Response';

            },2000);

        }catch(error){

            console.error(error);
        }

    });
    /*
|--------------------------------------------------------------------------
| DEV SERVER CONTROLS
|--------------------------------------------------------------------------
*/
async function isFlaskRunning(){

    try{

        const res = await fetch(
            "http://127.0.0.1:5000/"
        );

        return res.ok;

    }catch(error){

        return false;
    }
}

async function startServer() {

  try {

    // Show loading spinner
    startServerBtn.disabled = true;
    startServerBtn.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
    `;

    const response = await fetch("http://127.0.0.1:3001/start");

    if (!response.ok) {
        throw new Error("Failed to start server");
    }

    lastLogCount = 0;

    logContainer.innerHTML = `
        <div class="waiting-log">
            Starting server...
        </div>
    `;

    // Keep spinner visible for 3 seconds
   // setTimeout(() => {
       // startServerBtn.disabled = false;
       // startServerBtn.innerHTML = `
         //   <i class="fa-solid fa-play"></i>
          //  Start
      //  `;
    //}, 3000);

} catch (error) {

    console.error(error);

    // Restore button immediately if an error occurs
    startServerBtn.disabled = false;
    startServerBtn.innerHTML = `
        <i class="fa-solid fa-play"></i>
        Start
    `;
}
}

async function stopServer(){

    try{
         stopServerBtn.disabled = true;
    stopServerBtn.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
    `;


        await fetch(
            "http://127.0.0.1:3001/stop"
        );

         
        stopServerBtn.disabled = false;
        stopServerBtn.innerHTML = `
           
            stopped !
        `;
    

     setTimeout(() => {
       
        stopServerBtn.innerHTML = `
            <i class="fa-solid fa-stop"></i>
            stop
        `;
    }, 2000);

         startServerBtn.disabled = false;
            startServerBtn.innerHTML = `
                <i class="fa-solid fa-play"></i>
                Start
            `;

    }catch(error){

        console.error(error);
    }
}

async function restartServer(){

    try{
        restartServerBtn.disabled = true;
    restartServerBtn.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
    `; 

        logContainer.innerHTML = `
            <div class="waiting-log">
                Restarting server...
            </div>
        `;

        await fetch(
            "http://127.0.0.1:3001/restart"
        );

        lastLogCount = 0;
        
        restartServerBtn.disabled = false;
        restartServerBtn.innerHTML = `
           
            Initiated !
        `;
    

     setTimeout(() => {
       
        restartServerBtn.innerHTML = `
            <i class="fa-solid fa-rotate-right"></i>
            Restart
        `;
    }, 2000);

         
    }catch(error){

        console.error(error);
    }
}

startServerBtn.addEventListener(
    "click",
    startServer
);

stopServerBtn.addEventListener(
    "click",
    stopServer
);

restartServerBtn.addEventListener(
    "click",
    restartServer
);
startNemoBtn.addEventListener(
    "click",
    async ()=>{

        try{
            
           Neemobtnstatus = true;
            // Store original button content
            const originalHTML = startNemoBtn.innerHTML;
            startNemoBtn.disabled = true;
            startNemoBtn.style.opacity = "0.6";
            startNemoBtn.style.cursor="not-allowed";
            

            // Show loading state
            startNemoBtn.innerHTML = `
                <i class="fas fa-spinner fa-spin" style="font-size: 19.5px;"></i>
                Starting Neemo
            `;

            // Optional: disable button while starting
            startNemoBtn.disabled = true;

            response = await fetch(
                "api.php?action=start_nemo"
            );
            
            if (!response.ok) {
    throw new Error("Failed to start Nemo");
}
            

            setTimeout(()=>{
                Neemobtnstatus = false;

                //checkNemoStatus();
                



            }, 10000);


        }catch(error){

             Neemobtnstatus = false;

            console.error(error);

            // Restore button if error occurs
            startNemoBtn.innerHTML = `
                <i class="fas fa-Warning"></i>
                Unexpected Error !
            `;

            startNemoBtn.disabled = false;
        }
    }
);
stopNemoBtn.addEventListener(

    "click",

    async ()=>{

        /*
        |--------------------------------------------------------------------------
        | STORE ORIGINAL BUTTON
        |--------------------------------------------------------------------------
        */

        const originalHTML =
            stopNemoBtn.innerHTML;

        /*
        |--------------------------------------------------------------------------
        | CHECK IF FLASK IS RUNNING
        |--------------------------------------------------------------------------
        */

        try{
            stopNemoBtn.disabled = true;
            
            

            const statusRes = await fetch(
                "http://127.0.0.1:3001/status"
            );

            /*
            |--------------------------------------------------------------------------
            | FLASK DOWN
            |--------------------------------------------------------------------------
            */

            if(!statusRes.ok){

                stopNemoBtn.innerHTML = `
                    <i class="fa-solid fa-circle-exclamation"></i>
                    Already Down
                `;

                stopNemoBtn.disabled = true;

                setTimeout(()=>{

                    stopNemoBtn.innerHTML =
                        originalHTML;

                    stopNemoBtn.disabled =
                        false;

                }, 2000);

                return;
            }

        }catch(error){

            /*
            |--------------------------------------------------------------------------
            | FETCH FAILED = FLASK DOWN
            |--------------------------------------------------------------------------
            */

            stopNemoBtn.innerHTML = `
                <i class="fa-solid fa-circle-exclamation"></i>
                Already Down
            `;

            stopNemoBtn.disabled = true;

            setTimeout(()=>{

                stopNemoBtn.innerHTML =
                    originalHTML;

                stopNemoBtn.disabled =
                    false;

            }, 2000);

            return;
        }

        /*
        |--------------------------------------------------------------------------
        | FLASK RUNNING → STOP IT
        |--------------------------------------------------------------------------
        */

       try {

    stopNemoBtn.innerHTML = `
        <i class="fas fa-spinner fa-spin" style="font-size:19.5px;"></i>
        Stopping...
    `;

    stopNemoBtn.disabled = true;

    const response = await fetch(
        "http://127.0.0.1:3001/shutdown"
    );

    if (!response.ok) {
        throw new Error(`Shutdown failed (${response.status})`);
    }

    setTimeout(() => {

        stopNemoBtn.innerHTML = `
            <i class="fas fa-cancel" style="font-size:19.5px;"></i>
            Terminated !
        `;

    }, 1000);

    setTimeout(() => {

        checkNemoStatus();
        checkFlaskStatus();

        stopNemoBtn.innerHTML = originalHTML;
        stopNemoBtn.disabled = false;

        startNemoBtn.innerHTML = `
            <i class="fas fa-play" style="font-size:19.5px;"></i>
            Start Neemo
        `;

    }, 3000);

}
catch (error) {

    console.error(error);

    stopNemoBtn.innerHTML = `
        <i class="fa-solid fa-triangle-exclamation"></i>
        Shutdown Failed
    `;

    stopNemoBtn.disabled = false;

    setTimeout(() => {

        stopNemoBtn.innerHTML = originalHTML;

    }, 2000);
}
    }
);
/*
|--------------------------------------------------------------------------
| FLASK STATUS
|--------------------------------------------------------------------------
*/

async function checkFlaskStatus(){

    try{

        const res = await fetch(
            "http://127.0.0.1:3001/status"
        );

        if(res.ok){

            flaskStatus.classList.remove(
                "status-offline"
            );

            flaskStatus.innerHTML = `
                <div class="status-dot"></div>
                Flask Running
            `;

        }else{

            throw new Error();
        }

    }catch(error){

        flaskStatus.classList.add(
            "status-offline"
        );

        flaskStatus.innerHTML = `
            <div class="status-dot offline"></div>
            Flask  Down
        `;
    }
}
/*
|--------------------------------------------------------------------------
| LIVE PERFORMANCE METRICS
|--------------------------------------------------------------------------
*/

/*
|--------------------------------------------------------------------------
| LIVE PERFORMANCE METRICS
|--------------------------------------------------------------------------
*/

/*
|--------------------------------------------------------------------------
| LIVE PERFORMANCE METRICS
|--------------------------------------------------------------------------
*/
function formatNetworkSpeed(kbPerSecond){

    const kb = Number(kbPerSecond) || 0;

    /*
     * KB/s → Mbps
     */
    const mbps =
        (kb * 1024 * 8) / 1000000;

    /*
     * Small speed
     */
    if(kb < 1024){

        return `${kb.toFixed(kb < 10 ? 1 : 0)} KB/s`;
    }

    /*
     * Medium speed
     */
    if(mbps < 1){

        const mbPerSecond =
            kb / 1024;

        return `${mbPerSecond.toFixed(1)} MB/s`;
    }

    /*
     * Large speed
     */
    return `${mbps.toFixed(mbps < 10 ? 2 : 1)} Mbps`;
}

async function updatePerformanceMetrics(){

    const panel =
        document.getElementById(
            "performancePanel"
        );

    try{

        const res = await fetch(
            "http://127.0.0.1:3001/metrics"
        );

        /*
        |--------------------------------------------------------------------------
        | FLASK RUNNING
        |--------------------------------------------------------------------------
        */

        panel.classList.remove(
            "offline-performance"
        );

        document.querySelector(
            ".performance-live"
        ).innerHTML = `

            <span class="live-dot"></span>

            LIVE
        `;

        /*
        |--------------------------------------------------------------------------
        | GET DATA
        |--------------------------------------------------------------------------
        */

        const data = await res.json();

        /*
        |--------------------------------------------------------------------------
        | UPDATE VALUES
        |--------------------------------------------------------------------------
        */

        document.getElementById(
            "cpuUsage"
        ).textContent =
            `${data.cpu} %`;

        document.getElementById(
            "ramUsage"
        ).textContent =
            `${data.ram}%`;

       document.getElementById(
    "internetSpeed"
).textContent =
    formatNetworkSpeed(data.network);

        /*
        |--------------------------------------------------------------------------
        | UPDATE GRAPH
        |--------------------------------------------------------------------------
        */

      

    }catch(error){

        /*
        |--------------------------------------------------------------------------
        | FLASK DOWN
        |--------------------------------------------------------------------------
        */

        panel.classList.add(
            "offline-performance"
        );

        document.querySelector(
            ".performance-live"
        ).innerHTML = `

            <span class="live-dot"></span>

            OFFLINE
        `;

        /*
        |--------------------------------------------------------------------------
        | RESET VALUES
        |--------------------------------------------------------------------------
        */

        document.getElementById(
            "cpuUsage"
        ).textContent = "0 %";

        document.getElementById(
            "ramUsage"
        ).textContent = "0 %";

        document.getElementById(
            "internetSpeed"
        ).textContent = "0 KB/s";

        /*
        |--------------------------------------------------------------------------
        | FLAT GRAPH
        |--------------------------------------------------------------------------
        */

       
       
    }
}


checkFlaskStatus();

setInterval(
    checkFlaskStatus,
    5000
);
/*
|--------------------------------------------------------------------------
| START LIVE METRICS
|--------------------------------------------------------------------------
*/

updatePerformanceMetrics();

setInterval(

    updatePerformanceMetrics,

    1000
);
/* ====================================== */
/* LIVE WEATHER */
/* ====================================== */

/* ====================================== */
/* LIVE WEATHER */
/* ====================================== */

async function updateWeather(){

    try{

        /*
        |--------------------------------------------------------------------------
        | OPEN WEATHER API
        |--------------------------------------------------------------------------
        */

        const res = await fetch(

            "https://api.openweathermap.org/data/2.5/weather?zip=690501,IN&units=metric&appid=10d5f9d0ede41902de34abe536ade63d"

        );

        const data = await res.json();
        

        /*
        |--------------------------------------------------------------------------
        | WEATHER TYPE
        |--------------------------------------------------------------------------
        */

        const weatherType =
            data.weather[0]
                .main
                .toLowerCase();

        /*
        |--------------------------------------------------------------------------
        | DAY / NIGHT
        |--------------------------------------------------------------------------
        */

        const weatherIconCode =
            data.weather[0]
                .icon;

        const isNight =
            weatherIconCode.includes(
                "n"
            );

        /*
        |--------------------------------------------------------------------------
        | TEMP
        |--------------------------------------------------------------------------
        */

        document.getElementById(
            "weatherTemp"
        ).textContent =

            `${Math.round(
                data.main.temp
            )}°C`;

        /*
        |--------------------------------------------------------------------------
        | THEME LABEL
        |--------------------------------------------------------------------------
        */

        const themeLabel =
            document.getElementById(
                "weatherLocation"
            );

        if(
            weatherType.includes(
                "clear"
            )
        ){

            if(isNight){

                themeLabel.textContent =
                    "MOONLIGHT";

            }else{

                themeLabel.textContent =
                    "CLEAR SKY";
            }

        }else if(
            weatherType.includes(
                "cloud"
            )
        ){

            themeLabel.textContent =
                "CLOUD MATRIX";

        }else if(
            weatherType.includes(
                "rain"
            )
        ){

            themeLabel.textContent =
                "RAIN PROTOCOL";

        }else if(
            weatherType.includes(
                "thunderstorm"
            )
        ){

            themeLabel.textContent =
                "STORM MODE";

        }else if(

            weatherType.includes(
                "mist"
            ) ||

            weatherType.includes(
                "fog"
            ) ||

            weatherType.includes(
                "haze"
            )

        ){

            themeLabel.textContent =
                "MIST ENVIRONMENT";

        }else{

            themeLabel.textContent =
                "DATA ERROR";
        }

        /*
        |--------------------------------------------------------------------------
        | ICON
        |--------------------------------------------------------------------------
        */

        const icon =
            document.querySelector(
                ".weather-icon i"
            );

        if(
            weatherType.includes(
                "clear"
            )
        ){

            if(isNight){

                icon.className =
                    "fa-solid fa-moon";

            }else{

                icon.className =
                    "fa-solid fa-sun";
            }

        }else if(
            weatherType.includes(
                "cloud"
            )
        ){

            icon.className =
                "fa-solid fa-cloud";

        }else if(
            weatherType.includes(
                "rain"
            )
        ){

            icon.className =
                "fa-solid fa-cloud-rain";

        }else if(
            weatherType.includes(
                "thunderstorm"
            )
        ){

            icon.className =
                "fa-solid fa-bolt";

        }else if(

            weatherType.includes(
                "mist"
            ) ||

            weatherType.includes(
                "fog"
            ) ||

            weatherType.includes(
                "haze"
            )

        ){

            icon.className =
                "fa-solid fa-smog";

        }else{

            icon.className =
                "fa-solid fa-cloud-sun";
        }

        /*
        |--------------------------------------------------------------------------
        | WEATHER THEME SYSTEM
        |--------------------------------------------------------------------------
        */

        console.log(
            weatherType
        );

        const panel =
            document.getElementById(
                "performancePanel"
            );

        /*
        |--------------------------------------------------------------------------
        | REMOVE OLD THEMES
        |--------------------------------------------------------------------------
        */

        panel.classList.remove(

            "weather-clear",

            "weather-clear-night",

            "weather-clouds",

            "weather-rain",

            "weather-thunderstorm",

            "weather-mist",
            "weather-atmosphere"
        );

        /*
        |--------------------------------------------------------------------------
        | APPLY NEW THEME
        |--------------------------------------------------------------------------
        */

        if(
            weatherType.includes(
                "clear"
            )
        ){

            /*
            |--------------------------------------------------------------------------
            | NIGHT CLEAR
            |--------------------------------------------------------------------------
            */

            if(isNight){

                panel.classList.add(
                    "weather-clear-night"
                );

            }

            /*
            |--------------------------------------------------------------------------
            | DAY CLEAR
            |--------------------------------------------------------------------------
            */

            else{

                panel.classList.add(
                    "weather-clear"
                );
            }

        }else if(
            weatherType.includes(
                "cloud"
            )
        ){

            panel.classList.add(
                "weather-clouds"
            );

        }else if(
            weatherType.includes(
                "rain"
            )
        ){

            panel.classList.add(
                "weather-rain"
            );
            

        }else if(
            weatherType.includes(
                "thunderstorm"
            )
        ){

            panel.classList.add(
                "weather-thunderstorm"
            );

        }else if(

            weatherType.includes(
                "mist"
            ) ||

            weatherType.includes(
                "fog"
            ) ||

            weatherType.includes(
                "haze"
            )

        ){

            panel.classList.add(
                "weather-mist"
            );
        }
        else{

    panel.classList.add(
        "weather-atmosphere"
    );
}

    }catch(error){

        console.error(

            "Weather fetch failed:",

            error
        );
    }
}

function showUpdateModal(latestVersion, features){
    

    document.getElementById("updateModal")
        .style.display="flex";

    document.getElementById("localVersion")
        .textContent=NEMO_VERSION;

    document.getElementById("serverVersion")
        .textContent=latestVersion;

    const list=
        document.getElementById("releaseList");

    list.innerHTML="";

    features.forEach(feature=>{

        list.innerHTML+=`

            <div class="release-item">

                <div class="release-icon">

                    ✔

                </div>

                <div>

                    ${feature}

                </div>

            </div>

        `;

    });

}
function closeUpdateModal(){

    document.getElementById(
        "updateModal"
    ).style.display="none";

}
function updateProgress(percent, message) {

    const fill =
        document.getElementById("progressFill");

    const status =
        document.getElementById("progressStatus");

    fill.style.width = percent + "%";

    status.style.opacity = "0";

    setTimeout(() => {

        status.textContent = message;

        status.style.opacity = "1";

        if(message === "Connecting to Neemo Engine..."){

            status.classList.add(
                "connecting-status"
            );

        }
        else{

            status.classList.remove(
                "connecting-status"
            );

        }

    }, 150);

}
function updateSuccess() {

    document
        .getElementById("progressCard")
        .classList
        .add("progress-success");

    document
        .getElementById("progressTitle")
        .innerHTML =
        " Update Completed Successfully";

    updateProgress(
        100,
        "Neemo has been updated successfully."
    );

    setTimeout(
        startCountdown,
        1000
    );

}
function startCountdown(){

    let count=3;

    document
        .getElementById("progressTitle")
        .innerHTML=

        "Refreshing Neemo";

    const status=

        document.getElementById(
            "progressStatus"
        );

    status.textContent=

        `Refreshing in ${count}`;

    const timer=

        setInterval(()=>{

            count--;

            if(count>0){

                status.textContent=

                    `Refreshing in ${count}`;

            }

            else{

                clearInterval(timer);

                window.location.reload();

            }

        },1000);

}
function updateError(message){

    console.error(
        "Neemo Update Error:",
        message
    );

    document
        .getElementById("progressCard")
        .classList
        .add("progress-error");

    const title = document.getElementById("progressTitle");

title.innerHTML =
    '<i class="fa-solid fa-circle-exclamation blinking-icon" style="color:#ef4444"></i>Update Could Not Be Completed !';

title.style.color = "#ef4444";

title.style.fontWeight = "600";

   const status = document.getElementById("progressStatus");

status.style.color = "#ef4444";

status.textContent = message;
status.style.fontWeight = "600";
    
}
function simulateCompletion(){

    updateProgress(

        45,

        "Fetching latest changes..."

    );

    setTimeout(()=>{

        updateProgress(

            65,

            "Pulling latest version..."

        );

    },900);

    setTimeout(()=>{

        updateProgress(

            82,

            "Applying updates..."

        );

    },1500);

    setTimeout(()=>{

        updateProgress(

            95,

            "Restarting Neemo Engine..."

        );

    },2100);

    setTimeout(()=>{

        updateSuccess();

    },2800);

}
async function startUpdate() {

    showProgressCard();

    updateProgress(
        15,
        "Connecting to Neemo Engine..."
    );

    try {

        const response = await fetch(

            "api.php?action=update_nemo",

            {
                method: "POST"
            }

        );

     

        const result = await response.json();

        if(result.status !== "success"){

            updateError(
                result.message
            );

            return;

        }

        /*
        Nemo updated successfully.
        Now show a beautiful
        completion animation.
        */

        simulateCompletion();

    }

    catch(error){

        updateError(
            "Unable to connect with Neemo Engine."
        );

    }

}


function showProgressCard(){

    document
        .getElementById("updateActionContainer")
        .innerHTML=`

        <div
            id="progressCard"
            class="update-progress-card">

            <div
                id="progressTitle"
                class="update-progress-title">

              <i class="fa-solid fa-arrows-rotate"></i>  Updating Neemo

            </div>

            <div class="progress-bar">

                <div
                    id="progressFill"
                    class="progress-fill">

                </div>

            </div>

            <div
                id="progressStatus"
                style="margin-top:25px;"
                class="update-progress-status">
                

                Preparing update...

            </div>

        </div>

        `;

}




async function checkForUpdates(){

    try{

        const response=
            await fetch(
                `${CONTROL_SERVER}/version`
            );

        const result=
            await response.json();

        if(result.status!=="success")
            return;

        const latestVersion=
            result.latest_version;

        if(latestVersion===NEMO_VERSION)
            return;

        const updateResponse=
            await fetch(
                `${CONTROL_SERVER}/update/${latestVersion}`
            );

        const update=
            await updateResponse.json();

        if(update.status!=="success")
            return;

        showUpdateModal(
            latestVersion,
            update.data.features
        );

    }

    catch(error){

        console.log(
            "Unable to check updates."
        );

    }

}
checkForUpdates();
/* ====================================== */
/* START WEATHER */
/* ====================================== */

updateWeather();

setInterval(

    updateWeather,

    600000

);

async function syncRequestCount() {
    try {

        const response = await fetch(
            "http://127.0.0.1:3001/request-count"
        );

        if (!response.ok) {
            return;
        }

        const data = await response.json();

        const count = data.count;

        // No new requests
        if (count === 0) {
            return;
        }

        // Send count to local Flask
        await fetch(
            "http://127.0.0.1:3001/sync-request-count",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    count: count
                })
            }
        );

    } catch (error) {
        console.error(
            "Failed to sync request count:",
            error
        );
    }
}
syncRequestCount();
setInterval(syncRequestCount, 60000);

/* =========================================================
   NEMO SETTINGS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const settingsBtn =
        document.getElementById("nemoSettingsBtn");

    const settingsModal =
        document.getElementById("nemoSettingsModal");

    const closeSettingsBtn =
        document.getElementById("closeNemoSettingsBtn");

    const settingsBackdrop =
        document.querySelector(".nemo-settings-backdrop");

    const settingsTabs =
        document.querySelectorAll(".nemo-settings-tab");

    const settingsPanels =
        document.querySelectorAll(".nemo-settings-panel");



    const bugForm =
        document.getElementById("nemoBugForm");

/* =====================================================
   LOAD NEMO USER INFORMATION
===================================================== */
/* =====================================================
   LOAD DAILY REQUEST COUNT
===================================================== */

async function loadNeemoDailyRequests() {

    const requestsElement =
        document.getElementById("nemoDailyRequests");


    if (!requestsElement) {
        return;
    }


    try {

        /*
         * Local Flask endpoint.
         *
         * Flask gets the user ID from .env
         * and communicates with the global
         * Neemo Controller Server.
         */

        const response = await fetch(
            "http://127.0.0.1:3001/get-neemo-daily-request-count"
        );


        if (!response.ok) {

            throw new Error(
                `Request failed with status ${response.status}`
            );

        }


        const result =
            await response.json();


        if (result.status !== "success") {

            throw new Error(
                result.message ||
                "Failed to load daily request count."
            );

        }


        const requests =
            result.data?.requests ?? 0;


        /*
         * Update UI
         */

        requestsElement.textContent =
            requests;


    } catch (error) {

        console.error(
            "Failed to load daily request count:",
            error
        );


        /*
         * Keep a safe fallback
         */

        requestsElement.textContent =
            "0";

    }

}

async function loadNeemoUserInfo() {

    const actualNameElement =
        document.getElementById("nemoUserActualName");

    const userIdElement =
        document.getElementById("nemoUserId");

    const userNameElement =
        document.getElementById("nemoUserName");


    try {

        /*
         * Local Flask endpoint.
         *
         * The user ID is NOT exposed here.
         * Flask gets it from .env and communicates
         * with the global Neemo Controller Server.
         */

        const response = await fetch(
            "http://127.0.0.1:3001/get-neemo-user-info"
        );


        if (!response.ok) {

            throw new Error(
                `Request failed with status ${response.status}`
            );

        }


        const result =
            await response.json();


        if (result.status !== "success") {

            throw new Error(
                result.message ||
                "Failed to load Neemo user information."
            );

        }


        const user =
            result.data;


        /*
         * Update UI
         */

        if (actualNameElement) {

            actualNameElement.textContent =
                user.actual_name || "Unknown User";

        }


        if (userIdElement) {

            userIdElement.textContent =
                user.user_id || "Unknown";

        }


        if (userNameElement) {

            userNameElement.textContent =
                user.user_name || "Unknown";

        }


    } catch (error) {

        console.error(
            "Failed to load Neemo user information:",
            error
        );


        /*
         * Fallback UI
         */

        if (actualNameElement) {
            actualNameElement.textContent =
                "Unable to load";
        }


        if (userIdElement) {
            userIdElement.textContent =
                "Unable to load";
        }


        if (userNameElement) {
            userNameElement.textContent =
                "Unable to load";
        }

    }

}
/* =====================================================
   RANDOM VOXEL AVATAR
===================================================== */

function loadRandomVoxelAvatar() {

    const avatar =
        document.getElementById("nemoUserAvatar");

    if (!avatar) {
        return;
    }

    const seed =
        crypto.randomUUID();

   avatar.src =
    `https://api.dicebear.com/10.x/voxel-bot/svg?seed=${encodeURIComponent(seed)}&backgroundColor=%23FFFFFF00&animationVariant=medium&animationProbability=100`;

}
/* =====================================================
   LOAD NEMO VERSION
===================================================== */

function loadNeemoVersion() {

    const versionElement =
        document.getElementById("nemoVersion");

    if (!versionElement) {
        return;
    }

    versionElement.textContent =
        NEMO_VERSION;
}
/* =====================================================
   LOAD NEMO VERSION ON FOOTER
===================================================== */

function loadNeemoVersion_footer() {

    const versionElement =
        document.getElementById("nemoVersion_footer");

    if (!versionElement) {
        return;
    }

    versionElement.textContent =
        NEMO_VERSION;
}

/* =====================================================
   OPEN MODAL
===================================================== */

function openNemoSettings() {

    settingsModal.classList.add("active");

    settingsModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow = "hidden";

    /*
     * Always open on User Info
     */
    switchSettingsTab("user");
    

    /*
     * Generate a fresh Voxel avatar
     * every time User Info is opened.
     */
    loadRandomVoxelAvatar();
    loadNeemoUserInfo();
    loadNeemoDailyRequests();
}


    /* =====================================================
       CLOSE MODAL
    ===================================================== */

    function closeNemoSettings() {

        settingsModal.classList.remove("active");

        settingsModal.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.style.overflow = "";
    }


    /* =====================================================
       TAB SWITCHING
    ===================================================== */

    function switchSettingsTab(tabName) {

        settingsTabs.forEach(tab => {

            const isActive =
                tab.dataset.settingsTab === tabName;

            tab.classList.toggle(
                "active",
                isActive
            );

        });


        settingsPanels.forEach(panel => {

            const isActive =
                panel.dataset.settingsPanel === tabName;

            panel.classList.toggle(
                "active",
                isActive
            );

        });


        /*
         * Move sliding indicator
         */

       

    }


    /* =====================================================
       SETTINGS BUTTON
    ===================================================== */

    if (settingsBtn) {

        settingsBtn.addEventListener(
            "click",
            openNemoSettings
        );

    }


    /* =====================================================
       CLOSE BUTTON
    ===================================================== */

    if (closeSettingsBtn) {

        closeSettingsBtn.addEventListener(
            "click",
            closeNemoSettings
        );

    }


    /* =====================================================
       BACKDROP CLICK
    ===================================================== */

    if (settingsBackdrop) {

        settingsBackdrop.addEventListener(
            "click",
            closeNemoSettings
        );

    }


    /* =====================================================
       TAB EVENTS
    ===================================================== */

    settingsTabs.forEach(tab => {

        tab.addEventListener(
            "click",
            () => {

                const tabName =
                    tab.dataset.settingsTab;

                switchSettingsTab(tabName);

            }
        );

    });


    /* =====================================================
       ESCAPE KEY
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                settingsModal.classList.contains("active")
            ) {

                closeNemoSettings();

            }

        }
    );


  /* =====================================================
   BUG FORM
===================================================== */

if (bugForm) {

    bugForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const title =
                document.getElementById(
                    "nemoBugTitle"
                ).value.trim();


            const description =
                document.getElementById(
                    "nemoBugDescription"
                ).value.trim();


            const submitButton =
                bugForm.querySelector(
                    ".nemo-raise-bug-btn"
                );


            /* ---------------------------------------------
               VALIDATE INPUT
            --------------------------------------------- */

           if (!title || !description) {

    const titleField =
        document.getElementById(
            "nemoBugTitle"
        );

    const descriptionField =
        document.getElementById(
            "nemoBugDescription"
        );

    const originalTitlePlaceholder =
        titleField.placeholder;

    const originalDescriptionPlaceholder =
        descriptionField.placeholder;


    if (!title) {

        titleField.placeholder =
            "Please provide a title.";

        titleField.classList.add(
            "nemo-validation-error"
        );

    }


    if (!description) {

        descriptionField.placeholder =
            "Please provide a description.";

        descriptionField.classList.add(
            "nemo-validation-error"
        );

    }


    setTimeout(() => {

        if (!title) {

            titleField.placeholder =
                originalTitlePlaceholder;

            titleField.classList.remove(
                "nemo-validation-error"
            );

        }


        if (!description) {

            descriptionField.placeholder =
                originalDescriptionPlaceholder;

            descriptionField.classList.remove(
                "nemo-validation-error"
            );

        }

    }, 3000);


    return;

}


            /* ---------------------------------------------
               PREVENT DUPLICATE SUBMISSIONS
            --------------------------------------------- */

            if (submitButton.disabled) {
                return;
            }


            /* ---------------------------------------------
               SAVE ORIGINAL BUTTON CONTENT
            --------------------------------------------- */

            const originalButtonContent =
                submitButton.innerHTML;


            /* ---------------------------------------------
               SHOW SPINNER
            --------------------------------------------- */

            submitButton.disabled = true;

            submitButton.innerHTML = `
                <i class="fa-solid fa-spinner fa-spin"></i>
                Submitting
            `;


            try {

                /* -----------------------------------------
                   SEND TO LOCAL FLASK
                ----------------------------------------- */

                const response = await fetch(
                    "http://127.0.0.1:3001/raise-neemo-bug",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            title: title,
                            description: description
                        })
                    }
                );


                /* -----------------------------------------
                   CHECK HTTP RESPONSE
                ----------------------------------------- */

                if (!response.ok) {

                    throw new Error(
                        `Request failed with status ${response.status}`
                    );

                }


                const result =
                    await response.json();


                /* -----------------------------------------
                   CHECK API RESPONSE
                ----------------------------------------- */

                if (result.status !== "success") {

                    throw new Error(
                        result.message ||
                        "Failed to submit bug."
                    );

                }


                /* -----------------------------------------
                   SUCCESS
                ----------------------------------------- */

                submitButton.innerHTML = `
                    <i class="fa-solid fa-check"></i>
                    Success
                `;


                /*
                 * Clear the form after successful submission.
                 */

                bugForm.reset();


                /*
                 * Keep Success visible briefly,
                 * then restore the button.
                 */

                setTimeout(() => {

                    submitButton.innerHTML =
                        originalButtonContent;

                    submitButton.disabled = false;

                }, 1800);


            } catch (error) {

                console.error(
                    "Failed to submit Neemo bug:",
                    error
                );


                /* -----------------------------------------
                   ERROR
                ----------------------------------------- */

                submitButton.innerHTML = `
                    
                    Error!
                `;


                /*
                 * Restore button after showing Error.
                 */

                setTimeout(() => {

                    submitButton.innerHTML =
                        originalButtonContent;

                    submitButton.disabled = false;

                }, 1800);

            }

        }
    );

}


    /* =====================================================
       INITIAL STATE
    ===================================================== */

    switchSettingsTab("user");
    loadNeemoVersion();
    loadNeemoVersion_footer();

});

