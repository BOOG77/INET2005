"use strict"

/*
   Assignment1: NSCC Class Schedule Web Page

   Author: Dawson Brown 
   Date: 07/5/2025 


*/

var days = [];
days[0] = "Monday";
days[1] = "Tuesday";
days[2] = "Wednesday";
days[3] = "Thursday";
days[4] = "Friday";
days[5] = "Saturday";
days[6] = "Sunday";


var times = [];
times[0] = "8:30AM-10:30AM<br>10:30AM-12:30PM<br>1:30PM-3:30PM"
times[1] = "8:30AM-10:30AM<br>11:30AM-1:30PM"
times[2] = "8:30AM-10:30AM<br>11:30AM-1:30PM<br>1:30PM-3:30PM"
times[3] = "8:30AM-10:30AM<br>11:30AM-1:30PM"
times[4] = "11:30AM-1:30PM<br>1:30PM-3:30PM"
times[5] = "N/A"
times[6] = "N/A"


var classes = [];
classes[0] = "PROG 2100<br>INET 2005<br>ICOM 2702";
classes[1] = "PROG 2200<br>INFT 2100";
classes[2] = "INET 2005<br>PROG 2100<br>MOBI 3002";
classes[3] = "PROG 2200<br>INFT 2100";
classes[4] = "MOBI 3002<br>INET 2005";
classes[5] = "N/A";
classes[6] = "N/A";




var htmlCode = "<table>";
htmlCode += "<thead>";
htmlCode += "<tr>";
htmlCode += "<th>Day</th>";
htmlCode += "<th>Classes</th>";
htmlCode += "<th>Times</th>";
htmlCode += "</tr>";
htmlCode += "</thead>";
htmlCode += "<tbody>";

for (var i=0; i<7; i++) {
   htmlCode += "<tr>";
   htmlCode += "<td>";
   htmlCode += "<a" + "'>" + days[i] + "</a>";
   htmlCode += "</td>";
   htmlCode += "<td>";
   htmlCode += classes[i];
   htmlCode += "</td>";
   htmlCode += "<td>";
   htmlCode += times[i];
   htmlCode += "</td>";
}

htmlCode += "</tbody>";
htmlCode += "</table>";

document.getElementById("list").innerHTML = htmlCode;
