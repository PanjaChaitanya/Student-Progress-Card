//Compiling Template Using handleBar
var cardTemplate = Handlebars.compile($(".card").html());
//JSON data OF Student
studentDetails = [
    { name : "Chaitanya",age : 13,gender : "male",class : "8th",marks : [89,87,92,97,85],image : "./images/image1.jpg" },
    { name : "Bhanu",age : 14,gender : "female",class : "9th",marks : [94,90,92,96,89],image : "./images/image2.jpg" },
    { name: "Arjun",age: 14,gender: "male",class: "9th",marks: [76, 88, 91, 83, 79],image : "./images/image3.jpg" },
    { name: "Aditi",age: 13,gender: "female",class: "8th",marks: [82, 93, 78, 95, 87],image : "./images/image4.jpg" },
    { name: "Meera",age: 15,gender: "female",class: "10th",marks: [90, 85, 88, 92, 80],image : "./images/image5.jpg" },
    { name: "Rohan",age: 12,gender: "male",class: "7th",marks: [67, 72, 85, 90, 78],image : "./images/image6.jpg" },
    { name: "Sana",age: 14,gender: "female",class: "9th",marks: [93, 88, 91, 89, 92],image : "./images/image7.jpg" },
    { name: "Kabir",age: 13,gender: "male",class: "8th",marks: [82, 77, 85, 93, 90],image : "./images/image8.jpg" }    
]
var addDetails = (sData) => {
    //Total And Aerage calculation
    sData.totalMarks = 0 ;
    sData.avgMarks = 0;
    for(var i = 0 ; i < sData.marks.length ; i++){
        sData.totalMarks = sData.totalMarks + sData.marks[i]
        sData.avgMarks = sData.totalMarks / sData.marks.length
        //Grade calculation
        if( sData.avgMarks >= 90){
            sData.grade = "A+"
        }
        else if( sData.avgMarks >= 80){
            sData.grade = "A"
        }
        else if( sData.avgMarks >= 70){
            sData.grade = "B+"
        }
    }
    console.log(sData.totalMarks)
    //Appending Data to The Page
    $(".addTemplate").append(cardTemplate(sData))
}
//Load Button Functionality
var loadDetails = () => {
    for (i = 0; i < studentDetails.length; i++) {
        addDetails(studentDetails[i]);
    }
    $(".progessCard").hide();
    $("#Btn").hide();    
    $("#rBtn").show();
};
//Refresh Button Functionality
var refresh = () => {
    $(".addTemplate").empty();
    $(".progessCard").show();  
    $("#rBtn").hide();         
    $("#Btn").show();          
};
console.log(studentDetails)
