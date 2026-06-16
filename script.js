let myChart;

let bubbleTrace = [];
let mergeTrace = [];

function bubbleSort(arr){

    bubbleTrace = [];

    bubbleTrace.push({
        title:"Original Array",
        value:arr.join(", ")
    });

    let n = arr.length;

    for(let i=0;i<n-1;i++){

        for(let j=0;j<n-i-1;j++){

            if(arr[j] > arr[j+1]){

                let temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;

            }
        }

        bubbleTrace.push({
            title:`Pass ${i+1}`,
            value:arr.join(", ")
        });
    }

    bubbleTrace.push({
        title:"Final Sorted Array",
        value:arr.join(", ")
    });

    return arr;
}

function mergeSort(arr){

    if(arr.length <= 1){
        return arr;
    }

    let mid = Math.floor(arr.length/2);

    let leftPart = arr.slice(0,mid);
    let rightPart = arr.slice(mid);

    mergeTrace.push({
        title:"Divide",
        value:`[${leftPart.join(", ")}] | [${rightPart.join(", ")}]`
    });

    let left = mergeSort(leftPart);
    let right = mergeSort(rightPart);

    let merged = merge(left,right);

    mergeTrace.push({
        title:"Merge",
        value:`[${merged.join(", ")}]`
    });

    return merged;
}

function merge(left,right){

    let result = [];

    while(left.length && right.length){

        if(left[0] < right[0]){
            result.push(left.shift());
        }
        else{
            result.push(right.shift());
        }
    }

    return result.concat(left,right);
}

function generateRandom(){

    let arr = [];

    for(let i=0;i<20;i++){
        arr.push(Math.floor(Math.random()*100));
    }

    document.getElementById("numbers").value =
    arr.join(",");
}

function displayTrace(id,trace){

    let html = "";

    trace.forEach(step=>{

        html += `
        <div class="trace-item">
            <div class="trace-title">${step.title}</div>
            <div>${step.value}</div>
        </div>
        `;
    });

    document.getElementById(id).innerHTML = html;
}

function compareSorts(){
    document.getElementById("outputSection").style.display = "block";

    let input =
    document.getElementById("numbers").value;

    if(input.trim()===""){
        alert("Please enter numbers.");
        return;
    }

    let numbers =
    input.split(",")
    .map(num => Number(num.trim()));

    let bubbleArray = [...numbers];
    let mergeArray = [...numbers];

    let bubbleStart = performance.now();

    for(let i=0;i<1000;i++){
        bubbleSort([...bubbleArray]);
    }

    let bubbleEnd = performance.now();

    let bubbleTime =
    (bubbleEnd-bubbleStart).toFixed(3);

    let mergeStart = performance.now();

    for(let i=0;i<1000;i++){
        mergeSort([...mergeArray]);
    }

    let mergeEnd = performance.now();

    let mergeTime =
    (mergeEnd-mergeStart).toFixed(3);

    bubbleTrace = [];
    mergeTrace = [];

    let bubbleResult =
    bubbleSort([...bubbleArray]);

    mergeTrace.push({
        title:"Original Array",
        value:mergeArray.join(", ")
    });

    let mergeResult =
    mergeSort([...mergeArray]);

    mergeTrace.push({
        title:"Final Sorted Array",
        value:mergeResult.join(", ")
    });

    let winner =
    parseFloat(mergeTime) <
    parseFloat(bubbleTime)
    ?
    "🏆 Merge Sort is Faster"
    :
    "🏆 Bubble Sort is Faster";

    document.getElementById("results").innerHTML =

    `
    <div class="card">

        <h2>Input Information</h2>

        <p><strong>Number of Elements:</strong>
        ${numbers.length}</p>

        <p><strong>Input Values:</strong>
        ${numbers.join(", ")}</p>

    </div>

    <div class="card">

        <h2>Bubble Sort Result</h2>

        <p><strong>Sorted Output:</strong>
        ${bubbleResult.join(", ")}</p>

        <p><strong>Execution Time:</strong>
        ${bubbleTime} ms</p>

    </div>

    <div class="card">

        <h2>Merge Sort Result</h2>

        <p><strong>Sorted Output:</strong>
        ${mergeResult.join(", ")}</p>

        <p><strong>Execution Time:</strong>
        ${mergeTime} ms</p>

    </div>

    <div class="winner">
        ${winner}
    </div>
    `;

    document.getElementById(
        "outputSection"
    ).style.display = "block";

    displayTrace(
        "bubbleTrace",
        bubbleTrace
    );

    displayTrace(
        "mergeTrace",
        mergeTrace
    );

    drawChart(
        bubbleTime,
        mergeTime
    );
}

function drawChart(bubbleTime,mergeTime){

    const ctx =
    document.getElementById("chart")
    .getContext("2d");

    if(myChart){
        myChart.destroy();
    }

    myChart = new Chart(ctx,{

        type:"bar",

        data:{
            labels:[
                "Bubble Sort",
                "Merge Sort"
            ],
            datasets:[{
                label:"Execution Time (ms)",
                data:[
                    bubbleTime,
                    mergeTime
                ]
            }]
        }
    });
}