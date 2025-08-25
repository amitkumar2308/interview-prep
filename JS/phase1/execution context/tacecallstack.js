function a(){
    console.log("start a");
    b();
    console.log("End a");
}

function b(){
    console.log("start b");
    c();
    console.log("End b");
}
function c(){
    console.log("Inside c");
}

a();