function testHoisting(){
         
    console.log(a);  //undefined (because of hoisting)
    var a = 20;

    console.log(b);  //ReferenceError: Cannot access 'b' before initialization
    let b = 30;

    console.log(c); // ReferenceError: Cannot access 'c' before initialization
    const c = 40;
}

testHoisting();



//Your Emergency Plan is Ready!  - 📍 **Nearest Location:** {{nearestLocation}} - 🗺 **Map:** {{mapLink}} - 📝 **Translated Message:** {{translatedMessage}} - 💡 **AI Instructions:** {{aiInstructions}}  Run this Notebook with different locations and emergency types to see how SafeTrip AI adapts in real time.